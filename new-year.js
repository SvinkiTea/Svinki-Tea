/*
 * New Year decorations for Svinki Tea.
 * Switching themes deliberately reloads the page so the ordinary storefront
 * returns to its original layout and assets.
 */
(function () {
    'use strict';

    var STORAGE_KEY = 'svinki_theme';
    var THEME_CLASS = 'new-year-theme';
    var DEFAULT_LOGO = 'logo.png';
    var NEW_YEAR_LOGO = 'assets/new-year/logo-new-year.png';
    var root = document.documentElement;

    function readTheme() {
        var value;
        try {
            value = window.localStorage.getItem(STORAGE_KEY);
            if (value === 'classic' || value === 'new-year') return value;
        } catch (error) {
            // Continue with session storage when local storage is unavailable.
        }

        try {
            value = window.sessionStorage.getItem(STORAGE_KEY);
            if (value === 'classic' || value === 'new-year') return value;
        } catch (error) {
            // The default theme still works without storage.
        }

        return 'new-year';
    }

    function saveTheme(theme) {
        try {
            window.localStorage.setItem(STORAGE_KEY, theme);
        } catch (error) {
            try {
                window.sessionStorage.setItem(STORAGE_KEY, theme);
            } catch (sessionError) {
                // Reload still gives the visitor a chance to use the default theme.
            }
        }
    }

    function isNewYear() {
        return root.classList.contains(THEME_CLASS);
    }

    function updateLogos() {
        var newYear = isNewYear();
        var logos = document.querySelectorAll('.logo-mark');
        var source = newYear ? NEW_YEAR_LOGO : DEFAULT_LOGO;
        var alt = newYear ? 'Новогодний логотип Svinki Tea' : 'Логотип Svinki Tea';

        for (var index = 0; index < logos.length; index += 1) {
            logos[index].src = source;
            logos[index].alt = alt;
        }

        var favicon = document.querySelector('link[rel="icon"]');
        if (favicon) favicon.href = source;
    }

    function updateToggle() {
        var toggle = document.getElementById('theme-toggle');
        if (!toggle) return;

        var newYear = isNewYear();
        toggle.textContent = newYear ? '☕' : '🎄';
        toggle.setAttribute('aria-pressed', String(newYear));
        toggle.setAttribute('aria-label', newYear ? 'Перейти к обычной теме' : 'Включить новогоднюю тему');
        toggle.title = newYear ? 'Вернуть обычную тему' : 'Включить новогоднюю тему';
    }

    function applyTheme(theme) {
        root.classList.toggle(THEME_CLASS, theme === 'new-year');
        updateLogos();
        updateToggle();
    }

    function removeElement(element) {
        if (element && element.parentNode) element.parentNode.removeChild(element);
    }

    function removeDecorations() {
        removeElement(document.getElementById('new-year-snow'));
        var header = document.querySelector('header');
        if (header) removeElement(header.querySelector('.new-year-lanterns'));
    }

    function createSnow() {
        if (!isNewYear() || !document.body) return;
        removeElement(document.getElementById('new-year-snow'));

        var snow = document.createElement('div');
        snow.id = 'new-year-snow';
        snow.className = 'new-year-snow';
        snow.setAttribute('aria-hidden', 'true');

        var viewportWidth = window.innerWidth || 1200;
        var count = viewportWidth < 680 ? 28 : 40;
        for (var index = 0; index < count; index += 1) {
            var flake = document.createElement('span');
            flake.className = 'new-year-snowflake';
            flake.textContent = '❄';
            flake.style.left = (Math.random() * 100).toFixed(2) + '%';
            flake.style.setProperty('--flake-top', (5 + Math.random() * 90).toFixed(2) + '%');
            flake.style.setProperty('--flake-size', (9 + Math.random() * 7).toFixed(1) + 'px');
            flake.style.setProperty('--flake-duration', (8 + Math.random() * 8).toFixed(2) + 's');
            flake.style.setProperty('--flake-delay', (-Math.random() * 16).toFixed(2) + 's');
            flake.style.setProperty('--flake-drift', (Math.random() * 70 - 35).toFixed(1) + 'px');
            flake.style.setProperty('--flake-opacity', (0.65 + Math.random() * 0.30).toFixed(2));
            snow.appendChild(flake);
        }

        document.body.appendChild(snow);
    }

    function createLanterns() {
        if (!isNewYear()) return;
        var header = document.querySelector('header');
        if (!header) return;
        removeElement(header.querySelector('.new-year-lanterns'));

        var decorations = document.createElement('div');
        decorations.className = 'new-year-lanterns';
        decorations.setAttribute('aria-hidden', 'true');
        var positions = [4, 25, 50, 75, 96];

        for (var index = 0; index < positions.length; index += 1) {
            var lantern = document.createElement('span');
            lantern.className = 'new-year-lantern';
            lantern.style.left = positions[index] + '%';
            lantern.style.setProperty('--lantern-delay', (-index * 0.7) + 's');

            var cord = document.createElement('span');
            cord.className = 'new-year-lantern-cord';
            var body = document.createElement('span');
            body.className = 'new-year-lantern-body';
            body.textContent = '福';
            var tassel = document.createElement('span');
            tassel.className = 'new-year-lantern-tassel';

            lantern.appendChild(cord);
            lantern.appendChild(body);
            lantern.appendChild(tassel);
            decorations.appendChild(lantern);
        }

        header.appendChild(decorations);
    }

    function initialize() {
        var toggle = document.getElementById('theme-toggle');
        if (toggle && !toggle.getAttribute('data-theme-ready')) {
            toggle.addEventListener('click', function () {
                var nextTheme = isNewYear() ? 'classic' : 'new-year';
                saveTheme(nextTheme);
                window.location.reload();
            });
            toggle.setAttribute('data-theme-ready', 'true');
        }

        applyTheme(readTheme());
        if (isNewYear()) {
            createSnow();
            createLanterns();
        } else {
            removeDecorations();
        }
    }

    // Apply the saved class before the body is painted to avoid a theme flash.
    applyTheme(readTheme());

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }
})();
