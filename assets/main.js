(function(){
  var root=document.documentElement, shoot=root.classList.contains('shoot');

  // Saydam -> dolu üst menü
  var nav=document.querySelector('.nav');
  function onScroll(){ nav.classList.toggle('is-solid', window.scrollY>40); }
  onScroll(); window.addEventListener('scroll',onScroll,{passive:true});

  // Kaydırınca beliren öğeler
  var els=document.querySelectorAll('.reveal');
  if(shoot || !('IntersectionObserver' in window)){
    els.forEach(function(e){e.classList.add('in');});
  } else {
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target);} });
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(e){io.observe(e);});
  }

  // Ekran görüntüsü modu: tembel yüklemeyi kapat
  if(shoot){ document.querySelectorAll('[loading="lazy"]').forEach(function(e){e.loading='eager';}); }

  // Açık / kapalı durumu (her gün 11:30–23:00, Türkiye saati)
  var OPEN=11*60+30, CLOSE=23*60;
  var now=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Istanbul'}));
  var d=now.getDay(), cur=now.getHours()*60+now.getMinutes();
  var row=document.querySelector('.days li[data-day="'+d+'"]'); if(row) row.classList.add('today');
  var el=document.getElementById('open-now');
  if(el){
    var open=cur>=OPEN&&cur<CLOSE;
    el.textContent=open?'Şu an açık · 23:00\u2019e kadar':(cur<OPEN?'Şu an kapalı · Bugün 11:30\u2019da açılıyor':'Şu an kapalı · Yarın 11:30\u2019da açılıyor');
    el.className='status '+(open?'open':'closed');
  }

  // Hamburger katmanları: bölüm ekrandan geçerken hafifçe ayrılır.
  // prefers-reduced-motion ve ekran görüntüsü modunda JS karışmaz; CSS sabit durur.
  var burger=document.querySelector('[data-burger]');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(burger && !shoot && !reduce.matches){
    var raf=0;
    function burgerFrame(){
      raf=0;
      var rect=burger.getBoundingClientRect();
      var vh=window.innerHeight||1;
      var p=(vh*0.92-rect.top)/(vh*0.55);
      if(p<0) p=0; else if(p>1) p=1;
      burger.style.setProperty('--split', (1-Math.pow(1-p,2)).toFixed(3));
    }
    function onBurgerScroll(){ if(!raf) raf=requestAnimationFrame(burgerFrame); }
    var watching=false;
    function watch(on){
      if(on===watching) return;
      watching=on;
      if(on){ burgerFrame(); window.addEventListener('scroll', onBurgerScroll, {passive:true}); }
      else window.removeEventListener('scroll', onBurgerScroll);
    }
    if('IntersectionObserver' in window){
      var bio=new IntersectionObserver(function(entries){
        watch(entries.some(function(en){ return en.isIntersecting; }));
      },{rootMargin:'15% 0px 15% 0px',threshold:0});
      bio.observe(burger);
    } else watch(true);
    window.addEventListener('resize', onBurgerScroll, {passive:true});
    if(reduce.addEventListener){
      reduce.addEventListener('change', function(){
        if(reduce.matches){ watch(false); burger.style.removeProperty('--split'); }
        else watch(true);
      });
    }
  }
})();
