import { SPA } from './modules/spa.js';
import { TemplateEngine } from './modules/templates.js';
import { FormValidator } from './modules/validation.js';
import { OngManager } from './modules/ongs.js';

try {
    const spa = new SPA('app');
    const templateEngine = new TemplateEngine();
    const ongManager = new OngManager();

    const pageData = {
        titulo: 'ONG Animal',
        subtitulo: 'Missão, Visão e Valores',
        missao: 'Nossa missão é resgatar, proteger e encontrar lares amorosos para animais abandonados. Visão: um mundo onde todos os animais sejam respeitados. Valores: compaixão, ética e transparência.',
        historico: 'Fundada em 2020, nossa ONG já resgatou mais de 500 animais.',
        equipe: 'Nossa equipe é formada por veterinários, cuidadores e voluntários apaixonados.',
        relatorios: 'Acesse nossos relatórios anuais.',
        contato: 'Endereço: Rua Esperança, 123 - Cidade dos Animais. E-mail: contato@onganimal.org.br. Telefone: (11) 92345-7890.',
        projetosGestao: 'Cadastro detalhado de projetos com indicadores de impacto.',
        projetosGaleria: 'Veja nossas atividades em ação.',
        voluntariado: 'Descubra oportunidades e cadastre-se.',
        doacoes: 'Realize doações on-line.'
    };

    spa.addRoute('index', templateEngine.render(`
        <div class="container">
            <header>
                <h1>{{titulo}}</h1>
            </header>
            <main>
                <section class="content-hero">
                    <h2>{{subtitulo}}</h2>
                    <p>{{missao}}</p>
                    <img src="https://images.pexels.com/photos/3628100/pexels-photo-3628100.jpeg" alt="Cachorro resgatado" class="img-responsive" loading="lazy">
                </section>
                <section>
                    <h2>Histórico e Conquistas</h2>
                    <p>{{historico}}</p>
                    <img src="https://images.pexels.com/photos/1904103/pexels-photo-1904103.jpeg" alt="Resgate de animais" class="img-responsive" loading="lazy">
                </section>
                <section>
                    <h2>Equipe e Estrutura</h2>
                    <p>{{equipe}}</p>
                    <img src="https://images.pexels.com/photos/7469215/pexels-photo-7469215.jpeg" alt="Equipe cuidando de animais" class="img-responsive" loading="lazy">
                </section>
                <section>
                    <h2>Relatórios de Transparência</h2>
                    <p>{{relatorios}}</p>
                    <img src="https://images.pexels.com/photos/5716001/pexels-photo-5716001.jpeg" alt="Relatórios" class="img-responsive" loading="lazy">
                </section>
                <section>
                    <h2>Informações de Contato</h2>
                    <p>{{contato}}</p>
                </section>
            </main>
            <footer>
                <p>&copy; 2025 {{titulo}}. Todos os direitos reservados.</p>
            </footer>
        </div>
    `, pageData));

    spa.addRoute('cadastro', templateEngine.render(`
        <div class="container">
            <header>
                <h1>Cadastro</h1>
            </header>
            <main>
                <section>
                    <h2>Formulário de Cadastro</h2>
                    <p>Preencha para se cadastrar como voluntário ou doador.</p>
                    <form id="cadastroForm">
                        <fieldset>
                            <legend>Dados Pessoais</legend>
                            <label for="nome">Nome Completo:</label>
                            <input type="text" id="nome" name="nome" required minlength="3">
                            <label for="email">E-mail:</label>
                            <input type="email" id="email" name="email" required>
                            <label for="cpf">CPF:</label>
                            <input type="text" id="cpf" name="cpf" required>
                            <label for="telefone">Telefone:</label>
                            <input type="text" id="telefone" name="telefone" required>
                            <label for="dataNascimento">Data de Nascimento:</label>
                            <input type="date" id="dataNascimento" name="dataNascimento" required>
                        </fieldset>
                        <fieldset>
                            <legend>Endereço</legend>
                            <label for="endereco">Endereço:</label>
                            <input type="text" id="endereco" name="endereco" required>
                            <label for="cep">CEP:</label>
                            <input type="text" id="cep" name="cep" pattern="\\d{5}-?\\d{3}" placeholder="00000-000" required>
                            <label for="cidade">Cidade:</label>
                            <input type="text" id="cidade" name="cidade" required>
                            <label for="estado">Estado:</label>
                            <select id="estado" name="estado" required>
                                <option value="">Selecione o Estado</option>
                                <option value="AC">Acre</option>
                                <option value="AL">Alagoas</option>
                                <option value="AP">Amapá</option>
                                <option value="AM">Amazonas</option>
                                <option value="BA">Bahia</option>
                                <option value="CE">Ceará</option>
                                <option value="DF">Distrito Federal</option>
                                <option value="ES">Espírito Santo</option>
                                <option value="GO">Goiás</option>
                                <option value="MA">Maranhão</option>
                                <option value="MT">Mato Grosso</option>
                                <option value="MS">Mato Grosso do Sul</option>
                                <option value="MG">Minas Gerais</option>
                                <option value="PA">Pará</option>
                                <option value="PB">Paraíba</option>
                                <option value="PR">Paraná</option>
                                <option value="PE">Pernambuco</option>
                                <option value="PI">Piauí</option>
                                <option value="RJ">Rio de Janeiro</option>
                                <option value="RN">Rio Grande do Norte</option>
                                <option value="RS">Rio Grande do Sul</option>
                                <option value="RO">Rondônia</option>
                                <option value="RR">Roraima</option>
                                <option value="SC">Santa Catarina</option>
                                <option value="SP">São Paulo</option>
                                <option value="SE">Sergipe</option>
                                <option value="TO">Tocantins</option>
                            </select>
                        </fieldset>
                        <button type="submit" class="btn">Enviar</button>
                    </form>
                    <div id="mensagem-sucesso" class="mensagem-sucesso">
                        <p>Cadastro concluído com sucesso! Obrigado por se juntar a nós.</p>
                    </div>
                </section>
            </main>
            <footer>
                <p>&copy; 2025 {{titulo}}. Todos os direitos reservados.</p>
            </footer>
        </div>
    `, pageData));

    spa.addRoute('projetos', templateEngine.render(`
        <div class="container">
            <header>
                <h1>Projetos Sociais</h1>
                <div id="usuario-logado"></div>
            </header>
            <main>
                <section>
                    <h2>Gestão de Projetos</h2>
                    <p>{{projetosGestao}}</p>
                    <a href="https://drive.google.com/file/d/1NdLnwnd3itFHDa7Bs3k7pcHwHYT4-gqD/view?usp=sharing" class="link-clicavel">Saiba Mais Sobre Projetos</a>
                </section>
                <section>
                    <h2>Galeria de Fotos e Vídeos</h2>
                    <p>{{projetosGaleria}}</p>
                    <a href="https://drive.google.com/drive/folders/14538r7tMMpdIHbKzHE5ILE9GETIZNbrW?usp=drive_link" target="_blank" class="link-clicavel">Ver Galeria</a>
                </section>
                <section>
                    <h2>Voluntariado</h2>
                    <p>{{voluntariado}}</p>
                    <a href="#cadastro" class="link-clicavel">Cadastre-se como Voluntário</a>
                </section>
                <section>
                    <h2>Doações</h2>
                    <p>{{doacoes}}</p>
                    <a href="https://acaochego.org/QueroAjudar" target="_blank" class="link-clicavel">Fazer Doação</a>
                </section>
            </main>
            <footer>
                <p>&copy; 2025 {{titulo}}. Todos os direitos reservados.</p>
            </footer>
        </div>
    `, pageData));

    spa.addRoute('ongs', `
        <div class="container">
            <header>
                <h1>ONGs</h1>
            </header>
            <main>
                <section>
                    <h2>Lista de ONGs</h2>
                    <ul class="ong-list">
                        ${ongManager.getOngs().map(ong => `<li class="ong-item"><strong>${ong.name}</strong> (CNPJ: ${ong.cnpj})<br>${ong.description}</li>`).join('')}
                    </ul>
                </section>
                <section>
                    <h2>Cadastrar Nova ONG</h2>
                    <form id="ongForm" class="ong-form">
                        <label for="name">Nome da ONG:</label>
                        <input type="text" id="name">
                        <label for="cnpj">CNPJ:</label>
                        <input type="text" id="cnpj" placeholder="00.000.000/0000-00">
                        <label for="description">Descrição:</label>
                        <textarea id="description"></textarea>
                        <button type="submit" class="btn">Cadastrar</button>
                    </form>
                </section>
            </main>
            <footer>
                <p>&copy; 2025 ONG Animal. Todos os direitos reservados.</p>
            </footer>
        </div>
    `);

    spa.setOnRenderCallback((hash) => {
        // Inicializar validador para cadastro de usuários
        if (document.getElementById('cadastroForm')) {
            new FormValidator('cadastroForm');
        }

        if (document.getElementById('ongForm')) {
            const validator = new FormValidator('ongForm');
            document.getElementById('ongForm').addEventListener('submit', (e) => {
                e.preventDefault();
                validator.validate();
                if (Object.keys(validator.errors).length === 0) {
                    const newOng = {
                        name: document.getElementById('name').value,
                        cnpj: document.getElementById('cnpj').value,
                        description: document.getElementById('description').value
                    };
                    ongManager.addOng(newOng);
                    spa.render(); // Re-renderiza a página atual
                    alert('ONG cadastrada com sucesso!');
                    document.getElementById('ongForm').reset();
                } else {
                    validator.showErrors();
                }
            });
        }

        const nomeUsuario = localStorage.getItem('nomeUsuario');
        const usuarioLogado = document.getElementById('usuario-logado');
        if (usuarioLogado) {
            usuarioLogado.innerHTML = nomeUsuario ? `<p>Olá, ${nomeUsuario}! Explore nossos projetos.</p>` : `<p>Faça login para acessar mais.</p>`;
        }
    });

} catch (error) {
    console.error('Erro em app.js:', error);
}

