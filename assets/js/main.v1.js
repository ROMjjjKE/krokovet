
(function(){
  'use strict';
  var dr=document.querySelector('.drawer'), op=document.querySelector('.tb__btn'), cl=document.querySelector('.drawer__x');
  var last=null;
  function setO(on){
    if(!dr) return;
    if(on){ dr.setAttribute('data-open',''); document.body.classList.add('lock'); last=op; if(cl) cl.focus(); }
    else { dr.removeAttribute('data-open'); document.body.classList.remove('lock'); if(last) last.focus(); }
  }
  if(op) op.addEventListener('click',function(){ setO(true); });
  if(cl) cl.addEventListener('click',function(){ setO(false); });
  if(dr) dr.addEventListener('click',function(e){ if(e.target===dr) setO(false); });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape' && dr && dr.hasAttribute('data-open')) setO(false);
    if(e.key==='Tab' && dr && dr.hasAttribute('data-open')){
      var f=dr.querySelectorAll('a,button'); if(!f.length) return;
      var first=f[0], lastEl=f[f.length-1];
      if(e.shiftKey && document.activeElement===first){ e.preventDefault(); lastEl.focus(); }
      else if(!e.shiftKey && document.activeElement===lastEl){ e.preventDefault(); first.focus(); }
    }
  });

  /* этапы приёма */
  var wrap=document.getElementById('steps');
  if(!wrap) return;
  var DATA=[
    {k:'01', t:'Обращение', h:'Запись или живая очередь',
     p:'Приходите по записи или в порядке живой очереди. Врач осматривает питомца, собирает анамнез и фиксирует жалобы.',
     l:['Осмотр и сбор анамнеза','Взвешивание','План обследования'], img:'priem'},
    {k:'02', t:'Диагностика', h:'УЗИ и экспресс-анализы',
     p:'Проводим УЗИ и лабораторные исследования, включая экспресс-анализы крови. Назначаем только те исследования, которые нужны для диагноза.',
     l:['УЗИ','Лабораторные исследования','Экспресс-анализы крови'], img:'uzi'},
    {k:'03', t:'Лечение', h:'Терапия, хирургия, стоматология',
     p:'Составляем схему лечения: консервативная терапия, операции, стерилизация и кастрация, стоматология, другие манипуляции.',
     l:['Терапия','Хирургия','Стоматология'], img:'hirurgiya'},
    {k:'04', t:'После операции', h:'Наблюдение и рекомендации',
     p:'Сопровождаем пациента в послеоперационный период: контролируем состояние, даём рекомендации по уходу и препаратам.',
     l:['Контроль состояния','Рекомендации по уходу','Связь с врачом'], img:'posle'},
    {k:'05', t:'Выздоровление', h:'Остаёмся на связи',
     p:'Ведём пациента до полного выздоровления и остаёмся на связи, если состояние изменится или появятся вопросы.',
     l:['Контрольные приёмы','Ответы на вопросы','Поддержка до выздоровления'], img:'doma'}
  ];
  var btns=[], pane=document.getElementById('step-pane'), cur=0;
  DATA.forEach(function(d,i){
    var b=document.createElement('button');
    b.type='button'; b.className='step'; b.setAttribute('role','tab');
    b.setAttribute('aria-selected', i===0?'true':'false');
    b.innerHTML='<b>'+d.k+'</b><span>'+d.t+'</span>';
    b.addEventListener('click',function(){ sel(i); });
    wrap.appendChild(b); btns.push(b);
  });
  function sel(i){
    cur=i;
    btns.forEach(function(b,j){ b.setAttribute('aria-selected', j===i?'true':'false'); });
    var d=DATA[i];
    pane.innerHTML='<div><h3>'+d.h+'</h3><p>'+d.p+'</p><ul>'+d.l.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul></div>'+
      '<div class="step__img"><img src="assets/img/'+d.img+'.jpg" alt="'+d.t+'" loading="lazy" decoding="async"></div>';
  }
  sel(0);
})();
