{
const $=i=>document.getElementById(i);
// Desenho do console: as classes b-* permitem acender cada botão
const face=(x,y,l)=>`<circle cx="${x}" cy="${y+4}" r="26" fill="#a99f8e"/><circle class="b-${l}" cx="${x}" cy="${y}" r="25" fill="#fffdf6"/><text x="${x}" y="${y+9}" font-size="24" fill="#5c5548">${l}</text>`;
const stick=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="84" fill="#d9a8ff" opacity=".35"/><circle cx="${x}" cy="${y}" r="70" fill="#c98bff"/><circle cx="${x}" cy="${y}" r="62" fill="#fbeaff"/><circle cx="${x}" cy="${y}" r="50" fill="#a99f8e"/><circle class="b-${l}" cx="${x}" cy="${y-4}" r="45" fill="#f1eadb"/><circle cx="${x}" cy="${y-4}" r="31" fill="#d8cfbd"/>`;
const con=(n,scr,alt)=>`<svg class="con" viewBox="0 0 1000 560" role="img" aria-label="${alt}" font-family="Unbounded,sans-serif" font-weight="700" text-anchor="middle">
<defs><linearGradient id="s${n}" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#ddd3c0"/></linearGradient><clipPath id="c${n}"><rect x="10" y="38" width="980" height="484" rx="70"/></clipPath><clipPath id="d${n}"><rect x="258" y="93" width="484" height="363" rx="6"/></clipPath></defs>
<rect x="22" y="66" width="980" height="484" rx="70" fill="#0b1430" opacity=".28"/>
<g fill="#cfc4af"><rect class="b-L1" x="34" y="12" width="104" height="70" rx="26"/><rect x="146" y="14" width="68" height="60" rx="14"/><rect x="786" y="14" width="68" height="60" rx="14"/><rect class="b-R1" x="862" y="12" width="104" height="70" rx="26"/></g>
<rect x="10" y="38" width="980" height="484" rx="70" fill="url(#s${n})"/>
<path clip-path="url(#c${n})" d="M10 522V440c80 50 240 58 490 58s410-8 490-58v82z" fill="#b9ad97" opacity=".45"/>
<rect x="13" y="41" width="974" height="478" rx="67" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/>
<rect x="236" y="72" width="528" height="408" rx="18" fill="#0b0d12"/><g clip-path="url(#d${n})">${scr}</g><path d="M258 93h200L300 456h-42z" fill="#fff" opacity=".06"/>
<g fill="#efe7d7" stroke="#a99f8e" stroke-width="3"><rect x="155" y="87" width="50" height="17" rx="8"/><path d="M812 70h16v17h17v16h-17v17h-16v-17h-17V87h17z" stroke-linejoin="round"/></g>
<g transform="translate(-15 5)"><path d="M108 131h48v43h43v48h-43v43h-48v-43H65v-48h43z" fill="#a99f8e"/><path class="b-up" d="M112 122h40q6 0 6 6v42h-52v-42q0-6 6-6z" fill="#fffdf6"/><path class="b-down" d="M106 212h52v42q0 6-6 6h-40q-6 0-6-6z" fill="#fffdf6"/><path class="b-left" d="M69 165h42v52H69q-6 0-6-6v-40q0-6 6-6z" fill="#fffdf6"/><path class="b-right" d="M153 165h42q6 0 6 6v40q0 6-6 6h-42z" fill="#fffdf6"/><path d="M106 165h52v52h-52z" fill="#fffdf6"/></g>
${face(883,138,'X')}${face(883,254,'B')}${face(825,196,'Y')}${face(941,196,'A')}
<circle cx="883" cy="196" r="4" fill="#7a5cff"/>
${stick(123,398,'L3')}${stick(877,398,'R3')}
<g font-size="12" fill="#5c5548"><g transform="rotate(38 190 306)"><rect class="b-select" x="164" y="296" width="52" height="21" rx="10" fill="#fffdf6" stroke="#a99f8e" stroke-width="3"/><text x="190" y="289">SELECT</text></g><g transform="rotate(-38 810 306)"><rect class="b-start" x="784" y="296" width="52" height="21" rx="10" fill="#fffdf6" stroke="#a99f8e" stroke-width="3"/><text x="810" y="289">START</text></g></g></svg>`;

const hero='<image href="img/jogos.webp" x="258" y="93" width="484" height="363"/>';
$('art').innerHTML=con('a',hero,'Ilustração do console XF35H branco com a aba Jogos do Arch Mag 3 na tela')+'<figcaption>Tela real do menu, num desenho do XF35H.</figcaption>';

const K=[['START','start','Sair do jogo'],['R1','R1','Salvar de onde parou'],['L1','L1','Carregar o salvo'],['↑ ou ↓','up down','Mudar o volume'],['→ ou ←','right left','Mudar o brilho'],['A','A','Menu do emulador'],['L3','L3','Trocar de jogo']];
$('demo').innerHTML=con('b','<rect x="258" y="93" width="484" height="363" fill="#0b1430"/><text id="t1" x="500" y="250" font-size="25" fill="#ffcf24"></text><text id="t2" x="500" y="308" font-size="26" fill="#fff"></text>','Console com os botões do atalho escolhido acesos');
$('keys').innerHTML=K.map((k,i)=>`<button type="button" id="k${i}"><b>SELECT + ${k[0]}</b><span>${k[2]}</span></button>`).join('');
const pick=i=>{
  $('demo').querySelectorAll('.lit').forEach(e=>e.classList.remove('lit'));
  ['select',...K[i][1].split(' ')].forEach(b=>$('demo').querySelector('.b-'+b).classList.add('lit'));
  $('t1').textContent='SELECT + '+K[i][0];$('t2').textContent=K[i][2];
  K.forEach((_,j)=>$('k'+j).setAttribute('aria-pressed',j===i));
};
K.forEach((_,i)=>$('k'+i).addEventListener('click',()=>pick(i)));
pick(0);

const B=[['Montar a biblioteca de jogos',1.9,.55],['Ler um ajuste',1.4,.04]];
const f=n=>String(n).replace('.',',')+' s';
$('bars').innerHTML=B.map(([n,a,b])=>`<div class="row"><h3>${n}</h3><div><div class="bar"><i style="width:${a/1.9*72}%"></i>Antes, ${f(a)}</div><div class="bar now"><i style="width:${b/1.9*72}%"></i>Agora, ${f(b)}</div></div></div>`).join('');
}

// Versões novas: o site lê o que o console também lê no GitHub. Se falhar, fica o texto que já está na página.
{
const $=i=>document.getElementById(i),REPO='amagnata/arch-mag';
const get=u=>fetch(u).then(r=>{if(!r.ok)throw r.status;return r.json()});
const num=v=>/^\d+(\.\d+){1,3}$/.test(v)?v.split('.').map(Number):null;
const cmp=(a,b)=>{const x=num(a),y=num(b);for(let i=0;i<4;i++){const d=(x[i]||0)-(y[i]||0);if(d)return d}return 0};
const el=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const size=b=>b>=1e9?(b/1e9).toFixed(2).replace('.',',')+' GB':Math.round(b/1e6)+' MB';
const card=n=>{
  const a=el('article'),u=el('ul');
  a.append(el('h3',n.version),el('p',n.date.split('-').reverse().join('/'),'when'),u);
  (n.notes?.pt||[]).slice(0,6).forEach(x=>u.append(el('li',String(x))));
  return a;
};
const news=async()=>{
  const c=await get(`https://api.github.com/repos/${REPO}/commits?sha=atualizacao&path=novidades.json&per_page=8`);
  const all=await Promise.all(c.map(x=>get(`https://raw.githubusercontent.com/${REPO}/${x.sha}/novidades.json`).catch(()=>null)));
  const seen={},ok=all.filter(n=>n&&num(n.version)&&/^\d{4}-\d\d-\d\d$/.test(n.date)&&!seen[n.version]&&(seen[n.version]=1)).sort((a,b)=>cmp(b.version,a.version)).slice(0,4);
  if(!ok.length||cmp(ok[0].version,$('ver').textContent)<0)return;
  $('news').replaceChildren(...ok.map(card));
  $('ver').textContent=ok[0].version;
};
const image=async()=>{
  const base=`https://github.com/${REPO}/releases/`;
  for(const r of await get(`https://api.github.com/repos/${REPO}/releases?per_page=10`)){
    const img=r.assets.find(a=>/^ArchMag[\d.]+-.*XF35H.*\.img\.gz$/.test(a.name)),src=r.assets.find(a=>/codigo-fonte\.tar/.test(a.name));
    const v=img?.name.match(/^ArchMag([\d.]+)-/)[1],sha=img?.digest?.match(/^sha256:([0-9a-f]{64})$/)?.[1];
    // só troca o botão se a imagem, o código-fonte e o código de conferência estiverem completos
    if(r.draft||!img||!src||!sha||!num(v)||![img,src].every(a=>a.state==='uploaded'&&a.browser_download_url.startsWith(base+'download/')))continue;
    if(cmp(v,$('iv').textContent)<=0)return;
    $('iv').textContent=v;$('dl').href=img.browser_download_url;$('dl').textContent=`Baixar a ${v} (${size(img.size)})`;
    $('sha').textContent=sha;$('src').href=src.browser_download_url;$('srcs').textContent=size(src.size);
    if(r.html_url.startsWith(base))$('cred').href=r.html_url;
    return;
  }
};
news().catch(()=>{});image().catch(()=>{});
}
