// Menu principal
const menu = "Escolha uma categoria de produtos Melu:\n1 - Batom\n2 - Base\n3 - Sombras\n4 - Blush";

let categoria = parseInt(prompt(menu));
let produto = 0;
let preco = 0;

// Escolha da subcategoria
switch (categoria) {
    case 1:
        produto = parseInt(prompt("Escolha o tipo de Batom:\n1 - Batom Matte (R$ 19.90)\n2 - Batom Cremoso (R$ 21.90)\n3 - Batom Líquido (R$ 24.90)"));
        switch (produto) {
            case 1: preco = 19.90; break;
            case 2: preco = 21.90; break;
            case 3: preco = 24.90; break;
            default: alert("Opção inválida de batom!");
        }
        break;

    case 2:
        produto = parseInt(prompt("Escolha o tipo de Base:\n1 - Base Líquida (R$ 39.90)\n2 - Base Bastão (R$ 42.90)\n3 - BB Cream (R$ 34.90)"));
        switch (produto) {
            case 1: preco = 39.90; break;
            case 2: preco = 42.90; break;
            case 3: preco = 34.90; break;
            default: alert("Opção inválida de base!");
        }
        break;

    case 3:
        produto = parseInt(prompt("Escolha a Paleta de Sombras:\n1 - Neutras (R$ 29.90)\n2 - Coloridas (R$ 32.90)\n3 - Glitter (R$ 35.90)"));
        switch (produto) {
            case 1: preco = 29.90; break;
            case 2: preco = 32.90; break;
            case 3: preco = 35.90; break;
            default: alert("Opção inválida de sombras!");
        }
        break;

    case 4:
        produto = parseInt(prompt("Escolha o tipo de Blush:\n1 - Compacto (R$ 24.90)\n2 - Cremoso (R$ 27.90)\n3 - Líquido (R$ 29.90)"));
        switch (produto) {
            case 1: preco = 24.90; break;
            case 2: preco = 27.90; break;
            case 3: preco = 29.90; break;
            default: alert("Opção inválida de blush!");
        }
        break;

    default:
        alert("Categoria inválida! Recarregue a página e tente novamente.");
}

// Se houver preço válido, pede quantidade e calcula
if (preco > 0) {
    let quantidade = parseInt(prompt("Quantas unidades você deseja?"));
    let total = parseFloat(preco * quantidade);
    alert("Você comprou " + quantidade + " unidade(s). Valor total: R$ " + total.toFixed(2));
}
