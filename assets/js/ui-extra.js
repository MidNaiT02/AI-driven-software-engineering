/* Extra interface strings (5 languages) + tiny runtime helper used by scripts that build text dynamically.
   Languages: en, kk, ru, zh (Simplified Chinese), ja. Loaded before the other site scripts. */
(function () {
  'use strict';
  var LANGS = ['en', 'kk', 'ru', 'zh', 'ja'];
  var STRINGS = {
  "navOpen": {
    "en": "Open navigation",
    "kk": "Навигацияны ашу",
    "ru": "Открыть навигацию",
    "zh": "打开导航",
    "ja": "ナビゲーションを開く"
  },
  "navClose": {
    "en": "Close navigation",
    "kk": "Навигацияны жабу",
    "ru": "Закрыть навигацию",
    "zh": "关闭导航",
    "ja": "ナビゲーションを閉じる"
  },
  "themeOfficial": {
    "en": "OFFICIAL / 007",
    "kk": "РЕСМИ / 007",
    "ru": "ОФИЦИАЛЬНЫЙ / 007",
    "zh": "官方 / 007",
    "ja": "公式 / 007"
  },
  "introProgress": {
    "en": "INITIALIZING PORTFOLIO... {n}%",
    "kk": "ПОРТФОЛИО ІСКЕ ҚОСЫЛУДА... {n}%",
    "ru": "ЗАГРУЗКА ПОРТФОЛИО... {n}%",
    "zh": "正在初始化作品集... {n}%",
    "ja": "ポートフォリオを初期化中... {n}%"
  },
  "plOfficialTitle": {
    "en": "Upbeat Mix",
    "kk": "Көтеріңкі микс",
    "ru": "Бодрый микс",
    "zh": "活力混音",
    "ja": "アップビート・ミックス"
  },
  "plOfficialDesc": {
    "en": "The original Official-style playlist from the reference project.",
    "kk": "Анықтамалық жобадағы түпнұсқа «Ресми» стильдегі плейлист.",
    "ru": "Оригинальный плейлист в стиле «Официальный» из референсного проекта.",
    "zh": "来自参考项目的原版“官方”风格歌单。",
    "ja": "参考プロジェクトにあった、オリジナルの「公式」スタイルのプレイリストです。"
  },
  "plOfficialLabel": {
    "en": "OFFICIAL / UPBEAT",
    "kk": "РЕСМИ / КӨТЕРІҢКІ",
    "ru": "ОФИЦИАЛЬНЫЙ / БОДРЫЙ",
    "zh": "官方 / 活力",
    "ja": "公式 / アップビート"
  },
  "plMassTitle": {
    "en": "Sci-Fi / Cyberpunk Mix",
    "kk": "Ғылыми фантастика / Киберпанк миксі",
    "ru": "Микс «Научная фантастика / Киберпанк»",
    "zh": "科幻 / 赛博朋克混音",
    "ja": "SF / サイバーパンク・ミックス"
  },
  "plMassDesc": {
    "en": "The sci-fi playlist previously supplied for the futuristic style, paired here with the Mass Effect visual theme.",
    "kk": "Футуристік стиль үшін бұрын берілген фантастикалық плейлист, мұнда Mass Effect визуалды тақырыбымен жұптастырылған.",
    "ru": "Научно-фантастический плейлист, ранее предоставленный для футуристического стиля и здесь сопоставленный с визуальной темой Mass Effect.",
    "zh": "此前为未来感风格提供的科幻歌单，在这里与 Mass Effect 视觉主题搭配。",
    "ja": "以前、未来的なスタイル用に用意されたSFプレイリストで、ここでは Mass Effect のビジュアルテーマと組み合わせています。"
  },
  "plMassLabel": {
    "en": "MASS EFFECT / SCI-FI",
    "kk": "MASS EFFECT / ҒЫЛЫМИ ФАНТАСТИКА",
    "ru": "MASS EFFECT / НАУЧНАЯ ФАНТАСТИКА",
    "zh": "MASS EFFECT / 科幻",
    "ja": "MASS EFFECT / SF"
  },
  "plGtaTitle": {
    "en": "GTA VI Mix",
    "kk": "GTA VI миксі",
    "ru": "Микс GTA VI",
    "zh": "GTA VI 混音",
    "ja": "GTA VI ミックス"
  },
  "plGtaDesc": {
    "en": "The GTA VI / Vice City playlist from the reference project.",
    "kk": "Анықтамалық жобадағы GTA VI / Vice City плейлисті.",
    "ru": "Плейлист GTA VI / Vice City из референсного проекта.",
    "zh": "来自参考项目的 GTA VI / Vice City 歌单。",
    "ja": "参考プロジェクトにあった GTA VI / Vice City のプレイリストです。"
  },
  "plGtaLabel": {
    "en": "GTA VI / VICE CITY",
    "kk": "GTA VI / VICE CITY",
    "ru": "GTA VI / VICE CITY",
    "zh": "GTA VI / VICE CITY",
    "ja": "GTA VI / VICE CITY"
  },
  "musicPausedWaiting": {
    "en": "PAUSED / WAITING",
    "kk": "ПАУЗА / КҮТУ",
    "ru": "ПАУЗА / ОЖИДАНИЕ",
    "zh": "已暂停 / 等待中",
    "ja": "一時停止 / 待機中"
  },
  "musicMotionReduced": {
    "en": "MOTION REDUCED BY SYSTEM",
    "kk": "ЖҮЙЕ ҚОЗҒАЛЫСТЫ ШЕКТЕДІ",
    "ru": "ДВИЖЕНИЕ ОТКЛЮЧЕНО СИСТЕМОЙ",
    "zh": "系统已减弱动效",
    "ja": "システム設定によりモーション軽減"
  },
  "musicPlaying": {
    "en": "PLAYING IN SPOTIFY",
    "kk": "SPOTIFY-ДА ОЙНАТЫЛУДА",
    "ru": "ВОСПРОИЗВЕДЕНИЕ В SPOTIFY",
    "zh": "正在 Spotify 中播放",
    "ja": "Spotifyで再生中"
  },
  "musicUnavailable": {
    "en": "PLAYBACK STATE UNAVAILABLE",
    "kk": "ОЙНАТУ КҮЙІ ҚОЛЖЕТІМСІЗ",
    "ru": "СОСТОЯНИЕ ВОСПРОИЗВЕДЕНИЯ НЕДОСТУПНО",
    "zh": "播放状态不可用",
    "ja": "再生状態を取得できません"
  },
  "musicWaiting": {
    "en": "WAITING FOR PLAYBACK",
    "kk": "ОЙНАТУДЫ КҮТУДЕ",
    "ru": "ОЖИДАНИЕ ВОСПРОИЗВЕДЕНИЯ",
    "zh": "等待播放",
    "ja": "再生を待機中"
  },
  "musicBuffering": {
    "en": "BUFFERING IN SPOTIFY",
    "kk": "SPOTIFY-ДА БУФЕРЛЕНУДЕ",
    "ru": "БУФЕРИЗАЦИЯ В SPOTIFY",
    "zh": "Spotify 正在缓冲",
    "ja": "Spotifyでバッファリング中"
  },
  "musicPausedSpotify": {
    "en": "PAUSED IN SPOTIFY",
    "kk": "SPOTIFY-ДА ПАУЗАДА",
    "ru": "ПАУЗА В SPOTIFY",
    "zh": "Spotify 已暂停",
    "ja": "Spotifyで一時停止中"
  },
  "musicReady": {
    "en": "READY · PRESS PLAY",
    "kk": "ДАЙЫН · ОЙНАТУДЫ БАСЫҢЫЗ",
    "ru": "ГОТОВО · НАЖМИТЕ «ВОСПРОИЗВЕСТИ»",
    "zh": "就绪 · 请按播放",
    "ja": "準備完了 · 再生を押してください"
  },
  "spotifyPlaylistTitle": {
    "en": "Spotify playlist",
    "kk": "Spotify плейлисті",
    "ru": "Плейлист Spotify",
    "zh": "Spotify 歌单",
    "ja": "Spotifyプレイリスト"
  },
  "spotifyArtistTitle": {
    "en": "Spotify — {name}",
    "kk": "Spotify — {name}",
    "ru": "Spotify — {name}",
    "zh": "Spotify — {name}",
    "ja": "Spotify — {name}"
  },
  "artistPhotoCredit": {
    "en": "ARTIST PHOTO / DEEZER ↗",
    "kk": "ОРЫНДАУШЫ ФОТОСЫ / DEEZER ↗",
    "ru": "ФОТО ИСПОЛНИТЕЛЯ / DEEZER ↗",
    "zh": "艺人照片 / DEEZER ↗",
    "ja": "アーティスト写真 / DEEZER ↗"
  },
  "artistPhotoCreditShort": {
    "en": "PHOTO / DEEZER ↗",
    "kk": "ФОТО / DEEZER ↗",
    "ru": "ФОТО / DEEZER ↗",
    "zh": "照片 / DEEZER ↗",
    "ja": "写真 / DEEZER ↗"
  },
  "artistPhotoAlt": {
    "en": "{name} artist photograph",
    "kk": "{name} орындаушысының фотосы",
    "ru": "Фото исполнителя {name}",
    "zh": "{name} 艺人照片",
    "ja": "{name} のアーティスト写真"
  },
  "ariaHome": {
    "en": "Abilkaiyr Akzhigitov home",
    "kk": "Abilkaiyr Akzhigitov — басты бет",
    "ru": "Abilkaiyr Akzhigitov — главная",
    "zh": "Abilkaiyr Akzhigitov 首页",
    "ja": "Abilkaiyr Akzhigitov ホーム"
  },
  "ariaChoosePlaylist": {
    "en": "Choose a playlist",
    "kk": "Плейлистті таңдаңыз",
    "ru": "Выберите плейлист",
    "zh": "选择歌单",
    "ja": "プレイリストを選択"
  },
  "ariaWaveLtr": {
    "en": "Decorative left-to-right playback wave",
    "kk": "Солдан оңға қарай жылжитын сәндік ойнату толқыны",
    "ru": "Декоративная волна воспроизведения слева направо",
    "zh": "从左到右的装饰性播放波形",
    "ja": "左から右へ流れる装飾的な再生波形"
  },
  "ariaWaveTheme": {
    "en": "Decorative theme-specific playback wave",
    "kk": "Тақырыпқа сәйкес сәндік ойнату толқыны",
    "ru": "Декоративная волна воспроизведения в стиле выбранной темы",
    "zh": "与主题相匹配的装饰性播放波形",
    "ja": "テーマに合わせた装飾的な再生波形"
  },
  "ariaTerminalInput": {
    "en": "Enter a navigation command",
    "kk": "Навигация командасын енгізіңіз",
    "ru": "Введите команду навигации",
    "zh": "输入导航命令",
    "ja": "ナビゲーションコマンドを入力"
  },
  "ariaEvidenceViewer": {
    "en": "Evidence image viewer",
    "kk": "Дәлелдеме суреттерін қарау",
    "ru": "Просмотр изображений-доказательств",
    "zh": "证据图片查看器",
    "ja": "証拠画像ビューア"
  },
  "ariaIntro": {
    "en": "Portfolio introduction",
    "kk": "Портфолио таныстырылымы",
    "ru": "Вступление портфолио",
    "zh": "作品集介绍",
    "ja": "ポートフォリオのイントロ"
  },
  "ariaPortrait": {
    "en": "Portrait that changes to match the selected visual theme",
    "kk": "Таңдалған визуалды тақырыпқа сай өзгеретін портрет",
    "ru": "Портрет, меняющийся в зависимости от выбранной визуальной темы",
    "zh": "随所选视觉主题切换的人像",
    "ja": "選択したビジュアルテーマに合わせて変わるポートレート"
  },
  "ariaSpotifyArtist": {
    "en": "Spotify player for {name}",
    "kk": "Spotify ойнатқышы: {name}",
    "ru": "Плеер Spotify: {name}",
    "zh": "Spotify 播放器：{name}",
    "ja": "Spotifyプレーヤー：{name}"
  },
  "ariaSpotifyPlaylist": {
    "en": "Spotify playlist player",
    "kk": "Spotify плейлист ойнатқышы",
    "ru": "Плеер плейлиста Spotify",
    "zh": "Spotify 歌单播放器",
    "ja": "Spotifyプレイリストプレーヤー"
  },
  "termUnknown": {
    "en": "Unknown command. Type help for the safe command list.",
    "kk": "Белгісіз команда. Қауіпсіз командалар тізімі үшін help теріңіз.",
    "ru": "Неизвестная команда. Введите help, чтобы увидеть список безопасных команд.",
    "zh": "未知命令。输入 help 查看安全命令列表。",
    "ja": "不明なコマンドです。安全なコマンド一覧は help と入力してください。"
  },
  "termHelp": {
    "en": "AVAILABLE COMMANDS\nabout   - open the profile\nprojects - open selected work\nskills   - open skills matrix\neducation - open education record\ngames / music / anime / movies / books\nmap - open Galaxy Map\ncontact - open public email link\nclear - clear this terminal",
    "kk": "ҚОЛЖЕТІМДІ КОМАНДАЛАР\nabout   - профильді ашу\nprojects - таңдаулы жұмыстарды ашу\nskills   - дағдылар матрицасын ашу\neducation - білім туралы жазбаны ашу\ngames / music / anime / movies / books\nmap - Галактика картасын ашу\ncontact - ашық электрондық пошта сілтемесін ашу\nclear - терминалды тазалау",
    "ru": "ДОСТУПНЫЕ КОМАНДЫ\nabout   - открыть профиль\nprojects - открыть избранные работы\nskills   - открыть матрицу навыков\neducation - открыть запись об образовании\ngames / music / anime / movies / books\nmap - открыть Галактическую карту\ncontact - открыть публичную ссылку на email\nclear - очистить терминал",
    "zh": "可用命令\nabout   - 打开个人简介\nprojects - 打开精选作品\nskills   - 打开技能矩阵\neducation - 打开教育经历\ngames / music / anime / movies / books\nmap - 打开星系地图\ncontact - 打开公开邮箱链接\nclear - 清空终端",
    "ja": "利用可能なコマンド\nabout   - プロフィールを開く\nprojects - 選抜作品を開く\nskills   - スキルマトリクスを開く\neducation - 学歴を開く\ngames / music / anime / movies / books\nmap - ギャラクシーマップを開く\ncontact - 公開メールリンクを開く\nclear - ターミナルを消去"
  },
  "termOpenProfile": {
    "en": "Opening profile…",
    "kk": "профильді ашылуда…",
    "ru": "Открываю: профиль…",
    "zh": "正在打开个人简介…",
    "ja": "プロフィールを開いています…"
  },
  "termOpenProject": {
    "en": "Opening project case study…",
    "kk": "жоба кейсін ашылуда…",
    "ru": "Открываю: проект…",
    "zh": "正在打开项目案例…",
    "ja": "プロジェクト事例を開いています…"
  },
  "termOpenSkills": {
    "en": "Opening skills matrix…",
    "kk": "дағдылар матрицасын ашылуда…",
    "ru": "Открываю: матрицу навыков…",
    "zh": "正在打开技能矩阵…",
    "ja": "スキルマトリクスを開いています…"
  },
  "termOpenEducation": {
    "en": "Opening education record…",
    "kk": "білім туралы жазбаны ашылуда…",
    "ru": "Открываю: запись об образовании…",
    "zh": "正在打开教育经历…",
    "ja": "学歴を開いています…"
  },
  "termOpenGames": {
    "en": "Opening Games…",
    "kk": "Ойындар ашылуда…",
    "ru": "Открываю: Игры…",
    "zh": "正在打开游戏…",
    "ja": "ゲームを開いています…"
  },
  "termOpenMusic": {
    "en": "Opening Music…",
    "kk": "Музыка ашылуда…",
    "ru": "Открываю: Музыка…",
    "zh": "正在打开音乐…",
    "ja": "音楽を開いています…"
  },
  "termOpenAnime": {
    "en": "Opening Anime…",
    "kk": "Аниме ашылуда…",
    "ru": "Открываю: Аниме…",
    "zh": "正在打开动漫…",
    "ja": "アニメを開いています…"
  },
  "termOpenMovies": {
    "en": "Opening Movies & TV…",
    "kk": "Фильмдер мен сериалдар ашылуда…",
    "ru": "Открываю: Кино и сериалы…",
    "zh": "正在打开电影与剧集…",
    "ja": "映画・ドラマを開いています…"
  },
  "termOpenBooks": {
    "en": "Opening Books…",
    "kk": "Кітаптар ашылуда…",
    "ru": "Открываю: Книги…",
    "zh": "正在打开书籍…",
    "ja": "本を開いています…"
  },
  "termOpenMap": {
    "en": "Opening Galaxy Map…",
    "kk": "Галактика картасы ашылуда…",
    "ru": "Открываю: Карта сайта…",
    "zh": "正在打开星系地图…",
    "ja": "ギャラクシーマップを開いています…"
  },
  "termOpenEmail": {
    "en": "Opening email application…",
    "kk": "Электрондық пошта қосымшасы ашылуда…",
    "ru": "Открываю почтовое приложение…",
    "zh": "正在打开邮件应用…",
    "ja": "メールアプリを開いています…"
  }
};
  var forced = null;
  function detect() {
    try { var saved = window.localStorage.getItem('portfolio-language-v1'); if (LANGS.indexOf(saved) >= 0) return saved; } catch (e) { /* storage may be disabled */ }
    var l = (document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
    return LANGS.indexOf(l) >= 0 ? l : 'en';
  }
  window.PORTFOLIO_UI_EXTRA = STRINGS;
  window.PortfolioI18N = {
    lang: function () { return forced || detect(); },
    setLang: function (l) { if (LANGS.indexOf(l) >= 0) forced = l; },
    t: function (key, vars, lang) {
      var entry = STRINGS[key];
      if (!entry) return key;
      var value = entry[lang || forced || detect()] || entry.en;
      if (vars) Object.keys(vars).forEach(function (name) { value = value.split('{' + name + '}').join(vars[name]); });
      return value;
    }
  };
})();
