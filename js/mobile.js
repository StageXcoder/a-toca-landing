{
const $=s=>document.querySelector(s);

/* carrosséis com pontinhos */
function rail(railSel,dotsSel){
 const r=$(railSel),d=$(dotsSel),items=[...r.children];
 d.innerHTML=items.map((_,i)=>`<button aria-label="Item ${i+1}" aria-current="${i===0}"></button>`).join('');
 const bs=[...d.children];
 bs.forEach((b,i)=>b.addEventListener('click',()=>r.scrollTo({left:items[i].offsetLeft-20,behavior:'smooth'})));
 let t;r.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>{const x=r.scrollLeft;let k=0,best=1e9;items.forEach((it,i)=>{const dd=Math.abs(it.offsetLeft-20-x);if(dd<best){best=dd;k=i}});bs.forEach((b,i)=>b.setAttribute('aria-current',i===k))},60)},{passive:true});
}
rail('#benRail','#benDots');rail('#revRail','#revDots');

/* a tela do app desliza sozinha (sem rolagem dentro do celular) */
function pan(im){
 if(!im)return;
 const go=()=>{const box=im.parentElement.clientHeight,h=im.getBoundingClientRect().height;const d=Math.min(0,box-h);
  im.classList.remove('pan');void im.offsetWidth;
  if(d<-8&&!matchMedia('(prefers-reduced-motion: reduce)').matches){im.style.setProperty('--d',d+'px');im.style.setProperty('--t',Math.max(10,Math.min(22,-d/60))+'s');im.classList.add('pan')}};
 if(im.complete&&im.naturalHeight)go();else im.addEventListener('load',go,{once:true});
}
addEventListener('resize',()=>{pan(document.querySelector('.ts:not([hidden])'))});

/* tour */
const TOUR=[
 ['Início','Tudo do seu pet num olhar','Perfil do pet, recursos mais usados e a rotina do dia.',['Atalhos para ficha, dieta e telemedicina','Checklist do mês e da semana','Lembretes personalizados']],
 ['Alimentação','O que ele pode comer','Busque ou navegue por categoria, com filtros por nível de segurança.',['Separado por espécie','Frutas, verduras, legumes e sementes','Selo em cada card']],
 ['Detalhe','Selo, medidor e frequência','Nível de segurança, quanto e com que frequência oferecer, e a fonte.',['Medidor de 5 níveis','Fonte da orientação','Adicione à dieta com um toque']],
 ['Dieta','A dieta organizada','Horários e porções, por categoria, frequência ou porção.',['Manhã, tarde e noite','Porções por refeição','Edite quando quiser']],
 ['Assistente','Pergunte o que quiser','Dúvidas por texto ou áudio, considerando a espécie do pet.',['Perguntas prontas','Sinais de alerta','Lembra quando procurar um veterinário']],
 ['Área pet','A saúde em um só lugar','Ficha, histórico de peso, diário e telemedicina.',['Gráfico de peso','Diário de anotações','Videochamada com veterinários']],
 ['Comunidade','Pela toca, a gente se conecta','Compartilhe momentos, tire dúvidas e leia artigos.',['Feed de tutores','Artigos salvos','Busca por tema']],
 ['Pontos','Cuidar bem dá pontos','Troque pontos por descontos e cupons em parceiros.',['Lojas parceiras','Cupons e cashback','Saldo à vista']]
];
const pills=$('#pills'),tss=[...document.querySelectorAll('.ts')],tscreen=$('#tscreen'),tdesc=$('#tdesc');let cur=0;
pills.innerHTML=TOUR.map((s,i)=>`<button class="pill" role="tab" id="pill${i}" aria-selected="${i===0}" aria-controls="tscreen" data-i="${i}">${s[0]}</button>`).join('');
function show(i){cur=(i+TOUR.length)%TOUR.length;const s=TOUR[cur];
 pills.querySelectorAll('.pill').forEach((b,k)=>b.setAttribute('aria-selected',k===cur));
 tss.forEach((im,k)=>{im.hidden=k!==cur});pan(tss[cur]);tscreen.setAttribute('aria-labelledby','pill'+cur);
 tdesc.innerHTML=`<h3>${s[1]}</h3><p>${s[2]}</p><ul>${s[3].map(x=>`<li>${x}</li>`).join('')}</ul>`;
 const p=$('#pill'+cur);pills.scrollTo({left:p.offsetLeft-20,behavior:'smooth'});}
