{
const $=s=>document.querySelector(s);
/* menu */
const menu=$('#menu'),links=$('#links');
menu.addEventListener('click',()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
links.addEventListener('click',e=>{if(e.target.tagName==='A'){links.classList.remove('open');menu.setAttribute('aria-expanded','false')}});

/* mascotes pulam */
document.querySelectorAll('.h-masc img').forEach(m=>m.addEventListener('click',()=>{m.classList.remove('hop');void m.offsetWidth;m.classList.add('hop')}));



/* carrossel de telas no hero */
(function(){
 const tr=document.getElementById('htrack');if(!tr)return;
 const ims=[...tr.children],cap=document.getElementById('hcap'),dots=document.getElementById('hdots'),box=document.getElementById('hcar');
 dots.innerHTML=ims.map(()=>'<i></i>').join('');const ds=[...dots.children];let i=0,timer;
 const go=k=>{i=(k+ims.length)%ims.length;tr.style.transform='translateX('+(-100*i)+'%)';cap.textContent=ims[i].dataset.n;ds.forEach((d,j)=>d.classList.toggle('on',j===i))};
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const start=()=>{if(!reduce){clearInterval(timer);timer=setInterval(()=>go(i+1),3800)}},stop=()=>clearInterval(timer);
 document.getElementById('hprev').addEventListener('click',()=>{go(i-1);start()});
 document.getElementById('hnext').addEventListener('click',()=>{go(i+1);start()});
 box.parentElement.parentElement.addEventListener('mouseenter',stop);box.parentElement.parentElement.addEventListener('mouseleave',start);
 let sx=null;box.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
 box.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40){go(i+(dx<0?1:-1));start()}sx=null});
 go(0);start();
})();

/* tour */
const TOUR=[
 {n:'Início',img:'app-home.png',t:'Tudo do seu pet num olhar',p:'A tela inicial mostra o perfil do pet, os recursos mais usados e a rotina do dia.',l:['Atalhos para ficha, dieta e telemedicina','Checklist do mês e da semana','Lembretes como “trocar a água” e “consulta”']},
 {n:'Alimentação',img:'app-alim.png',t:'O que ele pode comer',p:'Busque um alimento ou navegue por categoria. Os filtros mostram só o que é permitido, com moderação ou não recomendado.',l:['Separado por espécie','Frutas, verduras, legumes e sementes','Selo de segurança em cada card']},
 {n:'Detalhe',img:'app-detalhe.png',t:'Selo, medidor e frequência',p:'Toque num alimento para ver o nível de segurança, quanto e com que frequência oferecer e a fonte da informação.',l:['Medidor de 5 níveis','Fonte de cada orientação','Adicione à dieta com um toque']},
 {n:'Dieta',img:'app-dieta.png',t:'A dieta do seu pet, organizada',p:'Monte a dieta com horários e porções e veja tudo por categoria, frequência ou porção.',l:['Manhã, tarde e noite','Porções por refeição','Edite quando quiser']},
 {n:'Assistente',img:'app-ia.png',t:'Pergunte o que quiser',p:'O assistente responde dúvidas sobre o seu pet por texto ou áudio, considerando a espécie e o perfil dele.',l:['Perguntas prontas para começar','Respostas com sinais de alerta','Lembra quando procurar um veterinário']},
 {n:'Área pet',img:'app-areapet.png',t:'A saúde em um só lugar',p:'Ficha do pet, histórico de peso, diário e telemedicina, com mais de um pet por conta.',l:['Gráfico de peso por semana','Diário de anotações','Videochamada com veterinários']},
 {n:'Comunidade',img:'app-comunidade.png',t:'Pela toca, a gente se conecta',p:'Compartilhe momentos, tire dúvidas com outros tutores e leia artigos sobre alimentação, saúde e cuidados.',l:['Feed de tutores','Artigos salvos para depois','Busca por tema']},
 {n:'Pontos',img:'app-pontos.png',t:'Cuidar bem dá pontos',p:'Complete atividades da rotina e troque os pontos por descontos e cupons em lojas parceiras.',l:['Lojas parceiras','Cupons e cashback','Saldo sempre à vista']}
];
const tabs=$('#tabs'),tscreen=$('#tscreen'),tdesc=$('#tdesc'),tss=[...document.querySelectorAll('.ts')];let cur=0;
tabs.innerHTML=TOUR.map((s,i)=>`<button class="tab" role="tab" id="tab${i}" aria-selected="${i===0}" aria-controls="tscreen" data-i="${i}"><b>${i+1}</b>${s.n}</button>`).join('');
function show(i){cur=i;const s=TOUR[i];
 tabs.querySelectorAll('.tab').forEach((b,k)=>b.setAttribute('aria-selected',k===i));
 tss.forEach((im,k)=>{im.hidden=k!==i});tscreen.scrollTop=0;tscreen.setAttribute('aria-labelledby','tab'+i);
 tdesc.innerHTML=`<h3>${s.t}</h3><p>${s.p}</p><ul>${s.l.map(x=>`<li>${x}</li>`).join('')}</ul>`;
 tdesc.classList.remove('pop');void tdesc.offsetWidth;tdesc.classList.add('pop');}
