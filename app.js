function toggleMenu(btn){
    var m=document.getElementById('menu');
    var open=m.classList.toggle('open');
    btn.setAttribute('aria-expanded',open);
  }
  document.querySelectorAll('#menu a').forEach(function(a){
    a.addEventListener('click',function(){document.getElementById('menu').classList.remove('open')});
  });
  document.getElementById('yr').textContent=new Date().getFullYear();
  (function(){var map={'#online-fundraising':'online-fundraising.html','#smartcard-merchants':'smartcard-locations.html','#smartcard-fundraiser':'smartcard-fundraiser.html','#smartcard-join':'smartcard-get-added.html'};var t=map[location.hash];if(t)location.replace(t)})();
  var dd=document.getElementById('dd-sc'), ddBtn=dd.querySelector('.dd-btn');
  function closeDD(){dd.classList.remove('open');ddBtn.setAttribute('aria-expanded','false');if(document.activeElement&&dd.contains(document.activeElement))document.activeElement.blur()}
  ddBtn.addEventListener('click',function(e){e.stopPropagation();var o=dd.classList.toggle('open');ddBtn.setAttribute('aria-expanded',o)});
  document.addEventListener('click',function(e){if(!dd.contains(e.target))dd.classList.remove('open')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeDD()});

  /* SmartCard merchant directory */
  (function(){
    var M=window.SC_DATA; if(!M||!document.getElementById('sc-grid'))return;
    var CATS={food:['🍔','Food & Dining'],fun:['🎳','Fun & Entertainment'],auto:['🚗','Auto Care'],home:['🏠','Home Services']};
    var state={q:'',city:'',cat:''}, expanded={}, LIMIT=5;
    var grid=document.getElementById('sc-grid'), empty=document.getElementById('sc-empty'), count=document.getElementById('sc-count'), clearBtn=document.getElementById('sc-clear');
    var cities={}, total=0;
    M.forEach(function(m){m.locs.forEach(function(l){cities[l.city+', '+l.state]=1;total++})});
    var cityList=Object.keys(cities).sort(function(a,b){var ta=/TX$/.test(a),tb=/TX$/.test(b);return ta!==tb?(ta?-1:1):a.localeCompare(b)});
    document.getElementById('sc-n-merch').textContent=M.length;
    document.querySelectorAll('.sc-n-merch').forEach(function(e){e.textContent=M.length});
    document.querySelectorAll('.sc-n-loc').forEach(function(e){e.textContent=total});
    document.querySelectorAll('.sc-chips').forEach(function(w){w.innerHTML=M.map(function(m){return '<span>'+esc(m.name)+'</span>'}).join('')});
    document.getElementById('sc-n-loc').textContent=total;
    document.getElementById('sc-n-city').textContent=cityList.length;
    var sel=document.getElementById('sc-city');
    cityList.forEach(function(c){var o=document.createElement('option');o.value=c;o.textContent=c;sel.appendChild(o)});
    var catWrap=document.getElementById('sc-cats');
    [['','All']].concat(Object.keys(CATS).map(function(k){return [k,CATS[k][0]+' '+CATS[k][1]]})).forEach(function(c){
      var b=document.createElement('button');b.className='sc-cat'+(c[0]===''?' on':'');b.type='button';b.textContent=c[1];b.dataset.cat=c[0];
      b.onclick=function(){state.cat=c[0];catWrap.querySelectorAll('.sc-cat').forEach(function(x){x.classList.toggle('on',x===b)});render()};
      catWrap.appendChild(b);
    });
    function esc(t){return t.replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
    function hi(t,q){t=esc(t);if(!q)return t;var i=t.toLowerCase().indexOf(esc(q).toLowerCase());return i<0?t:t.slice(0,i)+'<mark>'+t.slice(i,i+esc(q).length)+'</mark>'+t.slice(i+esc(q).length)}
    function render(){
      var q=state.q.trim().toLowerCase(), shownM=0, shownL=0, html='';
      M.forEach(function(m,idx){
        if(state.cat&&m.cat!==state.cat)return;
        var nameHit=q&&m.name.toLowerCase().indexOf(q)>-1;
        var locs=m.locs.filter(function(l){
          if(state.city&&(l.city+', '+l.state)!==state.city)return false;
          if(!q||nameHit)return true;
          return (l.street+' '+l.city+' '+l.state+' '+l.zip).toLowerCase().indexOf(q)>-1;
        });
        if(!locs.length&&!((m.areawide||m.cardOnly)&&(nameHit||!q)&&!state.city))return;
        if(!locs.length&&m.areawide)locs=m.locs;
        shownM++;shownL+=locs.length;
        var open=expanded[idx]||locs.length<=LIMIT+1, list=open?locs:locs.slice(0,LIMIT);
        var c=CATS[m.cat];
        var icon=m.logo?'<div class="mcard-logo'+(m.logoDark?' dark':'')+'"><img src="'+m.logo+'" alt="'+esc(m.name)+' logo" loading="lazy" onerror="this.parentNode.style.display=\'none\'"></div>':'<div class="mcard-ic">'+c[0]+'</div>';
        var sub=m.cardOnly?'See card for locations':locs.length+(locs.length===1?' location':' locations');
        html+='<article class="mcard'+(m.logo?' has-logo':'')+'"><div class="mcard-h">'+icon+'<div><h3>'+hi(m.name,q)+'</h3><div class="mcard-sub">'+c[1]+' · '+sub+'</div>'
          +(m.digital?'<span class="badge">Digital offer</span>':'')+(m.areawide?'<span class="badge">Serves entire area</span>':'')+'</div></div>'+(m.cardOnly?'<p class="mcard-note">Honored at participating Golden Triangle locations. See your SmartCard for details.</p>':'')+'<ul>'
          +list.map(function(l){var full=l.street+', '+l.city+', '+l.state+' '+l.zip;
            return '<li><a class="maplink" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(m.name+', '+full)+'" aria-label="Open '+esc(m.name)+' at '+esc(full)+' in maps (opens in a new tab)">'+hi(l.street,q)+'<span>'+hi(l.city+', '+l.state+' '+l.zip,q)+'</span><em class="map-hint">Map ↗</em></a></li>'}).join('')+'</ul>'
          +(locs.length>LIMIT+1?'<button class="more" data-i="'+idx+'">'+(open?'Show fewer':'Show all '+locs.length+' locations')+'</button>':'')+'</article>';
      });
      grid.innerHTML=html; empty.hidden=shownM>0;
      count.textContent=shownM+(shownM===1?' merchant':' merchants')+' · '+shownL+(shownL===1?' location':' locations');
      clearBtn.hidden=!(state.q||state.city||state.cat);
    }
    grid.addEventListener('click',function(e){var b=e.target.closest('.more');if(!b)return;var i=b.dataset.i;expanded[i]=!expanded[i];render()});
    document.getElementById('sc-q').addEventListener('input',function(e){state.q=e.target.value;render()});
    sel.addEventListener('change',function(e){state.city=e.target.value;render()});
    clearBtn.onclick=function(){state={q:'',city:'',cat:''};document.getElementById('sc-q').value='';sel.value='';catWrap.querySelectorAll('.sc-cat').forEach(function(x){x.classList.toggle('on',x.dataset.cat==='')});render()};
    render();
  })();
