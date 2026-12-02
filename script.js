const btnPlay = document.getElementById("btnPlay");
const btnPause = document.getElementById("btnPause");
const btnStop = document.getElementById("btnStop");
const btnPar = document.getElementById("btnPar");
const btnImpar = document.getElementById("btnImpar");
const dificuldade = document.getElementById("dificuldade");
const nroAleatorio = document.getElementById("nroAleatorio");
const mensagem = document.getElementById("mensagem");

let intervalo = null;
let escolha = null;
let numero = null;
let vitorias = 0;
let derrotas = 0;
let partidas = 0;
let resultadoContado = false;

btnPar.addEventListener("click", function() {
    escolher("par");
});

btnImpar.addEventListener("click", function() {
    escolher("impar");
});

btnPlay.addEventListener("click", play);
btnPause.addEventListener("click", pause);
btnStop.addEventListener("click", stop);

function escolher(valor) {
    if (intervalo != null) {
        return;
    }

    escolha = valor;
    btnPar.classList.toggle("selecionado", valor === "par");
    btnImpar.classList.toggle("selecionado", valor === "impar");
    mensagem.textContent = "Você escolheu " + valor.toUpperCase() + ". Agora pressione JOGAR!";
    mensagem.className = "mensagem";
}

function play() {
    if (escolha == null) {
        mensagem.textContent = "Primeiro escolha PAR ou ÍMPAR.";
        mensagem.className = "mensagem aviso";
        return;
    }

    if (intervalo == null && !resultadoContado) {
        mensagem.textContent = "Sorteando... boa sorte!";
        mensagem.className = "mensagem";
        trocarNumero();
        intervalo = setInterval(trocarNumero, Number(dificuldade.value));
        btnPlay.disabled = true;
        btnPause.disabled = false;
    }
}

function trocarNumero() {
    numero = parseInt(Math.random() * 100) + 1;
    nroAleatorio.textContent = numero;
}

function pause() {
    if (intervalo != null) {
        clearInterval(intervalo);
        intervalo = null;
        btnPause.disabled = true;
        btnPlay.disabled = true;
        conferirResultado();
    }
}

function conferirResultado() {
    if (resultadoContado || numero == null) {
        return;
    }

    resultadoContado = true;
    partidas++;

    let resultado = numero % 2 === 0 ? "par" : "impar";

    if (resultado === escolha) {
        vitorias++;
        mensagem.textContent = "VOCÊ VENCEU! " + numero + " é " + resultado.toUpperCase() + "!";
        mensagem.className = "mensagem venceu";
    } else {
        derrotas++;
        mensagem.textContent = "DESSA VEZ NÃO! " + numero + " é " + resultado.toUpperCase() + ".";
        mensagem.className = "mensagem perdeu";
    }

    atualizarPlacar();
    btnStop.disabled = false;
}

function atualizarPlacar() {
    document.getElementById("vitorias").textContent = vitorias;
    document.getElementById("derrotas").textContent = derrotas;
    document.getElementById("partidas").textContent = partidas;
}

function stop() {
    clearInterval(intervalo);
    intervalo = null;
    escolha = null;
    numero = null;
    resultadoContado = false;

    nroAleatorio.textContent = "?";
    btnPar.classList.remove("selecionado");
    btnImpar.classList.remove("selecionado");
    btnPlay.disabled = false;
    btnPause.disabled = true;
    mensagem.textContent = "Escolha PAR ou ÍMPAR para começar uma nova rodada.";
    mensagem.className = "mensagem";
}
