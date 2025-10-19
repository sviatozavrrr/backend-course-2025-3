const { program } = require('commander');
const fs = require('fs');
const path = require('path');

// Налаштування параметрів командного рядка
program
  .requiredOption('-i, --input <path>', 'Path to input JSON file')
  .option('-o, --output <path>', 'Path to output file')
  .option('-d, --display', 'Display result in console')
  .option('-v, --variety', 'Include flower variety in output')
  .option('-l, --length <number>', 'Filter by petal.length greater than number', parseFloat);

program.parse(process.argv);

const options = program.opts();

// Перевірка обовʼязкового файлу
if (!options.input) {
  console.error("Please, specify input file");
  process.exit(1);
}

// Перевірка існування файлу
if (!fs.existsSync(options.input)) {
  console.error("Cannot find input file");
  process.exit(1);
}

// Читання файлу
let rawData;
try {
  rawData = fs.readFileSync(options.input, 'utf-8');
} catch (err) {
  console.error("Помилка при читанні файлу:", err.message);
  process.exit(1);
}

// Обробка кожного рядка JSON (для твоєї структури "json lines")
const lines = rawData.split(/\r?\n/).filter(line => line.trim() !== '');
const results = [];

for (let line of lines) {
  try {
    const item = JSON.parse(line);

    // Фільтруємо по довжині пелюстки, якщо задано
    if (options.length && item['petal.length'] <= options.length) continue;

    // Формуємо рядок для виводу
    let outputLine = `${item['petal.length']} ${item['petal.width']}`;
    if (options.variety) outputLine += ` ${item['variety']}`;

    results.push(outputLine);
  } catch (err) {
    console.error("Помилка при парсингу рядка JSON:", err.message);
  }
}

// Вивід результату
if (results.length > 0) {
  if (options.display) {
    console.log(results.join('\n'));
  }

  if (options.output) {
    try {
      fs.writeFileSync(options.output, results.join('\n'), 'utf-8');
    } catch (err) {
      console.error("Помилка при записі у файл:", err.message);
    }
  }
}
