import * as Economy from './economy.js';
import {renderMine} from './games/mine.js';
import {renderDice} from './games/dice.js';
import {renderPlinko} from './games/plinko.js';
import {renderCoinFlip} from './games/coinflip.js';
import {renderCrash} from './games/crash.js';
import {renderRoulette} from './games/roulette.js';
import {renderLeaderboard} from './leaderboard.js';

const gameArea = document.getElementById('gameArea');
const balanceEl = document.getElementById('balance');
const betInput = document.getElementById('betInput');
const dailyBtn = document.getElementById('dailyBtn');
const resetBtn = document.getElementById('resetBtn');
const soundToggle = document.getElementById('soundToggle');
const gameButtons = document.querySelectorAll('.game-btn');
const presets = document.querySelectorAll('.preset');

function updateBalanceUI(){
  balanceEl.textContent = `Coins: ${Economy.format(Economy.getBalance())}`;
}

function setActiveButton(target){
  gameButtons.forEach(b=>b.classList.toggle('active', b===target));
}

function loadGame(name){
  gameArea.innerHTML = '';
  switch(name){
    case 'mine': renderMine(gameArea, {getBet:getBet, payout:Economy.payout, updateBalance:updateBalanceUI}); break;
    case 'dice': renderDice(gameArea, {getBet:getBet, payout:Economy.payout, updateBalance:updateBalanceUI}); break;
    case 'plinko': renderPlinko(gameArea, {getBet:getBet, payout:Economy.payout, updateBalance:updateBalanceUI}); break;
    case 'coinflip': renderCoinFlip(gameArea, {getBet:getBet, payout:Economy.payout, updateBalance:updateBalanceUI}); break;
    case 'crash': renderCrash(gameArea, {getBet:getBet, payout:Economy.payout, updateBalance:updateBalanceUI}); break;
    case 'roulette': renderRoulette(gameArea, {getBet:getBet, payout:Economy.payout, updateBalance:updateBalanceUI}); break;
    case 'leaderboard': renderLeaderboard(gameArea); break;
    default: gameArea.innerHTML = '<div class="card">Unknown game</div>';
  }
}

function getBet(){
  let val = Number(betInput.value) || 0;
  if(betInput.value === 'all') val = Economy.getBalance();
  return Math.max(1, Math.floor(val));
}

gameButtons.forEach(btn=>{
  btn.addEventListener('click', ()=>{ setActiveButton(btn); loadGame(btn.dataset.game); });
});

presets.forEach(p=>{
  p.addEventListener('click', (e)=>{
    const v = e.target.dataset.value;
    if(v === 'all') betInput.value = Economy.getBalance();
    else betInput.value = Number(v);
  });
});

dailyBtn.addEventListener('click', ()=>{
  const added = Economy.claimDaily(500);
  alert(added ? 'Collected daily coins: +500' : 'Daily already claimed today.');
  updateBalanceUI();
});

resetBtn.addEventListener('click', ()=>{
  if(confirm('Reset balance to starting amount? This clears leaderboard too.')){
    Economy.reset();
    updateBalanceUI();
    localStorage.removeItem('neon_leaderboard');
    alert('Reset');
  }
});

soundToggle.addEventListener('click', ()=>{
  const on = Economy.toggleSound();
  soundToggle.textContent = `Sound: ${on ? 'On' : 'Off'}`;
});

// initial
Economy.init();
updateBalanceUI();
loadGame('mine');