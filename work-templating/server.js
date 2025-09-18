const express = require('express');
const fs = require('node:fs');
const ejs = require('ejs');
const app = express();

app.get('/template/:templateId', async (req, res) => {
    const templateId = req.params.templateId;
    const templateContent = fs.readFileSync(`./templates/${templateId}.html`, 'utf-8');
    const rendered = ejs.render(templateContent, req.query);
    res.send(rendered);
});

app.listen(3000, (error) => {
    if (error) {
        console.error(error);
        process.exit(1);
    }

    console.log("Server is running on 3000");
});