pills.addEventListener('click',e=>{const b=e.target.closest('.pill');if(b)show(+b.dataset.i)});
$('#tprev').addEventListener('click',()=>show(cur-1));$('#tnext').addEventListener('click',()=>show(cur+1));
/* deslizar o dedo na descrição troca de tela */
let sx=null;tdesc.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
tdesc.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1));sx=null});
show(0);

/* planos */
const bm=$('#bm'),ba=$('#ba'),price=$('#price');
function plan(a){bm.setAttribute('aria-pressed',!a);ba.setAttribute('aria-pressed',a);price.innerHTML=a?'R$ 202,98<small>/ano</small>':'R$ 19,90<small>/mês</small>'}
bm.addEventListener('click',()=>plan(false));ba.addEventListener('click',()=>plan(true));

/* barra fixa aparece depois do botão do topo e some na seção final */
const dock=$('#dock'),hero=$('#heroCta'),fin=$('#baixar');let pastHero=false,atEnd=false;
const upd=()=>dock.classList.toggle('show',pastHero&&!atEnd);
new IntersectionObserver(([e])=>{pastHero=!e.isIntersecting&&e.boundingClientRect.top<0;upd()}).observe(hero);
new IntersectionObserver(([e])=>{atEnd=e.isIntersecting;upd()},{threshold:.05}).observe(fin);

/* mascotes */
document.querySelectorAll('img.m').forEach(m=>m.addEventListener('click',()=>{m.classList.remove('hop');void m.offsetWidth;m.classList.add('hop')}));

/* lista de espera e lojas */
const dlg=$('#dlg');
document.querySelectorAll('.store').forEach(b=>b.addEventListener('click',()=>{try{dlg.showModal()}catch(e){location.hash='baixar'}}));
$('#dx').addEventListener('click',()=>dlg.close());$('#dgo').addEventListener('click',()=>{dlg.close();setTimeout(()=>$('#mail').focus(),300)});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
$('#wl').addEventListener('submit',e=>{e.preventDefault();const t=$('#thanks');t.style.display='block';t.textContent='Obrigado! Como este é um protótipo, seu e-mail não foi enviado a lugar nenhum.';e.target.reset()});
}

/* menu ☰ */
{const b=document.getElementById('burger'),n=document.getElementById('mnav');
 b.addEventListener('click',()=>{const o=n.hidden;n.hidden=!o;b.setAttribute('aria-expanded',o)});
 n.addEventListener('click',e=>{if(e.target.tagName==='A'){n.hidden=true;b.setAttribute('aria-expanded','false')}});}
/* carrossel de telas no hero */
{const tr=document.getElementById('htrack'),ims=[...tr.children],cap=document.getElementById('hcap'),dots=document.getElementById('hdots'),box=document.getElementById('hcar');
 dots.innerHTML=ims.map(()=>'<i></i>').join('');const ds=[...dots.children];let i=0,timer;
 const go=k=>{i=(k+ims.length)%ims.length;tr.style.transform='translateX('+(-100*i)+'%)';cap.textContent=ims[i].dataset.n;ds.forEach((d,j)=>d.classList.toggle('on',j===i))};
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const start=()=>{if(!reduce){clearInterval(timer);timer=setInterval(()=>go(i+1),3800)}};
 document.getElementById('hprev').addEventListener('click',()=>{go(i-1);start()});
 document.getElementById('hnext').addEventListener('click',()=>{go(i+1);start()});
 let sx=null;box.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
 box.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40){go(i+(dx<0?1:-1));start()}sx=null});
 go(0);start();}
