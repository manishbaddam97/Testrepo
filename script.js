// Simple Tic-Tac-Toe (2-player) logic
document.addEventListener('DOMContentLoaded', () => {
  const cells = Array.from(document.querySelectorAll('.cell'));
  const statusEl = document.getElementById('status');
  const restartBtn = document.getElementById('restart');

  const WIN_COMBOS = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // cols
    [0,4,8],[2,4,6]          // diagonals
  ];

  let board = Array(9).fill(null);
  let current = 'X';
  let running = true;

  function updateStatus(text){
    statusEl.textContent = text;
  }

  function render(){
    cells.forEach((cell, idx) => {
      cell.textContent = board[idx] ?? '';
      cell.disabled = !running || board[idx] !== null;
    });
  }

  function checkResult(){
    for (const [a,b,c] of WIN_COMBOS){
      if (board[a] && board[a] === board[b] && board[a] === board[c]){
        return board[a]; // winner 'X' or 'O'
      }
    }
    if (board.every(Boolean)) return 'draw';
    return null;
  }

  function handleClick(e){
    const idx = Number(e.currentTarget.dataset.index);
    if (!running || board[idx]) return;
    board[idx] = current;
    render();

    const result = checkResult();
    if (result === 'X' || result === 'O'){
      running = false;
      updateStatus(`Player ${result} wins!`);
      // Mark winning cells visually (optional)
      highlightWinningCells(result);
    } else if (result === 'draw'){
      running = false;
      updateStatus("It's a draw.");
    } else {
      current = current === 'X' ? 'O' : 'X';
      updateStatus(`Player ${current}'s turn`);
    }
  }

  function highlightWinningCells(winner){
    // add a small highlight to the winning combo
    const combo = WIN_COMBOS.find(([a,b,c]) => board[a] === winner && board[b] === winner && board[c] === winner);
    if (!combo) return;
    combo.forEach(i => {
      const el = cells[i];
      el.style.background = winner === 'X' ? 'linear-gradient(180deg,#f0fbff,#e6f6fb)' : 'linear-gradient(180deg,#fff0f0,#ffecec)';
    });
  }

  function restart(){
    board = Array(9).fill(null);
    current = 'X';
    running = true;
    cells.forEach(c => c.style.background = '');
    updateStatus(`Player ${current}'s turn`);
    render();
  }

  cells.forEach(c => c.addEventListener('click', handleClick));
  restartBtn.addEventListener('click', restart);

  // initial render
  updateStatus(`Player ${current}'s turn`);
  render();
});
