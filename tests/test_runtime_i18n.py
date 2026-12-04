"""Runtime-level localization checks (added after the content dictionary lookup bug).

The static tests prove that translations *exist*; these prove they are actually *applied*:
  * every generated content entry holds exactly 4 non-empty strings (kk, ru, zh, ja);
  * i18n.js reads those entries by position (the dictionary is an array, not an object);
  * ui-extra.js provides all 5 languages for every key it defines;
  * (browser, skipped when Playwright is unavailable) switching language changes visible text.
"""
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LANGS = ['en', 'kk', 'ru', 'zh', 'ja']


class RuntimeLocalizationTests(unittest.TestCase):
    def test_content_entries_have_four_non_empty_translations(self):
        source = (ROOT / 'assets/js/content-i18n.js').read_text(encoding='utf-8')
        data = json.loads(re.search(r'=\s*(\{.*\});', source, re.S).group(1))
        self.assertGreater(len(data), 700)
        for key, value in data.items():
            self.assertIsInstance(value, list, key)
            self.assertEqual(len(value), 4, key)
            self.assertTrue(all(isinstance(item, str) and item.strip() for item in value), key)

    def test_no_mixed_script_words_in_translations(self):
        cyr, lat, cjk = (re.compile(p) for p in (r'[\u0400-\u04FF]', r'[A-Za-z]', r'[\u3040-\u30ff\u4e00-\u9fff]'))
        for path in (ROOT / 'locales').glob('*.json'):
            for english, (kk, ru, zh, ja) in json.loads(path.read_text(encoding='utf-8')).items():
                self.assertFalse(cyr.search(zh) or cyr.search(ja), f'Cyrillic in zh/ja: {english}')
                self.assertFalse(cjk.search(kk) or cjk.search(ru), f'CJK in kk/ru: {english}')
                for word in re.findall(r"[\w'’-]+", ru):
                    self.assertFalse(cyr.search(word) and lat.search(word) and '-' not in word, f'mixed word {word!r} in ru: {english}')

    def test_i18n_reads_array_entries_by_position(self):
        source = (ROOT / 'assets/js/i18n.js').read_text(encoding='utf-8')
        self.assertIn('Array.isArray(item)', source)
        self.assertIn("{kk:0,ru:1,zh:2,ja:3}", source)

    def test_ui_extra_defines_all_five_languages(self):
        source = (ROOT / 'assets/js/ui-extra.js').read_text(encoding='utf-8')
        data = json.loads(re.search(r'var STRINGS = (\{.*?\});\n  var forced', source, re.S).group(1))
        self.assertGreater(len(data), 40)
        for key, value in data.items():
            self.assertEqual(sorted(value), sorted(LANGS), key)
            self.assertTrue(all(value[lang].strip() for lang in LANGS), key)

    def test_every_page_loads_ui_extra_before_site_script(self):
        for page in list(ROOT.glob('*.html')) + list(ROOT.glob('*/*.html')):
            html = page.read_text(encoding='utf-8')
            self.assertIn('ui-extra.js', html, page.name)
            self.assertLess(html.index('ui-extra.js'), html.index('site.js'), page.name)

    def test_game_brand_artist_and_hackathon_names_remain_original(self):
        names = json.loads((ROOT / 'locales/17-explicit-name-and-title-localization.json').read_text(encoding='utf-8'))
        retained = [
            'Need for Speed: Most Wanted', 'Need for Speed', 'Most Wanted',
            'Mass Effect', 'Resident Evil', 'GTA VI', 'Vice City',
            'Linkin Park', 'T.A.T.U.', 'Arctic Monkeys', 'South Arcade',
            'The Eyeshadow', 'Three Days Grace', 'Deftones', 'Paramore',
            'KBTU', 'NIS', 'Smart City Kyzylorda',
        ]
        for name in retained:
            with self.subTest(name=name):
                self.assertEqual(names[name], [name, name, name, name])

        content_source = (ROOT / 'assets/js/content-i18n.js').read_text(encoding='utf-8')
        content = json.loads(re.search(r'=\s*(\{.*\});', content_source, re.S).group(1))
        for content_id, expected in {
            'content_e10d3a0ece24': 'Mass Effect',
            'content_70ed54161b71': 'Resident Evil',
            'content_7e7905b171d2': 'Need for Speed: Most Wanted',
        }.items():
            with self.subTest(content_id=content_id):
                self.assertEqual(content[content_id], [expected] * 4)
        self.assertEqual(content['content_658af34f793c'], [
            '1-орын — Smart City Kyzylorda Hackathon',
            '1-е место — Smart City Kyzylorda Hackathon',
            '第一名——Smart City Kyzylorda Hackathon',
            '第1位 — Smart City Kyzylorda Hackathon',
        ])

        categories = json.loads((ROOT / 'locales/14-content-categories.json').read_text(encoding='utf-8'))
        self.assertEqual(
            categories['1st Place — Smart City Kyzylorda Hackathon'],
            [
                '1-орын — Smart City Kyzylorda Hackathon',
                '1-е место — Smart City Kyzylorda Hackathon',
                '第一名——Smart City Kyzylorda Hackathon',
                '第1位 — Smart City Kyzylorda Hackathon',
            ],
        )

        extra_source = (ROOT / 'assets/js/ui-extra.js').read_text(encoding='utf-8')
        extra = json.loads(re.search(r'var STRINGS = (\{.*?\});\n  var forced', extra_source, re.S).group(1))
        self.assertTrue(all('Mass Effect' in extra['plMassDesc'][lang] for lang in ['kk', 'ru', 'zh', 'ja']))
        self.assertTrue(all('GTA VI' in extra['plGtaTitle'][lang] for lang in ['kk', 'ru', 'zh', 'ja']))

    def test_switching_language_changes_visible_text_in_browser(self):
        try:
            from playwright.sync_api import sync_playwright
        except Exception:  # pragma: no cover - optional dependency
            self.skipTest('Playwright is not installed')
        with sync_playwright() as p:
            try:
                browser = p.chromium.launch()
            except Exception:  # pragma: no cover
                self.skipTest('Chromium is not available')
            page = browser.new_page()
            page.goto((ROOT / 'games.html').as_uri())
            english = page.inner_text('main')
            for lang in ['kk', 'ru', 'zh', 'ja']:
                page.select_option('[data-language-select]', lang)
                page.wait_for_timeout(150)
                self.assertNotEqual(page.inner_text('main'), english, lang)
                self.assertNotIn('Adrenaline', page.inner_text('main'), lang)
            browser.close()


if __name__ == '__main__':
    unittest.main()
