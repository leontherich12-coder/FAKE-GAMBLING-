import * as Economy from '../economy.js';

export function renderCoinFlip(container, ctx){
  container.innerHTML = '';
  const card = document.createElement('div');
  card.className='card';
  card.innerHTML = `<div>Coin Flip — 2x payout</div>
    <div style="margin-top:8px">
      <select id="side"><option value="heads">Heads</option><option value="tails">Tails</option></select>
      <button id="flip" class="btn" style="margin-left:8px">Flip</button>
    </div>
    <div id="res" style="margin-top:12px"></div>`;
  container.appendChild(card);

  card.querySelector('#flip').addEventListener('click', ()=>{
    const bet = ctx.getBet();
    const pick = card.querySelector('#side').value;
    const roll = Math.random() < 0.5 ? 'heads' : 'tails';
    if(roll === pick){
      const win = Math.floor(bet * (2 - 1));
      Economy.payout(win);
      card.querySelector('#res').innerHTML = `<div style="color:var(--neon)">It's ${roll}. You win ${Economy.format(win)}!</div>`;
    } else {
      Economy.payout(-bet);
      card.querySelector('#res').innerHTML = `<div style="color:var(--danger)">It's ${roll}. You lost ${Economy.format(bet)}.</div>`;
    }
  });
}