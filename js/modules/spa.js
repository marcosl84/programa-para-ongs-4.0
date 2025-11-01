export class SPA {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.routes = {};
        this.onRenderCallback = null; // Callback para pós-render
        this.init();
    }

    addRoute(path, content) {
        this.routes[path] = content;
    }

    setOnRenderCallback(callback) {
        this.onRenderCallback = callback;
    }

    init() {
        window.addEventListener('hashchange', () => this.render());
        this.render();
    }

    render() {
        const hash = window.location.hash.slice(1) || 'index';
        const content = this.routes[hash] || '<h1>Página não encontrada</h1>';
        this.container.innerHTML = content;
        if (this.onRenderCallback) {
            this.onRenderCallback(hash); // Chama callback após render
            document.body.className = 'page-' + hash;
        }
    }
}