tabs.addEventListener('click',e=>{const b=e.target.closest('.tab');if(b)show(+b.dataset.i)});
tabs.addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp','ArrowRight','ArrowLeft'].includes(e.key))return;e.preventDefault();const d=(e.key==='ArrowDown'||e.key==='ArrowRight')?1:-1;show((cur+d+TOUR.length)%TOUR.length);$('#tab'+cur).focus()});
show(0);

const track=$('#track');
const step=d=>{const c=track.querySelector('.quote');track.scrollBy({left:d*(c.offsetWidth+18),behavior:'smooth'})};
$('#prev').addEventListener('click',()=>step(-1));$('#next').addEventListener('click',()=>step(1));
track.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});track.tabIndex=0;

/* planos */
const bm=$('#bm'),ba=$('#ba'),price=$('#price');
function plan(a){bm.setAttribute('aria-pressed',!a);ba.setAttribute('aria-pressed',a);price.innerHTML=a?'R$ 202,98<small>/ano</small>':'R$ 19,90<small>/mês</small>';price.classList.remove('pop');void price.offsetWidth;price.classList.add('pop')}
bm.addEventListener('click',()=>plan(false));ba.addEventListener('click',()=>plan(true));

/* faq */
const FAQ=[
 ['Para quais pets a A Toca funciona?','Coelhos, porquinhos-da-índia, chinchilas, gerbils e hamsters. Cada espécie tem orientações próprias, porque o que é seguro para um pode não ser para outro.'],
 ['De onde vêm as informações sobre alimentos?','Cada alimento mostra a fonte da orientação dentro do app. Mesmo assim, a A Toca não substitui o veterinário: na dúvida, consulte um profissional.'],
 ['O app é gratuito?','Sim. A consulta de alimentos, o checklist, os lembretes, a comunidade e o assistente fazem parte do plano gratuito. O Clube A Toca adiciona telemedicina, mais controle da dieta e mais descontos.'],
 ['Como funciona o teste grátis do Clube?','Você usa o Clube por 7 dias sem pagar. Depois, a assinatura começa só se você quiser, e dá para cancelar quando preferir.'],
 ['Posso cadastrar mais de um pet?','Pode. Na área pet você troca de pet com um toque, e cada um tem sua ficha, dieta e histórico.'],
 ['Como o assistente de IA ajuda?','Ele responde dúvidas por texto ou áudio levando em conta a espécie e o perfil do pet, aponta sinais de alerta e avisa quando é hora de procurar um veterinário.']
];
$('#faqs').innerHTML=FAQ.map(([q,a],i)=>`<details${i===0?' open':''}><summary>${q}</summary><p>${a}</p></details>`).join('');

/* lista de espera e lojas */
const dlg=$('#dlg');
document.querySelectorAll('.store').forEach(b=>b.addEventListener('click',()=>{try{dlg.showModal()}catch(e){location.hash='baixar'}}));
$('#dx').addEventListener('click',()=>dlg.close());$('#dgo').addEventListener('click',()=>{dlg.close();setTimeout(()=>$('#mail').focus(),300)});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
$('#wl').addEventListener('submit',e=>{e.preventDefault();const t=$('#thanks');t.style.display='block';t.textContent='Obrigado! Como este é um protótipo, seu e-mail não foi enviado a lugar nenhum. No lançamento, a lista de espera vai funcionar de verdade.';e.target.reset()});

/* aparecer ao rolar */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}
