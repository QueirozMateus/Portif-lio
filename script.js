const cursor = document.querySelector('.cursor');

// Move o cursor personalizado
document.addEventListener('mousemove', (e) => {
    cursor.style.left = (e.clientX - 12.5) + 'px';
    cursor.style.top = (e.clientY - 12.5) + 'px';
});

// Efeito de hover em elementos interativos
const interactiveElements = document.querySelectorAll('a, button, [data-cursor-hover]');

interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
    });

    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
    });
});

// Efeito de clique
document.addEventListener('mousedown', () => {
    cursor.classList.add('click');
});

document.addEventListener('mouseup', () => {
    cursor.classList.remove('click');
});


let indexAtual = 0;

function moverCarrossel(direcao) {
    const itens = document.querySelectorAll('.carrossel-item');
    const totalItens = itens.length;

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
    const larguraItem = document.querySelector('.carrossel-item').clientWidth;
    carrossel.style.transform = `translateX(${-indexAtual * larguraItem}px)`;
}

// Automação do carrossel
setInterval(() => {
    moverCarrossel(1);
}, 3000);  // 3000ms = 3 segundos
