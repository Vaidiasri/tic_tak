console.log("Tic Tac Toe Game Loaded - script start");

// Wrap initialization to ensure DOM elements are available
window.addEventListener('DOMContentLoaded', () => {
  console.log('DOMContentLoaded - initializing game');

  let turn = "X";
  let gameOver = false;

  // Change turn (fixed: use letter O, not zero)
  const changeTurn = () => {
    const next = turn === "X" ? "O" : "X";
    console.log('changeTurn: current=', turn, 'next=', next);
    return next;
  };

  // Winning combinations
  const wins = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const infoHeading = document.querySelector(".info h1");
  if (!infoHeading) {
    console.error('Initialization error: .info h1 not found. Check your HTML markup or script placement.');
    return;
  }

  // Check win function
  const checkWin = () => {
    console.log('checkWin: start, gameOver=', gameOver);
    const cells = Array.from(document.querySelectorAll(".box .trun"));
    console.log('checkWin: cells found=', cells.length);
    for (let combo of wins) {
      const [a, b, c] = combo;
      const va = (cells[a] && cells[a].innerText) ? cells[a].innerText.trim() : '';
      const vb = (cells[b] && cells[b].innerText) ? cells[b].innerText.trim() : '';
      const vc = (cells[c] && cells[c].innerText) ? cells[c].innerText.trim() : '';
      console.log(`checking combo [${a},${b},${c}] ->`, va, vb, vc);
      if (va !== "" && va === vb && vb === vc) {
        console.log('Winner detected:', va, 'combo=', combo);
        // Winner found
        infoHeading.innerText = va + " Won!";
        if (cells[a] && cells[a].parentElement) cells[a].parentElement.classList.add("win");
        if (cells[b] && cells[b].parentElement) cells[b].parentElement.classList.add("win");
        if (cells[c] && cells[c].parentElement) cells[c].parentElement.classList.add("win");
        gameOver = true;
        return;
      }
    }

    // Check draw
    const isDraw = cells.length > 0 && cells.every((cell) => (cell.innerText || '').trim() !== "");
    console.log('checkWin: isDraw=', isDraw);
    if (!gameOver && isDraw) {
      infoHeading.innerText = "Draw!";
      gameOver = true;
    }
    console.log('checkWin: end, gameOver=', gameOver);
  };

  // Main logic: add listeners to each box (listen on box so clicks register even when span is empty)
  const boxElements = Array.from(document.querySelectorAll('.box'));
  const cells = boxElements.map((box) => box.querySelector('.trun'));
  console.log('Found boxes for listeners:', boxElements.length, 'cells (spans):', cells.length);
  if (boxElements.length === 0) {
    console.warn('No .box elements detected. Check HTML structure.');
  }

  boxElements.forEach((box, index) => {
    const cell = cells[index];
    box.addEventListener('click', () => {
      console.log('box clicked index=', index, 'cellText=', (cell && cell.innerText || '').trim(), 'gameOver=', gameOver);
      if (gameOver) {
        console.log('Click ignored because gameOver=true');
        return;
      }
      if (!cell) {
        console.error('No .trun span found inside .box at index=', index);
        return;
      }
      if ((cell.innerText || '').trim() === '') {
        cell.innerText = turn;
        console.log('Placed', turn, 'in cell index=', index);
        checkWin();
        if (!gameOver) {
          turn = changeTurn();
          infoHeading.innerText = 'Turn for ' + turn;
          console.log('Next turn set to', turn);
        } else {
          console.log('Game over after move');
        }
      } else {
        console.log('Cell already occupied at index=', index);
      }
    });
  });

  // Reset button
  const resetBtn = document.querySelector(".btn");
  if (!resetBtn) {
    console.error('Reset button (.btn) not found in DOM');
  } else {
    resetBtn.addEventListener("click", () => {
      console.log('Reset button clicked - clearing board');
      cells.forEach((cell, idx) => {
        if (cell) cell.innerText = "";
      });
      Array.from(document.getElementsByClassName("box")).forEach((box) => {
        box.classList.remove("win");
      });
      turn = "X";
      gameOver = false;
      infoHeading.innerText = "Turn for " + turn;
      console.log('Board reset complete - turn=', turn, 'gameOver=', gameOver);
    });
  }

  // Initialize heading
  infoHeading.innerText = "Turn for " + turn;
  console.log('Game initialized - ready to play. turn=', turn);
});
