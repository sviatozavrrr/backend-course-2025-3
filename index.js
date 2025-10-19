#!/usr/bin/env node

const fs = require('fs');
const { program } = require('commander');

// Налаштування параметрів командного рядка
program
  .requiredOption('-i, --input <path>', 'Input JSON file')  // обов'язковий
  .option('-o, --output <path>', 'Output file')            // необов'язковий
  .option('-d, --display', 'Display result in console');   // необов'язковий

program.parse(process.argv);

const options = program.opts();

// Перевірка наявності обов'язкового параметру
if (!options.input) {
  console.error('Please, specify input file');
  process.exit(1);
}

// Читаємо файл
let data;
try {
  data = fs.readFileSync(options.input, 'utf-8');
} catch (err) {
  console.error('Cannot find input file');
  process.exit(1);
}

// Парсимо JSON
try {
  data = JSON.parse(data);
} catch (err) {
  console.error('Invalid JSON format in input file');
  process.exit(1);
}

// Вивід у консоль, якщо задано -d
if (options.display) {
  console.log(data);
}

// Запис у файл, якщо задано -o
if (options.output) {
  try {
    fs.writeFileSync(options.output, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Cannot write to output file');
    process.exit(1);
  }
}

// Якщо не задано ні -o, ні -d, програма нічого не робить
