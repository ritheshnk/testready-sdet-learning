import { readFile, writeFile } from 'node:fs/promises';

const path = 'app/blogs/[slug]/page.jsx';
let source = await readFile(path, 'utf8');
const dynamicDeclaration = "export const dynamic='force-dynamic';";
if (!source.includes(dynamicDeclaration)) {
  throw new Error(`Expected ${path} to declare its server-rendered mode.`);
}
source = source.replace(
  dynamicDeclaration,
  "export const dynamic='force-static';\nexport function generateStaticParams(){return blogPosts.map(post=>({slug:post.slug}));}",
);
source = source.replace('const db=getAdminDb();', "const db=process.env.GITHUB_PAGES==='true'?null:getAdminDb();");
await writeFile(path, source);
console.log('Prepared seeded blog articles for the static GitHub Pages preview.');
