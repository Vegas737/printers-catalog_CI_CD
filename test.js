const assert = require("assert");
const fs = require("fs");
const { printers } = require("./printers.js");

console.log("Запуск автотестов каталога принтеров...");

assert(Array.isArray(printers) && printers.length > 0, "Каталог принтеров пуст!");

const currentYear = new Date().getFullYear() + 1;
for (const p of printers) {
  assert(p.model && p.model.trim().length > 0, `Пустая модель у товара id=${p.id}`);
  assert(typeof p.price === "number" && p.price > 0, `Некорректная цена у "${p.model}"`);
  assert(
    Number.isInteger(p.year) && p.year >= 1950 && p.year <= currentYear,
    `Некорректный год выпуска (${p.year}) у "${p.model}"`
  );
  assert(p.image && p.image.trim().length > 0, `Нет ссылки на картинку у "${p.model}"`);
}

const html = fs.readFileSync("index.html", "utf8");
assert(html.includes('id="tab-catalog"'), "Отсутствует вкладка каталога");
assert(html.includes('id="tab-auth"'), "Отсутствует вкладка авторизации");
assert(html.includes('id="catalog-grid"'), "Отсутствует контейнер для карточек");

const countMatch = html.match(/(\d+)\s*позиц/i);
assert(countMatch, "В index.html не найдена надпись с количеством позиций");

const displayedCount = Number(countMatch[1]);
assert.strictEqual(
  displayedCount,
  printers.length,
  `Несовпадение счётчика (${displayedCount}) и числа принтеров (${printers.length})`
);

console.log(`Все тесты пройдены! Проверено товаров: ${printers.length}`);
