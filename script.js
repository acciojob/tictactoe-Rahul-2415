//your JS code here. If required.

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;

  
  const container = document.createElement("div");
  container.className = "container";
  body.appendChild(container);

  
  const player1Input = document.createElement("input");
  player1Input.id = "player-1";
  player1Input.placeholder = "Player 1 Name";
  container.appendChild(player1Input);

  const player2Input = document.createElement("input");
  player2Input.id = "player-2";
  player2Input.placeholder = "Player 2 Name";
  container.appendChild(player2Input);

  
  const submitBtn = document.createElement("button");
  submitBtn.id = "submit";
  submitBtn.textContent = "Submit";
  container.appendChild(submitBtn);

  let player1 = "";
  let player2 = "";
  let currentPlayer = "";
  let board = ["", "", "", "", "", "", "", "", ""];
  const winningCombinations = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  submitBtn.addEventListener("click", () => {
    player1 = player1Input.value.trim();
    player2 = player2Input.value.trim();

    if (!player1 || !player2) {
      alert("Please enter both player names!");
      return;
    }

    currentPlayer = player1;
    board = ["", "", "", "", "", "", "", "", ""];
    renderBoard();
  });

  function renderBoard() {
    container.innerHTML = `
      <h1>Tic Tac Toe</h1>
      <div class="message">${currentPlayer}, you're up!</div>
      <div class="board"></div>
    `;

    const boardDiv = container.querySelector(".board");
    boardDiv.style.display = "grid";
    boardDiv.style.gridTemplateColumns = "repeat(3, 100px)";
    boardDiv.style.gap = "5px";
    boardDiv.style.justifyContent = "center";
    boardDiv.style.marginTop = "20px";

    for (let i = 0; i < 9; i++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.id = i;
      cell.style.width = "100px";
      cell.style.height = "100px";
      cell.style.background = "#eee";
      cell.style.display = "flex";
      cell.style.alignItems = "center";
      cell.style.justifyContent = "center";
      cell.style.fontSize = "36px";
      cell.style.cursor = "pointer";
      cell.addEventListener("click", handleCellClick);
      boardDiv.appendChild(cell);
    }

    const messageDiv = container.querySelector(".message");
    messageDiv.style.marginTop = "10px";
    messageDiv.style.fontSize = "20px";
    messageDiv.style.fontWeight = "bold";
  }

  function handleCellClick(e) {
    const id = parseInt(e.target.id);
    if (board[id] !== "") return;

    board[id] = currentPlayer === player1 ? "X" : "O";
    e.target.textContent = board[id];

    if (checkWin()) {
      container.querySelector(".message").textContent = `${currentPlayer} congratulations you won!`;
      disableBoard();
      return;
    }

    if (board.every(cell => cell !== "")) {
      container.querySelector(".message").textContent = "It's a tie!";
      return;
    }

    currentPlayer = currentPlayer === player1 ? player2 : player1;
    container.querySelector(".message").textContent = `${currentPlayer}, you're up!`;
  }

  function checkWin() {
    return winningCombinations.some(combo => {
      const [a,b,c] = combo;
      return board[a] && board[a] === board[b] && board[a] === board[c];
    });
  }

  function disableBoard() {
    container.querySelectorAll(".cell").forEach(cell => {
      cell.removeEventListener("click", handleCellClick);
    });
  }
});
