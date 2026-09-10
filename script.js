// Cursor Personalizado (Sem Delay)
const cursor = document.querySelector('.cursor');

if (cursor && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = (e.clientX - 11) + 'px';
        cursor.style.top = (e.clientY - 11) + 'px';
    });

    // Efeito de hover em elementos interativos
    const updateInteractiveElements = () => {
        const interactiveElements = document.querySelectorAll('a, button, [data-cursor-hover], .card-imgs, .socialContainer');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });
    };
    updateInteractiveElements();

    // Efeito de clique
    document.addEventListener('mousedown', () => cursor.classList.add('click'));
    document.addEventListener('mouseup', () => cursor.classList.remove('click'));
}

// Alternar Modo Claro e Escuro
const themeToggle = document.getElementById('theme-toggle');

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
}

// Carregar tema salvo ou preferência do sistema
const savedTheme = localStorage.getItem('portfolio-theme');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme) {
    setTheme(savedTheme);
} else if (systemPrefersDark) {
    setTheme('dark');
} else {
    setTheme('dark'); // Padrão original
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });
}

// Carrossel de Projetos
let indexAtual = 0;
let carrosselInterval;

function moverCarrossel(direcao) {
    const itens = document.querySelectorAll('.carrossel-item');
    const totalItens = itens.length;
    if (totalItens === 0) return;

    indexAtual += direcao;

    if (indexAtual < 0) {
        indexAtual = totalItens - 1;
    } else if (indexAtual >= totalItens) {
        indexAtual = 0;
    }

    atualizarCarrossel();
}

function atualizarCarrossel() {
    const carrossel = document.querySelector('.carrossel');
    const item = document.querySelector('.carrossel-item');
    if (!carrossel || !item) return;

    const larguraItem = item.clientWidth;
    carrossel.style.transform = `translateX(${-indexAtual * larguraItem}px)`;
}

// Recalcular carrossel ao redimensionar a janela
window.addEventListener('resize', atualizarCarrossel);

// Automação do carrossel
function iniciarCarrosselAuto() {
    pararCarrosselAuto();
    carrosselInterval = setInterval(() => {
        moverCarrossel(1);
    }, 4000);
}

function pararCarrosselAuto() {
    if (carrosselInterval) {
        clearInterval(carrosselInterval);
    }
}

const carrosselContainer = document.querySelector('.carrossel-container');
if (carrosselContainer) {
    carrosselContainer.addEventListener('mouseenter', pararCarrosselAuto);
    carrosselContainer.addEventListener('mouseleave', iniciarCarrosselAuto);
}

iniciarCarrosselAuto();
