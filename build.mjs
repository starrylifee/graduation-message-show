import {cp,mkdir,copyFile,readFile,writeFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});
await cp('fonts','dist/fonts',{recursive:true});
for(const name of ['og.png','tuilders.jpg','studio-preview.jpg','plane-preview.jpg','theater-preview.jpg','favicon.ico','favicon.svg','apple-touch-icon.png','icon-512.png','studio.html','studio.js','studio.css','effects.css','sky.png','school.png','closing.png','sunset.png','xlsx.full.min.js','LICENSE-SheetJS.txt']){
 await copyFile(name,'dist/'+name);
}
await copyFile('studio.html','dist/index.html');
// Public Firebase browser ID only. Never accept executable code or credentials from the config host.
const source = await readFile('firebase-config.js','utf8');
let apiKey = process.env.FIREBASE_WEB_API_KEY;
if (!apiKey) {
  const response = await fetch('https://grad-show-2026-starry.web.app/client.json', {
    redirect:'error', signal:AbortSignal.timeout(12000)
  });
  if (!response.ok) throw new Error('Firebase web configuration unavailable');
  const client = await response.json();
  if (client.projectId !== 'grad-show-2026-starry') throw new Error('Incorrect Firebase project');
  apiKey = client.apiKey;
}
if (!/^AIza[A-Za-z0-9_-]{35}$/.test(apiKey)) throw new Error('Invalid Firebase web configuration');
await writeFile('dist/firebase-config.js',source.replace('window.FB_CONFIG = {','window.FB_CONFIG = {\n  "apiKey": '+JSON.stringify(apiKey)+','));
