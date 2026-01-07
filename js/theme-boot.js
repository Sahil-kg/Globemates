(function applySavedThemeEarly() {
    try {
        var theme = localStorage.getItem('theme');
        var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        var isDark = theme ? theme === 'dark' : prefersDark;
        var root = document.documentElement;
        if (isDark) root.classList.add('dark'); else root.classList.remove('dark');
    } catch (e) {}
})();


