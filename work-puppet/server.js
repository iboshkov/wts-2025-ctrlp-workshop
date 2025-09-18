const express = require('express');
const puppeteer = require('puppeteer');
const app = express();

app.get('/render', async (req, res) => {
    const browser = await puppeteer.launch({ headless: false });
    const page = await browser.newPage();

    console.log(decodeURIComponent(req.query.url));
    await page.goto(decodeURIComponent(req.query.url));

    const stream = await page.pdf({
        format: 'A6',
        printBackground: true,
    });

    await browser.close();
    
    res.send(stream);
});

app.listen(3001, (error) => {
    if (error) {
        console.error(error);
        process.exit(1);
    }

    console.log("Server is running on 3001");
});