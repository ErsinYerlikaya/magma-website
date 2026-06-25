// ===== MAGMA – gemeinsames Script =====
(function(){
  // Mobile-Menü
  var burger=document.getElementById('burger'),mobile=document.getElementById('mobile');
  if(burger&&mobile){
    burger.addEventListener('click',function(){
      var open=mobile.classList.toggle('open');
      burger.setAttribute('aria-expanded',open);
    });
  }

  // Vorher / Nachher
  var range=document.getElementById('baRange');
  if(range){
    var before=document.getElementById('baBefore'),div=document.getElementById('baDiv'),handle=document.getElementById('baHandle');
    function setBA(v){before.style.clipPath='inset(0 '+(100-v)+'% 0 0)';div.style.left=v+'%';handle.style.left=v+'%';}
    range.addEventListener('input',function(e){setBA(e.target.value);});
    setBA(50);
  }

  // Kontaktformular (Demo)
  var form=document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var ok=document.getElementById('formOk');
      if(ok)ok.style.display='block';
      var b=form.querySelector('button[type=submit]');
      if(b)b.textContent='Gesendet ✓';
    });
  }

  // Scroll-Reveal
  var els=document.querySelectorAll('.reveal');
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    els.forEach(function(el){el.classList.add('in');});
  }else{
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});
    },{threshold:.12});
    els.forEach(function(el){io.observe(el);});
  }
})();
