const KEY = 'neon_balance_v1';
const SOUND_KEY = 'neon_sound_v1';
const DAILY_KEY = 'neon_daily_v1';
const STARTING = 10000;

export function init(){
  if(localStorage.getItem(KEY) === null) localStorage.setItem(KEY, STARTING);
  if(localStorage.getItem(SOUND_KEY) === null) localStorage.setItem(SOUND_KEY, 'on');
}

export function getBalance(){
  return Number(localStorage.getItem(KEY) || 0);
}

export function setBalance(n){
  localStorage.setItem(KEY, Math.max(0, Math.floor(n)));
}

export function payout(amount){
  // positive = win, negative = loss
  const bal = getBalance() + Math.floor(amount);
  setBalance(bal);
  return bal;
}

export function format(n){ return Number(n).toLocaleString(); }

export function reset(){
  setBalance(STARTING);
  localStorage.removeItem(DAILY_KEY);
}

export function claimDaily(amount){
  const today = new Date().toISOString().slice(0,10);
  if(localStorage.getItem(DAILY_KEY) === today) return false;
  setBalance(getBalance() + amount);
  localStorage.setItem(DAILY_KEY, today);
  return true;
}

export function toggleSound(){
  const v = localStorage.getItem(SOUND_KEY) === 'on';
  localStorage.setItem(SOUND_KEY, v ? 'off' : 'on');
  return !v;
}

export function soundEnabled(){
  return localStorage.getItem(SOUND_KEY) === 'on';
}