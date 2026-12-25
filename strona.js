{
const $=s=>document.querySelector(s), URLP='https://github.com/FalconDevX/diuna-tapeta/releases/download/v1.0/';
const tlo=$('#tlo'),pod=$('#podglad'),pauza=$('#pauza'),bezRuchu=matchMedia('(prefers-reduced-motion: reduce)').matches;
// jakie to urządzenie i jaki ma ekran w prawdziwych pikselach
const ua=navigator.userAgent,dotyk=matchMedia('(pointer: coarse)').matches,krotki=Math.min(screen.width,screen.height);
const tablet=/iPad|Tablet/.test(ua)||(/Android/.test(ua)&&!/Mobile/.test(ua))||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
const URZ=!tablet&&(/iPhone|iPod|Android.*Mobile|Windows Phone/.test(ua)||(dotyk&&krotki<600))?'telefon':tablet?'tablet':'ekran';
const px=[screen.width,screen.height].map(x=>Math.round(x*devicePixelRatio)).sort((a,b)=>a-b);
// telefon trzymamy pionowo, tablet poziomo, monitor tak, jak jest ustawiony
let [sw,sh]=URZ==='telefon'?px:URZ==='tablet'||screen.width>=screen.height?[px[1],px[0]]:px;
let stop=bezRuchu;
const OPIS={h264:'H.264 (MP4)',hevc:'HEVC (MP4)',av1:'AV1 (WebM)',obraz:'Obraz PNG'};
const NOTA={h264:'Działa prawie wszędzie',hevc:'Dla nowszych kart graficznych',av1:'Dla najnowszych kart graficznych',obraz:'Nieruchoma tapeta'};
const wart=n=>$(`input[name=${n}]:checked`).value;
const rozmiar=b=>(b/1e6).toLocaleString('pl',{maximumFractionDigits:b<1e7?1:0})+' MB';
// kadr: z którego podglądu, proporcje ramki i która część obrazu (tak samo przycięte są pliki)
// przeglądarka zaokrągla (np. 1082 zamiast 1080), więc bierzemy znany rozmiar, gdy różnica jest znikoma
const znany=PLIKI.find(p=>Math.abs(p.w-sw)<5&&Math.abs(p.h-sh)<5);if(znany)[sw,sh]=[znany.w,znany.h];
const KADR={'32x9':['32x9',32/9,0],'21x9':['32x9',43/18,100],'16x9':['16x9',16/9,0],'16x10':['16x9',1.6,100],'3x2':['16x9',1.5,100],'4x3':['16x9',4/3,94],telefon:['16x9',.45,68]};
const DLA={'1170x2532':'iPhone i telefony 19,5:9','1080x2400':'Większość telefonów z Androidem (20:9)','1080x1920':'Starsze telefony (16:9)'};
// format bez wgranych plików nie pojawia się w wyborze
for(const k in KADR)if(!PLIKI.some(p=>p.format===k)){$('#f'+k).parentElement.remove();delete KADR[k]}
const blisko=(a,b)=>Math.abs(Math.log(a/b));
// wybór na start: format najbliższy proporcjom ekranu
const MOJ=KADR.telefon&&(URZ==='telefon'||sw/sh<.65)?'telefon':Object.keys(KADR).filter(k=>k!=='telefon').sort((a,b)=>blisko(KADR[a][1],sw/sh)-blisko(KADR[b][1],sw/sh))[0];
if(MOJ==='telefon')KADR.telefon[1]=Math.min(.6,Math.max(.42,sw/sh)); // podgląd w dokładnych proporcjach tego telefonu
$('#f'+MOJ).checked=true;
const NAZWA={'32x9':'32:9','21x9':'21:9','16x9':'16:9','16x10':'16:10','3x2':'3:2','4x3':'4:3',telefon:'pionowy'};
const TWOJ={telefon:'Twój telefon',tablet:'Twój tablet',ekran:'Twój ekran'}[URZ];

// odtwarzanie tylko tego, co widać
const widac=new Map([[tlo,false],[pod,false]]);
const graj=v=>{const chce=widac.get(v)&&!stop;if(chce)v.play().catch(()=>{});else v.pause()};
const oko=new IntersectionObserver(es=>es.forEach(e=>{widac.set(e.target,e.isIntersecting);graj(e.target)}),{threshold:.05});
const wstaw=(v,n)=>{if(v.dataset.n===n)return;v.dataset.n=n;v.poster=`media/${n}.jpg`;v.src=`media/${n}.mp4`;graj(v)};
// zaczynamy w 60. sekundzie, gdy wędrowiec jest już w kadrze (ta sama klatka co obraz startowy)
for(const v of[tlo,pod])v.addEventListener('loadedmetadata',()=>{v.currentTime=60});

function pokaz(){
  const f=wart('f'),k=wart('k'),moje=PLIKI.filter(p=>p.format===f&&p.kolor===k);
  document.documentElement.dataset.k=k;
  wstaw(tlo,`${k}-16x9`);wstaw(pod,`${k}-${KADR[f][0]}`);
  pod.style.aspectRatio=KADR[f][1];pod.style.objectPosition=KADR[f][2]+'% 50%';
  pod.parentElement.classList.toggle('tel',f==='telefon');
  $('#urz').innerHTML=f===MOJ?`<b>${TWOJ}</b> ${sw} × ${sh}, ${NAZWA[f]}`:`<b>Podgląd</b> ${f==='telefon'?'na telefonie':NAZWA[f]}`;
  const min=Math.floor(moje[0].sek/60),s=Math.round(moje[0].sek%60);
  $('#opis').textContent=`Filmy bez dźwięku, które zapętlają się bez widocznego łączenia: ${min} min ${s} s, 24 klatki na sekundę.`;
  // najmniejszy film H.264, który wypełni ten ekran; gdy żaden, to największy
  const h=moje.filter(p=>p.kodek==='h264').sort((a,b)=>a.w-b.w),r=p=>Math.round(blisko(p.w/p.h,sw/sh)*25),
    pasuje=f===MOJ,naj=pasuje&&(h.sort((a,b)=>r(a)-r(b)||a.w-b.w).find(p=>r(p)===r(h[0])&&p.w>=sw)||h.filter(p=>r(p)===r(h[0])).at(-1));
  const wiersze=l=>l.map(p=>`<li><a href="${URLP+p.plik}"><b>${p.w} × ${p.h}</b><span class="c">${OPIS[p.kodek]}</span><span class="u">${p===naj?`<strong>Polecana na ${TWOJ}</strong>`:''}<span class="m">${OPIS[p.kodek]}. </span>${f==='telefon'&&DLA[p.w+'x'+p.h]||NOTA[p.kodek]}</span><span class="p">Pobierz ${p.kodek==='obraz'?'obraz':'film'}, ${rozmiar(p.bajty)}</span></a></li>`).join('');
  $('#lista').innerHTML=wiersze(moje.filter(p=>p.kodek!=='obraz'));
  $('#obrazy').innerHTML=wiersze(moje.filter(p=>p.kodek==='obraz'));
}
const napis=()=>pauza.textContent=stop?'Odtwórz':'Zatrzymaj';
pauza.onclick=()=>{stop=!stop;napis();graj(tlo);graj(pod)};
document.querySelectorAll('input').forEach(i=>i.onchange=pokaz);
napis();pokaz();oko.observe(tlo);oko.observe(pod);
}