spa.addRoute('ongs', `
    <div class="container">
        <header>
            <h1>ONGs</h1>
        </header>
        <main>
            <section>
                <h2>Lista de ONGs</h2>
                <ul class="ong-list">
                    ${ongManager.getOngs().length > 0 
                        ? ongManager.getOngs().map(ong => `<li class="ong-item"><strong>${ong.name}</strong> (CNPJ: ${ong.cnpj})<br>${ong.description}</li>`).join('')
                        : '<li class="ong-item">Nenhuma ONG cadastrada ainda. Cadastre uma abaixo!</li>'
                    }
                </ul>
            </section>
            <section>
                <h2>Cadastrar Nova ONG</h2>
                <form id="ongForm" class="ong-form">
                    <label for="name">Nome da ONG:</label>
                    <input type="text" id="name" required>
                    <label for="cnpj">CNPJ:</label>
                    <input type="text" id="cnpj" placeholder="00.000.000/0000-00" required>
                    <label for="description">Descrição:</label>
                    <textarea id="description" required></textarea>
                    <button type="submit" class="btn">Cadastrar</button>
                </form>
            </section>
        </main>
        <footer>
            <p>&copy; 2025 ONG Animal. Todos os direitos reservados.</p>
        </footer>
    </div>
`);


spa.setOnRenderCallback((hash) => {
    if (hash === 'ongs' && document.querySelector('.ong-list')) {
        document.querySelector('.ong-list').innerHTML = ongManager.getOngs().length > 0 
            ? ongManager.getOngs().map(ong => `<li class="ong-item"><strong>${ong.name}</strong> (CNPJ: ${ong.cnpj})<br>${ong.description}</li>`).join('')
            : '<li class="ong-item">Nenhuma ONG cadastrada ainda. Cadastre uma abaixo!</li>';
    }
});