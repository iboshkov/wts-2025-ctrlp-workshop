import express, { Request, Response } from 'express';
import puppeteer, { Browser, Page } from 'puppeteer';

const app = express();
const port = 3001;

interface QueryParams {
  url?: string;
  format?: string;
}

app.get('/', (req: Request, res: Response) => {
  res.send('API is running!');
});

let browser: Browser | null = null;
puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] }).then((b: Browser) => {
  browser = b;
});

app.get('/render', async (req: Request<{}, {}, {}, QueryParams>, res: Response) => {
  const { url } = req.query;

  if (!url) {
    return res.status(400).send('URL parameter is required');
  }

  let page: Page | null = null;
  try {
    if (!browser) {
      return res.status(500).send('Browser not initialized');
    }

    page = await browser.newPage();
    await page.goto(url, { waitUntil: 'networkidle2' });

    const pdf = await page.pdf({
      format: (req.query.format ?? 'A6') as any,
      margin: { top: '0cm', right: '0cm', bottom: '0cm', left: '0cm' },
      printBackground: true
    });

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename=rendered.pdf'
    });
    res.send(Buffer.from(pdf));
  } catch (error) {
    console.error('Error generating PDF:', error);
    res.status(500).send('Error generating PDF: ' + (error as Error).message);
  } finally {
    if (page) {
      await page.close();
    }
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});