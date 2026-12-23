(function(){
  var WA='5592994970592', $=function(s){return document.querySelector(s)}, $$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var R=function(v){return 'R$ '+v.toFixed(2).replace('.',',')};
  var reduz=matchMedia('(prefers-reduced-motion: reduce)').matches, shot=location.search.indexOf('shot')>0;
  var RP=['P','M','G','GG'], NU=['38','40','42','44','46'], U=['Único'];

  /* catálogo ilustrativo */
  var DEPS=[
    ['Camisetas','camisetas',[
      ['c1','Camiseta Never Give Up',119.9,'p-survivor',RP,'Estampa grande na frente, malha encorpada e corte solto.'],
      ['c2','Camisa Listrada',139.9,'p-listrada',RP,'Manga curta, listras verticais. Vai aberta por cima da regata ou fechada.'],
      ['c3','Camisa Aberta Preta',149.9,'p-aberta',RP,'Tecido leve e corte amplo, para usar por cima de uma camiseta lisa.']]],
    ['Polos','polos',[
      ['p1','Polo Preta',129.9,'p-polo-preta',RP,'Piquê macio, gola firme e manga no ponto certo.'],
      ['p2','Polo Lilás',129.9,'p-polo-lilas',RP,'Cor clara, caimento reto. Combina com jeans escuro.'],
      ['p3','Polo Marinho',139.9,'p-polo-marinho',RP,'Marinho com friso branco na gola e na manga.']]],
    ['Regatas','regatas',[
      ['r1','Regata de Basquete 23',189.9,'p-regata-23',RP,'Tecido furadinho, número aplicado e lateral com friso.'],
      ['r2','Regata de Basquete 24',189.9,'p-regata-24',RP,'Número grande e acabamento em duas cores.'],
      ['r3','Regata Branca',59.9,'p-regata-branca',RP,'Básica, justa no corpo. Boa sozinha ou por baixo da camisa.']]],
    ['Bonés','bones',[
      ['b1','Boné Aba Curva Amarelo',99.9,'p-bone-amarelo',U,'Aba curva, ajuste atrás.'],
      ['b2','Boné Lavado Grafite',109.9,'p-bone-grafite',U,'Algodão com lavagem, visual já usado.'],
      ['b3','Boné Trucker Branco',89.9,'p-bone-branco',U,'Frente lisa e tela atrás, bem ventilado.'],
      ['b4','Boné Claro Bordado',99.9,'p-bone-claro',U,'Bordado pequeno e tecido macio.']]],
    ['Calças e shorts','calcas',[
      ['k1','Calça Jeans Escura',179.9,'p-jeans',NU,'Lavagem escura, corte reto.'],
      ['k2','Calça Cargo',199.9,'p-cargo',NU,'Bolsos laterais e barra ajustada.'],
      ['k3','Short Vinho',89.9,'p-short',RP,'Leve, com cordão no cós.']]],
    ['Mochilas e moletom','mochilas',[
      ['m1','Mochila Amarela',229.9,'p-mochila-amarela',U,'Alças reforçadas e bolso na frente.'],
      ['m2','Mochila Preta',249.9,'p-mochila-preta',U,'Compartimento para notebook e linhas retas.'],
      ['m3','Moletom Laranja',219.9,'p-moletom-laranja',RP,'Capuz com cordão e bolso canguru.']]]
  ];
  var by={}, deps=$('#deps'), dep=$('#dep');
  DEPS.forEach(function(d){
    var s=document.createElement('section'); s.className='d-bloco '+d[1]; s.id=d[1];
    s.innerHTML='<h3>'+d[0]+'</h3><div class="d-grade"></div>';
    d[2].forEach(function(x){
      var p=by[x[0]]={id:x[0],nome:x[1],preco:x[2],img:'img/'+x[3]+'.jpg',tam:x[4],desc:x[5],cat:d[0]};
      var b=document.createElement('button'); b.className='pc rv';
      b.innerHTML='<span class="pc-img" style="display:block"><img src="'+p.img+'" alt="" loading="'+(shot?'eager':'lazy')+'"><span class="etq">'+R(p.preco)+'</span></span><strong>'+p.nome+'</strong><small>'+(p.tam.length>1?p.tam[0]+' ao '+p.tam[p.tam.length-1]:'Tamanho único')+'</small>';
      b.addEventListener('click',function(){abre(p.id)}); s.querySelector('.d-grade').appendChild(b);
    });
    deps.appendChild(s);
    var a=document.createElement('a'); a.href='#'+d[1]; a.textContent=d[0]; dep.appendChild(a);
  });

  var mk=['Sallo','New Era','Thug Nine','Oakley','Hurley','Nike','Adidas','Over Surf'], h='';
  for(var i=0;i<4;i++) mk.forEach(function(m){h+='<span'+(i?' aria-hidden="true"':'')+'>'+m+'</span>'}); $('#marcas').innerHTML=h;

  /* aberta ou fechada, no horário de Manaus (UTC-4) */
  function status(){
    var n=new Date(Date.now()-4*36e5), d=n.getUTCDay(), hr=n.getUTCHours(), ab=d>0&&hr>=9&&hr<17;
    var t=ab?'Loja aberta até as 17h':(d>0&&hr<9?'Loja fechada, abre hoje às 9h':(d===6||(d===0)?'Loja fechada, abre segunda às 9h':'Loja fechada, abre amanhã às 9h'));
    $$('[data-status]').forEach(function(e){e.textContent=t; e.classList.toggle('aberta',ab)});
  } status(); setInterval(status,6e4);

  /* sacola */
  var bag=[]; try{bag=JSON.parse(localStorage.getItem('mina-bag')||'[]').filter(function(x){return by[x.id]})}catch(e){}
  function salva(){try{localStorage.setItem('mina-bag',JSON.stringify(bag))}catch(e){} render()}
  function render(){
    var t=0,l=$('#dList'); l.innerHTML=bag.length?'':'<p class="vazio">Nada por aqui ainda.<br>Escolha uma peça na arara.</p>';
    $('#count').textContent=$('#count2').textContent=bag.length; $('#floatBag').classList.toggle('on',bag.length>0);
    bag.forEach(function(x,i){var p=by[x.id]; t+=p.preco; var d=document.createElement('div'); d.className='g-it';
      d.innerHTML='<img src="'+p.img+'" alt=""><div><h4>'+p.nome+'</h4><p>Tamanho: '+x.tam+'</p><button>Remover</button></div><b>'+R(p.preco)+'</b>';
      d.querySelector('button').addEventListener('click',function(){bag.splice(i,1);salva()}); l.appendChild(d)});
    $('#dTot').textContent=R(t); return t;
  }
  function lista(){return bag.map(function(x){return '• '+by[x.id].nome+' ('+x.tam+') - '+R(by[x.id].preco)}).join('\n')}
  function zap(m){window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank','noopener')}
  $('#send').addEventListener('click',function(){ if(!bag.length) return toast('Coloque uma peça na sacola'); zap('Salve, Mina! Quero fazer este pedido:\n\n'+lista()+'\n\nTotal: '+R(render())+'\n\nTem disponível?')});
  function video(){ zap(bag.length?'Salve, Mina! Quero ver estas peças por chamada de vídeo:\n\n'+lista()+'\n\nPode me chamar?':'Salve, Mina! Quero ver umas peças por chamada de vídeo. Pode me chamar?') }
  $('#sendV').addEventListener('click',video); $('#vBtn').addEventListener('click',video);

  /* ficha da peça */
  var at,ts,volta;
  function abre(id){
    var p=at=by[id]; ts=p.tam.length===1?p.tam[0]:null;
    $('#mImg').src=p.img; $('#mImg').alt=p.nome; $('#mCat').textContent=p.cat; $('#mNome').textContent=p.nome; $('#mPreco').textContent=R(p.preco); $('#mDesc').textContent=p.desc;
    var s=$('#mSizes'); s.innerHTML='';
    p.tam.forEach(function(t){var b=document.createElement('button'); b.textContent=t; b.className=t===ts?'on':''; b.addEventListener('click',function(){ts=t;[].forEach.call(s.children,function(x){x.classList.toggle('on',x===b)})}); s.appendChild(b)});
    mostra('#modal');
  }
  function mostra(q){ if(!document.querySelector('.open[role=dialog]')) volta=document.activeElement; ['#modal','#drawer'].forEach(function(k){var e=$(k),o=k===q; e.classList.toggle('open',o); e.inert=!o}); $('#veil').classList.toggle('on',!!q); document.body.style.overflow=q?'hidden':''; if(q) $(q).querySelector('[data-close]').focus(); else if(volta){volta.focus({preventScroll:true}); volta=null} }
  function fecha(){mostra(null)}
  $('#mAdd').addEventListener('click',function(){ if(!ts) return toast('Escolha o tamanho'); bag.push({id:at.id,tam:ts}); salva(); fecha(); toast(at.nome+' na sacola')});
  $('#mVid').addEventListener('click',function(){zap('Salve, Mina! Quero ver esta peça por chamada de vídeo:\n\n• '+at.nome+(ts?' ('+ts+')':'')+' - '+R(at.preco)+'\n\nPode me chamar?')});
  $$('[data-close]').forEach(function(b){b.addEventListener('click',fecha)});
  $('#veil').addEventListener('click',fecha); $('#modal').addEventListener('click',function(e){if(e.target.id==='modal')fecha()});
  addEventListener('keydown',function(e){if(e.key==='Escape'){ if($('#veil').classList.contains('on')) fecha(); menu(false)}});
  $('#bagBtn').addEventListener('click',function(){render();mostra('#drawer')}); $('#floatBag').addEventListener('click',function(){render();mostra('#drawer')});

  function menu(o){$('#nav').classList.toggle('open',o);$('#burger').classList.toggle('x',o);$('#burger').setAttribute('aria-expanded',o)}
  $('#burger').addEventListener('click',function(){menu(!$('#nav').classList.contains('open'))}); $$('#nav a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
  var tt; function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},2200)}

  /* departamento ativo */
  var links=[].slice.call(dep.children), ult=-1;
  function spy(){var k=0; DEPS.forEach(function(d,i){if($('#'+d[1]).getBoundingClientRect().top<innerHeight*.45)k=i}); if(k===ult)return; ult=k; links.forEach(function(a,i){a.classList.toggle('on',i===k)}); if(dep.scrollWidth>dep.clientWidth) dep.scrollTo({left:links[k].offsetLeft-20,behavior:reduz?'auto':'smooth'})}
  var tk; addEventListener('scroll',function(){if(!tk){tk=1;requestAnimationFrame(function(){tk=0;spy()})}},{passive:true}); spy();

  var s0=12; if(!reduz&&!shot) setInterval(function(){s0=(s0+1)%3600;$('#cron').textContent=('0'+(s0/60|0)).slice(-2)+':'+('0'+s0%60).slice(-2)},1000);

  render();
  var rv=$$('.rv');
  if(shot||!('IntersectionObserver' in window)) rv.forEach(function(e){e.classList.add('in')});
  else {var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1}); rv.forEach(function(e){io.observe(e)})}

  /* a porta sobe */
  var ld=$('#loader'), foi=false;
  function sobe(){ if(foi)return; foi=true; ld.classList.add('abre'); setTimeout(function(){document.body.classList.remove('fechada')},reduz?0:420); setTimeout(function(){ld.classList.add('fim')},reduz?0:1200)}
  if(shot){$('.hero').style.minHeight='800px';ld.classList.add('fim');document.body.classList.remove('fechada')}
  else {var t0=Date.now(); addEventListener('load',function(){setTimeout(sobe,Math.max(0,(reduz?500:1900)-(Date.now()-t0)))}); setTimeout(sobe,6000)}
})();
