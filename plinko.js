// Plinko: visual/physics is complex — implement a demo stub that animates a drop and returns a randomized slot multiplier.
// For a production physics-based plinko you'd integrate a physics engine (matter.js) — omitted for demo.
import * as Economy from '../economy.js';

export function renderPlinko(container, ctx){
  container.innerHTML = '';
  const card = document.createElement('div');
  card.className='card';
  card.innerHTML = `<div>Plinko (Demo)</div>
    <div style="margin-top:8px">
      <button id="drop" class="btn">Drop Ball</button>
      <div id="slot" style="margin-top:12px;font-size:18px"></div>
    </div>`;
  container.appendChild(card);

  const slotEl = card.querySelector('#slot');
  card.querySelector('#drop').addEventListener('click', ()=>{
    const bet = ctx.getBet();
    slotEl.textContent = 'Dropping...';
    // simulate a short animation via timeout and random slot
    const slots = [0.5, 1, 1.5, 2, 3, 5]; // multipliers
    const chosen = slots[Math.floor(Math.random()*slots.length)];
    setTimeout(()=>{
      const win = Math.floor(bet * (chosen - 1));
      if(win > 0){
        Economy.payout(win);
        slotEl.innerHTML = `Landed ${chosen}x — You won ${Economy.format(win)}!`;
      } else {
        Economy.payout(-bet);
        slotEl.innerHTML = `Landed ${chosen}x — You lost ${Economy.format(bet)}.`;
      }
    }, 800);
  });
}