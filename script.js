// Elementos do DOM
const dificuldadeSelect = document.getElementById("Dificuldade");
const botaoIniciar = document.getElementById("Inciar");
const botaoChutar = document.createElement("button");
const inputPalpite = document.getElementById("palpite");
const dicas = document.getElementById("dicas");
const numTentativas = document.getElementById("numtentativas");

// Variáveis do jogo
let numeroSecreto;
let tentativasRestantes;
let jogoAtivo = false;

// Configuração do botão de chutar
botaoChutar.textContent = "Chutar";
botaoChutar.style.marginTop = "10px";
botaoChutar.addEventListener("click", chutar);
document.querySelector("main div:last-child").appendChild(botaoChutar);
botaoChutar.disabled = true;

// Inicia o jogo
botaoIniciar.addEventListener("click", () => {
    const dificuldade = dificuldadeSelect.value;

    if (dificuldade === "Facil") {
        tentativasRestantes = 7;
    } else if (dificuldade === "Medio") {
        tentativasRestantes = 5;
    } else if (dificuldade === "Dificil") {
        tentativasRestantes = 3;
    } else {
        alert("Por favor, selecione a dificuldade!");
        return;
    }

    // Gerar número secreto
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    jogoAtivo = true;
    numTentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;
    dicas.textContent = "O jogo começou! Faça seu primeiro chute.";
    botaoChutar.disabled = false;
    inputPalpite.value = "";
});

// Função para chutar
function chutar() {
    if (!jogoAtivo) {
        alert("Escolha a dificuldade e inicie o jogo primeiro!");
        return;
    }

    const palpite = Number(inputPalpite.value);

    // Validação do palpite
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        alert("Digite um número válido entre 1 e 100!");
        return;
    }

    tentativasRestantes--;

    if (palpite === numeroSecreto) {
        dicas.textContent = "🎉 Você acertou! Parabéns!";
        jogoAtivo = false;
        botaoChutar.disabled = true;
    } else if (palpite < numeroSecreto) {
        dicas.textContent = "O número secreto é MAIOR!";
    } else {
        dicas.textContent = "O número secreto é MENOR!";
    }

    numTentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

    // Verificar fim de jogo
    if (tentativasRestantes <= 0 && palpite !== numeroSecreto) {
        dicas.textContent = `😢 Você perdeu! O número secreto era ${numeroSecreto}.`;
        jogoAtivo = false;
        botaoChutar.disabled = true;
    }

    inputPalpite.value = "";
    inputPalpite.focus();
}
