const el=id=>document.getElementById(id)
const toggleMenu=open=>{el('mobile').hidden=!open;el('menu').textContent=open?'×':'☰';el('menu').setAttribute('aria-expanded',open);el('menu').setAttribute('aria-label',open?'Fechar menu':'Abrir menu')}
el('menu').onclick=()=>toggleMenu(el('mobile').hidden)
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
const brNow=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).format(new Date())
function refresh(){
 const [date,time]=brNow().split(' '),week=new Date(date+'T12:00:00Z').getUTCDay()
 el('day').min=date
 el('status').textContent=week===0?'Domingo • consulte a equipe':(time>='08:00'&&time<(week===6?'16:00':'19:00')?'Aberto agora':'Fechado agora')+' • horário regular'
}
refresh();setInterval(refresh,60000)
const modal=document.querySelector('dialog')
el('book').onclick=()=>{refresh();el('service').selectedIndex=buttons[1].getAttribute('aria-pressed')==='true'?2:0;modal.showModal()}
el('close').onclick=()=>modal.close()
el('request').onsubmit=e=>{
 e.preventDefault();refresh();if(!el('request').reportValidity())return
 const message=['Olá, Quatro Patas! Gostaria de solicitar um horário.','Pet: '+el('namePet').value.trim(),'Espécie: '+el('species').value,'Porte: '+el('size').value,'Serviço: '+el('service').value,'Data de preferência: '+el('day').value.split('-').reverse().join('/'),'Vocês têm disponibilidade?'].join('\n')
 window.open('https://wa.me/5548984150510?text='+encodeURIComponent(message),'_blank','noopener')
}
let position=0
const items=['Ração','Brinquedo','Petisco','Coleira','Shampoo']
const rotate=delta=>{position=(position+delta+items.length)%items.length;el('product').textContent=items[position];if(!reduce.matches)el('product').animate([{opacity:.3,transform:'translateX('+delta*10+'px)'},{opacity:1,transform:'none'}],{duration:250})}
el('product').previousElementSibling.onclick=()=>rotate(-1)
el('product').nextElementSibling.onclick=()=>rotate(1)
el('product').onclick=()=>{el('item').value=items[position];stockLink();el('item').focus()}
el('product').setAttribute('aria-live','polite')
const showcase=document.querySelector('.story')
const films=[...showcase.querySelectorAll('a')]
const gallery=document.createElement('div')
gallery.className='gallery'
gallery.innerHTML='<div><button aria-label="História anterior">←</button><small aria-live="polite"></small><button aria-label="Próxima história">→</button></div>'
showcase.append(gallery)
films.forEach(f=>gallery.append(f))
let current=0
function storySlide(delta){
 current=(current+delta+films.length)%films.length
 films.forEach((f,i)=>{f.hidden=i!==current})
 gallery.querySelector('small').textContent='Pets no Instagram • '+(current+1)+' / '+films.length
 if(!reduce.matches)films[current].animate([{opacity:0,transform:'translateX(12px)'},{opacity:1,transform:'none'}],{duration:350})
}
gallery.querySelector('button').onclick=()=>storySlide(-1)
gallery.querySelector('button:last-child').onclick=()=>storySlide(1)
storySlide(0)
const floating=el('float')
const targets=document.querySelectorAll('main button, main a, input, summary, iframe, footer a')
function preventOverlap(){
 const r=floating.getBoundingClientRect()
 floating.style.visibility=Array.from(targets).some(t=>{const b=t.getBoundingClientRect();return b.right>r.left&&b.left<r.right&&b.bottom>r.top&&b.top<r.bottom})?'hidden':'visible'
}
addEventListener('scroll',preventOverlap,{passive:true})
addEventListener('resize',preventOverlap)
preventOverlap()
