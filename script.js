// Seleciona os elementos do DOM necessários
const cardContainer = document.querySelector("main"); // O container dos cards é o <main>
const searchInput = document.querySelector(".search-container input");
const searchButton = document.querySelector("#botao-busca");
let dados = []; // Array para armazenar os dados do JSON

// Função principal que inicia a aplicação
async function iniciarBusca() {
    try {
        // Busca os dados do arquivo JSON
        const resposta = await fetch("data.json");
        dados = await resposta.json();

        // Renderiza todos os cards inicialmente
        renderizarCards(dados);

        // Adiciona um "escutador" para o evento de clique no botão
        searchButton.addEventListener("click", realizarBusca);

        // Adiciona um "escutador" para o evento de digitação no campo de busca
        searchInput.addEventListener("input", realizarBusca);

        // Adiciona um "escutador" para a tecla "Enter" no campo de busca
        searchInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                // Previne o comportamento padrão do formulário (recarregar a página)
                event.preventDefault();
                realizarBusca(event);
            }
        });

    } catch (error) {
        console.error("Erro ao buscar ou processar os dados:", error);
    }
}

// Função que filtra e renderiza os cards com base na busca
function realizarBusca(event) {
    // O evento 'input' não tem um comportamento padrão a ser prevenido,
    // mas o 'click' no botão dentro de um form tem. Verificamos se o evento existe antes de chamar.
    if (event) event.preventDefault();
    const termoBusca = searchInput.value.toLowerCase();
    const resultados = dados.filter(item => 
        item.nome.toLowerCase().includes(termoBusca) || // Busca no nome
        item.descricao.toLowerCase().includes(termoBusca) || // Busca na descrição
        item.tags.some(tag => tag.toLowerCase().includes(termoBusca)) // Busca nas tags
    );

    renderizarCards(resultados);
}

// Função que renderiza os cards na tela
function renderizarCards(dados) {
    // 1. Limpa o container antes de adicionar novos cards
    cardContainer.innerHTML = "";

    // Se não houver dados, exibe uma mensagem
    if (dados.length === 0) {
        cardContainer.innerHTML = `<p>Nenhum resultado encontrado para sua busca.</p>`;
        return;
    }

    // 2. Cria e adiciona um card para cada item nos dados filtrados
    for (let dado of dados){
        let article = document.createElement("article");
        article.innerHTML =`
        <h2>${dado.nome}</h2>
        <p><strong>Ano de criação:</strong> ${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

// Inicia todo o processo quando o script é carregado
iniciarBusca();
