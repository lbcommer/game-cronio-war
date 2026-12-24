// Juega partidas completas sin gráficos para comprobar el motor y el equilibrio: node tests/partidas.js
const fs = require('fs'), path = require('path');
eval(fs.readFileSync(path.join(__dirname, '../src/sim.js'), 'utf8') + `
for (const d of ['facil', 'normal', 'dificil']) for (const seed of [1, 22, 333, 4]) {
  newGame(d, seed); let next = 0;
  while (!S.over && S.t < 1500) { step(); if (S.t > next) { next++; pilot(); } }
  console.log(d.padEnd(8), String(seed).padEnd(4), (S.over || 'sin terminar').padEnd(13), Math.round(S.t) + ' s');
}`);
