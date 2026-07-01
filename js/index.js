const sidebar = document.getElementById('sidebar');
const btnMenu = document.getElementById('btn-menu');

btnMenu.addEventListener('click', () => {
    sidebar.classList.toggle('fechada');
});

const html = document.documentElement;
const btnTheme = document.getElementById('btn-theme');

const savedTheme = localStorage.getItem('theme');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
} else if (systemDark) {
    html.setAttribute('data-theme', 'dark');
}

btnTheme.addEventListener('click', () => {
    const isDark = html.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

const techCards = document.querySelectorAll('.tech-card');
const techInfo = document.getElementById('tech-info');
const techInfoTitulo = document.getElementById('tech-info-titulo');
const techInfoDesc = document.getElementById('tech-info-desc');

techCards.forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
        techCards.forEach(c => c.classList.remove('selecionado'));
        card.classList.add('selecionado');

        techInfoTitulo.textContent = card.dataset.titulo;
        techInfoDesc.textContent = card.dataset.desc;
        techInfo.classList.add('ativo');
    });
});

document.getElementById('ano-atual').textContent = new Date().getFullYear();

const emailLink = document.getElementById('email-link');
const emailTexto = document.getElementById('email-texto');

emailLink.addEventListener('click', () => {
    const email = emailLink.dataset.email;

    navigator.clipboard.writeText(email).then(() => {
        const textoOriginal = emailTexto.textContent;
        emailTexto.textContent = 'E-mail copiado!';
        emailLink.classList.add('copiado');

        setTimeout(() => {
            emailTexto.textContent = textoOriginal;
            emailLink.classList.remove('copiado');
        }, 2000);
    }).catch(() => {
        // Se o clipboard falhar (ex: navegador sem permissão), o mailto ainda tenta abrir normalmente
    });
});