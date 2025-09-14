import express, { Request, Response } from 'express';
import * as ejs from 'ejs';
import * as fs from 'fs';
import * as path from 'path';

const app = express();
const port = 3000;

interface TemplateParams {
  templateId: string;
}

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('Templating API is running!');
});

app.get('/template/:templateId', async (req: Request<TemplateParams, string, {}, Record<string, any>>, res: Response) => {
  try {
    const templatePath = path.join(__dirname, '../', `templates/${req.params.templateId}.html`);
    const template = fs.readFileSync(templatePath, 'utf-8');

    const html = ejs.render(template, req.query);

    res.send(html);
  } catch (error) {
    console.error('Error generating template:', error);
    res.status(500).json({ error: 'Error generating template' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});