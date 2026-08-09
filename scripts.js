/*
variável -> é um espaço na memória do computador que armazena o valor de um dado.
let
console.log() -> é uma função que exibe mensagens na tela.

função - pedacinho de código que só executado quando é chamado.

lógica de programação - é pensar como o computador para resolver problemas.
algoritmo - é um conjunto de passos para resolver um problema(receita).

[x]carregar a imagem
[x]falar qual imagem carregar
[x]salvar a imagem
[x]enviar para a Ia , imagem + orientação
[x]receber o resultado da Ia
[x]formatar o resultado da Ia
[x]exibir o resultado na tela
[x]estilizar a lista


document=HTML
querySelector() -> é uma função que seleciona um elemento do HTML.

*/


let pedido = "Olhe a foto deste comprovante e responda em UMA linha, sem escrever mais nada, com 2 pedaços separados por |. Primeiro pedaço: o emoji da categoria, o nome do estabelecimento dentro de , e depois cada item comprado com seu valor, um por linha usando . Segundo pedaço: o total pago, só o número, com ponto e sempre com duas casas decimais. As categorias são: 🛒 Mercado, 🚗 Transporte, 🍔 Comida, 💊 Saúde, 🎉 Lazer, 🏠 Casa, 💸 Outros. Exemplo de resposta: 🍔 Padaria Pão QuentePão — R$ 5,00Leite — R$ 4,50|9.50";
//pega a imagem do input
let total = 0;
let quantidade = 0;


async function lerImagem(){
let imagem = document.querySelector(".imagem").files[0];
//chamada assincrona
//estou pegabdo a informação e enviando para a IA

let resposta = await puter.ai.chat(pedido,imagem)
//pega a resposta da IA e filtra pra mostrar na tela
let texto = resposta.message.content
//coloca na tela o resultado da IA
let partes = texto.split("|");//separa a resposta em duas partes



document.querySelector('.lista-comprovantes').innerHTML += `

<div class="comprovante">

   <div class="itens">${partes[0]}
   </div>

   <div class="total-nota">Total da nota: R$ ${partes[1]}
   </div>

</div>

`;


// conta os comprovantes
quantidade++;

document.querySelector('.comprovantes').innerHTML =
  quantidade + ' comprovante' +
  (quantidade > 1 ? 's' : '') +
  ' lido' +
  (quantidade > 1 ? 's' : '');

// soma o total
total += parseFloat(partes[1]);
document.querySelector(".total-gasto").innerHTML = total.toLocaleString('pt-BR', { 
    style: 'currency', currency: 'BRL' });//mostra o total gasto na tela

console.log(texto);}
    
