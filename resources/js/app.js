import './bootstrap';
import Alpine from 'alpinejs';

window.Alpine = Alpine;

Alpine.store('theme', {
    dark: false,

    init() {
        const theme = localStorage.getItem('theme');

        this.dark = 
            theme === 'dark' ||
            (!theme & window.matchMedia('(prefers-color-scheme: dark)').matches);
        
        this.apply();
    },

    apply() {
        this.dark = !this.dark;
        localStorage.setItem('theme', this.dark ? 'dark' : 'light');
        this.apply();
    },

    appy() {
        document.documentElement.classList.toggle('dark', this.dark);
    }
})();

Alpine.start();