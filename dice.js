// Dice: choose 1-6 or 1-100. Simpler UI with odds-based multiplier.
import * as Economy from '../economy.js';

export function renderDice(container, ctx){
  container.innerHTML = '';
  const card = document.createElement('div');
  card.className='card';
  card.innerHTML = `<div><label>Pick 1 - 6 (or choose 1-100 mode)</label></div>
    <div style="margin-top:8px">
      <select id="mode">
        <option value="6">1-6</option>
        <option value="100">1-100</option>
      </select>
      <input id="pick" type="number" min="1" value="1" style="width:80px;margin-left:8px"/>
      <button id="roll" class="btn" style="margin-left:8px">Roll</button>
    </div>
    <div id="result" style="margin-top:12px"></div>`;
  container.appendChild(card);

  const modeEl = card.querySelector('#mode');
  const pickEl = card.querySelector('#pick');
  const rollBtn = card.querySelector('#roll');
  const resultEl = card.querySelector('#result');

  modeEl.addEventListener('change', ()=>{
    const m = Number(modeEl.value);
    pickEl.max = m;
    pickEl.value = 1;
  });

  rollBtn.addEventListener('click', ()=>{
    const bet = ctx.getBet();
    const mode = Number(modeEl.value);
    const pick = Math.max(1, Math.min(mode, Number(pickEl.value)));
    const roll = Math.floor(Math.random()*mode)+1;
    const win = (roll === pick);
    // payout: fair odds = mode-1 to 1 => multiplier = mode (but house edge 5%)
    const multiplier = Math.max(1, mode * 0.95);
    if(win){
      const amount = Math.floor(bet * (multiplier - 1));
      Economy.payout(amount);
      resultEl.innerHTML = `<div style="color:var(--neon)">Rolled ${roll} — You Win ${Economy.format(amount)}!</div>`;
      // save to leaderboard
      saveToLeaderboard(amount);
    } else {
      Economy.payout(-bet);
      resultEl.innerHTML = `<div style="color:var(--danger)">Rolled ${roll} — You Lost ${Economy.format(bet)}</div>`;
    }
  });

  function saveToLeaderboard(amount){
    if(amount <= 0) return;
    const lb = JSON.parse(localStorage.getItem('neon_leaderboard')||'[]');
    lb.push({user: 'Guest', amount: amount, time: new Date().toISOString()});
    lb.sort((a,b)=>b.amount-a.amount);
    localStorage.setItem('neon_leaderboard', JSON.stringify(lb.slice(0,50)));
  }
}