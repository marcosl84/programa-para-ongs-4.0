import { FieldFormatter } from './formatters.js';

export class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.errors = {};
        this.formatter = new FieldFormatter();
        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.validate();
            if (Object.keys(this.errors).length === 0) {
                const nome = this.form.querySelector('#nome')?.value;
                if (nome) {
                    localStorage.setItem('nomeUsuario', nome);
                }
                alert('Formulário enviado com sucesso!');
                this.form.reset();
                const successMsg = document.getElementById('mensagem-sucesso');
                if (successMsg) successMsg.style.display = 'block';
            } else {
                this.showErrors();
            }
        });
        this.formatter.applyFormatting(this.form);
    }

    validate() {
        this.errors = {};
        const nome = this.form.querySelector('#nome')?.value;
        const email = this.form.querySelector('#email')?.value;
        const cpf = this.form.querySelector('#cpf')?.value;
        const telefone = this.form.querySelector('#telefone')?.value;
        const dataNascimento = this.form.querySelector('#dataNascimento')?.value;
        const endereco = this.form.querySelector('#endereco')?.value;
        const cep = this.form.querySelector('#cep')?.value;
        const cidade = this.form.querySelector('#cidade')?.value;
        const estado = this.form.querySelector('#estado')?.value;

        // Validações para usuários
        if (nome !== undefined) {
            if (!nome || nome.length < 3) this.errors.nome = 'Nome deve ter pelo menos 3 caracteres.';
        }
        if (email !== undefined) {
            if (!email || !/\S+@\S+\.\S+/.test(email)) this.errors.email = 'Email inválido.';
        }
        if (cpf !== undefined) {
            if (!cpf || !/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf)) this.errors.cpf = 'CPF inválido (formato: 000.000.000-00).';
        }
        if (telefone !== undefined) {
            if (!telefone) this.errors.telefone = 'Telefone obrigatório.';
        }
        if (dataNascimento !== undefined) {
            if (!dataNascimento || new Date(dataNascimento) > new Date()) this.errors.dataNascimento = 'Data de nascimento inválida.';
        }
        if (endereco !== undefined) {
            if (!endereco) this.errors.endereco = 'Endereço obrigatório.';
        }
        if (cep !== undefined) {
            if (!cep || !/\d{5}-\d{3}/.test(cep)) this.errors.cep = 'CEP inválido (formato: 00000-000).';
        }
        if (cidade !== undefined) {
            if (!cidade) this.errors.cidade = 'Cidade obrigatória.';
        }
        if (estado !== undefined) {
            if (!estado) this.errors.estado = 'Estado obrigatório.';
        }

        // Validações para ONGs
        const ongName = this.form.querySelector('#name')?.value;
        const ongCnpj = this.form.querySelector('#cnpj')?.value;
        const ongDescription = this.form.querySelector('#description')?.value;

        if (ongName !== undefined) {
            if (!ongName || ongName.length < 3) this.errors.name = 'Nome da ONG deve ter pelo menos 3 caracteres.';
        }
        if (ongCnpj !== undefined) {
            if (!ongCnpj || !/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/.test(ongCnpj)) this.errors.cnpj = 'CNPJ inválido (formato: 00.000.000/0000-00).';
        }
        if (ongDescription !== undefined) {
            if (!ongDescription) this.errors.description = 'Descrição obrigatória.';
        }
    }

    showErrors() {
        this.form.querySelectorAll('.error').forEach(el => el.remove());
        Object.keys(this.errors).forEach(field => {
            const input = this.form.querySelector(`#${field}`);
            if (input) {
                const errorEl = document.createElement('div');
                errorEl.className = 'error';
                errorEl.textContent = this.errors[field];
                input.parentNode.insertBefore(errorEl, input.nextSibling);
            }
        });
    }
}