const visor = document.getElementById("visor");
const mensagem = document.getElementById("mensagem");
let expressao = "";

function adicionar(valor) {
    expressao = expressao + valor;
    visor.value = expressao;
    mensagem.textContent = "";
}

function limpar() {
    expressao = "";
    visor.value = "0";
    mensagem.textContent = "";
}

function calcular() {
    // Dois números decimais, com sinais opcionais, separados por um operador.
    const formato = /^(-?\d+(?:\.\d+)?)([+*/-])(-?\d+(?:\.\d+)?)$/;
    const partes = expressao.match(formato);

    if (partes === null || partes[0] !== expressao) {
        mensagem.textContent = "Digite uma conta como 12+3 ou 0.5*2.";
        return;
    }

    const primeiro = Number(partes[1]);
    const operador = partes[2];
    const segundo = Number(partes[3]);

    if (!Number.isFinite(primeiro) || !Number.isFinite(segundo)) {
        mensagem.textContent = "Digite números menores.";
        return;
    }

    if (operador === "/" && segundo === 0) {
        mensagem.textContent = "Não é possível dividir por zero.";
        return;
    }

    const conta = "(" + primeiro + ")" + operador + "(" + segundo + ")";
    const resultado = eval(conta);

    if (!Number.isFinite(resultado)) {
        mensagem.textContent = "O resultado é grande demais.";
        return;
    }

    visor.value = resultado;
    expressao = "";
    mensagem.textContent = "";
}