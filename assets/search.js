
(function(){
  var input=document.getElementById('q'); if(!input) return;
  var box=document.getElementById('results');
  var data=window.WMS_SEARCH;
  if(!data){
    // 从页面内嵌的 data 或全局加载
    data = window.WMS_SEARCH || [];
  }
  if(!Array.isArray(data) || !data.length){
    // 搜索页/首页：从 search.html 的脚本变量无法跨页，简单用预生成索引
    data = window.WMS_SEARCH_INDEX || [];
  }
  function render(){
    var q=(input.value||'').trim().toLowerCase();
    box.innerHTML='';
    if(!q) return;
    var hit=0;
    for(var i=0;i<data.length && hit<8;i++){
      var it=data[i];
      if((it.text||'').toLowerCase().indexOf(q)>=0){
        var a=document.createElement('a');
        a.textContent=(it.type==='boss'?'BOSS · ':'副本 · ')+it.name;
        a.href=(it.type==='boss'?'bosses.html#'+it.id:'maps/'+it.id+'.html');
        box.appendChild(a); hit++;
      }
    }
    if(!hit){ box.innerHTML='<div style="padding:10px 12px;color:#8fa3b8">没有结果</div>'; }
  }
  input.addEventListener('input',render);
})();
