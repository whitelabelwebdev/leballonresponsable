(function(){
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var fmt=function(n){return n.toFixed(2).replace('.',',')+' €'};

/* mobile menu */
$$('[data-menu]').forEach(function(b){b.addEventListener('click',function(){$('#mnav').classList.toggle('open')})});
$$('#mnav a').forEach(function(a){a.addEventListener('click',function(){$('#mnav').classList.remove('open')})});

/* scroll reveal */
var rvSel='.cat,.pc,.stat,.rev,.sechead,.news,.rv-in';
$$(rvSel).forEach(function(el,i){el.classList.add('rv-in');if(!el.style.getPropertyValue('--d'))el.style.setProperty('--d',((i%4)*0.08)+'s')});
function countUp(el){var t=parseInt(el.getAttribute('data-count'),10),pct=el.hasAttribute('data-pct'),plus=el.hasAttribute('data-plus'),s=null,d=1400;
 function f(ts){if(!s)s=ts;var p=Math.min((ts-s)/d,1),e=1-Math.pow(1-p,3),v=Math.round(t*e);
  el.textContent=v.toLocaleString('fr-FR')+(pct?' %':'')+(p>=1&&plus?'+':'');if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');
  $$('[data-count]',e.target).forEach(countUp);if(e.target.hasAttribute('data-count'))countUp(e.target);
  $$('.st',e.target).forEach(function(s){s.classList.add('go')});io.unobserve(e.target)}})},{threshold:.12});
 $$('.rv-in').forEach(function(el){io.observe(el)});
}else{$$('.rv-in').forEach(function(el){el.classList.add('on')});$$('.st').forEach(function(s){s.classList.add('go')})}
$$('.hero .st').forEach(function(s){setTimeout(function(){s.classList.add('go')},500)});

/* cart */
var cart=[];try{cart=JSON.parse(sessionStorage.getItem('lbrcart')||'[]')}catch(e){}
function save(){try{sessionStorage.setItem('lbrcart',JSON.stringify(cart))}catch(e){}}
function render(){var n=cart.reduce(function(a,c){return a+c.q},0),t=cart.reduce(function(a,c){return a+c.q*c.p},0);
 var cc=$('#cc');cc.textContent=n;
 var bd=$('#cbd');bd.innerHTML=cart.length?cart.map(function(c,i){return '<div class="it"><img src="'+c.i+'" alt=""><div><b>'+c.n+'</b><span>'+c.q+' × '+fmt(c.p)+'</span></div><button data-rm="'+i+'" aria-label="Retirer">✕</button></div>'}).join(''):'<p class="none">Votre panier est vide.</p>';
 $('#ctot').textContent=fmt(t);
 $$('[data-rm]').forEach(function(b){b.addEventListener('click',function(){cart.splice(+b.getAttribute('data-rm'),1);save();render()})})}
function open(){$('#drw').classList.add('on');$('#ov').classList.add('on')}
function close(){$('#drw').classList.remove('on');$('#ov').classList.remove('on');var f=$('#fdr');if(f)f.style.transform='translateX(-105%)'}
$$('[data-cart]').forEach(function(b){b.addEventListener('click',open)});
$$('[data-cart-close]').forEach(function(b){b.addEventListener('click',close)});
$('#ov').addEventListener('click',close);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
$$('[data-add]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();
 var q=1,n=b.getAttribute('data-name'),p=+b.getAttribute('data-price'),i=b.getAttribute('data-img');
 if(b.id==='addb'){var on=$('#sw .on');if(on){n='Sac de sport '+on.getAttribute('data-name').toLowerCase()+' - Ballon Gilbert GTR4000';i=on.getAttribute('data-th')}}
 var f=cart.filter(function(c){return c.n===n})[0];if(f)f.q+=q;else cart.push({n:n,p:p,q:q,i:i});save();render();
 var cc=$('#cc');cc.classList.remove('pop');void cc.offsetWidth;cc.classList.add('pop');setTimeout(open,350)})});
$$('.wish').forEach(function(w){w.addEventListener('click',function(){w.classList.toggle('on')})});
render();

