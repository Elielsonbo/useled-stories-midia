// Cadastro no TikTok Shop pela página /product/create (dez/2026). Uso: await TK('A9') e depois clicar em "Enviar para análise".
window.__sl=ms=>new Promise(r=>setTimeout(r,ms));
window.__setv=(i,v)=>{const S=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;i.focus();S.call(i,v);i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));i.blur();i.dispatchEvent(new FocusEvent('focusout',{bubbles:true}))};
(()=>{
const sl=window.__sl,setv=window.__setv,R='https://raw.githubusercontent.com/Elielsonbo/useled-stories-midia/stories/';
const all=()=>[...document.querySelectorAll('body *')].filter(e=>e.offsetParent&&e.children.length===0);
const leaf=t=>all().filter(e=>e.textContent.trim()===t).pop();
const box=(l,q)=>{let b=leaf(l);if(!b)return null;for(let k=0;k<6;k++){b=b.parentElement;if(b.querySelector(q))return b}};
const open=s=>{s.dispatchEvent(new MouseEvent('mousedown',{bubbles:true}));s.click()};
const inp=l=>box(l,'input')?.querySelector('input');
const choose=async(l,st)=>{const b=box(l,'[class*=select]');if(!b)return l+':nobox';if(b.innerText.includes(st))return l+':ja';open(b.querySelector('[class*=select]'));await sl(900);const o=[...document.querySelectorAll('[role=option],li')].filter(e=>e.offsetParent&&e.innerText.trim().startsWith(st)).pop();if(!o){document.body.click();return l+':noopt'}o.click();await sl(600);return l+':ok'};
window.TK1=async(key,cat)=>{for(let k=0;k<30&&!document.querySelector('input[type=file]');k++)await sl(500);
 const s=(await (await fetch(R+'novos6/specs.json')).json()).find(x=>x.key==key);window.CUR=s;
 const fi=document.querySelectorAll('input[type=file]')[0],dt=new DataTransfer();for(const k of s.gal)dt.items.add(new File([await (await fetch(R+'novos6/'+k+'.jpg')).blob()],k+'.jpg',{type:'image/jpeg'}));
 fi.files=dt.files;fi.dispatchEvent(new Event('change',{bubbles:true}));await sl(4000+1500*s.gal.length);
 setv([...document.querySelectorAll('input')].filter(i=>i.offsetParent&&i.type==='text')[0],s.titulo);await sl(5000);
 const rows=[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&b.textContent.trim()==='Aplicar').map(b=>[b.parentElement.innerText.replace(/\s+/g,' '),b]);
 const hit=rows.find(r=>r[0].includes(cat));if(!hit)return {semCategoria:rows.map(r=>r[0].slice(0,120))};hit[1].click();await sl(4500);return hit[0].slice(0,140)};
window.TKV=async(name,opts,first)=>{const sw=document.querySelector('#publish_enable_variation button.core-switch');if(sw&&sw.getAttribute('aria-checked')!=='true'){sw.click();await sl(1500)}
 if(!first){const a=all().filter(e=>/^Adicionar varia/.test(e.textContent.trim())).pop();if(!a)return 'sem botao 2a variacao';a.click();await sl(1200)}
 const nl=all().filter(e=>e.textContent.trim()==='Nome da variação'&&!e.closest('th')).pop();const isSel=e=>e.tagName!=='svg'&&/select|cascader/.test(String(e.className));let nb=nl;for(let k=0;k<5;k++){nb=nb.parentElement;if([...nb.querySelectorAll('*')].some(isSel))break}
 open([...nb.querySelectorAll('*')].find(isSel));await sl(1200);const o=[...document.querySelectorAll('[role=option],li,div')].filter(e=>e.offsetParent&&e.children.length===0&&e.textContent.trim()===name).pop();if(!o)return 'sem opcao '+name;o.click();await sl(1200);
 for(let i=0;i<opts.length;i++){let oi=[...document.querySelectorAll('input')].filter(x=>x.offsetParent&&/Insira uma opção|Adicionar outra opção/.test(x.placeholder||'')&&!x.value).pop();if(!oi){const ao=leaf('Adicionar opção');ao&&ao.click();await sl(700);oi=[...document.querySelectorAll('input')].filter(x=>x.offsetParent&&/Insira uma opção|Adicionar outra opção/.test(x.placeholder||'')&&!x.value).pop()}if(!oi)return 'sem campo '+opts[i];setv(oi,opts[i]);await sl(600)}
 document.body.click();await sl(1200);return document.querySelectorAll('tbody tr').length+' linhas'};
window.TK2=async()=>{const s=window.CUR,log=[];
 if(!/Sem marca/.test(box('Marca','[class*=select]').innerText)){open(box('Marca','[class*=select]').querySelector('[class*=select]'));await sl(1500);all().filter(e=>/Sem marca/i.test(e.textContent)).pop()?.click();await sl(700)}
 const v=s.var[s.var.length-1],by=p=>[...document.querySelectorAll('input')].find(i=>i.placeholder.startsWith(p));setv(by('Insira o peso'),String(Math.round(v[1]*1000)));['Comprimento','Largura','Altura'].forEach((n,i)=>setv(by(n),String(v[2][i])));
 setv(inp('NCM'),'39249000');setv(inp('Código de Situação Tributária do PIS e COFINS'),'49');log.push(await choose('Natureza da operação','Vendas (pedidos padrão)'));await sl(700);const a=inp('CFOP para intraestaduais'),b=inp('CFOP para interestaduais');a&&setv(a,'5102');b&&setv(b,'6102');log.push('cfop'+!!a+!!b,await choose('CSOSN','102'),await choose('Origem','0'),await choose('Unidade de medida','UN'));
 const ed=document.querySelector('[contenteditable=true]');if(!ed.innerText.trim()){ed.focus();document.execCommand('insertHTML',false,s.desc.split('\n').map(l=>`<p>${l||'<br>'}</p>`).join(''))}await sl(1200);return log};
window.TKR=()=>[...document.querySelectorAll('tbody tr')].map(r=>r.innerText.replace(/\s+/g,' ').slice(0,60)+' || '+[...r.querySelectorAll('input')].map(i=>i.placeholder+'='+i.value).join(';'));
})();
;(()=>{const sl=window.__sl,vis=q=>[...document.querySelectorAll(q)].filter(e=>e.offsetParent),lf=t=>vis('body *').filter(e=>e.children.length===0&&e.textContent.trim()===t).pop();
const set2=(i,v)=>{const S=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;i.focus();S.call(i,v);i.dispatchEvent(new Event('input',{bubbles:true}))};
const opIn=()=>vis('input').filter(x=>/opção/i.test(x.placeholder)&&!/variação/.test(x.placeholder));
window.CATS=()=>vis('button').filter(b=>b.textContent.trim()==='Aplicar').map(b=>{let p=b;while(p&&!/>/.test(p.innerText))p=p.parentElement;return [p.innerText.replace(/\s+/g,' ').slice(0,170),b]});
window.VAR=async(name,opts,first)=>{if(first){const sw=document.querySelector('#publish_enable_variation button');if(!/checked/.test(sw.className)){sw.click();await sl(1500)}}else{lf('Adicionar variação').click();await sl(1200)}
 const ni=vis('input').filter(i=>/insira uma variação/.test(i.placeholder)&&!i.value).pop();ni.dispatchEvent(new MouseEvent('mousedown',{bubbles:true}));ni.click();ni.focus();await sl(1300);
 const o=vis('[role=option],li,[role=option] *,li *').filter(e=>e.children.length===0&&e.textContent.trim()===name).pop();if(o)o.click();else{const before=new Set(document.querySelectorAll('input'));lf('Adicionar nova').click();await sl(800);const nn=vis('input').find(i=>!before.has(i));if(!nn)return 'sem campo novo nome';set2(nn,name);await sl(500);vis('button').filter(b=>b.textContent.trim()==='Adicionar').pop().click()}
 await sl(1500);for(let k=0;k<opts.length;k++){if(k){lf('Adicionar opção').click();await sl(800)}const oi=opIn().filter(x=>!x.value&&!x.disabled).pop();if(!oi)return 'sem campo '+opts[k];set2(oi,opts[k]);await sl(600);oi.blur();await sl(500)}return opIn().map(x=>x.value)};
window.FILL=async()=>{const n1=window.CUR.t1[1].length,tr=[...document.querySelectorAll('tbody tr')];for(let k=0;k<tr.length;k++){const ins=tr[k].querySelectorAll('input');window.__setv(ins[0],'10');await sl(150);window.__setv(ins[1],window.CUR.var[k%n1][0].toFixed(2).replace('.',','));await sl(150)}return tr.map(r=>r.innerText.replace(/\s+/g,' ').trim().slice(0,50)+' -> '+[...r.querySelectorAll('input')].slice(0,2).map(i=>i.value).join(' x '))};
window.HOOK=()=>{window.__net=[];const f0=window.fetch;window.fetch=async function(u,o){const url=typeof u==='string'?u:u.url;const r=await f0.apply(this,arguments);try{if(o&&o.body&&/product/.test(url))window.__net.push({b:o.body,r:await r.clone().text()})}catch(e){}return r}};
// parte A: fotos + título, devolve as categorias sugeridas; parte B: aplica categoria, variações, preços, fiscal e descrição
window.PA=async key=>{window.HOOK();await window.TK1(key,'###');return window.CATS().map(c=>c[0])};
window.PB=async cat=>{const c=window.CATS().find(c=>c[0].includes(cat));if(!c)return 'sem categoria';c[1].click();await sl(5000);const s=window.CUR,l=[];if(s.t2[1].length>1)l.push(await window.VAR('Cor',s.t2[1],true));if(s.t1[1].length>1)l.push(await window.VAR(s.t1[0],s.t1[1],s.t2[1].length<2));return l};
window.PC=async()=>{const f=await window.FILL(),g=await window.TK2(),ed=document.querySelector('[contenteditable=true]');ed.scrollIntoView({block:'end'});await sl(500);const b=ed.getBoundingClientRect();return {f,g:g.join(),d:ed.innerText.length,y:Math.round(b.bottom-20)}};
window.SUBM=async()=>{const b=vis('button').find(b=>b.textContent.trim()==='Enviar para análise');b.click();await sl(7000);const s=window.__net.filter(n=>/"product_id":"\d/.test(n.r)&&typeof n.b==='string'&&n.b.length>3000).pop();return {ok:/Produto enviado/.test(document.body.innerText),id:s&&JSON.parse(s.r).data.product_id,err:vis('[class*=error]').map(e=>e.innerText).filter(Boolean).slice(0,5)}};
window.INJ=1})();
