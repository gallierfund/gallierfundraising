function toggleMenu(btn){
    var m=document.getElementById('menu');
    var open=m.classList.toggle('open');
    btn.setAttribute('aria-expanded',open);
  }
  document.querySelectorAll('#menu a').forEach(function(a){
    a.addEventListener('click',function(){document.getElementById('menu').classList.remove('open')});
  });
  document.getElementById('yr').textContent=new Date().getFullYear();
  var PAGES={'#online-fundraising':{el:'online-fundraising-page',nav:'md',title:'Online Fundraising with MoneyDolly | Gallier Fundraising'},
             '#smartcard-merchants':{el:'smartcard-page',nav:'sc',title:'SmartCard Participating Locations | Gallier Fundraising'},
             '#smartcard-fundraiser':{el:'smartcard-fundraiser-page',nav:'sc',title:'Raise Money with the SmartCard | Gallier Fundraising'},
             '#smartcard-join':{el:'smartcard-join-page',nav:'sc',title:'Get Added to the SmartCard | Gallier Fundraising'}};
  var homeEl=document.getElementById('top');
  function route(){
    var h=location.hash, pg=PAGES[h];
    homeEl.hidden=!!pg;
    Object.keys(PAGES).forEach(function(k){document.getElementById(PAGES[k].el).hidden=(k!==h)});
    document.querySelectorAll('[data-nav]').forEach(function(a){a.classList.toggle('active',!!pg&&a.getAttribute('data-nav')===pg.nav)});
    document.getElementById('dd-sc').classList.toggle('active',!!pg&&pg.nav==='sc');
    document.querySelectorAll('.dd-menu a').forEach(function(a){a.classList.toggle('active',a.getAttribute('data-page')===h)});
    closeDD();
    document.title=pg?pg.title:'Gallier Fundraising | School Fundraisers in Beaumont & Southeast Texas';
    var DESCS={"#online-fundraising": "Raise money online with MoneyDolly through Gallier Fundraising. Every student gets a personal fundraising page; supporters donate or shop from anywhere. Local setup help in Beaumont, TX.", "#smartcard-merchants": "Find every SmartCard merchant and location across the Golden Triangle. Search by restaurant, city or ZIP code and get directions.", "#smartcard-fundraiser": "Raise money with the $20 Golden Triangle SmartCard, with savings at local favorites. Easy to sell, nothing to deliver. Call Gallier Fundraising in Beaumont, TX.", "#smartcard-join": "Put your business on the Gallier Fundraising SmartCard. No participation fee: free marketing to local families while supporting schools across the Golden Triangle."};
    var md=document.querySelector('meta[name="description"]'); if(!md.dataset.home)md.dataset.home=md.content; md.content=(pg&&DESCS[h])||md.dataset.home;
    if(pg||!h||h==='#top'){window.scrollTo({top:0,behavior:'instant'});return}
    var el=document.querySelector(h); if(el) setTimeout(function(){el.scrollIntoView({behavior:'smooth'})},10);
  }
  var dd=document.getElementById('dd-sc'), ddBtn=dd.querySelector('.dd-btn');
  function closeDD(){dd.classList.remove('open');ddBtn.setAttribute('aria-expanded','false');if(document.activeElement&&dd.contains(document.activeElement))document.activeElement.blur()}
  ddBtn.addEventListener('click',function(e){e.stopPropagation();var o=dd.classList.toggle('open');ddBtn.setAttribute('aria-expanded',o)});
  document.addEventListener('click',function(e){if(!dd.contains(e.target))dd.classList.remove('open')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeDD()});
  window.addEventListener('hashchange',route); route();

  /* SmartCard merchant directory */
  (function(){
    var M=JSON.parse(document.getElementById('sc-data').textContent);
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
