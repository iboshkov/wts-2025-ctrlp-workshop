const puppeteer = require('puppeteer');
const fs = require('node:fs');

const speakers = ["Ilija", "Nikola", "Goce", "Sofija"];

async function main() {
    const browser = await puppeteer.launch({ headless: false });
    for (const speaker of speakers) {

        const page = await browser.newPage();

        await page.goto(`http://localhost:3000/template/badge?name=${speaker}&type=WORKATOR`);

        const stream = await page.pdf({
            format: 'A6',
            printBackground: true,
        });

        fs.writeFileSync(`pdfka ${speaker}.pdf`, stream);
    }
    await browser.close();
}

main().then(() => {
    console.log("Done");
}).catch((err) => {
    console.error(err);
});