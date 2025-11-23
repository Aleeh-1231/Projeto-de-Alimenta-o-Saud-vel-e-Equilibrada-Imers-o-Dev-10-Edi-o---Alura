let cardContainer = document.querySelector(".card-container");
let campoBusca = document.querySelector("header input");
let dados = [];

async function iniciarBusca() {
    // Se os dados ainda não foram carregados, busca do JSON.
    if (dados.length === 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (error) {
            console.error("Falha ao buscar dados:", error);
            return; // Interrompe a execução se houver erro
        }
    }

    const termoBusca = campoBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.descricao}</p>
            <p>${dado.nutrientes}</p>
            <p>${dado.beneficios}</p>
            <a href="${dado.link}" target ="_blank" >Receitas fáceis e gostosas</a>
            `
            cardContainer.appendChild(article);
        
    }
}

// 1. Seleciona o botão e o elemento que terá o background alterado
const botao = document.getElementById('botaoBusca');
const elementoParaMudar = document.getElementById('resultado');

// 2. Adiciona um "ouvinte de evento" (event listener) ao botão
botao.addEventListener('click', function() {
    
    // 3. Verifica se a classe 'fundo-busca-ativa' já existe no elemento
    if (elementoParaMudar.classList.contains('fundo-busca-ativa')) {
        // Se existir, remove a classe (volta para o padrão, se for a sua lógica)
        elementoParaMudar.classList.remove('fundo-busca-ativa');
        
    } else {
        // Se não existir, adiciona a classe (muda o background)
        // **Este é o ponto chave que faz a alteração CSS acontecer!**
        elementoParaMudar.classList.add('fundo-busca-ativa');
    }

    // Opcional: Você pode querer remover o fundo padrão, mas como a nova classe
    // sobrescreve o background-color, isso nem sempre é necessário.
    // elementoParaMudar.classList.remove('fundo-padrao'); 
    
    console.log("Background alterado!");
});