const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  // Set a wide desktop viewport
  await page.setViewport({ width: 1440, height: 900 });

  const url = 'http://localhost:8080/#/srh';
  console.log(`Navigating to ${url} ...`);

  await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });

  // Wait extra time for animations / images to settle
  await new Promise(r => setTimeout(r, 4000));

  // Scroll to bottom to trigger lazy-loaded content
  await page.evaluate(async () => {
    await new Promise(resolve => {
      let total = 0;
      const dist = 200;
      const timer = setInterval(() => {
        window.scrollBy(0, dist);
        total += dist;
        if (total >= document.body.scrollHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 100);
    });
  });

  // Scroll back to top
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 1500));

  const outputPath = path.resolve(__dirname, 'HangSrh-page.pdf');
  console.log(`Saving PDF to: ${outputPath}`);

  await page.pdf({
    path: outputPath,
    format: 'A4',
    printBackground: true,
    margin: { top: '10mm', bottom: '10mm', left: '10mm', right: '10mm' },
  });

  await browser.close();
  console.log('Done! PDF saved successfully.');
})();