/* home chips filter */
var chips=$('#chips');
if(chips){chips.addEventListener('click',function(e){var c=e.target.closest('.chip');if(!c)return;$$('.chip',chips).forEach(function(x){x.classList.remove('on')});c.classList.add('on');
 var f=c.getAttribute('data-f');$$('#grid .pc').forEach(function(p){p.style.display=(f==='all'||p.getAttribute('data-tag')===f)?'':'none'})})}

/* collection filters */
var side=$('#side');
if(side){
 var cards=$$('#grid .pc'),grid=$('#grid');
 function apply(){var pr=$('input[name=pr]:checked',side).value,tg=$$('.tg:checked',side).map(function(x){return x.value}),r48=$('#r48').checked,n=0;
  cards.forEach(function(c){var ok=(pr==='all'||c.getAttribute('data-price')===pr)&&(!tg.length||tg.indexOf(c.getAttribute('data-tag'))>-1)&&(!r48||+c.getAttribute('data-rate')>=4.8);
   c.style.display=ok?'':'none';if(ok)n++});
  $('#cnt').textContent=n+(n>1?' modèles affichés':' modèle affiché');$('#empty').style.display=n?'none':'block'}
 side.addEventListener('change',apply);
 $('#reset').addEventListener('click',function(){$('input[name=pr][value=all]',side).checked=true;$$('.tg',side).forEach(function(x){x.checked=false});$('#r48').checked=false;apply()});
 $('#sort').addEventListener('change',function(){var v=this.value,arr=cards.slice();
  var k={rate:function(a,b){return b.getAttribute('data-rate')-a.getAttribute('data-rate')},rev:function(a,b){return b.getAttribute('data-rev')-a.getAttribute('data-rev')},asc:function(a,b){return a.getAttribute('data-price')-b.getAttribute('data-price')},desc:function(a,b){return b.getAttribute('data-price')-a.getAttribute('data-price')},def:null}[v];
  if(k)arr.sort(k);else arr=cards.slice();arr.forEach(function(c){grid.appendChild(c)})});
 /* mobile filter drawer reuses the sidebar markup */
 var fdr=$('#fdr'),fbd=$('#fbd');
 $('#fopen').addEventListener('click',function(){fbd.innerHTML='';fbd.appendChild(side);side.style.display='flex';side.style.position='static';fdr.style.transform='none';$('#ov').classList.add('on')});
 function fclose(){var host=$('.cl');host.insertBefore(side,host.firstChild);side.removeAttribute('style');fdr.style.transform='translateX(-105%)';$('#ov').classList.remove('on')}
 $('#fclose').addEventListener('click',fclose);$('#fok').addEventListener('click',fclose);
 $('#ov').addEventListener('click',function(){if(fbd.contains(side))fclose()});
}

/* product page */
var sw=$('#sw');
if(sw){
 var bimg=$('#bimg'),th=$('#th'),big=$('#big');
 sw.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;$$('button',sw).forEach(function(x){x.classList.remove('on')});b.classList.add('on');
  var n=b.getAttribute('data-name');$('#swn').textContent=n;$('#ttl').textContent='Sac de sport '+n.toLowerCase()+' – Ballon Gilbert GTR4000';
  bimg.style.opacity=0;setTimeout(function(){bimg.src=b.getAttribute('data-img');bimg.style.opacity=1},200);
  var f=$('button',th);f.querySelector('img').src=b.getAttribute('data-th');f.setAttribute('data-src',b.getAttribute('data-img'));
  $$('button',th).forEach(function(x,i){x.classList.toggle('on',i===0)})});
 th.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;$$('button',th).forEach(function(x){x.classList.remove('on')});b.classList.add('on');
  bimg.style.opacity=0;setTimeout(function(){bimg.src=b.getAttribute('data-src');bimg.style.opacity=1},180)});
 bimg.addEventListener('click',function(){big.classList.toggle('z')});
 big.addEventListener('mousemove',function(e){if(!big.classList.contains('z'))return;var r=big.getBoundingClientRect();bimg.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%'});
 var sbar=$('#sbar'),addb=$('#addb');
 function sb(){var r=addb.getBoundingClientRect();sbar.classList.toggle('show',r.bottom<0)}
 window.addEventListener('scroll',sb,{passive:true});sb();
}
})();
