const mensagem = document.getElementById("mensagem");
const resultados = document.getElementById("resultados");

async function buscarFilmes() {
    const chave = document.getElementById("chave").value.trim();
    const titulo = document.getElementById("titulo").value.trim();

    resultados.textContent = "";
    mensagem.textContent = "Buscando...";

    const url = "https://www.omdbapi.com/?apikey=" + encodeURIComponent(chave)
        + "&s=" + encodeURIComponent(titulo)
        + "&type=movie";

    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();

        if (dados.Response === "False") {
            mensagem.textContent = dados.Error;
            return;
        }

        mensagem.textContent = "";
        dados.Search.forEach(mostrarFilme);
    } catch {
        mensagem.textContent = "Não foi possível consultar a API.";
    }
}

function mostrarFilme(filme) {
    const item = document.createElement("article");

    const nome = document.createElement("h2");
    nome.textContent = filme.Title;
    item.appendChild(nome);

    const ano = document.createElement("p");
    ano.textContent = "Ano: " + filme.Year;
    item.appendChild(ano);

    if (filme.Poster !== "N/A") {
        const cartaz = document.createElement("img");
        cartaz.src = filme.Poster;
        cartaz.alt = "Cartaz de " + filme.Title;
        item.appendChild(cartaz);
    }

    resultados.appendChild(item);
}