// npm i @fontsource/cinzel-decorative @fontsource/bungee playwright
// node render.js node_modules/@fontsource   — vizaton kopertinat te ../
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const fonts=process.argv[2];
const font=(name,pkg,file)=>`@font-face{font-family:${name};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(fonts,pkg,file)).toString('base64')})}`;
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log(e.message));
// fontet: paketat @fontsource/cinzel-decorative dhe @fontsource/bungee (node_modules)
await p.setContent(`<style>${font('Cinzel','cinzel-decorative','files/cinzel-decorative-latin-900-normal.woff2')}${font('Bungee','bungee','files/bungee-latin-400-normal.woff2')}</style><canvas width=900 height=1200></canvas>`);
await p.evaluate(()=>Promise.all([document.fonts.load('40px Cinzel'),document.fonts.load('40px Bungee')]));
for(const f of['art.js','games.js'])await p.addScriptTag({path:path.join(__dirname,f)});
for(const k of await p.evaluate(()=>window.keys)){const u=await p.evaluate(k=>draw(k),k);fs.writeFileSync(path.join(__dirname,'..',k+'.jpg'),Buffer.from(u.split(',')[1],'base64'));}
await b.close()})();
