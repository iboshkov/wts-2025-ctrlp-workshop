const PDFDocument = require('pdfkit');
const fs = require('node:fs');

const doc = new PDFDocument({ size: 'A6' });
doc.pipe(fs.createWriteStream('./badge.pdf'));

doc.font('./Tektur.ttf');

doc.image("./bg.png", 0, 0, { 
    width: doc.page.width,
    height: doc.page.height
});

doc.fontSize(20);
// doc.fillColor('white');
doc.rect(20, 310, 230, 80).stroke("#FF0000")

doc.text('Nikola Dinevski\nChaos Engineering', 20, 310, {
    width: 230,
    height: 80,
    align: 'center'
});

doc.end();

