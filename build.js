import {mkdir,copyFile,cp,readFile,writeFile} from 'node:fs/promises';
const base=process.env.SITE_BASE || '/';
if(!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(base))throw new Error('SITE_BASE must be an absolute directory path ending in /');
await mkdir('dist',{recursive:true});
for(const file of ['style.css','app.js'])await copyFile(file,'dist/'+file);
const html=(await readFile('index.html','utf8')).replace('<base href="/">',`<base href="${base}">`);
await writeFile('dist/index.html',html);
await writeFile('dist/404.html',html);
await writeFile('dist/.nojekyll','');
for(const route of ['contacto','proyectos/mitsubishi','proyectos/safe-creative','proyectos/culmia','proyectos/repsol','proyectos/godaddy','proyectos/olephone','proyectos/navantia']){
 await mkdir('dist/'+route,{recursive:true});
 await writeFile('dist/'+route+'/index.html',html);
}
await cp('public','dist/public',{recursive:true});
console.log('Built portfolio in dist/');
