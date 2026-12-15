import {mkdir,copyFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});
for(const name of ['studio.html','studio.js','studio.css','effects.css','firebase-config.js','sky.png','school.png','closing.png','sunset.png','xlsx.full.min.js','LICENSE-SheetJS.txt']){
 await copyFile(name,'dist/'+name);
}
await copyFile('studio.html','dist/index.html');