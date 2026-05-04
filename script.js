// Função para rolagem suave
function scrollParaSeçao(seçao) {
    document.querySelector(seçao).scrollIntoView({
        behavior: 'smooth'
    });
}

// Lógica da Calculadora de Recompensas baseada nos dados enviados
function calcularRecompensa() {
    const peso = document.getElementById('peso-plastico').value;
    const resultado = document.getElementById('resultado-calc');
    
    if (peso > 0) {
        // Baseado na imagem: 1kg de plástico = R$ 0,50 de cupom
        const valorCupom = peso * 0.50;
        resultado.innerText = `Você ganhará R$ ${valorCupom.toFixed(2)} em cupons de desconto!`;
        resultado.style.color = "#2ecc71";
    } else {
        resultado.innerText = "Por favor, insira um peso válido.";
        resultado.style.color = "#e74c3c";
    }
}

// Efeito de mudar cor do menu ao rolar
window.addEventListener('scroll', function() {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.style.background = '#000';
    } else {
        nav.style.background = 'rgba(18, 18, 18, 0.95)';
    }
});