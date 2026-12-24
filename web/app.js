const $=s=>document.querySelector(s)
function accordion(id,items){
 $(id).innerHTML=items.map(([title,desc],i)=>'<details '+(i===0&&id!=='#questions'?'open':'')+'><summary>'+title+'</summary><p>'+desc+'</p></details>').join('')
}
accordion('#list',[
['Website redesign','Replace an outdated website with a modern, mobile-friendly design, clear service information, and an easy contact or booking flow.'],
['Voice AI receptionist','Answer routine calls, share hours and pricing, and book appointments. Route urgent or unusual requests to a person.'],
['Speed-to-lead automation','Respond to a new form submission by text, call, or email. Ask a qualifying question and offer a time to talk.'],
['Missed-call text-back','Send an automatic text after a missed call so the caller can explain what they need while your team is busy.'],
['AI websites and chatbots','Give visitors answers from your service catalog and collect contact details when they’re ready to book.'],
['AI CRM','Keep customer records in one place. Summarize calls, update deal stages, and flag leads that need attention.'],
['Lead generation and attribution','Connect ads, search, and referral traffic to actual bookings so you can see which channels bring in customers.'],
['Reactivation campaigns and ads','Reach past customers with relevant reminders, such as a seasonal tune-up or a return visit.'],
['Custom AI agents','Connect tasks across apps. An agent can read a request, check availability, draft a reply, and wait for approval.'],
['Full business automation','Map how work moves through your business, then connect your intake, scheduling, sales, and support tools.']])
accordion('#steps',[['Define your project','We review your website or workflow, understand your goals, and agree on the scope and deliverables.'],['Build and test','We design your website or build an automation, then test mobile layouts, forms, and real-world workflow scenarios.'],['Launch or run a pilot','We review the work with your team, hand off your website or run a supervised automation pilot before expanding.']])
accordion('#questions',[['Can I keep my current tools?','We check your existing phone, calendar, and customer systems first. Integration options depend on what each platform allows and your account permissions.'],['What does a project cost?','Our Website Redesign package is $1,500. Voice AI and Lead Follow-up have separate starting setup and monthly support prices. Third-party fees, usage and any work beyond the package scope are quoted separately.'],['Can a person take over?','Yes. We agree on handoff rules with you, including which requests require approval or a direct transfer.'],['What should I bring to a first call?','One example of a repetitive task, how often it happens, and the tools you use today. Sample data is enough.']])
const cases=[
['Business','Missed call to booked visit','A plumber is on a job when a potential customer calls. See how a text conversation can turn that missed call into an appointment.','A missed call triggers a text. “Sorry we missed you. How can we help?”','Sam replies, “My faucet leaks. Can you come tomorrow?” The assistant offers 10 AM.','Sam accepts. The calendar and customer record update, and Sam gets a confirmation.'],
['Professional','A new client inquiry','A consultant receives a website inquiry during a meeting. The assistant handles the first exchange.','Jordan requests a consultation through the website.','The assistant asks about the project and shares available times.','Jordan picks Tuesday. A project summary appears alongside the calendar invite.'],
['Home','A shared family calendar','A school email arrives with a new practice schedule. See how a household assistant keeps everyone updated.','The assistant finds the new practice time in the email.','It flags a conflict with a piano lesson and asks which event to move.','A parent approves the change. The family calendar updates and everyone gets a reminder.']]
function select(i,play=false){
 const [label,title,desc,...steps]=cases[i]
 $('#scenario').textContent=title
 $('#intro').textContent=desc
 document.querySelectorAll('.tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 $('.flow').className='flow'
 $('.flow').innerHTML='<div class="sample">Simulation · Sample data</div>'+steps.map(t=>'<div class="step"><i>✓</i><span>'+t+'</span></div>').join('')
 $('#run').textContent='Play walkthrough'
 $('#run').onclick=()=>{ $('.flow').classList.remove('run');void $('.flow').offsetWidth;$('.flow').classList.add('run');$('#run').textContent='Replay walkthrough'}
 if(play)$('#run').click()
}
cases.forEach(([name],i)=>{let b=document.createElement('button');b.className='btn';b.textContent=name;b.onclick=()=>select(i,true);$('.tabs').append(b)})
select(0)
function toggle(){let open=$('nav').classList.toggle('open');$('.menu').setAttribute('aria-expanded',open);$('.menu').textContent=open?'×':'☰'}
$('.menu').onclick=toggle
$('nav').onclick=()=>{if($('.open'))toggle()}
const modal=$('dialog'),form=$('form')
document.querySelectorAll('[data-contact]').forEach(b=>b.onclick=()=>{if($('.open'))toggle();if(form.hidden){form.hidden=false;$('#status').textContent=''}modal.showModal()})
$('.close').onclick=()=>modal.close()
form.onsubmit=async e=>{
 e.preventDefault()
 let data=Object.fromEntries(new FormData(form))
 if(!data.message.trim()){ $('#status').textContent='Please add project details.';return }
 $('form button').disabled=true
 $('#status').textContent='Sending…'
 try{
 let result=await fetch('/inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 if(!result.ok||!(await result.json()).saved)throw Error()
 form.reset();form.hidden=true;$('#status').textContent='Thank you. Your inquiry has been received.'
 }catch{$('#status').textContent='Your inquiry could not be saved. Please try again.'}
 finally{$('form button').disabled=false}
}
const plans=[
['Website Redesign','Our specialty','$1,500','One-time project','Optional maintenance quoted separately','For businesses that want a modern, professional website that makes it simple for customers to find services and get in touch.',['Redesign of up to five core pages','Custom layout, style and mobile-responsive design','Clear service pages and conversion-focused calls to action','Contact form setup and basic on-page SEO','Launch testing, handoff and one revision round'],'We review your existing site, agree on the design and page scope, then test contact forms and mobile layouts before launch.','Start a redesign'],
['Voice AI Receptionist','Call coverage','$750','Starting setup fee','+ $199/month support','For teams that miss calls while serving customers, working on site, or outside business hours.',['Voice assistant configured for hours, service area and FAQs','Missed-call text-back and customer intake','Appointment booking through an agreed calendar','Handoff rules for urgent or unusual requests'],'Test a booking, an after-hours call, and a request that needs a person. Phone and AI usage are billed separately.','Request a quote'],
['Lead Follow-up','Sales automation','$1,000','Starting setup fee','+ $149/month support','For businesses that collect inquiries across channels and need a reliable, organized way to follow up.',['Website form or chatbot lead capture','Immediate text or email follow-up','CRM pipeline with lead details and reminders','Source tracking and follow-up task routing'],'Test a sample lead from intake through CRM assignment. CRM subscriptions and message usage are billed separately.','Request a quote']]
$('.plans').innerHTML=plans.map(([title,tag,price,billing,monthly,fit,items,test,cta])=>'<article><span class="plan-tag">'+tag+'</span><h3>'+title+'</h3><div class="plan-price"><strong>'+price+'</strong><span>'+billing+'</span><small>'+monthly+'</small></div><p>'+fit+'</p><ul>'+items.map(item=>'<li>'+item+'</li>').join('')+'</ul><strong class="scope-label">What to expect</strong><p class="scope">'+test+'</p><button class="btn">'+cta+'</button></article>').join('')
document.querySelectorAll('article button').forEach((b,i)=>b.onclick=()=>{
 const field=$('textarea')
 field.value=field.value.replace(/^Package: [^\n]+\n*/,'')
 field.value='Package: '+plans[i][0]+'\n'+field.value
 $('[data-contact]').click()
})
const film=$('#movie'),video=$('video'),art=$('.art'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
function watch(){
 film.showModal()
 if(!video.hasAttribute('src'))video.src='/visit.mp4'
 video.currentTime=0
 video.play().catch(()=>{})
}
$('#watch-film').onclick=watch
$('#movie .close').onclick=$('.after a').onclick=()=>film.close()
film.onclose=()=>video.pause()
film.onclick=e=>{if(e.target===film)film.close()}
const clamp=v=>Math.min(1,Math.max(-1,v))
let x=0,y=0,scroll=0,frame
function render(){
 frame=0
 let p=reduce.matches?0:scroll
 let a=reduce.matches?0:x,b=reduce.matches?0:y
 const s=art.style
 s.setProperty('--ry',a*24+p*24+'deg')
 s.setProperty('--rx',-b*18-p*10+'deg')
 s.setProperty('--spread',p*10+Math.abs(a)*4+'%')
 s.setProperty('--rise',b*7-p*16+'%')
}
function update(){if(!frame)frame=requestAnimationFrame(render)}
art.onpointermove=e=>{
 if(e.pointerType==='touch'||reduce.matches)return
 const r=art.getBoundingClientRect()
 x=clamp((e.clientX-r.left)/r.width*2-1);y=clamp((e.clientY-r.top)/r.height*2-1);update()
}
art.onpointerleave=()=>{x=y=0;update()}
function move(){art.classList.toggle('lift',window.scrollY>18);let p=clamp(window.scrollY/(innerHeight*.72));if(scroll!==p){scroll=p;update()}}
addEventListener('scroll',move,{passive:true});move();reduce.onchange=update
const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.classList.add('revealing');reveal.unobserve(target)}
}))
document.querySelectorAll('article,.split>div,.panel,.tools,.tabs').forEach(el=>{
 if(el.matches('article')){
 el.style.setProperty('--delay',Array.from(el.parentNode.children).indexOf(el)*85+'ms')
 el.onpointermove=e=>{if(e.pointerType==='touch'||reduce.matches)return
 let r=el.getBoundingClientRect();el.style.setProperty('--px',e.clientX-r.left+'px');el.style.setProperty('--py',e.clientY-r.top+'px')}
 }
 reveal.observe(el)
})
new IntersectionObserver(([e])=>{ $('.stage img').style.animationPlayState=e.isIntersecting?'running':'paused'}).observe(art)

