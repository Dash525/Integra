export default {async fetch(req,env){
 const path=new URL(req.url).pathname
 if(path==='/inquiry'&&req.method==='POST'){
 const bad=()=>new Response('Invalid request',{status:400})
 if(!req.headers.get('content-type')?.startsWith('application/json'))return bad()
 const data=await req.json().catch(()=>null)
 if(!data||['name','email','message'].some((k,i)=>typeof data[k]!=='string'||!data[k].trim()||data[k].length>[100,254,2000][i])||!/^\S+@\S+$/.test(data.email))return bad()
 await env.DB.prepare('INSERT INTO inquiries(name,email,message) VALUES(?,?,?)').bind(data.name.trim(),data.email.trim(),data.message.trim()).run()
 return Response.json({saved:true})
 }
 if(!Object.hasOwn(files,path))return new Response('Not found',{status:404})
 const [type,body]=files[path]
 if(type==='image/jpeg')return new Response(Uint8Array.from(atob(body),c=>c.charCodeAt(0)),{headers:{'Content-Type':type,'Cache-Control':'private,max-age=86400'}})
 if(type==='video/mp4'){
 const bytes=Uint8Array.from(atob(body),c=>c.charCodeAt(0)),size=bytes.length
 const headers={'Content-Type':type,'Accept-Ranges':'bytes','Cache-Control':'private,max-age=86400'}
 const range=/^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range')||'')
 if(range){
 const start=range[1]?Number(range[1]):Math.max(0,size-Number(range[2])),end=range[1]?Math.min(size-1,Number(range[2]||size-1)):size-1
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
 headers['Content-Range']='bytes '+start+'-'+end+'/'+size
 return new Response(bytes.slice(start,end+1),{status:206,headers})
 }
 return new Response(bytes,{headers})
 }
 return new Response(body,{headers:{'Content-Type':type,'X-Content-Type-Options':'nosniff'}})
}}
