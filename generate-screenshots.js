// generate-screenshots.js
const path = require('path');
const fs = require('fs');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    defaultViewport: {
      width: 1242,
      height: 2688,
      deviceScaleFactor: 1,
    },
  });

  const page = await browser.newPage();

  const filePath = 'file://' + path.resolve(__dirname, 'index.html');
  await page.goto(filePath, { waitUntil: 'networkidle0' });

  // .appshot 要素を全部取得して、それぞれスクショ
  const appshots = await page.$$('.appshot');

  if (appshots.length === 0) {
    console.error('No .appshot elements found.');
    await browser.close();
    process.exit(1);
  }

  // 出力ディレクトリ
  const outDir = path.resolve(__dirname, 'output');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

  let index = 1;
  for (const shot of appshots) {
    const filename = path.join(outDir, `recota-shot-${index}.png`);
    await shot.screenshot({
      path: filename,
      omitBackground: false,
    });
    console.log('Saved:', filename);
    index++;
  }

  await browser.close();
})();
