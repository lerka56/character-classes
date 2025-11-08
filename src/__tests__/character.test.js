import Character from '../js/Character.js';
import Bowerman from '../js/Bowerman.js';
import Swordsman from '../js/Swordsman.js';
import Magician from '../js/Magician.js';
import Daemon from '../js/Daemon.js';
import Undead from '../js/Undead.js';
import Zombie from '../js/Zombie.js';

describe('Character class', () => {
  test('should create character with valid name and type', () => {
    const character = new Character('Hero', 'Bowman');
    expect(character.name).toBe('Hero');
    expect(character.type).toBe('Bowman');
    expect(character.health).toBe(100);
    expect(character.level).toBe(1);
  });

  test('should throw error for invalid name length', () => {
    expect(() => new Character('A', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
    expect(() => new Character('VeryLongNameHere', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('should throw error for invalid type', () => {
    expect(() => new Character('Hero', 'InvalidType')).toThrow('Неверный тип персонажа');
  });
});

describe('Character subclasses', () => {
  test('Bowman should have correct stats', () => {
    const bowman = new Bowerman('Legolas');
    expect(bowman.attack).toBe(25);
    expect(bowman.defence).toBe(25);
  });

  test('Swordsman should have correct stats', () => {
    const swordsman = new Swordsman('Aragorn');
    expect(swordsman.attack).toBe(40);
    expect(swordsman.defence).toBe(10);
  });

  test('Magician should have correct stats', () => {
    const magician = new Magician('Gandalf');
    expect(magician.attack).toBe(10);
    expect(magician.defence).toBe(40);
  });

  test('Daemon should have correct stats', () => {
    const daemon = new Daemon('Balrog');
    expect(daemon.attack).toBe(10);
    expect(daemon.defence).toBe(40);
  });

  test('Undead should have correct stats', () => {
    const undead = new Undead('Nazgul');
    expect(undead.attack).toBe(25);
    expect(undead.defence).toBe(25);
  });

  test('Zombie should have correct stats', () => {
    const zombie = new Zombie('Walker');
    expect(zombie.attack).toBe(40);
    expect(zombie.defence).toBe(10);
  });
});

describe('Character methods', () => {
  test('levelUp should increase level and stats', () => {
    const character = new Bowerman('Test');
    character.levelUp();
    expect(character.level).toBe(2);
    expect(character.attack).toBe(30);
    expect(character.defence).toBe(30);
    expect(character.health).toBe(100);
  });

  test('levelUp should throw error for dead character', () => {
    const character = new Bowerman('Test');
    character.health = 0;
    expect(() => character.levelUp()).toThrow('Нельзя повысить уровень умершего');
  });

  test('damage should decrease health', () => {
    const character = new Bowerman('Test');
    character.damage(20);
    expect(character.health).toBeLessThan(100);
  });

  test('damage should not decrease health below 0', () => {
    const character = new Bowerman('Test');
    character.damage(200);
    expect(character.health).toBe(0);
  });
});

describe('Edge cases', () => {
  test('should handle damage calculation correctly', () => {
    const character = new Bowerman('Test');
    const initialHealth = character.health;
    character.damage(10);
    expect(character.health).toBeLessThan(initialHealth);
  });

  test('should not allow level up when health is 0', () => {
    const character = new Bowerman('Test');
    character.health = 0;
    expect(() => character.levelUp()).toThrow('Нельзя повысить уровень умершего');
  });
});
