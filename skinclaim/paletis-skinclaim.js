/* Paletis × SkinClaim Navigator · integrated page add-on.
   Include AFTER the main Paletis inline script, just before </body>.
   Keeps original personal-color / outfit application untouched.
   Sample product data and explanations are fictional educational examples,
   not automatic clinical verification. */
(() => {
  'use strict';
  const style = document.createElement('style');
  style.textContent = `
  .sk-tabs{display:flex;gap:5px;overflow:auto;margin:13px 0 20px;padding-bottom:3px}
  .sk-tabs i{height:5px;flex:1;min-width:22px;border-radius:9px;background:var(--line)}
  .sk-tabs i.is-on{background:var(--plum)}
  .sk-intro{background:linear-gradient(135deg,#f5eff9,#f0faf8);padding:22px;border-radius:20px;border:1px solid var(--line);margin:15px 0}
  .sk-intro p{margin-top:8px;color:var(--muted)}
  .sk-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:18px 0}
  .sk-item{border:1.5px solid var(--line);background:#fff;border-radius:16px;padding:15px;text-align:left;width:100%;font:inherit;cursor:pointer}
  .sk-item:hover,.sk-item:focus-visible{border-color:var(--plum);background:#fcfaff}
  .sk-item strong{display:block;color:var(--plum);font-size:.95rem;margin:11px 0 4px}
  .sk-item small{color:var(--muted);font-size:.77rem}
  .sk-bottle{height:124px;display:grid;place-items:center;background:#f6f3fa;border-radius:12px}
  .sk-bottle svg{height:108px;max-width:85%}
  .sk-choice{display:block;width:100%;text-align:left;border:1.5px solid var(--line);border-radius:12px;padding:14px;background:#fff;margin:10px 0;font:inherit;color:var(--ink);cursor:pointer}
  .sk-choice:hover{border-color:var(--plum);background:#faf7fd}
  .sk-choice b{display:block;color:var(--plum)}
  .sk-callout{border-left:4px solid var(--teal);padding:14px 16px;background:#f1f9f8;border-radius:0 10px 10px 0;margin:12px 0}
  .sk-warning{border-left:4px solid var(--coral);padding:14px 16px;background:#fff5f2;border-radius:0 10px 10px 0;margin:12px 0}
  .sk-foot{display:flex;gap:10px;flex-wrap:wrap;margin:22px 0 8px}
  .sk-foot .btn{flex:1 1 165px}
  .sk-eyebrow{font-size:.79rem;font-weight:700;color:var(--teal);margin-bottom:6px}
  .sk-summary{list-style:none;margin:12px 0;padding:0}.sk-summary li{padding:12px 4px;border-bottom:1px solid var(--line)}
  .sk-landing{margin:20px 0 8px}.sk-landing h2{margin-bottom:10px}
  .sk-landing-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
  .sk-landing-grid a{display:flex;flex-direction:column;gap:7px;text-decoration:none;border:1px solid var(--line);border-radius:14px;padding:13px;background:#fff;color:var(--ink)}
  .sk-landing-grid a:hover{border-color:var(--plum);background:var(--plum-soft)}
  .sk-landing-grid b{color:var(--plum);font-size:.9rem}.sk-landing-grid span{color:var(--muted);font-size:.75rem}
  @media(max-width:420px){.sk-grid{grid-template-columns:1fr 1fr;gap:8px}.sk-item{padding:10px}.sk-landing-grid{grid-template-columns:1fr}.sk-landing-grid a{flex-direction:row;align-items:center;justify-content:space-between}}
  @media(max-width:420px){.nav a{font-size:.59rem}.nav ul{gap:0}}
  `;
  document.head.appendChild(style);
  // Add first-class Paletis route (not an external website).
  TITLES.skincare = 'Skincare';
  Object.assign(EN, {
    'Skincare':'Skincare','3. Kenali skincare':'3. Understand skincare',
    'Periksa klaim skincare':'Check skincare claims',
    'Mulai periksa klaim':'Start claim check',
    'Warna, Outfit, dan Skincare':'Color, Outfits & Skincare',
    'Palet Warna':'Color palette','Rencanakan Outfit':'Plan outfits',
    'Pahami Skincare':'Understand skincare',
    'Lihat fitur':'Explore feature',
    'Pilih produk contoh':'Choose sample product',
    'Pilih satu klaim':'Choose one claim',
    'Lihat evaluasi informasi':'Review claim information',
    'Lihat sumber pendukung':'View supporting sources',
    'Lihat ringkasan':'View summary',
    'Selesaikan pemeriksaan':'Finish claim check',
    'Ulangi pemeriksaan':'Start again',
    'Kembali ke beranda':'Back to home'
  });
  const nav = document.querySelector('.nav ul');
  if (nav && !nav.querySelector('[data-r="skincare"]')) {
    const label = document.createElement('li'); label.className = 'group';
    label.setAttribute('aria-hidden', 'true'); label.textContent = '3. Kenali skincare';
    const item = document.createElement('li');
    item.innerHTML = '<a href="#/skincare" data-r="skincare" aria-label="Skincare"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 3h6v4H9zM8 7h8a2 2 0 0 1 2 2v11H6V9a2 2 0 0 1 2-2zM9 12h6M12 10v5" stroke-linecap="round" stroke-linejoin="round"/></svg>Skincare</a>';
    const help = nav.querySelector('li.group.desk');
    if(help){nav.insertBefore(label,help);nav.insertBefore(item,help)}
    else {nav.append(label,item)}
    // On mobile seven equal-width navigation items.
    const css = document.createElement('style');
    css.textContent = '@media(max-width:899px){.nav ul{grid-template-columns:repeat(7,minmax(0,1fr))}}';
    document.head.appendChild(css);
  }

  const PRODUCTS = [
    {id:'lumi',name:'Lumi Dew Hydrating Gel',kind:'Gel pelembap (simulasi)',tone:'#bae9da',cap:'#16756e',
      claims:[{name:'Membantu menjaga kelembapan kulit',note:'Klaim fungsi pelembap perlu diperiksa melalui komposisi dan pengujian produk secara spesifik.'},
              {name:'Cocok untuk semua jenis kulit',note:'Klaim universal tidak membuktikan kecocokan untuk setiap individu.'}]},
    {id:'calm',name:'Calm Veil Daily Cream',kind:'Krim harian (simulasi)',tone:'#f5d6dc',cap:'#ad6076',
      claims:[{name:'Memberi rasa nyaman pada kulit',note:'Pengalaman pemakaian bersifat subjektif dan membutuhkan bukti spesifik.'},
              {name:'Aman untuk kulit sensitif',note:'Perlu informasi komposisi, metode pengujian, dan keterbatasan pada pengguna tertentu.'}]}
  ];
  const sk = {step:0,product:null,claim:null,skin:'',completed:false};
  const T = (id,en)=>LANG==='en'?en:id;
  const mark=(s,n)=>`<div class="sk-tabs" role="img" aria-label="${T('Tahap','Step')} ${n} / 6">${Array.from({length:6},(_,i)=>`<i class="${i<n?'is-on':''}"></i>`).join('')}</div>`;
  const button=(label,action,cls='')=>`<button type="button" class="btn ${cls}" data-sk="${action}">${label}</button>`;
  const head=(label,title,desc)=>`<div class="view-head"><p class="sk-eyebrow">${label}</p><h1>${title}</h1><p>${desc}</p></div>`;
  function drawing(p){return `<div class="sk-bottle"><svg viewBox="0 0 110 120" aria-hidden="true"><ellipse cx="55" cy="112" rx="30" ry="5" fill="#e5dfe9"/><rect x="34" y="15" width="42" height="15" rx="3" fill="${p.cap}"/><path d="M55 15V7H71" fill="none" stroke="${p.cap}" stroke-width="4" stroke-linecap="round"/><rect x="23" y="27" width="64" height="78" rx="14" fill="${p.tone}" stroke="${p.cap}" stroke-width="1.5"/><rect x="30" y="48" width="50" height="39" rx="5" fill="#fff" opacity=".92"/><text x="55" y="63" font-size="10" text-anchor="middle" font-weight="bold" fill="${p.cap}">${p.id==='lumi'?'LUMI':'CALM'}</text><text x="55" y="75" font-size="8" text-anchor="middle" fill="${p.cap}">${p.id==='lumi'?'DEW':'VEIL'}</text></svg></div>`}
  const skinTips = {
    '':'Pertimbangkan komposisi, informasi penggunaan, dan kebutuhan pribadi.',
    'normal':'Perhatikan kebutuhan hidrasi dan reaksi kulit setelah mencoba produk baru.',
    'dry':'Perhatikan bahan pelembap dan kenyamanan kulit; kebutuhan tiap orang berbeda.',
    'oily':'Perhatikan tekstur, kenyamanan, dan bagaimana produk bereaksi pada kulit.',
    'combination':'Perhatikan perbedaan kebutuhan di area wajah dan respons kulit.',
    'sensitive':'Perhatikan daftar bahan dan riwayat reaksi; pertimbangkan berkonsultasi dengan profesional bila perlu.'
  };
  function render(root){
    const p=sk.product, c=sk.claim, i=sk.step;
    let html='';
    if(i===0){
      html=head('PALETIS · SKINCARE',T('Pahami klaim skincare sebelum mencoba','Understand skincare claims before trying'),T('Kenali informasi pendukung dan batas klaim produk, bukan sekadar mengikuti tren.','Explore what supports a claim and what remains uncertain.'))+
       `<div class="sk-intro"><h2>${T('Satu tempat untuk warna, outfit, dan skincare','One place for colors, outfits, and skincare')}</h2><p>${T('Fitur ini membantu kamu mempertimbangkan klaim skincare melalui contoh produk fiktif. Tidak ada penilaian medis atau jaminan kecocokan.','This feature helps you think critically about sample skincare claims. It is not medical advice or a suitability guarantee.')}</p></div>`+
       `<div class="panel"><b>${T('Yang akan kamu lakukan','What you will do')}</b><ol style="padding-left:22px;margin:8px 0 0"><li>${T('Pilih produk dan klaim','Choose a product and claim')}</li><li>${T('Baca informasi dan batasannya','Read available evidence and limitations')}</li><li>${T('Dapatkan ringkasan pertimbangan','Get a decision summary')}</li></ol></div>`+
       `<div class="sk-foot">${button(T('Mulai periksa klaim','Start claim check'),'next','block')}</div>`;
    } else if(i===1){
      html=head('SKINCARE · 1/5',T('Pilih produk contoh','Choose a sample product'),T('Produk dan kemasan berikut hanya ilustrasi untuk latihan menilai klaim.','These are fictional products for an educational demonstration.'))+mark(i,2)+
      `<div class="sk-grid">${PRODUCTS.map(x=>`<button class="sk-item" data-pick="${x.id}">${drawing(x)}<strong>${x.name}</strong><small>${x.kind}</small></button>`).join('')}</div>`;
    } else if(i===2){
      html=head('SKINCARE · 2/5',p.name,T('Tentukan klaim yang ingin kamu periksa. Kondisi kulit hanya memberikan pertimbangan umum.','Select a claim to examine. Skin context provides general considerations only.'))+mark(i,3)+
      `<div class="panel soft"><label for="sk-skin" class="field">${T('Kondisi kulit (opsional)','Skin context (optional)')}<select id="sk-skin"><option value="">${T('Tidak ingin memilih','Prefer not to specify')}</option>${[['normal','Normal'],['dry','Kering / Dry'],['oily','Berminyak / Oily'],['combination','Kombinasi / Combination'],['sensitive','Sensitif / Sensitive']].map(([v,l])=>`<option value="${v}" ${sk.skin===v?'selected':''}>${l}</option>`).join('')}</select></label><p id="sk-tip" class="small muted" style="margin-top:10px">${skinTips[sk.skin]}</p></div>`+
      `<h2 style="margin-top:18px">${T('Pilih satu klaim','Choose one claim')}</h2>${p.claims.map((x,n)=>`<button class="sk-choice" data-claim="${n}"><b>${x.name}</b><span class="small muted">${T('Periksa informasi dan keterbatasan','Review information and limitations')}</span></button>`).join('')}`;
    } else if(i===3){
      html=head('SKINCARE · 3/5',T('Evaluasi informasi klaim','Claim information review'),c.name)+mark(i,4)+
       `<div class="sk-callout"><b>${T('Apa yang dapat dipahami','What can be understood')}</b><p class="small">${T('Klaim ini merupakan informasi pemasaran yang perlu didukung bukti spesifik tentang produk yang bersangkutan.','This marketing claim needs product-specific evidence.')}</p></div>`+
       `<div class="sk-warning"><b>${T('Apa yang belum dapat dipastikan','What remains uncertain')}</b><p class="small">${c.note} ${T('Contoh produk ini tidak memiliki data uji klinis atau dokumen verifikasi nyata.','This fictional product has no real verification or clinical test data.')}</p></div>`+
       `<div class="sk-foot">${button(T('Lihat sumber pendukung','View supporting sources'),'next','block')}</div>`;
    } else if(i===4){
      html=head('SKINCARE · 4/5',T('Sumber dan keterbatasan','Sources and limitations'),T('Sumber umum membantu memahami cara mengevaluasi klaim, bukan mengesahkan produk fiktif ini.','General references explain how to assess a claim; they do not certify fictional products.'))+mark(i,5)+
      `<div class="panel"><h2>${T('Cara membaca klaim','How to assess a claim')}</h2><p style="margin-top:8px">${T('Periksa komposisi, jenis pengujian, kondisi penggunaan, serta apakah sumber mendukung klaim produk tertentu.','Check ingredients, test methods, usage conditions, and whether the evidence actually applies to the product.')}</p></div>`+
      `<div class="panel" style="margin-top:12px"><b>${T('Referensi umum untuk belajar','General learning references')}</b><p class="small" style="margin-top:8px"><a href="https://www.aad.org/public/everyday-care/skin-care-basics" target="_blank" rel="noopener noreferrer">American Academy of Dermatology — Skin Care Basics</a></p><p class="small" style="margin-top:8px"><a href="https://www.fda.gov/cosmetics" target="_blank" rel="noopener noreferrer">U.S. FDA — Cosmetics</a></p></div>`+
      `<div class="sk-warning"><b>${T('Batas penilaian','Scope limitation')}</b><p class="small">${T('Tidak ada database klaim atau evaluasi medis otomatis pada modul demo ini.','This demonstration does not use a claim verification database or automated medical evaluation.')}</p></div>`+
      `<div class="sk-foot">${button(T('Lihat ringkasan','View summary'),'next','block')}</div>`;
    } else {
      html=head('SKINCARE · 5/5',T('Ringkasan pertimbangan','Decision summary'),T('Gunakan informasi ini sebagai panduan untuk mencari bukti lebih lanjut.','Use this as a guide for further research.'))+mark(5,6)+
      `<div class="panel"><b>${p.name}</b><p class="small muted">${c.name}</p><ul class="sk-summary"><li><b>${T('Diketahui','Known')}</b><p class="small muted">${T('Klaim dipilih dan keterbatasannya telah dijelaskan.','The selected claim and its limitations have been reviewed.')}</p></li><li><b>${T('Belum diketahui','Unknown')}</b><p class="small muted">${T('Bukti dan hasil pengujian produk spesifik belum tersedia.','Product-specific verification evidence is unavailable.')}</p></li><li><b>${T('Pertimbangan kulit','Skin consideration')}</b><p class="small muted">${skinTips[sk.skin]}</p></li></ul></div>`+
      `<p class="small muted" style="margin:12px 0">${T('Hasil ini bukan rekomendasi medis, jaminan keamanan, atau penilaian kecocokan.','This is not medical advice or a guarantee of safety or suitability.')}</p>`+
      `<div class="sk-foot">${button(T('Selesaikan pemeriksaan','Finish claim check'),'finish','block')}${button(T('Ulangi pemeriksaan','Start again'),'reset','ghost block')}</div>`;
      if(sk.completed)html+=`<div class="sk-callout" role="status"><b>✓ ${T('Pemeriksaan selesai','Check completed')}</b><p>${T('Kamu sudah meninjau informasi dan keterbatasan klaim.','You have reviewed the claim and its limitations.')}</p></div>`;
    }
    if(i>0)html+=`<div style="margin-top:18px"><button type="button" class="linkbtn plum" data-sk="back">← ${T('Kembali','Back')}</button> · <a href="#/home">${T('Kembali ke beranda','Back to home')}</a></div>`;
    root.innerHTML=html;
    root.onclick = e=>{
      const x=e.target.closest('[data-pick]');if(x){sk.product=PRODUCTS.find(p=>p.id===x.dataset.pick);sk.step=2;render(root);return;}
      const y=e.target.closest('[data-claim]');if(y){sk.claim=sk.product.claims[Number(y.dataset.claim)];sk.step=3;render(root);return;}
      const b=e.target.closest('[data-sk]');if(!b)return;
      const action=b.dataset.sk;
      if(action==='next'){sk.step=Math.min(5,sk.step+1)}
      if(action==='back'){sk.step=Math.max(0,sk.step-1);sk.completed=false;}
      if(action==='reset'){sk.step=0;sk.product=sk.claim=null;sk.skin='';sk.completed=false;}
      if(action==='finish'){sk.completed=true;}
      render(root);
    };
    root.onchange=e=>{if(e.target.id==='sk-skin'){sk.skin=e.target.value;const tip=root.querySelector('#sk-tip');if(tip)tip.textContent=skinTips[sk.skin];}};
    window.scrollTo(0,0);
  }
  VIEWS.skincare = root=>{sk.step=0;sk.product=sk.claim=null;sk.skin='';sk.completed=false;render(root)};

  // Give the home page three equal, first-class product pillars.
  const originalHome=VIEWS.home;
  VIEWS.home=root=>{
    originalHome(root);
    const hero=root.querySelector('.hero');
    if(hero){
      const title=hero.querySelector('h1');if(title)title.textContent=T('Warna, outfit, dan skincare dalam satu tempat.','Colors, outfits and skincare in one place.');
      const lead=hero.querySelector('.lead');if(lead)lead.textContent=T('Kenali warna yang cocok, susun outfit dari lemarimu, dan pahami klaim skincare sebelum mencoba.','Discover your colors, plan outfits from your closet, and learn to examine skincare claims.');
    }
    const landing=document.createElement('section');landing.className='sk-landing';
    landing.innerHTML=`<h2>${T('Jelajahi 3 fitur Paletis','Explore 3 Paletis features')}</h2><div class="sk-landing-grid">
    <a href="#/warna"><b>🎨 ${T('Palet Warna','Color palette')}</b><span>${T('Kenali warna personalmu','Discover your colors')}</span></a>
    <a href="#/match"><b>👗 ${T('Rencanakan Outfit','Plan outfits')}</b><span>${T('Padukan pakaian yang ada','Combine your own clothes')}</span></a>
    <a href="#/skincare"><b>🧴 ${T('Pahami Skincare','Understand skincare')}</b><span>${T('Evaluasi klaim produk','Explore product claims')}</span></a>
    </div>`;
    if(hero)hero.after(landing);else root.prepend(landing);
  };
  // Update onboarding without changing Angel's existing three-step flow.
  const originalWelcome=VIEWS.welcome;
  VIEWS.welcome=root=>{
    originalWelcome(root);
    const enhance=()=>{
      if(!document.body.classList.contains('welcome'))return;
      const h=root.querySelector('.wbody h1');
      if(h && h.textContent.includes('Pakai yang sudah ada')){
        const p=root.querySelector('.wbody .muted');
        if(p)p.textContent=T('Kenali warna kulit, susun outfit dari lemarimu, dan periksa klaim skincare dalam satu Paletis.','Find your colors, style your closet and explore skincare claims in one Paletis.');
      }
      const feat=root.querySelector('.wbody .feat');
      if(feat && !feat.querySelector('[data-sk-onboard]')){
        const li=document.createElement('li');li.dataset.skOnboard='1';
        li.innerHTML=`<span class="b">4</span><div><b>${T('Periksa klaim skincare','Check skincare claims')}</b><p class="small muted">${T('Pelajari informasi dan keterbatasan klaim produk sebelum mencoba.','Explore evidence and limitations before trying a product.')}</p></div>`;
        feat.appendChild(li);
      }
      const foot=root.querySelector('.wfoot');
      if(foot && foot.querySelector('[data-w="warna"]') && !foot.querySelector('[data-sk-onboard-cta]')){
        const a=document.createElement('a');a.className='btn ghost block';a.href='#/skincare';a.dataset.skOnboardCta='1';
        a.textContent=T('Atau mulai dari Skincare','Or start with Skincare');
        foot.insertBefore(a,foot.querySelector('[data-w="home"]'));
        // First visit guard: a direct link needs marking as seen before route.
        a.addEventListener('click',()=>markSeen());
      }
    };
    enhance();
    const observer=new MutationObserver(()=>enhance());
    observer.observe(root,{childList:true,subtree:false});
    const stop=()=>{if(!document.body.classList.contains('welcome')){observer.disconnect();window.removeEventListener('hashchange',stop)}};
    window.addEventListener('hashchange',stop);
  };
  // Ensure the current route is repainted after extending VIEWS.
  route();
  setLang(LANG);
})();
