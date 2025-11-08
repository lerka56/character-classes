import Bowerman from './Bowerman.js';
import Swordsman from './Swordsman.js';
import Magician from './Magician.js';
import Daemon from './Daemon.js';
import Undead from './Undead.js';
import Zombie from './Zombie.js';

// Пример использования
const bowman = new Bowerman('Legolas');
const swordsman = new Swordsman('Aragorn');
const magician = new Magician('Gandalf');
const daemon = new Daemon('Balrog');
const undead = new Undead('Nazgul');
const zombie = new Zombie('Walker');

console.log(bowman);
console.log(swordsman);
console.log(magician);
console.log(daemon);
console.log(undead);
console.log(zombie);
