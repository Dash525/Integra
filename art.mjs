import {writeFileSync} from 'node:fs'
let defs='',body=''
function grad(id,colors,x='0%',y='0%',u='100%',v='100%'){
 defs+='<linearGradient id="'+id+'" x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'">'+colors.split(' ').map((c,i,a)=>'<stop offset="'+i/(a.length-1)+'" stop-color="#'+c+'"/>').join('')+'</linearGradient>'
}
for(const b of [3,12,38])defs+='<filter id="blur'+b+'" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="'+b+'"/></filter>'
let colors=['35e7ff','4885ff','b282ff']
grad('wave','0b0f15 146c9a 50ecff 3086ff 6855ff c38cff 492da4 100d1f','0%','0%','100%','0%')
for(let i=0;i<56;i++){
 let t=i/55, y=260+220*t
 let d='M -30 '+y+' C 165 '+(60+t*500)+' 240 '+(610-t*220)+' 475 362 S 730 '+(165+t*480)+' 974 '+(240+t*140)
 body+='<path d="'+d+'" fill="none" stroke="url(#wave)" stroke-width="'+(i%11===0?1.9:.8)+'" opacity="'+(.24+.45*t)+'"/>'
}
body+='<g transform="translate(470 360) skewX(-24)">'
for(let i=2;i>=0;i--){
 let c=colors[i],x=(i-1)*137-51,y=i===0?-83:-213,h=i===1?444:308
 let dark=['042338','061444','170937'][i],mid=['146590','1643b8','5333a4'][i]
 grad('face'+i,'ffffff '+c+' '+mid+' '+dark+' 060b1c '+dark+' '+mid+' '+c+' eafcff','-10%','0%','115%','100%')
 grad('edge'+i,'ffffff '+c+' '+dark+' '+mid+' '+c+' ffffff','0%','0%','0%','100%')
 grad('side'+i,mid+' '+dark+' 03081a '+mid+' '+c+' '+dark,'0%','0%','0%','100%')
 body+='<g transform="translate('+x+' '+y+')">'
 body+='<rect width="105" height="'+h+'" fill="#'+c+'" opacity=".54" filter="url(#blur38)"/>'
 body+='<path d="M0 0L23 -16H128L105 0Z" fill="url(#edge'+i+')" stroke="#'+c+'"/>'
 body+='<path d="M105 0L128 -16V'+(h-16)+'L105 '+h+'Z" fill="url(#side'+i+')" stroke="#'+c+'" stroke-width="1.4"/>'
 body+='<rect width="105" height="'+h+'" rx="2" fill="url(#face'+i+')" stroke="url(#edge'+i+')" stroke-width="3"/>'
 for(let j=1;j<105;j+=3)body+='<path d="M'+j+' 2V'+(h-2)+'" stroke="white" opacity=".065"/>'
 body+='<path d="M3 3H102V'+(h*.28)+'L3 '+(h*.58)+'Z" fill="white" opacity=".09"/>'
 for(let j of [4,99,114,122])body+='<path d="M'+j+' '+(j>105?-5:2)+'v'+(h-4)+'" stroke="#'+c+'" opacity=".68"/>'
 for(let [a,b] of [[0,0],[105,h]])body+='<circle cx="'+a+'" cy="'+b+'" r="19" fill="#'+c+'" filter="url(#blur12)"/><circle cx="'+a+'" cy="'+b+'" r="5" fill="white" filter="url(#blur3)"/>'
 body+='</g>'
}
writeFileSync('web/mark.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 720"><defs>'+defs+'</defs>'+body+'</g></svg>')
