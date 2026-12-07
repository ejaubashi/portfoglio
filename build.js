import {mkdir,copyFile,cp,readFile,writeFile,rm} from 'node:fs/promises';
import {projects} from './projects.js';

const base=process.env.SITE_BASE || '/';
if(!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(base))throw new Error('SITE_BASE must be an absolute directory path ending in /');
await mkdir('dist',{recursive:true});
await rm('dist/proyectos',{recursive:true,force:true});
for(const file of ['style.css','app.js','projects.js'])await copyFile(file,'dist/'+file);
const html=(await readFile('index.html','utf8')).replace('<base href="/">',`<base href="${base}">`);
await writeFile('dist/index.html',html);
await writeFile('dist/404.html',html);
await writeFile('dist/.nojekyll','');
for(const route of ['contacto',...projects.map(project=>'proyectos/'+project.slug)]){
 await mkdir('dist/'+route,{recursive:true});
 await writeFile('dist/'+route+'/index.html',html);
}
await cp('public','dist/public',{recursive:true});
console.log('Built portfolio in dist/');
