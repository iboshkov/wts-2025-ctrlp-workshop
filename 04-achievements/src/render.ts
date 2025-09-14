import * as fs from 'fs';
import axios from 'axios';

interface Achievement {
  code: string | null;
  id: number;
}

const data = fs.readFileSync('achievements.txt', 'utf-8');

const urls = data.split('\n').map(line => line.trim()).filter(line => line);

const codes: Achievement[] = urls.map((url, idx) => ({
  code: new URL(url).searchParams.get('code'),
  id: idx + 1
}));

const chunks: Achievement[][] = [];
const chunkSize = 10;
for (let i = 0; i < codes.length; i += chunkSize) {
  chunks.push(codes.slice(i, i + chunkSize));
}

async function main() {
  for (const chunk of chunks) {
    await Promise.all(chunk.map(async ({ code, id }) => {
      console.log(`Generating PDF for achievement ID: ${id}, Code: ${code}`);

      const templateUrl = `http://localhost:3000/template/achievement?code=${code}&id=${id}`;
      const rendererUrl = `http://localhost:3002/render?url=${encodeURIComponent(templateUrl)}&format=A5`;

      const res = await axios.get(rendererUrl, { responseType: 'arraybuffer' });
      fs.writeFileSync(`rendered/achievement-${id}.pdf`, res.data);
    }));
  }
}

main();