const walkthroughs=[
 {id:'redesign',title:'Website Redesign',description:'See a sample outdated website become a modern, mobile-friendly design with a clearer contact flow.',rows:[
 ['The first impression','An outdated site can make it hard to find services or get in touch.'],
 ['A clearer design','We rebuild the layout around clear content, a visible call to action, and a modern visual identity.'],
 ['Made for mobile','A responsive layout helps visitors browse and request service on any screen.'],
 ['Ready for launch','We test the contact flow, mobile layout, and handoff before launch.']
 ]},
 {id:'voice',title:'Voice AI Receptionist',description:'Watch a simulated after-hours call become a confirmed appointment, from greeting to booking.',rows:[
 ['A call comes in','A customer calls outside normal hours and the assistant picks up.'],
 ['A natural conversation','The assistant asks the caller what they need and captures details.'],
 ['Check availability','The assistant looks up open calendar slots and offers a time.'],
 ['The visit is booked','After the caller agrees, the workflow updates the calendar and queues confirmation.']
 ]},
 {id:'lead',title:'Speed-to-Lead Automation',description:'See a new website inquiry receive a quick response, get qualified, and reach the sales team.',rows:[
 ['A new lead arrives','A prospect fills out a website form asking about a kitchen remodel.'],
 ['Instant follow-up','A text acknowledges the lead and asks a qualifying question.'],
 ['Qualify the opportunity','The conversation records the prospect’s project timeline and interest.'],
 ['Update the CRM','The workflow saves the details, assigns an owner, and creates a follow-up task.']
 ]}
]
const discColors=['#67efd9','#8bbaff','#c39bff']
const discNames=['Website redesign','Voice AI','Speed-to-lead']
const glyphs=['▣','≋','↗']
const track=$('.gallery-track'),stage=$('.gallery-stage'),rig=$('.disc-rig')
rig.innerHTML=walkthroughs.map((d,i)=>`<button class="disc ${d.id}" data-i="${i}" aria-label="Explore ${d.title}"><span class="disc-face"><span class="disc-type">${discNames[i]}</span><span class="disc-icon">${glyphs[i]}</span></span><span class="disc-hub"></span><span class="disc-focus"></span></button>`).join('')
const discs=[...rig.children],dots=[...$('.gallery-progress').children]
let galleryIndex=-1,galleryFrame=0
function showDisc(i){
 i=Math.max(0,Math.min(2,i))
 if(i===galleryIndex)return
 galleryIndex=i
 discs.forEach((el,j)=>{let off=j-i;el.style.setProperty('--offset',off);el.style.setProperty('--abs',Math.abs(off));el.classList.toggle('selected',j===i);el.setAttribute('aria-current',j===i?'true':'false')})
 dots.forEach((el,j)=>el.classList.toggle('active',j===i))
 $('#gallery-title').textContent=walkthroughs[i].title
 $('#gallery-description').textContent=walkthroughs[i].description
 $('#prev-disc').disabled=i===0;$('#next-disc').disabled=i===2
}
function galleryRange(){return Math.max(1,track.offsetHeight-stage.offsetHeight)}
function syncGallery(){
 galleryFrame=0
 let top=track.getBoundingClientRect().top
 let position=Math.max(0,Math.min(1,-top/galleryRange()))*2
 showDisc(Math.round(position))
 discs.forEach((el,j)=>{let off=j-position;el.style.setProperty('--offset',off);el.style.setProperty('--abs',Math.abs(off));el.style.zIndex=String(10-Math.round(Math.abs(off)*3))})
}
function requestGallery(){if(!galleryFrame)galleryFrame=requestAnimationFrame(syncGallery)}
function navigateDisc(i){
 i=Math.max(0,Math.min(2,i))
 const top=window.scrollY+track.getBoundingClientRect().top
 window.scrollTo({top:top+i*galleryRange()/2,behavior:reduce.matches?'auto':'smooth'})
 if(reduce.matches)showDisc(i)
}
addEventListener('scroll',requestGallery,{passive:true});addEventListener('resize',requestGallery,{passive:true})
$('#prev-disc').onclick=()=>navigateDisc(galleryIndex-1);$('#next-disc').onclick=()=>navigateDisc(galleryIndex+1)
stage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();navigateDisc(galleryIndex+(e.key==='ArrowRight'?1:-1))}})
let touchStart=null,swiped=false
rig.addEventListener('touchstart',e=>{touchStart=[e.touches[0].clientX,e.touches[0].clientY];swiped=false},{passive:true})
rig.addEventListener('touchend',e=>{if(!touchStart)return;let dx=e.changedTouches[0].clientX-touchStart[0],dy=e.changedTouches[0].clientY-touchStart[1];touchStart=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){swiped=true;navigateDisc(galleryIndex+(dx<0?1:-1));setTimeout(()=>swiped=false,350)}},{passive:true})
const viewer=$('#walkthrough'),walkScroll=$('.walk-scroll'),walkTrack=$('.walk-track'),walkScreen=$('.walk-screen')
let selected=0,walkStep=-1,walkVideo=null,walkFrame=0,programmaticTop=null,pendingTime=null,scrollScrub=false
const SCENE=6,DURATION=24
function paintWalk(i){
 i=Math.min(3,Math.max(0,i))
 if(i===walkStep)return
 walkStep=i
 const d=walkthroughs[selected]
 $('#walk-current').textContent=d.rows[i][0];$('#walk-caption').textContent=d.rows[i][1]
 $('#walk-step').textContent='Scene '+(i+1)+' of 4'
 $('#walk-prev').disabled=i===0;$('#walk-next').disabled=i===3
}
function scrollRange(){return Math.max(1,walkTrack.offsetHeight-walkScroll.clientHeight)}
function setScroll(i){programmaticTop=scrollRange()*i*SCENE/DURATION;walkScroll.scrollTop=programmaticTop;programmaticTop=walkScroll.scrollTop}
function sizeWalk(){if(viewer.open){walkTrack.style.setProperty('--view',walkScroll.clientHeight+'px');setScroll(Math.max(0,walkStep))}}
function timeScene(time){return Math.min(3,Math.max(0,Math.floor(time/SCENE)))}
function seekTo(time){
 let target=Math.max(0,Math.min(DURATION-.05,time))
 if(walkVideo&&walkVideo.readyState>0){walkVideo.currentTime=target;pendingTime=null}else pendingTime=target
 paintWalk(timeScene(target))
}
function updatePlay(){if(walkVideo)$('#walk-auto').textContent=walkVideo.paused?'Play video':'Pause video'}
function pauseWalk(){if(walkVideo)walkVideo.pause();updatePlay()}
function playWalk(){if(!walkVideo)return;scrollScrub=false;if(walkVideo.ended)goStep(0);walkVideo.play().catch(()=>{});updatePlay()}
function syncWalk(){
 walkFrame=0
 if(!viewer.open||!walkVideo)return
 if(programmaticTop!==null&&Math.abs(walkScroll.scrollTop-programmaticTop)<3){programmaticTop=null;return}
 programmaticTop=null;scrollScrub=true
 pauseWalk()
 const p=Math.min(1,Math.max(0,walkScroll.scrollTop/scrollRange()))
 seekTo(p*DURATION)
}
function goStep(i){
 i=Math.min(3,Math.max(0,i));scrollScrub=false;setScroll(i);seekTo(i*SCENE)
}
function openWalk(i){
 selected=i;const d=walkthroughs[i];viewer.style.setProperty('--tone',discColors[i]);$('#walk-title').textContent=d.title
 $('#walk-visual').innerHTML='<video class="demo-video" playsinline controls muted preload="metadata" poster="/'+d.id+'.jpg" aria-label="'+d.title+' illustrated video example"><source src="/'+d.id+'.mp4" type="video/mp4">Your browser does not support video.</video>'
 walkVideo=$('.demo-video');pendingTime=null;programmaticTop=null;scrollScrub=false;walkStep=-1
 const thisVideo=walkVideo
 thisVideo.addEventListener('loadedmetadata',()=>{if(walkVideo!==thisVideo)return;if(pendingTime!==null){thisVideo.currentTime=pendingTime;pendingTime=null}})
 thisVideo.addEventListener('timeupdate',()=>{if(walkVideo!==thisVideo)return;const i=timeScene(thisVideo.currentTime);const changed=walkStep!==i;paintWalk(i);if(changed&&!scrollScrub)setScroll(i)})
 thisVideo.addEventListener('play',()=>{if(walkVideo!==thisVideo)return;scrollScrub=false;updatePlay()})
 for(const ev of ['pause','ended'])thisVideo.addEventListener(ev,()=>{if(walkVideo===thisVideo)updatePlay()})
 thisVideo.addEventListener('error',()=>{if(walkVideo!==thisVideo)return;$('#walk-caption').textContent='Video could not load. You can still read the scene descriptions using Previous and Next.'})
 viewer.showModal();sizeWalk();goStep(0)
 if(!reduce.matches)playWalk()
 $('#close-walk').focus()
}
discs.forEach((d,i)=>d.onclick=()=>{if(!swiped)openWalk(i)})
$('#open-disc').onclick=()=>openWalk(galleryIndex)
$('#close-walk').onclick=()=>viewer.close()
viewer.onclose=()=>{pauseWalk();walkVideo=null;$('#walk-visual').replaceChildren()}
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
walkScroll.addEventListener('scroll',()=>{if(!walkFrame)walkFrame=requestAnimationFrame(syncWalk)},{passive:true})
$('#walk-prev').onclick=()=>{pauseWalk();goStep(walkStep-1)}
$('#walk-next').onclick=()=>{pauseWalk();goStep(walkStep+1)}
$('#walk-replay').onclick=()=>{goStep(0);playWalk()}
$('#walk-auto').onclick=()=>walkVideo?.paused?playWalk():pauseWalk()
window.addEventListener('resize',sizeWalk)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseWalk()})
reduce.addEventListener('change',()=>{if(reduce.matches)pauseWalk()})
syncGallery()
