// Wejście: wiatr nawiewa piasek, który układa się w napis "Dune".
{
const root=document.documentElement,svg=document.querySelector('.txt svg'),hero=document.querySelector('.hero');
if(root.classList.contains('wejscie')){
  const path=svg.querySelector('path'),c=document.createElement('canvas'),x=c.getContext('2d');
  c.className='piasek';c.setAttribute('aria-hidden','true');hero.append(c);
  const D=Math.min(devicePixelRatio||1,2),h=hero.getBoundingClientRect(),r=svg.getBoundingClientRect(),W=h.width,H=h.height,sk=r.width/550;
  c.width=W*D;c.height=H*D;x.scale(D,D);
  const L=path.getTotalLength(),bok=Math.max(1.1,Math.min(1.9,sk*1.35)),N=Math.min(9000,Math.round(L*13*sk*sk/(bok*bok)*.95)),los=Math.random;
  const KOL=['#ee4e0c','#f56d0c','#fb8f14','#f9a53a','#fcc988','#ffeeda'],G=[];
  while(G.length<N){
    const l=los()*(L-.2),a=path.getPointAtLength(l),b=path.getPointAtLength(l+.1),d=Math.hypot(b.x-a.x,b.y-a.y);
    if(d>.2||d<.01)continue; // przeskok między literami
    const o=(los()-.5)*13,px=a.x-(b.y-a.y)/d*o,py=a.y+(b.x-a.x)/d*o;
    G.push({x:r.left-h.left+px*sk,y:r.top-h.top+py*sk,
      s:px/550*900+los()*450,t:1000+los()*650,          // litery sypią się od lewej do prawej
      dx:W*(.25+los()*.6),dy:-H*(.05+los()*.45),f:los()*6.3,a:12+los()*46,
      z:los()<.12?los()*500:-1,b:bok*(.8+los()*.5)});   // z: ziarna, które wiatr zwiewa dalej
  }
  svg.style.animation='none';svg.style.opacity=0;
  let t0=0,widac=false;
  const szer=innerWidth,zmiana=()=>{if(innerWidth!==szer)koniec()}; // sam pasek adresu w telefonie nie przerywa
  const koniec=()=>{svg.style.opacity=1;c.remove();removeEventListener('resize',zmiana);t0=-1};
  addEventListener('resize',zmiana);
  const USYP=2550,STOP=4100;
  const rysuj=t=>{
    if(t0<0)return;t0||=t;const T=t-t0;
    if(T>STOP)return koniec();
    if(T>USYP&&!widac){widac=true;svg.style.transition='opacity .5s';svg.style.opacity=1}
    x.clearRect(0,0,W,H);
    const gas=Math.max(0,1-Math.max(0,T-USYP-350)/350);
    for(const g of G){
      const p=(T-g.s)/g.t;if(p<=0)continue;
      let X=g.x,Y=g.y,A=1,k=5;
      if(p<1){const u=(1-p)**3,w=(1-p)**1.5;X+=g.dx*u+Math.sin(g.f+p*7)*g.a*w*.6;Y+=g.dy*u+Math.sin(g.f*2+p*9)*g.a*w;A=Math.min(1,p*5);k=Math.min(5,p*p*6|0)}
      else if(g.z>=0&&T>USYP+g.z){const q=(T-USYP-g.z)/1000;X-=q*q*W*.16+q*30;Y-=Math.sin(g.f+q*4)*16*q+q*q*20;A=Math.max(0,1-q);k=q>.15?3:4}
      else A=gas;
      if(A<=0)continue;
      x.globalAlpha=A;x.fillStyle=KOL[k];const b=p<1?g.b*(1+.7*(1-p)):g.b;x.fillRect(X-b/2,Y-b/2,b,b);
    }
    requestAnimationFrame(rysuj);
  };
  requestAnimationFrame(rysuj);
}
}
