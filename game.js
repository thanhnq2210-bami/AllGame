function bo(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d')}
var q=document.getElementById('q'),items=[].slice.call(document.querySelectorAll('[data-k],tbody tr')),
empty=document.getElementById('empty'),sel=document.getElementById('sel'),tag='';
function run(){var kw=bo(q.value.trim()),n=0;
  items.forEach(function(el){
    var ok=(!kw||bo(el.textContent+' '+el.dataset.k).indexOf(kw)>-1)&&(!tag||el.dataset.t===tag)&&(!sel||!sel.value||el.dataset.h===sel.value);
    el.style.display=ok?'':'none';if(ok)n++});
  empty.style.display=n?'none':'block'}
q.addEventListener('input',run);
if(sel)sel.addEventListener('change',run);
document.querySelectorAll('[data-f]').forEach(function(b){
  b.addEventListener('click',function(){tag=b.dataset.f;
    document.querySelectorAll('[data-f]').forEach(function(x){x.classList.toggle('on',x===b)});run()})});
document.querySelectorAll('th[data-s]').forEach(function(th){
  th.addEventListener('click',function(){
    var i=th.cellIndex,tb=th.closest('table').tBodies[0],d=th.dataset.d=th.dataset.d==='1'?'-1':'1',rows=[].slice.call(tb.rows);
    rows.sort(function(a,b){var x=a.cells[i].textContent,y=b.cells[i].textContent,nx=parseFloat(x),ny=parseFloat(y);
      return(isNaN(nx)||isNaN(ny)?x.localeCompare(y,'vi'):nx-ny)*d});
    rows.forEach(function(r){tb.appendChild(r)})})});
