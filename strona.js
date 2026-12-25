{
const $=s=>document.querySelector(s), URLP='https://github.com/FalconDevX/diuna-tapeta/releases/download/v1.0/';
const tlo=$('#tlo'),pod=$('#podglad'),pauza=$('#pauza'),bezRuchu=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sw=Math.round(screen.width*devicePixelRatio),sh=Math.round(screen.height*devicePixelRatio);
let stop=bezRuchu;
const OPIS={h264:'H.264 (MP4)',hevc:'HEVC (MP4)',av1:'AV1 (WebM)',obraz:'Obraz (PNG)'};
const NOTA={h264:'Działa prawie wszędzie',hevc:'Dla nowszych kart graficznych',av1:'Dla najnowszych kart graficznych',obraz:'Nieruchoma tapeta'};
const wart=n=>$(`input[name=${n}]:checked`).value;
const rozmiar=b=>(b/1e6).toLocaleString('pl',{maximumFractionDigits:b<1e7?1:0})+' MB';
if(sw/sh>2.6)$('#f32').checked=true;

// odtwarzanie tylko tego, co widać
const widac=new Map([[tlo,false],[pod,false]]);
const graj=v=>{const chce=widac.get(v)&&!stop;if(chce)v.play().catch(()=>{});else v.pause()};
const oko=new IntersectionObserver(es=>es.forEach(e=>{widac.set(e.target,e.isIntersecting);graj(e.target)}),{threshold:.05});
const wstaw=(v,n)=>{if(v.dataset.n===n)return;v.dataset.n=n;v.poster=`media/${n}.jpg`;v.src=`media/${n}.mp4`;graj(v)};
// zaczynamy w 60. sekundzie, gdy wędrowiec jest już w kadrze (ta sama klatka co obraz startowy)
for(const v of[tlo,pod])v.addEventListener('loadedmetadata',()=>{v.currentTime=60});

function pokaz(){
  const f=wart('f'),k=wart('k'),moje=PLIKI.filter(p=>p.format===f&&p.kolor===k);
  wstaw(tlo,`${k}-16x9`);wstaw(pod,`${k}-${f}`);
  pod.parentElement.classList.toggle('w32',f==='32x9');
  const min=Math.floor(moje[0].sek/60),s=Math.round(moje[0].sek%60);
  $('#opis').textContent=`Pętla bez widocznego łączenia, ${min} min ${s} s, 24 klatki na sekundę, bez dźwięku.`;
  // najmniejszy film H.264, który wypełni ten ekran; gdy żaden, to największy
  const h=moje.filter(p=>p.kodek==='h264').sort((a,b)=>a.w-b.w),naj=h.find(p=>p.w>=sw)||h.at(-1);
  $('#lista').innerHTML=moje.map(p=>`<li><a href="${URLP+p.plik}"><b>${p.w} × ${p.h}</b><span class="c">${OPIS[p.kodek]}</span><span class="u">${p===naj?'<strong>Polecana na Twój ekran</strong>':''}<span class="m">${OPIS[p.kodek]}. </span>${NOTA[p.kodek]}</span><span class="p">Pobierz ${rozmiar(p.bajty)}</span></a></li>`).join('');
}
const napis=()=>pauza.textContent=stop?'Odtwórz':'Zatrzymaj';
pauza.onclick=()=>{stop=!stop;napis();graj(tlo);graj(pod)};
document.querySelectorAll('input').forEach(i=>i.onchange=pokaz);
napis();pokaz();oko.observe(tlo);oko.observe(pod);
}
