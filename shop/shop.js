// Variáveis globais para controle do carrinho
let totalItens = 0;
let valorTotal = 0;

/**
 * Função para adicionar produtos ao carrinho
 * @param {string} nome - Nome do produto
 * @param {number} preco - Preço numérico do produto
 */
function updateCart(nome, preco) {
    // 1. Atualiza a lógica interna
    totalItens++;
    valorTotal += preco;

    // 2. Atualiza o contador no HTML
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.innerText = totalItens;
    }

    // 3. Feedback visual no botão clicado
    const botaoOriginal = event.target;
    const textoOriginal = botaoOriginal.innerText;

    // Altera o estilo para confirmar a adição (Estilo Porsche)
    botaoOriginal.innerText = "✓ No Carrinho";
    botaoOriginal.style.backgroundColor = "#d5001c"; // Vermelho Porsche
    botaoOriginal.style.color = "white";
    botaoOriginal.style.borderColor = "#d5001c";

    // 4. Retorna o botão ao estado original após 1.5 segundos
    setTimeout(() => {
        botaoOriginal.innerText = textoOriginal;
        botaoOriginal.style.backgroundColor = "transparent";
        botaoOriginal.style.color = "white";
        botaoOriginal.style.borderColor = "white";
    }, 1500);

    // 5. Log para controle do desenvolvedor no console
    console.log(`Produto: ${nome} | Total no Carrinho: R$ ${valorTotal.toFixed(2)}`);
}

// Inicialização: Garante que o contador comece em 0
window.onload = () => {
    console.log("Sistema do Shop carregado com sucesso.");
};