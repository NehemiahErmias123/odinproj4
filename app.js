// -------- Gameboard Module --------
const Gameboard = (() => {
  let board = ["", "", "", "", "", "", "", "", ""];

  const getBoard = () => board;

  const setMark = (index, mark) => {
    if (board[index] !== "") return false;
    board[index] = mark;
    return true;
  };

  const reset = () => {
    board = ["", "", "", "", "", "", "", "", ""];
  };

  return { getBoard, setMark, reset };
})();

// -------- Player Factory --------
const Player = (name, mark) => {
  return { name, mark };
};

// -------- Game Controller --------
const GameController = (() => {
  let player1;
  let player2;
  let currentPlayer;
  let gameOver = false;

  const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const start = (name1, name2) => {
    player1 = Player(name1 || "Player 1", "X");
    player2 = Player(name2 || "Player 2", "O");
    currentPlayer = player1;
    gameOver = false;
    Gameboard.reset();
  };

  const checkWin = () => {
    const board = Gameboard.getBoard();
    return winningCombos.some((combo) =>
      combo.every((index) => board[index] === currentPlayer.mark)
    );
  };

  const checkTie = () => {
    return Gameboard.getBoard().every((cell) => cell !== "");
  };

  const playRound = (index) => {
    if (gameOver) return;

    const success = Gameboard.setMark(index, currentPlayer.mark);
    if (!success) return;

    if (checkWin()) {
      gameOver = true;
      DisplayController.setMessage(`${currentPlayer.name} wins! 🎉`);
      return;
    }

    if (checkTie()) {
      gameOver = true;
      DisplayController.setMessage("It's a Tie!");
      return;
    }

    currentPlayer = currentPlayer === player1 ? player2 : player1;
    DisplayController.setMessage(`${currentPlayer.name}'s Turn`);
  };

  return { start, playRound };
})();

// -------- Display Controller --------
const DisplayController = (() => {
  const boardDiv = document.getElementById("gameboard");
  const messageDiv = document.getElementById("message");
  const startBtn = document.getElementById("startBtn");

  const renderBoard = () => {
    boardDiv.innerHTML = "";
    Gameboard.getBoard().forEach((mark, index) => {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.textContent = mark;
      cell.addEventListener("click", () => {
        GameController.playRound(index);
        renderBoard();
      });
      boardDiv.appendChild(cell);
    });
  };

  const setMessage = (msg) => {
    messageDiv.textContent = msg;
  };

  startBtn.addEventListener("click", () => {
    const name1 = document.getElementById("player1").value;
    const name2 = document.getElementById("player2").value;
    GameController.start(name1, name2);
    setMessage("Game Started! Player 1's Turn");
    renderBoard();
  });

  return { renderBoard, setMessage };
})();
