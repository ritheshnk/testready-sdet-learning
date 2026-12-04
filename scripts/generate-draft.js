import 'dotenv/config';
import { generateArticleDraft } from '../blog-content.js';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const draftsDir = path.join(root, 'content', 'drafts');
try {
  const draft = await generateArticleDraft();
  await fs.mkdir(draftsDir, { recursive: true });
  const filename = `${draft.publishedAt}-${draft.slug}.json`;
  await fs.writeFile(path.join(draftsDir, filename), `${JSON.stringify(draft, null, 2)}\n`, { flag: 'wx' });
  console.log(`Draft saved for review: content/drafts/${filename}`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
