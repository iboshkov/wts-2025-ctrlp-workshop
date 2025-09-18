const ejs = require('ejs');
const fs = require('node:fs');

const templateHtml = fs.readFileSync('./template.html', 'utf-8');

const speakers = ["Ilija Boshkov", "Nikola Dinevski", "Sam Altman"];

for (const speaker of speakers) {
    const html = ejs.render(templateHtml, {
        type: "SPEAKER",
        name: speaker
    });
    
    fs.writeFileSync(`./${speaker}.html`, html);
}