let x = document.querySelector(".x");
let o = document.querySelector(".o");
let boxes = document.querySelectorAll(".box");
let buttons = document.querySelectorAll("#buttons-container button");
let messaggeContainer = document.querySelector("#message");
let messageText = document.querySelector("#message p");
let secondPlayer;

// contador de jogadas
let player1 = 0;
let player2 = 0;

// evento para escolher o modo de jogo
for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function() {
    // Define o modo de jogo baseado no ID do botão clicado
    secondPlayer = this.id === "ai-player" ? "ai-player" : "two-players";
    
    // Esconde a seleção de modo de jogo e mostra o tabuleiro
    let buttonsContainer = document.querySelector("#buttons-container");
    buttonsContainer.style.display = 'none';
    let board = document.getElementById("board-container");
    if (board) {
        board.style.display = 'flex';
    }
  });
}

// adicionando o evento de click aos boxes
for(let i = 0; i < boxes.length; i++) {
  // quando alguem clica na caixa
  boxes[i].addEventListener("click", function(){
    let el = checkEl(player1, player2);

    // verificar se já tem x ou o
    if(this.childNodes.length === 0) {
      let cloneEl = el.cloneNode(true);
      this.appendChild(cloneEl);

      // computar jogada
      if(player1 === player2) {
        player1++;
      } else {
        player2++;
      }
      
      // Checar o vencedor depois da jogada
      checkWinCondition();

      // Checar se a IA joga, se for o modo selecionado
      if (secondPlayer === "ai-player" && player1 > player2) {
        setTimeout(function() {
          aiPlay();
        }, 500); // 500ms de delay para simular o "pensamento" da IA
      }
    }
  });
}

// ve quem vai jogar
function checkEl(player1, player2) {
  let el;
  if(player1 === player2) {
    el = x;
  } else {
    el = o;
  }
  return el;
}

// ve quem ganhou
function checkWinCondition() {
  const b1 = document.getElementById("block-1");
  const b2 = document.getElementById("block-2");
  const b3 = document.getElementById("block-3");
  const b4 = document.getElementById("block-4");
  const b5 = document.getElementById("block-5");
  const b6 = document.getElementById("block-6");
  const b7 = document.getElementById("block-7");
  const b8 = document.getElementById("block-8");
  const b9 = document.getElementById("block-9");

  const winConditions = [
    [b1, b2, b3], [b4, b5, b6], [b7, b8, b9], // horizontal
    [b1, b4, b7], [b2, b5, b8], [b3, b6, b9], // vertical
    [b1, b5, b9], [b3, b5, b7] // diagonal
  ];

  // Checa todas as condições de vitória
  for (const condition of winConditions) {
    const [blockA, blockB, blockC] = condition;
    if (blockA.childNodes.length > 0 && blockB.childNodes.length > 0 && blockC.childNodes.length > 0) {
      const classA = blockA.childNodes[0].className;
      const classB = blockB.childNodes[0].className;
      const classC = blockC.childNodes[0].className;
      if (classA === classB && classB === classC) {
        declareWinner(classA);
        return; // Retorna para parar a checagem após o primeiro vencedor
      }
    }
  }

  // Se chegou aqui, não houve vencedor, então checa se deu velha
  let counter = 0;
  for(let i = 0; i < boxes.length; i++){
    if(boxes[i].childNodes[0] != undefined) {
      counter++;
    }
  }
  if(counter === 9) {
    declareWinner('draw');
  }
}

// Função da IA
function aiPlay() {
    let cloneO = o.cloneNode(true);
    let emptyBoxes = [];

    // Encontra todos os blocos vazios
    for (let i = 0; i < boxes.length; i++) {
        if (boxes[i].childNodes.length === 0) {
            emptyBoxes.push(boxes[i]);
        }
    }

    // Escolhe aleatoriamente um dos blocos vazios
    if (emptyBoxes.length > 0) {
        const randomIndex = Math.floor(Math.random() * emptyBoxes.length);
        emptyBoxes[randomIndex].appendChild(cloneO);
        player2++;
        checkWinCondition();
    }
}

// limpa o jogo, declara o vencedor e atualiza o placar
function declareWinner(winner) {
  let scoreboardX = document.querySelector("#scoreboard-1");
  let scoreboardY = document.querySelector("#scoreboard-2");
  let msg = '';

  if(winner === 'x') {
    scoreboardX.textContent = parseInt(scoreboardX.textContent) + 1;
    msg = "O jogador 1 venceu!";
  } else if(winner === 'o') {
    scoreboardY.textContent = parseInt(scoreboardY.textContent) + 1;
    msg = "O jogador 2 venceu!";
  } else {
    msg = "Deu Velha!";
  }

  messageText.innerHTML = msg;
  messaggeContainer.classList.remove("hide");

  setTimeout(function() {
    messaggeContainer.classList.add("hide");
    resetGame();
  }, 3000);
}

// Função para reiniciar o jogo
function resetGame() {
  let boxesToRemove = document.querySelectorAll(".box div");
  for(let i = 0; i < boxesToRemove.length; i++) {
    boxesToRemove[i].parentNode.removeChild(boxesToRemove[i]);
  }
  player1 = 0;
  player2 = 0;
}