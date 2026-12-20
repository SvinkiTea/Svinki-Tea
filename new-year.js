/*
 * Optional New Year theme for Svinki Tea.
 * To remove the theme completely, delete this file, new-year.css,
 * assets/new-year/ and the single <script src="new-year.js"></script>
 * tag in index.html. The regular storefront does not depend on them.
 */
(function () {
    'use strict';

    var STORAGE_KEY = 'svinki_theme';
    var THEME_CLASS = 'new-year-theme';
    var DEFAULT_LOGO = 'logo.png';
    var NEW_YEAR_LOGO = 'assets/new-year/logo-new-year.png';
    var root = document.documentElement;

    function readTheme() {
        try {
            return localStorage.getItem(STORAGE_KEY) === 'classic' ? 'classic' : 'new-year';
        } catch (error) {
            return 'new-year';
        }
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (error) {
            // The selected theme still works for this page view.
        }
    }

    function ensureStyles() {
        if (document.querySelector('link[data-new-year-styles]')) return;

        var link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'new-year.css';
        link.setAttribute('data-new-year-styles', 'true');
        document.head.appendChild(link);
    }

    function updateUI() {
        var isNewYear = root.classList.contains(THEME_CLASS);
        var toggle = document.getElementById('theme-toggle');

        if (toggle) {
            toggle.textContent = isNewYear ? '☀️ Обычная тема' : '🎄 Новогодняя тема';
            toggle.setAttribute('aria-pressed', String(isNewYear));
            toggle.setAttribute('aria-label', isNewYear ? 'Переключить на обычную тему' : 'Включить новогоднюю тему');
            toggle.title = isNewYear ? 'Вернуть обычную тему' : 'Включить новогоднюю тему';
        }

        var logos = document.querySelectorAll('.logo-mark');
        for (var index = 0; index < logos.length; index += 1) {
            logos[index].src = isNewYear ? NEW_YEAR_LOGO : DEFAULT_LOGO;
            logos[index].alt = isNewYear ? 'Новогодний логотип Svinki Tea' : 'Логотип Svinki Tea';
        }

        var favicon = document.querySelector('link[rel="icon"]');
        if (favicon) favicon.href = isNewYear ? NEW_YEAR_LOGO : DEFAULT_LOGO;
    }

    function applyTheme(theme, persist) {
        var isNewYear = theme !== 'classic';
        root.classList.toggle(THEME_CLASS, isNewYear);
        ensureStyles();
        updateUI();
        if (persist) saveTheme(isNewYear ? 'new-year' : 'classic');
    }

    function createToggle() {
        if (document.getElementById('theme-toggle')) return;

        var navigation = document.querySelector('.main-nav');
        if (!navigation) return;

        var toggle = document.createElement('button');
        toggle.id = 'theme-toggle';
        toggle.className = 'theme-toggle';
        toggle.type = 'button';
        toggle.addEventListener('click', function () {
            var nextTheme = root.classList.contains(THEME_CLASS) ? 'classic' : 'new-year';
            applyTheme(nextTheme, true);
        });
        navigation.appendChild(toggle);
    }

    function initialize() {
        createToggle();
        updateUI();
    }

    // This script is loaded in the head so the default theme is applied early.
    applyTheme(readTheme(), false);

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }
})();
