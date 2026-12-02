class Nota {
    constructor(titulo, conteudo) {
        this.titulo = titulo;
        this.conteudo = conteudo;
    }
}

const campoTitulo = document.getElementById("titulo");
const campoConteudo = document.getElementById("conteudo");
const lista = document.getElementById("lista");
const chave = "trabalho-web-notas";

const dados = JSON.parse(localStorage.getItem(chave) || "[]");
const notas = dados.map(function (dado) {
    return new Nota(dado.titulo, dado.conteudo);
});

let indiceAberto = null;

function mostrarNotas() {
    lista.textContent = "";

    notas.forEach(function (nota, indice) {
        const item = document.createElement("li");

        const abrir = document.createElement("button");
        abrir.textContent = nota.titulo || "Sem título";
        abrir.onclick = function () {
            abrirNota(indice);
        };

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.onclick = function () {
            excluirNota(indice);
        };

        item.appendChild(abrir);
        item.appendChild(excluir);
        lista.appendChild(item);
    });
}

function abrirNota(indice) {
    indiceAberto = indice;
    campoTitulo.value = notas[indice].titulo;
    campoConteudo.value = notas[indice].conteudo;
}

function novaNota() {
    indiceAberto = null;
    campoTitulo.value = "";
    campoConteudo.value = "";
}

function salvarNota() {
    const nota = new Nota(campoTitulo.value, campoConteudo.value);

    if (indiceAberto === null) {
        notas.push(nota);
    } else {
        notas[indiceAberto] = nota;
    }

    guardarNotas();
    novaNota();
}

function excluirNota(indice) {
    if (confirm("Deseja excluir esta nota?")) {
        notas.splice(indice, 1);
        guardarNotas();
        novaNota();
    }
}

function guardarNotas() {
    localStorage.setItem(chave, JSON.stringify(notas));
    mostrarNotas();
}

mostrarNotas();