from pathlib import Path
import json
import re
import unittest
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]

class PortfolioChecks(unittest.TestCase):
    def setUp(self):
        self.pages = list(ROOT.rglob('*.html'))

    def test_html_pages_have_title_main_and_skip_link(self):
        for page in self.pages:
            soup = BeautifulSoup(page.read_text(encoding='utf-8'), 'html.parser')
            with self.subTest(page=page.relative_to(ROOT)):
                self.assertIsNotNone(soup.title)
                self.assertIsNotNone(soup.find('main', id='main'))
                self.assertIsNotNone(soup.select_one('a.skip-link[href="#main"]'))

    def test_language_label_and_selector_have_explicit_visible_spacing(self):
        css = (ROOT / 'assets/css/tsis-enhancements.css').read_text(encoding='utf-8')
        self.assertRegex(css, r'\.language-control\s*>\s*\.language-label\s*\{[^}]*margin-right:\s*14px')
        for page in self.pages:
            soup = BeautifulSoup(page.read_text(encoding='utf-8'), 'html.parser')
            with self.subTest(page=page.relative_to(ROOT)):
                self.assertIsNotNone(soup.select_one('.language-control > .language-label[data-i18n="language"]'))
                self.assertIsNotNone(soup.select_one('.language-control > .language-select[data-language-select]'))

    def test_all_pages_have_theme_and_language_controls(self):
        for page in self.pages:
            soup = BeautifulSoup(page.read_text(encoding='utf-8'), 'html.parser')
            with self.subTest(page=page.relative_to(ROOT)):
                self.assertTrue(soup.select_one('[data-theme-value="official"]'))
                self.assertTrue(soup.select_one('[data-theme-value="mass-effect"]'))
                self.assertTrue(soup.select_one('[data-theme-value="gta"]'))
                lang = soup.select_one('[data-language-select]')
                self.assertIsNotNone(lang)
                values = {o.get('value') for o in lang.find_all('option')}
                self.assertTrue({'en', 'kk', 'ru', 'zh', 'ja'}.issubset(values))

    def test_all_local_html_links_resolve(self):
        skipped = ('http://', 'https://', 'mailto:', 'tel:', 'javascript:', '#', 'data:')
        missing = []
        for page in self.pages:
            soup = BeautifulSoup(page.read_text(encoding='utf-8'), 'html.parser')
            for a in soup.find_all('a', href=True):
                href = a['href'].strip()
                if not href or href.startswith(skipped):
                    continue
                target = (page.parent / href.split('#')[0].split('?')[0]).resolve()
                if not target.exists():
                    missing.append((str(page.relative_to(ROOT)), href))
        self.assertEqual(missing, [], f'Broken local links: {missing}')

    def test_local_assets_resolve_and_images_have_alt_text(self):
        missing = []
        missing_alt = []
        for page in self.pages:
            soup = BeautifulSoup(page.read_text(encoding='utf-8'), 'html.parser')
            for tag in soup.find_all(['script', 'img', 'link']):
                attr = 'src' if tag.name in ('script', 'img') else 'href'
                value = tag.get(attr, '')
                if not value or value.startswith(('http://', 'https://', 'data:', 'mailto:')):
                    continue
                target = (page.parent / value.split('?')[0]).resolve()
                if not target.exists():
                    missing.append((str(page.relative_to(ROOT)), value))
            for img in soup.find_all('img'):
                if img.get('src') and not img.get('alt'):
                    missing_alt.append(str(page.relative_to(ROOT)))
        self.assertEqual(missing, [], f'Missing local assets: {missing}')
        self.assertEqual(missing_alt, [], f'Images missing alt text: {missing_alt}')

    def test_individual_content_page_counts(self):
        manifest = json.loads((ROOT / 'docs/content_manifest.json').read_text(encoding='utf-8'))
        self.assertEqual(len(list((ROOT / 'games').glob('*.html'))), 3)
        self.assertEqual(len(list((ROOT / 'anime').glob('*.html'))), 5)
        self.assertEqual(len(list((ROOT / 'movies').glob('*.html'))), 6)
        self.assertEqual(len(list((ROOT / 'books').glob('*.html'))), 3)
        self.assertEqual(len(list((ROOT / 'artists').glob('*.html'))), 8)
        self.assertEqual(len(list((ROOT / 'playlists').glob('*.html'))), 3)
        self.assertEqual(len(manifest['items']), 17)

    def test_edgerunners_page_and_intro_exist(self):
        page = ROOT / 'anime/cyberpunk-edgerunners.html'
        self.assertTrue(page.exists())
        self.assertIn('Cyberpunk: Edgerunners', page.read_text(encoding='utf-8'))
        home = (ROOT / 'index.html').read_text(encoding='utf-8')
        self.assertIn('portfolio-intro', home)
        self.assertTrue((ROOT / 'assets/js/intro.js').exists())


    def test_intro_has_replay_and_reduced_motion_handling(self):
        home = BeautifulSoup((ROOT / 'index.html').read_text(encoding='utf-8'), 'html.parser')
        self.assertIsNotNone(home.select_one('[data-intro-skip]'))
        self.assertIsNotNone(home.select_one('[data-intro-replay]'))
        js = (ROOT / 'assets/js/intro.js').read_text(encoding='utf-8')
        self.assertIn('reducedMotion.matches', js)
        self.assertIn('is-exiting', js)

    def test_intro_evidence_copy_has_all_five_translations(self):
        translations = (ROOT / 'assets/js/i18n.js').read_text(encoding='utf-8')
        match = re.search(r'const dictionaries=(\{.*?\});\s*function getLang', translations, re.S)
        self.assertIsNotNone(match)
        dictionaries = json.loads(match.group(1))
        for language in ('en', 'ru', 'kk', 'zh', 'ja'):
            block = dictionaries[language]
            self.assertIn('introEvidenceHeading', block, language)
            self.assertIn('introEvidenceFix', block, language)
            self.assertIn('introEvidenceCheck', block, language)

    def test_intro_review_override_and_static_reduced_motion_are_documented(self):
        js = (ROOT / 'assets/js/intro.js').read_text(encoding='utf-8')
        self.assertIn("get('intro') === '1'", js)
        self.assertIn('alreadyPlayed && !forceReplay', js)
        self.assertNotIn('alreadyPlayed || reducedMotion.matches', js)
        self.assertTrue((ROOT / 'docs/INTRO_ISSUE_AND_FIX.md').exists())
        evidence = BeautifulSoup((ROOT / 'evidence.html').read_text(encoding='utf-8'), 'html.parser')
        self.assertIsNotNone(evidence.select_one('#intro-reliability-record'))
        self.assertIsNotNone(evidence.select_one('#intro-reliability-record a[href="index.html?intro=1"]'))

    def test_evidence_page_includes_uploaded_screenshots_and_tsis_matrix(self):
        evidence = BeautifulSoup((ROOT / 'evidence.html').read_text(encoding='utf-8'), 'html.parser')
        self.assertIsNotNone(evidence.select_one('#uploaded-evidence'))
        self.assertIsNotNone(evidence.select_one('#tsis-review'))
        self.assertEqual(len(evidence.select('#uploaded-evidence .evidence-card')), 27)
        self.assertEqual(len(evidence.select('#tsis-review tbody tr')), 8)

    def test_music_artist_tiles_have_photo_queries(self):
        soup = BeautifulSoup((ROOT / 'music.html').read_text(encoding='utf-8'), 'html.parser')
        self.assertEqual(len(soup.select('.artist-tile-photo[data-artist-image-query]')), 8)
        self.assertTrue((ROOT / 'assets/js/artist.js').exists())
        for page in (ROOT / 'artists').glob('*.html'):
            content = page.read_text(encoding='utf-8')
            self.assertIn('data-artist-image-query', content, page.name)
            self.assertIn('assets/js/artist.js', content, page.name)

    def test_theme_portraits_are_exclusive_and_local(self):
        soup = BeautifulSoup((ROOT / 'index.html').read_text(encoding='utf-8'), 'html.parser')
        portraits = soup.select('[data-theme-portrait][data-theme-src]')
        self.assertEqual({p['data-theme-portrait'] for p in portraits}, {'official', 'mass-effect', 'gta'})
        for portrait in portraits:
            path = ROOT / portrait['data-theme-src']
            self.assertTrue(path.exists(), str(path))

    def test_theme_default_and_motion_accessibility(self):
        soup = BeautifulSoup((ROOT / 'index.html').read_text(encoding='utf-8'), 'html.parser')
        self.assertEqual(soup.html.get('data-theme'), 'mass-effect')
        css = (ROOT / 'assets/css/site.css').read_text(encoding='utf-8') + (ROOT / 'assets/css/tsis-enhancements.css').read_text(encoding='utf-8')
        self.assertIn('@media (prefers-reduced-motion: reduce)', css)

    def test_terminal_is_allow_list_only(self):
        js = (ROOT / 'assets/js/terminal.js').read_text(encoding='utf-8')
        self.assertIn('Object.prototype.hasOwnProperty.call(commands,command)', js)
        self.assertNotIn('eval(', js)
        self.assertNotIn('new Function', js)

    def test_music_pages_embed_spotify_and_have_canvas(self):
        for page in [ROOT/'music.html', *list((ROOT/'playlists').glob('*.html'))]:
            soup = BeautifulSoup(page.read_text(encoding='utf-8'), 'html.parser')
            with self.subTest(page=page.relative_to(ROOT)):
                self.assertIsNotNone(soup.select_one('#spotify-embed'))
                self.assertIsNotNone(soup.select_one('#playback-wave'))
                self.assertIsNotNone(soup.find('script', src=lambda v: v and 'music.js' in v))

    def test_documents_and_editable_diagrams_exist(self):
        for name in ['REQUIREMENTS.md','CONTENT_PRIVACY_ASSET_REGISTER.md','ARCHITECTURE.md','AGILE_BACKLOG.md','SITE_MAP_AND_WIREFRAMES.md','AI_WORKFLOW_LOG.md','TEST_TRACEABILITY.md','DEPLOYMENT_CHECKLIST.md','REFLECTION_DRAFT.md']:
            self.assertTrue((ROOT/'docs'/name).exists(), name)
        self.assertTrue((ROOT/'AGENTS.md').exists())
        self.assertTrue((ROOT/'docs/uml/use-case.mmd').exists())
        self.assertTrue((ROOT/'docs/uml/component.mmd').exists())


    def test_theme_default_and_media_assets(self):
        soup = BeautifulSoup((ROOT / 'index.html').read_text(encoding='utf-8'), 'html.parser')
        self.assertEqual(soup.html.get('data-theme'), 'mass-effect')
        self.assertEqual(len(soup.select('[data-theme-portrait]')), 3)
        self.assertIn('portrait-mass-effect.webp', (ROOT / 'index.html').read_text(encoding='utf-8'))

    def test_playlist_pages_select_their_own_playlist(self):
        expected = {'official-upbeat-mix':'official','mass-effect-sci-fi-mix':'mass-effect','gta-vice-city-mix':'gta'}
        for slug, theme in expected.items():
            page = BeautifulSoup((ROOT / 'playlists' / f'{slug}.html').read_text(encoding='utf-8'), 'html.parser')
            with self.subTest(playlist=slug):
                self.assertEqual(page.html.get('data-playlist-default'), theme)
                self.assertIsNotNone(page.select_one('#spotify-embed'))

    def test_asset_register_mentions_group_consent_and_media_rights(self):
        doc = (ROOT / 'docs' / 'CONTENT_PRIVACY_ASSET_REGISTER.md').read_text(encoding='utf-8').lower()
        self.assertIn('consent', doc)
        self.assertIn('copyright', doc)
        self.assertIn('nis kyzylorda', doc)

    def test_all_interest_pages_have_return_navigation(self):
        detail_pages = [* (ROOT/'games').glob('*.html'), *(ROOT/'anime').glob('*.html'), *(ROOT/'movies').glob('*.html'), *(ROOT/'books').glob('*.html'), *(ROOT/'artists').glob('*.html'), *(ROOT/'playlists').glob('*.html')]
        for page in detail_pages:
            soup = BeautifulSoup(page.read_text(encoding='utf-8'), 'html.parser')
            with self.subTest(page=page.relative_to(ROOT)):
                self.assertTrue(soup.select_one('.detail-footer-nav a, .detail-footer-nav a, a[href$="music.html"]'))

    def test_css_files_parse_without_css_syntax_errors(self):
        import tinycss2
        for css_file in (ROOT/'assets/css').glob('*.css'):
            rules = tinycss2.parse_stylesheet(css_file.read_text(encoding='utf-8'), skip_whitespace=True, skip_comments=True)
            errors = [r for r in rules if r.type == 'error']
            with self.subTest(css=css_file.name):
                self.assertEqual(errors, [], str(errors))

    def test_intro_has_three_theme_specific_visual_treatments_and_progress(self):
        css = (ROOT / 'assets/css/tsis-enhancements.css').read_text(encoding='utf-8')
        for theme in ('mass-effect', 'official', 'gta'):
            self.assertIn(f'data-theme="{theme}"', css)
        home = BeautifulSoup((ROOT / 'index.html').read_text(encoding='utf-8'), 'html.parser')
        self.assertIsNotNone(home.select_one('#intro-progress-fill'))
        self.assertIsNotNone(home.select_one('#intro-progress-text'))
        self.assertIsNotNone(home.select_one('[data-intro-skip]'))
        evidence = BeautifulSoup((ROOT / 'evidence.html').read_text(encoding='utf-8'), 'html.parser')
        self.assertIsNotNone(evidence.select_one('#intro-theme-specific-record'))
        translations = (ROOT / 'assets/js/i18n.js').read_text(encoding='utf-8')
        match = re.search(r'const dictionaries=(\{.*?\});\s*function getLang', translations, re.S)
        self.assertIsNotNone(match)
        dictionaries = json.loads(match.group(1))
        for language in ('en', 'ru', 'kk', 'zh', 'ja'):
            self.assertIn('introThemeValidation', dictionaries[language], language)


    def test_shared_primary_navigation_is_uniform_and_mobile_ready(self):
        expected = [
            ('navHome', 'index.html'),
            ('navGames', 'games.html'),
            ('navMusic', 'music.html'),
            ('navAnime', 'anime.html'),
            ('navMovies', 'movies.html'),
            ('navBooks', 'books.html'),
            ('navMap', 'galaxy-map.html'),
            ('navEvidence', 'evidence.html'),
        ]
        for page in self.pages:
            soup = BeautifulSoup(page.read_text(encoding='utf-8'), 'html.parser')
            nav = soup.select_one('.primary-nav')
            with self.subTest(page=page.relative_to(ROOT)):
                self.assertIsNotNone(soup.select_one('[data-nav-toggle][aria-controls="primary-nav"]'))
                self.assertIsNotNone(nav)
                links = nav.select('a.nav-link')
                self.assertEqual(len(links), len(expected))
                actual = []
                for link in links:
                    label = link.select_one('[data-i18n]')
                    target = (page.parent / link['href'].split('#')[0]).resolve()
                    actual.append((label.get('data-i18n') if label else None, target))
                expected_targets = [(key, (ROOT / destination).resolve()) for key, destination in expected]
                self.assertEqual(actual, expected_targets)

    def test_project_team_members_and_university_details(self):
        home = BeautifulSoup((ROOT / 'index.html').read_text(encoding='utf-8'), 'html.parser')
        team = home.select('#project-team .team-card')
        self.assertEqual(len(team), 2)
        visible = ' '.join(card.get_text(' ', strip=True) for card in team)
        self.assertIn('Nazgul', visible)
        self.assertIn('Nazarbayev University', visible)
        self.assertIn('Yenlik', visible)
        self.assertIn('National Medical University named after Toregeldy Sharmanov', visible)
        translations = (ROOT / 'assets/js/i18n.js').read_text(encoding='utf-8')
        match = re.search(r'const dictionaries=(\{.*?\});\s*function getLang', translations, re.S)
        self.assertIsNotNone(match)
        dictionaries = json.loads(match.group(1))
        for language in ('en', 'ru', 'kk', 'zh', 'ja'):
            self.assertIn('teamNazgulStudy', dictionaries[language])
            self.assertIn('teamYenlikStudy', dictionaries[language])

    def test_chinese_and_japanese_locales_cover_all_pages_and_content_copy(self):
        translations = (ROOT / 'assets/js/i18n.js').read_text(encoding='utf-8')
        match = re.search(r'const dictionaries=(\{.*?\});\s*function getLang', translations, re.S)
        self.assertIsNotNone(match)
        dictionaries = json.loads(match.group(1))
        en_keys = set(dictionaries['en'])
        self.assertEqual(len(en_keys), 167)
        for language in ('zh', 'ja'):
            self.assertEqual(set(dictionaries[language]), en_keys)
        self.assertIn("'zh','ja'", translations)
        self.assertIn("lang==='zh'?'zh-CN'", translations)
        self.assertIn("lang==='ja'?'ja-JP'", translations)
        for page in self.pages:
            soup = BeautifulSoup(page.read_text(encoding='utf-8'), 'html.parser')
            with self.subTest(page=page.relative_to(ROOT)):
                self.assertTrue({'zh', 'ja'}.issubset({o.get('value') for o in soup.select('[data-language-select] option')}))
                self.assertTrue(all(el.has_attr('data-lang-zh') and el.has_attr('data-lang-ja') for el in soup.select('[data-lang-en]')))
                for meta in soup.select('meta[name="description"][data-description-en]'):
                    self.assertTrue(meta.has_attr('data-description-zh'))
                    self.assertTrue(meta.has_attr('data-description-ja'))

    def test_evidence_filters_and_lightbox_cover_all_54_screenshots(self):
        evidence = BeautifulSoup((ROOT / 'evidence.html').read_text(encoding='utf-8'), 'html.parser')
        cards = evidence.select('.evidence-card')
        self.assertEqual(len(cards), 54)
        titles = [card.select_one('figcaption strong').get_text(' ', strip=True) for card in cards]
        descriptions = [card.select_one('figcaption p').get_text(' ', strip=True) for card in cards]
        self.assertEqual(len(set(titles)), 54)
        self.assertEqual(len(set(descriptions)), 54)
        filter_values = {button.get('data-evidence-filter') for button in evidence.select('[data-evidence-filter]')}
        self.assertEqual(filter_values, {'all', 'planning', 'themes', 'engineering', 'features', 'media', 'intro', 'navigation'})
        self.assertTrue(all(card.get('data-evidence-category') in filter_values for card in cards))
        self.assertTrue(all(card.select_one('a[data-evidence-open]') for card in cards))
        self.assertIsNotNone(evidence.select_one('[data-evidence-lightbox]'))
        self.assertIn("document.querySelectorAll('.evidence-card [data-evidence-open]')", (ROOT / 'assets/js/evidence.js').read_text(encoding='utf-8'))

    def test_collection_posters_are_local_and_tv_series_are_visible(self):
        for page in (ROOT / 'anime.html', ROOT / 'movies.html'):
            soup = BeautifulSoup(page.read_text(encoding='utf-8'), 'html.parser')
            for img in soup.select('.poster-art img, .title-art img, .mini-poster img, .series-poster img'):
                src = img.get('src', '')
                self.assertFalse(src.startswith(('http://', 'https://')), f'{page.name}: {src}')
                self.assertTrue((page.parent / src).exists(), f'{page.name}: {src}')
        movies = BeautifulSoup((ROOT / 'movies.html').read_text(encoding='utf-8'), 'html.parser')
        self.assertEqual(len(movies.select('.series-grid .series-card')), 3)
        self.assertTrue(all(card.select_one('.series-poster img[src]') for card in movies.select('.series-grid .series-card')))

    def test_intro_has_single_progress_indicator_and_theme_specific_labels(self):
        home = BeautifulSoup((ROOT / 'index.html').read_text(encoding='utf-8'), 'html.parser')
        self.assertEqual(len(home.select('#intro-progress-text')), 1)
        self.assertEqual(len(home.select('#intro-progress-fill')), 1)
        self.assertFalse(home.select('.intro-percent'))
        self.assertEqual(len(home.select('[data-theme-only="mass-effect"]')), 2)
        self.assertEqual(len(home.select('[data-theme-except="mass-effect"]')), 2)
        self.assertIn('map-orbit .planet', (ROOT / 'assets/css/tsis-enhancements.css').read_text(encoding='utf-8'))



if __name__ == '__main__':
    unittest.main(verbosity=2)
