(function () {
  var ZH = 'zh-CN';
  var EN = 'en';
  var ARROW_ICON = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>';

  var messages = {};
  messages[ZH] = {
    page_title: 'TinyPlay — 闲置 PC，接管电视',
    meta_description: 'TinyPlay：让闲置 Windows PC 或 Mac 接上电视，用手机浏览器控制 Emby、Jellyfin、Plex、NAS 文件、IPTV 与在线视频。另有 Apple TV 与 iOS 原生版。',
    og_title: 'TinyPlay — 闲置 PC，接管电视',
    og_description: '手机遥控，电脑接电视播放。支持 Emby、Jellyfin、Plex、NAS 文件与 IPTV，另有 Apple TV / iOS 原生版。',
    nav_why: '为什么',
    nav_features: '功能',
    nav_apple: 'Apple TV / iOS',
    nav_guide: '使用指南',
    guide_path: 'guide/',
    nav_download: '下载<span class="nav-platform">桌面版</span>',

    hero_kicker: 'Windows & macOS 开源客厅播放器',
    hero_title: '让闲置电脑，<br>接管<em>客厅电视</em>',
    hero_lead: '把 Windows 小主机或 Mac mini 接上电视。手机扫码就能选片、拖进度、切字幕、调倍速——不用装手机 App，也不用再摸无线键鼠。',
    btn_download_app: '<span>下载 macOS / Windows</span><span class="btn-meta">免费</span>' + ARROW_ICON,
    btn_view_apple: 'Apple TV / iOS 版',
    btn_read_guide: '使用指南',
    spec_platforms_label: '运行环境',
    spec_platforms_value: 'Windows 10+ · macOS 13+ · 手机浏览器即开即用',
    spec_sources_label: '支持内容',
    spec_sources_value: 'Emby / Jellyfin / Plex · 本地 / SMB / WebDAV / NFS · IPTV · DLNA · B站 / 爱 / 优 / 腾',
    hero_image_alt: '手机控制连接电视的电脑播放内容',
    hero_caption: '电脑经 HDMI 输出至电视，同一局域网内手机扫码即控',

    why_title: '客厅不该在自由和顺手之间二选一',
    why_lead: '用电脑接电视的短板从来不是性能或格式，而是沙发上的交互。',
    why1_title: '电视盒子省心，但边界很死',
    why1_body: '想接 NAS、自建媒体库、自定义直播源或电脑端软件时，封闭系统往往会多出一层又一层限制。',
    why2_title: '小主机自由，但不适合键鼠操作',
    why2_body: '电脑接电视几乎什么都能放，只是桌面系统原本就不是为躺在沙发上找片、搜索和拖进度设计的。',
    why3_title: 'TinyPlay 补上中间这一环',
    why3_body: '小主机继续负责内容、解码与格式兼容；手机浏览器直接提供现代、顺手的选片与遥控界面。',

    feature_content_kicker: '手机浏览器界面',
    feature_content_title: '选片、直播与遥控，都在同一个页面',
    feature_content_desc: '接入 Emby、Jellyfin、Plex、NAS 文件夹或 M3U 直播源。选中想看的片子，手机直接切到遥控器。',
    content_tabs_label: '选择界面预览',
    content_showcase_label: 'TinyPlay 手机界面预览',
    content_tab_library: '媒体库',
    content_tab_library_desc: '海报墙、继续观看、全局搜索与剧集选集',
    content_tab_iptv: 'IPTV 直播',
    content_tab_iptv_desc: '导入 M3U / M3U8 频道列表与 EPG 节目单',
    content_tab_remote: '遥控器',
    content_tab_remote_desc: '拖拽进度、切音轨与字幕、调倍速与画面比例',
    library_image_alt: 'TinyPlay 手机媒体库界面',
    iptv_image_alt: 'TinyPlay 手机上的 IPTV 频道界面',
    remote_image_alt: 'TinyPlay 手机遥控器界面',

    feature_web_kicker: '桌面端专属能力',
    feature_web_title: '手机控制电脑上的在线视频',
    feature_web_desc: '用手机遥控电脑浏览器里的视频网站：编号选片、全屏、播放暂停、调音量和倍速，沙发上不用再起身摸鼠标。',
    feature_web_note: '* 仍需在电脑端登录账号；能看什么、能不能跳广告，取决于平台和你的会员。',
    online_video_image_alt: '手机控制电脑端在线视频播放',

    feature_dlna_kicker: '局域网投屏',
    feature_dlna_title: '内置 DLNA 接收器',
    feature_dlna_desc: '让接在电视上的电脑直接出现在手机视频 App 的投屏设备列表里。习惯用原 App 找片？直接投过来，照样由 mpv 接管播放。',
    dlna_image_alt: '手机选择 TinyPlay 作为 DLNA 接收器',

    flow_title: '三步，把 HDMI 用起来',
    flow1_title: '安装并运行',
    flow1_body: '在接电视的 Windows 小主机或 Mac 上启动 TinyPlay，内置 mpv 开箱即用。',
    flow2_title: '接入内容源',
    flow2_body: '添加 Emby / Jellyfin / Plex，或直接通过目录选择器浏览本地与 NAS 共享文件夹。',
    flow3_title: '扫码开播',
    flow3_body: '手机扫描桌面二维码即可配对，选片、播放、切字幕，安心坐回沙发。',

    apple_kicker: 'Apple 生态原生版',
    apple_title: '也在 Apple TV、iPhone 与 iPad 上',
    apple_cta_btn: '<span>获取 Apple TV / iOS 版</span>' + ARROW_ICON,
    apple_tv_title: 'Apple TV',
    apple_tv_body: '独立原生客厅播放器。兼容片源优先走 Apple 系统原生播放路径，照顾杜比视界等显示能力，同样支持手机扫码遥控。核心播放与遥控免费，仅非 1× 倍速为一次性买断，无订阅。',
    apple_ios_title: 'iPhone & iPad',
    apple_ios_tag: '已上线 App Store',
    apple_ios_body: '既是随身原生播放器——直连 Emby、Jellyfin、Plex、SMB / WebDAV 与系统「文件」，支持画中画；也能作为电脑版与 Apple TV 版的原生遥控器，支持锁屏与灵动岛实时活动。',
    apple_footnote: '同一 App Store 应用（TinyPlay - 视频播放器），一次获取即可在 Apple TV、iPhone 与 iPad 上使用。',

    download_title: '让那台小主机，<br>今晚就接管电视。',
    download_sub: '免费开源 · Windows 10+ / macOS 13+ · 手机无需安装 App',
    footer_tagline: '把闲置小主机变成客厅播放器',
    footer_license: 'GPL-3.0',

    apple_modal_title: 'TinyPlay - 视频播放器',
    apple_modal_subtitle: 'Apple TV · iPhone · iPad',
    apple_modal_body: '同一个 App Store 应用，同时支持 Apple TV 客厅播放，以及 iPhone / iPad 本机播放与原生遥控（支持锁屏与灵动岛实时活动）。',
    apple_modal_steps_title: '如何获取',
    apple_modal_step1: '在 iPhone、iPad 或 Apple TV 上打开 App Store',
    apple_modal_step2: '搜索 <kbd>TinyPlay - 视频播放器</kbd>（或英文名 <kbd>TinyPlay - Video Player</kbd>）',
    apple_modal_step3: '免费下载核心功能，按需在应用内一次性解锁非 1× 倍速',
    apple_modal_region_body: '暂未在中国大陆区 App Store 上架，可切换至其他区 Apple ID 后搜索安装。',
    apple_modal_open_store: '<span>打开 App Store</span>' + ARROW_ICON,
    apple_modal_close: '知道了',
    apple_modal_close_aria: '关闭',
  };

  messages[EN] = {
    page_title: 'TinyPlay — Turn an idle PC into a living-room player',
    meta_description: 'TinyPlay turns a spare Windows PC or Mac connected to your TV into a phone-controlled player for Emby, Jellyfin, Plex, NAS folders, IPTV, and online video. Also available natively on Apple TV and iOS.',
    og_title: 'TinyPlay — Turn an idle PC into a living-room player',
    og_description: 'Control the computer connected to your TV from your phone browser. Works with Emby, Jellyfin, Plex, NAS folders, and IPTV — plus native apps for Apple TV and iOS.',
    nav_why: 'Why',
    nav_features: 'Features',
    nav_apple: 'Apple TV / iOS',
    nav_guide: 'Guide',
    guide_path: 'guide/en/',
    nav_download: 'Download',

    hero_kicker: 'Open-source living-room player for Windows & macOS',
    hero_title: 'Turn an idle PC into a<br><em>living-room player</em>',
    hero_lead: 'Plug a spare Windows mini PC or Mac mini into your TV. Scan a QR code on your phone to browse, seek, switch subtitles, and change playback speed — no phone app, no couch keyboard.',
    btn_download_app: '<span>Download macOS / Windows</span><span class="btn-meta">Free</span>' + ARROW_ICON,
    btn_view_apple: 'Apple TV / iOS',
    btn_read_guide: 'Getting started',
    spec_platforms_label: 'Platforms',
    spec_platforms_value: 'Windows 10+ · macOS 13+ · Runs in your phone browser',
    spec_sources_label: 'Sources',
    spec_sources_value: 'Emby / Jellyfin / Plex · Local / SMB / WebDAV / NFS · IPTV · DLNA · YouTube / Netflix',
    hero_image_alt: 'A phone controlling content played by a computer connected to a TV',
    hero_caption: 'HDMI from your computer to the TV — controlled over your local Wi-Fi from any phone browser',

    why_title: 'You should not have to choose between freedom and ease',
    why_lead: 'The problem with a PC behind the TV was never playback power — it was couch ergonomics.',
    why1_title: 'TV boxes are easy, until you hit a wall',
    why1_body: 'As soon as you want NAS folders, self-hosted libraries, your own IPTV playlist, or desktop software, locked-down boxes get in the way.',
    why2_title: 'Mini PCs are flexible, not couch-friendly',
    why2_body: 'A computer connected to the TV can play almost anything, but desktop UI was never meant for searching and scrubbing from the sofa.',
    why3_title: 'TinyPlay fills the gap',
    why3_body: 'Your mini PC keeps handling playback and format compatibility. Your phone browser gives you a fast, modern remote.',

    feature_content_kicker: 'Phone browser interface',
    feature_content_title: 'Library, live TV, and remote in one place',
    feature_content_desc: 'Connect Emby, Jellyfin, Plex, NAS folders, or an M3U playlist. Pick something to watch and your phone turns straight into the remote.',
    content_tabs_label: 'Choose an interface preview',
    content_showcase_label: 'TinyPlay phone interface preview',
    content_tab_library: 'Library',
    content_tab_library_desc: 'Poster wall, continue watching, global search, and episode picker',
    content_tab_iptv: 'IPTV live TV',
    content_tab_iptv_desc: 'M3U / M3U8 channel playlists with optional XMLTV program guides',
    content_tab_remote: 'Remote',
    content_tab_remote_desc: 'Scrub playback, switch audio & subtitles, adjust speed and aspect ratio',
    library_image_alt: 'TinyPlay phone media-library interface',
    iptv_image_alt: 'TinyPlay IPTV channel interface on a phone',
    remote_image_alt: 'TinyPlay phone remote interface',

    feature_web_kicker: 'Desktop exclusive',
    feature_web_title: 'Control online video from the couch',
    feature_web_desc: 'Navigate video websites running on your computer from your phone: pick thumbnails by hint code, toggle fullscreen, adjust volume, and change playback speed without reaching for a mouse.',
    feature_web_note: '* You still sign in on the computer. What you can watch and whether ads can be skipped depend on the platform and your subscription.',
    online_video_image_alt: 'A phone controlling online video on a computer',

    feature_dlna_kicker: 'LAN casting',
    feature_dlna_title: 'Built-in DLNA receiver',
    feature_dlna_desc: 'Make the computer connected to your TV show up in the cast menu of DLNA-capable apps on your network. Cast straight from apps you already use while mpv handles playback.',
    dlna_image_alt: 'A phone selecting TinyPlay as a DLNA receiver',

    flow_title: 'Three steps to put that HDMI port to work',
    flow1_title: 'Install and launch',
    flow1_body: 'Run TinyPlay on the Windows mini PC or Mac plugged into your TV — mpv is bundled.',
    flow2_title: 'Add your sources',
    flow2_body: 'Connect Emby, Jellyfin, or Plex, or browse local drives and NAS shares with the folder picker.',
    flow3_title: 'Scan and play',
    flow3_body: 'Scan the QR code from your phone to pair, pick a show, and sit back down.',

    apple_kicker: 'Native Apple apps',
    apple_title: 'Also on Apple TV, iPhone & iPad',
    apple_cta_btn: '<span>Get Apple TV / iOS</span>' + ARROW_ICON,
    apple_tv_title: 'Apple TV',
    apple_tv_body: 'A standalone living-room player that keeps compatible video on Apple’s native playback path to prioritize Dolby Vision, with the same phone remote. Core player and remote are free; only playback speed beyond 1× is an optional one-time unlock — no subscription.',
    apple_ios_title: 'iPhone & iPad',
    apple_ios_tag: 'Available on the App Store',
    apple_ios_body: 'Both a native local player — connecting Emby, Jellyfin, Plex, SMB / WebDAV, and Files with Picture in Picture — and a native remote with Lock Screen & Dynamic Island Live Activities for your desktop or Apple TV.',
    apple_footnote: 'One universal App Store download (TinyPlay - Video Player) works across Apple TV, iPhone, and iPad.',

    download_title: 'Let that mini PC<br>take over the TV tonight.',
    download_sub: 'Free & open source · Windows 10+ / macOS 13+ · No phone app required',
    footer_tagline: 'Turn the little box into the big screen.',
    footer_license: 'GPL-3.0',

    apple_modal_title: 'TinyPlay - Video Player',
    apple_modal_subtitle: 'Apple TV · iPhone · iPad',
    apple_modal_body: 'One App Store app for native Apple TV playback, plus native iPhone & iPad playback and remote control with Lock Screen & Dynamic Island Live Activities.',
    apple_modal_steps_title: 'How to get it',
    apple_modal_step1: 'Open the App Store on your iPhone, iPad, or Apple TV',
    apple_modal_step2: 'Search for <kbd>TinyPlay - Video Player</kbd> or use the link below',
    apple_modal_step3: 'Download free; unlock playback speed beyond 1× with an optional one-time purchase',
    apple_modal_region_body: 'Not yet available in mainland China. Switch to another region Apple ID, then search and install.',
    apple_modal_open_store: '<span>Open App Store</span>' + ARROW_ICON,
    apple_modal_close: 'Done',
    apple_modal_close_aria: 'Close',
  };

  var STORAGE_KEY = 'tinyplay_site_lang';
  var APPLE_STORE_URL = 'https://apps.apple.com/app/id6788041703';

  function languageFromURL() {
    var value = null;
    try { value = new URLSearchParams(window.location.search).get('lang'); } catch (e) {}
    if (!value) return null;
    value = value.toLowerCase();
    if (value === 'en' || value === 'en-us') return EN;
    if (value === 'zh' || value === 'zh-cn') return ZH;
    return null;
  }

  function detectLang() {
    var requested = languageFromURL();
    if (requested) return requested;
    var stored = null;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (stored === ZH || stored === EN) return stored;
    var nav = (navigator.language || navigator.userLanguage || '').toLowerCase();
    return nav.indexOf('zh') === 0 ? ZH : EN;
  }

  function applyLang(lang) {
    document.documentElement.lang = lang;
    var dict = messages[lang] || messages[EN];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] == null) return;
      if (el.hasAttribute('data-i18n-attr')) {
        el.setAttribute(el.getAttribute('data-i18n-attr'), dict[key]);
      } else {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (dict[key] != null) el.innerHTML = dict[key];
    });
    document.querySelectorAll('#lang-toggle .lang-opt').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-lang') === lang);
    });
    document.querySelectorAll('[data-lang-only]').forEach(function (el) {
      el.classList.toggle('hidden', el.getAttribute('data-lang-only') !== lang);
    });
  }

  function toggleSiteLang() {
    var current = document.documentElement.lang === ZH ? ZH : EN;
    var next = current === ZH ? EN : ZH;
    try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
    applyLang(next);
  }
  window.toggleSiteLang = toggleSiteLang;

  /* ---- Apple TV / iOS Modal ---- */
  var lastFocusedElement = null;

  function modalFocusables() {
    var card = document.querySelector('#apple-modal-backdrop .apple-modal');
    if (!card) return [];
    return Array.prototype.slice.call(
      card.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      if (el.hasAttribute('disabled') || el.getAttribute('aria-hidden') === 'true') return false;
      return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
    });
  }

  function openAppleModal(event) {
    if (event) event.preventDefault();
    lastFocusedElement = document.activeElement;
    document.body.classList.add('modal-open');
    var backdrop = document.getElementById('apple-modal-backdrop');
    if (backdrop) backdrop.classList.remove('hidden');
    var store = document.getElementById('apple-modal-store');
    if (store) store.setAttribute('href', APPLE_STORE_URL);
    var focusables = modalFocusables();
    var preferred = document.getElementById('apple-modal-close') || focusables[0];
    if (preferred && typeof preferred.focus === 'function') preferred.focus();
  }
  window.openAppleModal = openAppleModal;

  function closeAppleModal() {
    var backdrop = document.getElementById('apple-modal-backdrop');
    if (backdrop) backdrop.classList.add('hidden');
    document.body.classList.remove('modal-open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') lastFocusedElement.focus();
    lastFocusedElement = null;
  }
  window.closeAppleModal = closeAppleModal;

  function onAppleBackdropClick(event) {
    if (event.target.id === 'apple-modal-backdrop') closeAppleModal();
  }
  window.onAppleBackdropClick = onAppleBackdropClick;

  document.addEventListener('keydown', function (event) {
    var backdrop = document.getElementById('apple-modal-backdrop');
    if (!backdrop || backdrop.classList.contains('hidden')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeAppleModal();
      return;
    }
    if (event.key !== 'Tab') return;
    var focusables = modalFocusables();
    if (!focusables.length) {
      event.preventDefault();
      return;
    }
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    var active = document.activeElement;
    if (event.shiftKey) {
      if (active === first || !backdrop.contains(active)) {
        event.preventDefault();
        last.focus();
      }
      return;
    }
    if (active === last || !backdrop.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  });

  /* ---- Interactive Screen Deck (Click Tabs or Side Phones — No Scroll Hijack) ---- */
  document.addEventListener('DOMContentLoaded', function () {
    applyLang(detectLang());
    document.querySelectorAll('.feature--screens').forEach(function (section) {
      var deck = section.querySelector('.screen-deck');
      var tabs = section.querySelectorAll('[data-content-screen]');
      var cards = section.querySelectorAll('[data-screen-card]');
      if (!deck) return;

      function setActiveScreen(screen) {
        deck.setAttribute('data-active-screen', screen);
        tabs.forEach(function (tab) {
          tab.setAttribute('aria-selected', tab.getAttribute('data-content-screen') === screen ? 'true' : 'false');
        });
      }

      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          setActiveScreen(tab.getAttribute('data-content-screen'));
        });
      });

      cards.forEach(function (card) {
        card.addEventListener('click', function () {
          setActiveScreen(card.getAttribute('data-screen-card'));
        });
      });
    });
  });
})();
