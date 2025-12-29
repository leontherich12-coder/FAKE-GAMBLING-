// Simple crash game: multiplier increases until random crash point. User must cash out.
import * as Economy from '../economy.js';

export function renderCrash(container, ctx){
  container.innerHTML = '';
  let bet = ctx.getBet();
  let running = false;
  let multiplier = 1;
  let crashPoint = 1 + Math.random()*10; // crash between 1x and 11x
  let interval;
  const card = document.createElement('div');
  card.className='card';
  card.innerHTML = `<div style="display:flex;justify-content:space-between">
    <div>Crash Game — Bet: ${Economy.format(bet)}</div>
    <div>Crash at: <strong id="crashAt">${crashPoint.toFixed(2)}x</strong></div>
  </div>
  <div style="margin-top:12px">
    <div style="font-size:28px" id="mul">${multiplier.toFixed(2)}x</div>
    <div style="margin-top:8px">
      <button id="start" class="btn">Start</button>
      <button id="cash" class="btn" disabled>Cashout</button>
    </div>
  </div>`;
  container.appendChild(card);

  const mulEl = card.querySelector('#mul');
  const startBtn = card.querySelector('#start');
  const cashBtn = card.querySelector('#cash');

  startBtn.addEventListener('click', ()=>{
    if(running) return;
    running = true;
    bet = ctx.getBet();
    multiplier = 1;
    crashPoint = 1 + Math.random()*10;
    card.querySelector('#crashAt').textContent = `${crashPoint.toFixed(2)}x`;
    startBtn.disabled = true;
    cashBtn.disabled = false;
    interval = setInterval(()=>{
      multiplier *= 1 + (0.02 + Math.random()*0.03);
      mulEl.textContent = multiplier.toFixed(2) + 'x';
      if(multiplier >= crashPoint){
        // crashed
        clearInterval(interval);
        running = false;
        startBtn.disabled = false;
        cashBtn.disabled = true;
        Economy.payout(-bet);
        mulEl.textContent = `BOOM ${multiplier.toFixed(2)}x`;
        alert('Crashed! You lost your bet.');
      }
    }, 120);
  });

  cashBtn.addEventListener('click', ()=>{
    if(!running) return;
    running = false;
    clearInterval(interval);
    startBtn.disabled = false;
    cashBtn.disabled = true;
    // user cashes out at current multiplier
    const win = Math.floor(bet * (multiplier - 1));
    if(win > 0) Economy.payout(win);
    alert(`Cashed out at ${multiplier.toFixed(2)}x — Win: ${Economy.format(win)}`);
  });
}