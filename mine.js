// Mine Gamble: simple grid with selected number of mines.
// For demo: a 5x5 grid, user picks N mines (1-24), clicking safe tiles increases multiplier.
// If user clicks a mine, loses bet. Cashout anytime.
import * as Economy from '../economy.js';

export function renderMine(container, ctx){
  const bet = ctx.getBet();
  container.innerHTML = '';
  let betAmount = bet();
  let gridSize = 5;
  let totalTiles = gridSize*gridSize;
  let minesCount = 3;
  let revealed = new Set();
  let minePositions = generateMines(minesCount, totalTiles);

  const header = document.createElement('div');
  header.className='card';
  header.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center">
    <div>Mine Gamble — Bet: <strong id="mineBet">${Economy.format(betAmount)}</strong></div>
    <div>Multiplier: <strong id="mineMul">1.00x</strong></div>
    </div>
    <div style="margin-top:8px">
      Mines: <input id="mineCount" type="number" min="1" max="${totalTiles-1}" value="${minesCount}" style="width:60px" />
      <button id="cashout" class="btn" style="margin-left:10px">Cashout</button>
    </div>`;
  container.appendChild(header);

  const grid = document.createElement('div');
  grid.style.display='grid';
  grid.style.gridTemplateColumns = `repeat(${gridSize}, 48px)`;
  grid.style.gridGap='8px';
  grid.style.marginTop='12px';
  container.appendChild(grid);

  for(let i=0;i<totalTiles;i++){
    const btn = document.createElement('button');
    btn.className='card';
    btn.style.width='48px'; btn.style.height='48px'; btn.style.padding=0;
    btn.textContent='';
    btn.addEventListener('click', ()=>{
      if(revealed.has(i)) return;
      if(minePositions.has(i)){
        btn.style.background = '#ff4d6d';
        btn.textContent = '💥';
        // lose
        Economy.payout(-betAmount);
        alert('Boom! You hit a mine and lost your bet.');
        refreshUI();
      } else {
        btn.style.background = 'linear-gradient(90deg, rgba(0,255,209,0.06), rgba(124,92,255,0.04))';
        btn.textContent = '✔️';
        revealed.add(i);
        updateMultiplier();
      }
    });
    grid.appendChild(btn);
  }

  function updateMultiplier(){
    const safeRevealed = revealed.size;
    const safeTotal = totalTiles - minesCount;
    // simple increasing multiplier for each safe tile: 1 + (safeRevealed * factor)
    const mul = 1 + (safeRevealed * ( (totalTiles/minesCount)/50 ));
    header.querySelector('#mineMul').textContent = mul.toFixed(2) + 'x';
  }

  header.querySelector('#mineCount').addEventListener('change', (e)=>{
    minesCount = Math.max(1, Math.min(totalTiles-1, Number(e.target.value)));
    minePositions = generateMines(minesCount, totalTiles);
    revealed = new Set();
    // reset grid visuals
    Array.from(grid.children).forEach(c=>{ c.style.background=''; c.textContent=''; });
    updateMultiplier();
  });

  header.querySelector('#cashout').addEventListener('click', ()=>{
    const mulText = header.querySelector('#mineMul').textContent;
    const mul = parseFloat(mulText);
    const win = Math.floor(betAmount * (mul - 1));
    if(win > 0){
      Economy.payout(win);
      alert(`Cashed out! You won ${Economy.format(win)} coins.`);
    } else {
      alert('No winnings to cash out yet.');
    }
    refreshUI();
  });

  function refreshUI(){
    // simple refresh: reload page area
    container.innerHTML = '<div class="card">Round ended. Reloading...</div>';
    setTimeout(()=>renderMine(container, ctx), 600);
  }

  function generateMines(count, total){
    const set = new Set();
    while(set.size < count){
      set.add(Math.floor(Math.random()*total));
    }
    return set;
  }
}