const linksMenu = document.querySelectorAll('.nav-link');
const secoes = document.querySelectorAll('section');

linksMenu.forEach(link => {
    link.addEventListener('click', function(evento) {
        evento.preventDefault(); 
        
        linksMenu.forEach(l => l.classList.remove('menu-ativo'));
        this.classList.add('menu-ativo');

        secoes.forEach(sec => sec.classList.remove('secao-ativa'));

        const alvoId = this.getAttribute('href');
        
        document.querySelector(alvoId).classList.add('secao-ativa');
    });
});

const btnTema = document.getElementById('btn-tema');

btnTema.addEventListener('click', function() {
    document.body.classList.toggle('light-theme');

    if (document.body.classList.contains('light-theme')) {
        btnTema.textContent = 'Modo Escuro';
    } else {
        btnTema.textContent = 'Modo Claro';
    }
});

document.getElementById('form-contato').addEventListener('submit', function(evento) {
    evento.preventDefault(); 

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Validação de preenchimento
    if (nome === '' || email === '' || mensagem === '') {
        alert('Atenção: Por favor, preencha todos os campos do formulário.');
        return; 
    }

    // Validação simples do formato de e-mail
    if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
        alert('Atenção: Insira um endereço de e-mail válido.');
        return;
    }

    // Simulação de sucesso
    alert(`Mensagem enviada com sucesso, ${nome}! Logo entrarei em contato.`);
    
    // Limpa o formulário após enviar
    this.reset();
});