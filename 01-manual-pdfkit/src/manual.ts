import PDFDocument from 'pdfkit';
import * as fs from 'fs';

const doc = new PDFDocument();

doc.pipe(fs.createWriteStream('manual-badge.pdf'));

doc.image('./assets/bg.png', 0, 0, { width: doc.page.width, height: doc.page.height });

// doc.rect(50, 600, 455, 140).stroke("#FF0000")

doc
   .font("./assets/Tektur.ttf", 45)
   .text('Salma Alam-Naylor', 50, 600, {
      width: 455,
      height: 140,
      align: 'center'
   });

doc.end();

console.log('PDF generated: manual-badge.pdf');