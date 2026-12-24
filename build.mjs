import {readFileSync as read,writeFileSync,mkdirSync,cpSync,existsSync} from 'node:fs'
const files={'/':['text/html;charset=utf-8',read('web/index.html','utf8')],'/app.js':['text/javascript;charset=utf-8',read('web/app.js','utf8')],'/mark.svg':['image/svg+xml',read('web/mark.svg','utf8')]}
for(const asset of ['bar0','bar1','bar2','wave'])files['/'+asset+'.svg']=['image/svg+xml',read('web/'+asset+'.svg','utf8')]
for (const name of ['visit','redesign','voice','lead'])files['/'+name+'.mp4']=['video/mp4',read('web/'+name+'.mp4','base64')]
for (const name of ['redesign','voice','lead'])files['/'+name+'.jpg']=['image/jpeg',read('web/'+name+'.jpg','base64')]
mkdirSync('dist/server',{recursive:true})
if(existsSync('.openai/hosting.json')){mkdirSync('dist/.openai',{recursive:true});cpSync('.openai/hosting.json','dist/.openai/hosting.json')}
cpSync('drizzle','dist/drizzle',{recursive:true})
writeFileSync('dist/server/index.js','const files='+JSON.stringify(files)+';\n'+read('worker.mjs','utf8'))
