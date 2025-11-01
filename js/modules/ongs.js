export class OngManager {
    constructor() {
        this.ongs = this.loadFromStorage(); 
        if (this.ongs.length === 0) {
            this.ongs = [
                {
                    name: 'ONG Patas e Coração',
                    cnpj: '12.345.678/0001-90',
                    description: 'Resgate e adoção de cães e gatos abandonados.'
                },
                {
                    name: 'Amigos dos Animais',
                    cnpj: '98.765.432/0001-10',
                    description: 'Proteção e conscientização sobre direitos animais.'
                },
                {
                    name: 'Vida Selvagem Brasil',
                    cnpj: '11.222.333/0001-45',
                    description: 'Preservação de fauna nativa e combate ao tráfico.'
                }
            ];
            this.saveToStorage(); 
        }
    }

    addOng(ong) {
        this.ongs.push(ong);
        this.saveToStorage(); 
    }

    getOngs() {
        return this.ongs;
    }

    saveToStorage() {
        localStorage.setItem('ongs', JSON.stringify(this.ongs));
    }

    loadFromStorage() {
        const data = localStorage.getItem('ongs');
        return data ? JSON.parse(data) : [];
    }
}