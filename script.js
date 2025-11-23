let container = document.querySelector(".card-container");
let dados = [];

async function iniciar() {
    let resposta = await fetch ("data.json");
    dados = await resposta.json();

    const caixaBusca = document.getElementById("caixa-busca");
    caixaBusca.addEventListener("input", realizarBusca);
}

function realizarBusca(event) {
    const termoBusca = event.target.value.toLowerCase().trim();

    if (termoBusca === "") {
        container.innerHTML = ""; // Limpa os resultados se a busca estiver vazia
        return;
    }

    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descrição.toLowerCase().includes(termoBusca)
    );
    renderizarCards(resultados);
}

function renderizarCards(dados) {
    container.innerHTML = ""; // Limpa os cards existentes

    if (dados.length === 0) {
        container.innerHTML = `<p class="mensagem-busca">Nenhum resultado encontrado.</p>`;
        return;
    }

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = ` 
        <h2>${dado.nome}</h2>
        <p>${dado.data_criação}</p>
        <p>${dado.descrição}</p> 
        <a href="${dado.link}" target="_blank">saiba mais</a>
        `
        container.appendChild(article);
    }
}

iniciar();