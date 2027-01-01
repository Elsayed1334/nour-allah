/* إمساكية رمضان — حاوية التحميل والجدول (الرسم والتحميل في imsakiya-dl.js) */
(function(){
function render(){
  var box=document.getElementById('imsBox');
  if(box && window.ImsakiyaDL) window.ImsakiyaDL.mount(box);
}
var _show=window.show;
window.show=function(v){ _show(v); if(v==='imsakiya') render(); };
var v=document.getElementById('view-imsakiya');
if(v && v.classList.contains('active')) render();
})();
