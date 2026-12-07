import {createHash} from 'node:crypto';
import {mkdir,cp,readFile,writeFile,rm} from 'node:fs/promises';
import {projects} from './projects.js';

const base=process.env.SITE_BASE || '/';
if(!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(base))throw new Error('SITE_BASE must be an absolute directory path ending in /');
await mkdir('dist',{recursive:true});
await rm('dist/proyectos',{recursive:true,force:true});
const appSource=await readFile('app.js','utf8');
const projectSource=await readFile('projects.js','utf8');
const styleSource=await readFile('style.css','utf8');
// Keep the app, project list, and styles on the same release when Pages caches assets.
const version=createHash('sha256').update(appSource).update(projectSource).update(styleSource).digest('hex').slice(0,12);
await writeFile('dist/style.css',styleSource);
await writeFile('dist/projects.js',projectSource);
await writeFile('dist/app.js',appSource.replace('./projects.js',`./projects.js?v=${version}`));
const html=(await readFile('index.html','utf8'))
 .replace('<base href="/">',`<base href="${base}">`)
 .replace('href="style.css"',`href="style.css?v=${version}"`)
 .replace('src="app.js"',`src="app.js?v=${version}"`);
await writeFile('dist/index.html',html);
await writeFile('dist/404.html',html);
await writeFile('dist/.nojekyll','');
for(const route of ['contacto',...projects.map(project=>'proyectos/'+project.slug)]){
 await mkdir('dist/'+route,{recursive:true});
 await writeFile('dist/'+route+'/index.html',html);
}
await cp('public','dist/public',{recursive:true});
console.log('Built portfolio in dist/');
