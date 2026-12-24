/* نور الله — مزايا v1.9.0: استمع للقرآن بمشايخ مصر، إذاعة القرآن المصرية، التقويم الهجري، تنبيه قبل الأذان، حديث اليوم، تذكيرات، بطاقة آية */
(function(){
'use strict';
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const LS=(k,v)=>v===undefined?JSON.parse(localStorage.getItem(k)||'null'):localStorage.setItem(k,JSON.stringify(v));
const AR_D='٠١٢٣٤٥٦٧٨٩';
const arNum=n=>String(n).replace(/\d/g,d=>AR_D[d]);
const pad3=n=>String(n).padStart(3,'0');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

function toast(msg){
 let t=$('#p2toast');
 if(!t){ t=document.createElement('div'); t.id='p2toast'; t.style.cssText='position:fixed;bottom:90px;right:16px;left:16px;background:#0e4636;color:#fff;padding:12px 16px;border-radius:12px;text-align:center;z-index:999;font-size:15px;box-shadow:0 6px 24px rgba(0,0,0,.4);transition:opacity .3s'; document.body.appendChild(t); }
 t.textContent=msg; t.style.opacity='1'; t.style.display='block';
 clearTimeout(t._h); t._h=setTimeout(()=>{t.style.opacity='0';setTimeout(()=>t.style.display='none',350)},3200);
}

/* ---------- استمع للقرآن — مشايخ مصر ---------- */
const RECITERS=[
 {id:'q1', name:'عبدالباسط عبدالصمد', server:'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q2', name:'محمد صديق المنشاوي', server:'https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q3', name:'محمود خليل الحصري', server:'https://cdn.mp3quran.net/audio/mahmoud-husary/r5/', label:'قالون عن نافع - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q4', name:'محمود علي البنا', server:'https://cdn.mp3quran.net/audio/mahmoud-banna/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q5', name:'مصطفى إسماعيل', server:'https://cdn.mp3quran.net/audio/mustafa-ismail/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q6', name:'محمد أيوب', server:'https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q7', name:'محمد الطبلاوي', server:'https://cdn.mp3quran.net/audio/muhammad-tablawi/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q8', name:'أحمد نعينع', server:'https://cdn.mp3quran.net/audio/ahmad-naina/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q9', name:'محمد رفعت', server:'https://cdn.mp3quran.net/audio/muhammad-refaat/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,10,11,12,17,18,19,20,48,54,55,56,69,72,73,75,76,77,78,79,81,82,83,85,86,87,88,89,96,98,100]},
 {id:'q10', name:'ماهر المعيقلي', server:'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q11', name:'ياسر الدوسري', server:'https://cdn.mp3quran.net/audio/yasser-dosari/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q12', name:'عبدالرحمن السديس', server:'https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q13', name:'سعود الشريم', server:'https://cdn.mp3quran.net/audio/saud-shuraim/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q14', name:'سعد الغامدي', server:'https://cdn.mp3quran.net/audio/saad-ghamdi/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q15', name:'عبدالعزيز الأحمد', server:'https://cdn.mp3quran.net/audio/abdulaziz-ahmad/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q16', name:'خالد الجليل', server:'https://cdn.mp3quran.net/audio/khalid-jalil/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q17', name:'مشاري العفاسي', server:'https://cdn.mp3quran.net/audio/mishary-alafasy/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q18', name:'فارس عباد', server:'https://cdn.mp3quran.net/audio/fares-abbad/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q19', name:'هاني الرفاعي', server:'https://cdn.mp3quran.net/audio/hani-rifai/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q20', name:'عبدالله عواد الجهني', server:'https://cdn.mp3quran.net/audio/abdullah-juhani/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q21', name:'علي بن عبدالرحمن الحذيفي', server:'https://cdn.mp3quran.net/audio/ali-hudhaifi/r3/', label:'شعبة  عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q22', name:'أحمد بن علي العجمي', server:'https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q23', name:'ناصر القطامي', server:'https://cdn.mp3quran.net/audio/nasser-qatami/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q24', name:'رعد محمد الكردي', server:'https://cdn.mp3quran.net/audio/raad-kurdi/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q25', name:'إدريس أبكر', server:'https://cdn.mp3quran.net/audio/idrees-abkar/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q26', name:'عبدالولي الأركاني', server:'https://cdn.mp3quran.net/audio/abdulwali-arkani/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q27', name:'محمد المحيسني', server:'https://cdn.mp3quran.net/audio/muhammad-muhaisni/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q28', name:'صلاح بو خاطر', server:'https://cdn.mp3quran.net/audio/salah-bukhatir/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q29', name:'محمد اللحيدان', server:'https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q30', name:'مصطفى رعد العزاوي', server:'https://cdn.mp3quran.net/audio/mustafa-azzawi/r1/', label:'حفص عن عاصم - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]},
 {id:'q31', name:'الدوكالي محمد العالم', server:'https://cdn.mp3quran.net/audio/dokali-alim/r1/', label:'قالون عن نافع - مرتل', surahs:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]}
];
// القراء القدامى — مقاطع حقيقية موثقة من archive.org (data/golden.json)
let GOLDEN=null;
async function getGolden(){
 if(GOLDEN) return GOLDEN;
 try{ GOLDEN=await (await fetch('data/golden.json?v=1')).json(); }catch(e){ GOLDEN={}; }
 return GOLDEN;
}
function goldenUrl(g,c){ return 'https://archive.org/download/'+(c.item||g.item)+'/'+encodeURIComponent(c.f); }
let lsSurah=1, lsAudio=null, lsReciter=LS('nour_reciter')||'banna', gClip=0;
function isGolden(){ return lsReciter.indexOf('g:')===0; }
function goldenKey(){ return isGolden()?lsReciter.slice(2):null; }
async function renderListen(){
 const idx=await getIndex();
 const sel=$('#lsSurah');
 const curR=RECITERS.find(x=>x.id===lsReciter);
 const avail=curR?curR.surahs:idx.map(s=>s.n);
 const key=(curR?curR.id:'all')+'|'+avail.length;
 if(sel.dataset.key!==key){
 sel.dataset.key=key;
 sel.innerHTML=idx.filter(s=>avail.indexOf(s.n)>=0).map(s=>'<option value="'+s.n+'">'+arNum(s.n)+'. '+esc(cleanName(s.name))+'</option>').join('');
 if(avail.indexOf(lsSurah)<0){ lsSurah=avail[0]; }
 sel.value=String(lsSurah);
 sel.onchange=()=>{ lsSurah=+sel.value; stopListen(); updListenUI(); };
 }
 const box=$('#lsReciters');
 box.innerHTML=RECITERS.map(r=>'<button class="chip'+(r.id===lsReciter?' on':'')+'" data-id="'+r.id+'" title="'+esc(r.label)+'">'+esc(r.name)+(r.surahs.length<114?' <span style="opacity:.7;font-size:.8em">· '+arNum(r.surahs.length)+' سورة</span>':'')+'</button>').join('');
 const g=await getGolden();
 if(Object.keys(g).length) box.innerHTML+='<div style="flex:0 0 100%;width:100%;font-size:12px;font-weight:800;color:#d8b45a;margin:8px 0 2px">تلاوات متنوعة</div>';
 Object.keys(g).forEach(k=>{
 box.innerHTML+='<button class="chip gold'+(lsReciter==='g:'+k?' on':'')+'" data-gid="'+k+'"> '+esc(g[k].name)+'</button>';
 });
 box.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{
 lsReciter=b.dataset.id||('g:'+b.dataset.gid); LS('nour_reciter',lsReciter);
 gClip=0;
 const wasPlaying=lsAudio&&!lsAudio.paused;
 stopListen(); renderListen();
 if(wasPlaying) playListen();
 });
 const clipsBox=$('#lsClips'), surahSel=$('#lsSurah');
 if(isGolden()){
 const gk=g[goldenKey()];
 if(surahSel) surahSel.style.display='none';
 if(clipsBox&&gk){
 clipsBox.style.display='block';
 clipsBox.innerHTML=gk.clips.map((c,i)=>'<button class="ls-clip'+(i===gClip?' on':'')+'" data-ci="'+i+'">'+esc(c.t)+(c.p?' <span class="ls-part">جزء من السورة</span>':'')+'</button>').join('');
 clipsBox.querySelectorAll('.ls-clip').forEach(cb=>cb.onclick=()=>{ gClip=+cb.dataset.ci; playListen(); });
 }
 } else {
 if(surahSel) surahSel.style.display='';
 if(clipsBox){ clipsBox.style.display='none'; clipsBox.innerHTML=''; }
 }
 updListenUI();
}
function updListenUI(){
 if(isGolden()){
 getGolden().then(g=>{
 const gk=g[goldenKey()]; const c=gk&&gk.clips[gClip];
 $('#lsNowName').textContent=c?c.t+(c.p?' (جزء من السورة)':''):'';
 $('#lsNowReciter').textContent=gk?(gk.name+' — تلاوة مختارة'):'';
 });
 } else {
 const r=RECITERS.find(x=>x.id===lsReciter);
 getIndex().then(idx=>{
 const s=idx.find(x=>x.n===lsSurah);
 $('#lsNowName').textContent='سورة '+cleanName(s.name);
 });
 $('#lsNowReciter').textContent=r?(r.name+(r.label?' — '+r.label.replace('حفص عن عاصم - ','').replace('المصحف ','') : '')):'';
 }
 $('#lsState').textContent=lsAudio? (lsAudio.paused?'متوقف':'جارٍ التشغيل…') : '';
}
function playListen(){
 stopListen();
 if(isGolden()){
 getGolden().then(g=>{
 const gk=g[goldenKey()]; if(!gk||!gk.clips[gClip]) return;
 const c=gk.clips[gClip];
 lsAudio=new Audio(goldenUrl(gk,c));
 lsAudio.onerror=()=>{ $('#lsState').textContent=' تعذر تحميل المقطع — جرّب مقطعًا آخر'; };
 lsAudio.onended=()=>{ if(gClip<gk.clips.length-1){ gClip++; playListen(); renderListen(); } else { stopListen(); updListenUI(); } };
 lsAudio.play().then(updListenUI).catch(()=>{ $('#lsState').textContent=' اضغط تشغيل مرة أخرى'; });
 const pb=$('#lsPlayBtn'); if(pb) pb.textContent=' إيقاف';
 updListenUI();
 const clipsBox=$('#lsClips');
 if(clipsBox) clipsBox.querySelectorAll('.ls-clip').forEach((el,i)=>el.classList.toggle('on',i===gClip));
 });
 return;
 }
 const r=RECITERS.find(x=>x.id===lsReciter);
 lsAudio=new Audio(r.server+pad3(lsSurah)+'.mp3');
 lsAudio.onerror=()=>{ $('#lsState').textContent=' تعذر تحميل التلاوة — جرّب شيخًا آخر أو تأكد من الاتصال'; };
 lsAudio.onended=()=>{ const arr=r.surahs||[]; const i=arr.indexOf(lsSurah); if(i>=0&&i<arr.length-1){ lsSurah=arr[i+1]; $('#lsSurah').value=String(lsSurah); playListen(); } else { stopListen(); updListenUI(); } };
 lsAudio.play().then(updListenUI).catch(()=>{ $('#lsState').textContent=' اضغط تشغيل مرة أخرى'; });
 $('#lsPlayBtn').textContent=' إيقاف';
}
function stopListen(){ if(lsAudio){ lsAudio.pause(); lsAudio=null; } const b=$('#lsPlayBtn'); if(b) b.textContent='▶ تشغيل'; }

/* ---------- إذاعات القرآن الكريم ---------- */
const RADIO_STATIONS=[
 {n:"إذاعة القرآن الكريم المصرية — القاهرة", s:"بث مباشر ٢٤ ساعة", u:[
 "https://stream.radiojar.com/8s5u5tpdtwzuv",
 "https://n02.radiojar.com/8s5u5tpdtwzuv",
 "https://n0d.radiojar.com/8s5u5tpdtwzuv",
 "https://n0e.radiojar.com/8s5u5tpdtwzuv",
 "https://stream.zeno.fm/tv0x28xvyc9uv",
 "https://stream.zenolive.com/tv0x28xvyc9uv"]},
 {n:"ختمة القرآن الكامل", s:"مصحف متواصل", u:["https://qurango.net/radio/mix","https://backup.qurango.net/radio/mix"]},
 {n:"تفسير القرآن الكريم", s:"تفسير متواصل", u:["https://qurango.net/radio/tafseer","https://backup.qurango.net/radio/tafseer","https://qurango.net/radio/mukhtasartafsir"]},
 {n:"أذكار الصباح", s:"أذكار وأدعية", u:["https://qurango.net/radio/athkar_sabah","https://backup.qurango.net/radio/athkar_sabah"]},
 {n:"أذكار المساء", s:"أذكار وأدعية", u:["https://qurango.net/radio/athkar_masa","https://backup.qurango.net/radio/athkar_masa"]},
 {n:"الرقية الشرعية", s:"رقية متواصلة", u:["https://qurango.net/radio/roqiah","https://backup.qurango.net/radio/roqiah"]},
 {n:"الشيخ عبد الرحمن السديس", s:"تلاوة متواصلة", u:["https://qurango.net/radio/abdulrahman_alsudaes","https://backup.qurango.net/radio/abdulrahman_alsudaes"]},
 {n:"الشيخ ماهر المعيقلي", s:"تلاوة متواصلة", u:["https://qurango.net/radio/maher","https://backup.qurango.net/radio/maher"]},
 {n:"الشيخ محمود خليل الحصري", s:"تلاوة متواصلة", u:["https://qurango.net/radio/mahmoud_khalil_alhussary","https://backup.qurango.net/radio/mahmoud_khalil_alhussary","https://qurango.net/radio/mahmoud_khalil_alhussary_mojawwad"]},
 {n:"الشيخ محمد صديق المنشاوي", s:"تلاوة متواصلة", u:["https://qurango.net/radio/mohammed_siddiq_alminshawi","https://backup.qurango.net/radio/mohammed_siddiq_alminshawi"]},
 {n:"الشيخ أحمد العجمي", s:"تلاوة متواصلة", u:["https://qurango.net/radio/ahmad_alajmy","https://backup.qurango.net/radio/ahmad_alajmy"]},
 {n:"الشيخ سعد الغامدي", s:"تلاوة متواصلة", u:["https://backup.qurango.net/radio/saad_alghamdi","https://qurango.net/radio/saad_alghamdi"]},
 {n:"الشيخ سعود الشريم", s:"تلاوة متواصلة", u:["https://qurango.net/radio/saud_alshuraim","https://backup.qurango.net/radio/saud_alshuraim"]},
 {n:"الشيخ ياسر الدوسري", s:"تلاوة متواصلة", u:["https://qurango.net/radio/yasser_aldosari","https://backup.qurango.net/radio/yasser_aldosari"]},
 {n:"الشيخ مشاري العفاسي", s:"تلاوة متواصلة", u:["https://qurango.net/radio/mishary_alafasi","https://backup.qurango.net/radio/mishary_alafasi"]},
];
let radioAudio=null, radioSel=0, radioTry=0, radioTimer=null, radioWant=false;
function clearRadioTimer(){ if(radioTimer){ clearTimeout(radioTimer); radioTimer=null; } }
function nativeRadio(){ return (window.Android && typeof Android.radioPlay === 'function'); }
function renderRadioList(){
 const box=$('#radioStations'); if(!box||box._built) return;
 box.innerHTML=RADIO_STATIONS.map((st,i)=>'<button class="rad-item'+(i===radioSel?' on':'')+'" data-ri="'+i+'"><span class="rad-n">'+st.n+'</span><span class="rad-s">'+st.s+'</span></button>').join('');
 box.querySelectorAll('.rad-item').forEach(b=>{ b.onclick=()=>pickRadio(+b.dataset.ri); });
 box._built=true;
}
function markRadioList(){
 const box=$('#radioStations'); if(!box) return;
 box.querySelectorAll('.rad-item').forEach((b,i)=>b.classList.toggle('on',i===radioSel));
}
function renderRadio(){
 renderRadioList(); markRadioList();
 const st=RADIO_STATIONS[radioSel];
 const now=$('#radioNow'); if(now) now.textContent=radioAudio?st.n:'';
 const el=$('#radioState');
 if(el) el.textContent=!radioAudio?'':(radioAudio._ok?' بث مباشر — جارٍ الاستماع':' جارٍ الاتصال بالبث…');
 const b=$('#radioBtn'); if(b) b.textContent=radioAudio?' إيقاف':'▶ تشغيل';
}
function stopRadio(){
 clearRadioTimer();
 radioWant=false;
 if(nativeRadio()){ try{ Android.radioStop(); }catch(e){} }
 if(!radioAudio) return;
 const a=radioAudio; radioAudio=null;
 if(a._native){ try{ a.pause(); }catch(e){} return; }
 a.onplaying=null; a.onerror=null; a.onended=null;
 try{ a.pause(); a.src=''; }catch(e){}
}
function pickRadio(i){ stopRadio(); radioSel=i; radioTry=0; radioWant=true; markRadioList(); tryRadio(); }
function radioOk(){
 clearRadioTimer();
 if(radioAudio) radioAudio._ok=true;
 renderRadio();
}
function radioFail(){
 clearRadioTimer();
 const st=RADIO_STATIONS[radioSel];
 if(radioTry<st.u.length-1){
 radioTry++;
 if(radioTry>0) toast('بننجرب مصدر تاني للبث');
 tryRadio();
 return;
 }
 stopRadio(); renderRadio();
 const el=$('#radioState'); if(el) el.textContent=' البث مش متاح دلوقتي — جرّب إذاعة تانية أو بعد شوية';
}
function toggleRadio(){
 if(radioAudio){ stopRadio(); renderRadio(); return; }
 radioTry=0; radioWant=true; tryRadio();
}
function tryRadio(){
 const st=RADIO_STATIONS[radioSel];
 const url=st.u[radioTry];
 clearRadioTimer();
 if(nativeRadio()){
 stopRadio();
 radioWant=true;
 radioAudio={_ok:false,_native:true,paused:false,pause:function(){ try{ Android.radioStop(); }catch(e){} }};
 try{ Android.radioPlay(url); }catch(e){ radioFail(); return; }
 radioTimer=setTimeout(()=>{ if(radioAudio&&!radioAudio._ok) radioFail(); }, 15000);
 renderRadio();
 return;
 }
 stopRadio();
 radioWant=true;
 const a=new Audio(); a.preload='none'; a._ok=false;
 radioAudio=a;
 a.onplaying=()=>{ if(radioAudio===a) radioOk(); };
 a.onerror=()=>{ if(radioAudio===a) radioFail(); };
 a.src=url;
 const p=a.play();
 if(p&&p.catch) p.catch(()=>{ if(radioAudio===a&&!a._ok) radioFail(); });
 radioTimer=setTimeout(()=>{ if(radioAudio===a&&!a._ok) radioFail(); }, 15000);
 renderRadio();
}
window.NourRadio={onPlaying:function(){ radioOk(); }, onFail:function(){ radioFail(); }};

/* ---------- التقويم الهجري والمناسبات ---------- */
const HIJRI_MONTHS=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
const OCCASIONS={'1/1':'رأس السنة الهجرية','1/10':'يوم عاشوراء','3/12':'المولد النبوي الشريف','7/27':'الإسراء والمعراج','8/15':'ليلة النصف من شعبان','9/1':'أول رمضان','9/27':'ليلة القدر (المتحرَّى عنها)','10/1':'عيد الفطر المبارك','12/9':'يوم عرفة','12/10':'عيد الأضحى المبارك'};
function hijriOf(d){
 const p=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(d);
 const g=t=>+p.find(x=>x.type===t).value;
 return {day:g('day'),month:g('month'),year:g('year')};
}
function renderHijri(){
 const now=new Date(), h=hijriOf(now);
 $('#hijriToday').textContent='اليوم: '+arNum(h.day)+' '+HIJRI_MONTHS[h.month-1]+' '+arNum(h.year)+' هـ';
 const first=new Date(now); first.setDate(first.getDate()-(h.day-1));
 // عدد أيام الشهر: جرّب 30 ثم تحقق
 let dim=30;
 const probe=new Date(first); probe.setDate(probe.getDate()+29);
 if(hijriOf(probe).month!==h.month) dim=29;
 const startDow=(first.getDay()+1)%7; // السبت أول الأسبوع
 const DOW=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
 let html='<div class="hgrid">'+DOW.map(d=>'<div class="hdow">'+d+'</div>').join('');
 for(let i=0;i<startDow;i++) html+='<div class="hcell empty"></div>';
 const occList=[];
 for(let d=1;d<=dim;d++){
 const occ=OCCASIONS[h.month+'/'+d];
 if(occ) occList.push({d,occ});
 html+='<div class="hcell'+(d===h.day?' today':'')+(occ?' occ':'')+'">'+arNum(d)+(occ?'<span class="hstar"></span>':'')+'</div>';
 }
 html+='</div>';
 $('#hijriGrid').innerHTML=html;
 $('#hijriTitle').textContent=HIJRI_MONTHS[h.month-1]+' '+arNum(h.year)+' هـ';
 // مناسبات الشهر + أقرب مناسبة قادمة
 let listHtml=occList.length?occList.map(o=>'<div class="hocc-row"><span class="hocc-day">'+arNum(o.d)+' '+HIJRI_MONTHS[h.month-1]+'</span><span>'+o.occ+'</span></div>').join(''):'<div class="hocc-none">مفيش مناسبات ثابتة الشهر ده</div>';
 // أقرب مناسبة جاية (نبص 12 شهر قدام)
 let next=null;
 for(let add=0;add<370&&!next;add++){
 const d=new Date(now); d.setDate(d.getDate()+add);
 const hd=hijriOf(d), o=OCCASIONS[hd.month+'/'+hd.day];
 if(o&&add>0) next={o,hd,add};
 }
 if(next) listHtml+='<div class="hocc-next"> أقرب مناسبة: <b>'+next.o+'</b> — '+arNum(next.hd.day)+' '+HIJRI_MONTHS[next.hd.month-1]+' (بعد '+arNum(next.add)+' يوم تقريبًا)</div>';
 $('#hijriOcc').innerHTML=listHtml;
}

/* ---------- تنبيه قبل الأذان بـ ١٠ دقائق ---------- */
function renderPrealert(){
 const on=!!LS('nour_prealert');
 $('#prealertToggle').classList.toggle('on',on);
 $('#prealertState').textContent=on?'مفعّل — هيذكّرك قبل كل صلاة بـ ١٠ دقائق':'مش مفعّل';
}
async function togglePrealert(){
 const on=!!LS('nour_prealert');
 if(!on){
 if('Notification' in window&&Notification.permission==='default'){ try{ await Notification.requestPermission(); }catch(e){} }
 LS('nour_prealert',true);
 toast('اتفعّل التنبيه هيذكّرك قبل الأذان بـ ١٠ دقائق والتطبيق مفتوح');
 }else{
 LS('nour_prealert',false);
 toast('اتقفل التنبيه');
 }
 renderPrealert();
}
setInterval(()=>{
 if(!LS('nour_prealert')||!timings)return;
 const now=new Date();
 for(const [k,nm] of PRAYERS){
 if(k==='Sunrise')continue;
 const at=toDate(timings[k]);
 const diffMin=Math.round((at-now)/60000);
 const key='nour_alerted_'+now.toDateString()+'_'+k;
 if(diffMin===10&&!LS(key)){
 LS(key,true);
 const msg=' باقي ١٠ دقائق على أذان '+nm+' ('+timings[k]+')';
 toast(msg);
 if('Notification' in window&&Notification.permission==='granted'){ try{ new Notification('نور الله',{body:msg}); }catch(e){} }
 try{ const a=new Audio('audio/adhan-mulla.mp3'); a.volume=.5; a.play().catch(()=>{}); setTimeout(()=>{a.pause()},12000); }catch(e){}
 }
 }
},20000);

/* ---------- تذكيرات البيت: الكهف والصيام + حديث اليوم ---------- */
async function homeReminders(){
 const now=new Date(), dow=now.getDay(), h=hijriOf(now);
 const rem=[];
 if(dow===5) rem.push(' النهاردة الجمعة — متنساش سورة الكهف والإكثار من الصلاة على النبي ﷺ');
 if(dow===1||dow===4) rem.push(' النهاردة '+(dow===1?'الاثنين':'الخميس')+' — يُستحب صيامه');
 if(h.day===12) rem.push(' بكرة تبدأ الأيام البيض (١٣-١٤-١٥ من الشهر الهجري) — يُستحب صيامها');
 if([13,14,15].includes(h.day)) rem.push(' النهاردة من الأيام البيض — يُستحب الصيام');
 const el=$('#remindLine');
 if(el){ if(rem.length){ el.style.display=''; el.innerHTML=rem.map(r=>'<div class="rem-item">'+r+'</div>').join(''); } else el.style.display='none'; }
}
async function hadithOfDay(){
 try{
 const data=await (await fetch('data/ahadith.json')).json();
 const pick=Math.floor(Date.now()/86400000)%data.length;
 const hd=data[pick];
 $('#dayHadithText').textContent=hd.t;
 $('#dayHadithRef').textContent='حديث رقم '+arNum(hd.n)+' — الأربعون النووية';
 }catch(e){}
}

/* ---------- بطاقة آية كصورة ---------- */
function wrapText(ctx,text,maxW){
 const words=text.split(' '),lines=[];let line='';
 for(const w of words){
 const test=line?line+' '+w:w;
 if(ctx.measureText(test).width>maxW&&line){ lines.push(line); line=w; } else line=test;
 }
 if(line) lines.push(line);
 return lines;
}
async function ayaCard(){
 const text=$('#dayAyahText').textContent, ref=$('#dayAyahRef').textContent;
 if(!text){ toast('لسه مفيش آية محملة'); return; }
 const cv=document.createElement('canvas'); cv.width=1080; cv.height=1080;
 const ctx=cv.getContext('2d');
 const g=ctx.createLinearGradient(0,0,1080,1080);
 g.addColorStop(0,'#0a3527'); g.addColorStop(.55,'#0e4636'); g.addColorStop(1,'#12523f');
 ctx.fillStyle=g; ctx.fillRect(0,0,1080,1080);
 ctx.strokeStyle='rgba(201,162,39,.9)'; ctx.lineWidth=6;
 ctx.strokeRect(38,38,1004,1004);
 ctx.strokeStyle='rgba(201,162,39,.45)'; ctx.lineWidth=2;
 ctx.strokeRect(56,56,968,968);
 ctx.textAlign='center'; ctx.direction='rtl';
 ctx.fillStyle='#f0c85a';
 ctx.font='bold 46px Cairo, Arial';
 ctx.font='bold 64px Amiri, serif'; ctx.fillText('۞',540,160);
 ctx.fillStyle='#ffffff';
 const lines=wrapText(ctx,text,880);
 let fontSize=54;
 ctx.font='bold '+fontSize+'px "Amiri Quran", Amiri, serif';
 while(lines.length*(fontSize*1.9)>620&&fontSize>30){ fontSize-=4; ctx.font='bold '+fontSize+'px "Amiri Quran", Amiri, serif'; }
 let y=540-((lines.length-1)*fontSize*1.9)/2;
 for(const ln of lines){ ctx.fillText(ln,540,y); y+=fontSize*1.9; }
 ctx.fillStyle='#cfe0d5'; ctx.font='36px Cairo, Arial';
 ctx.fillText(ref,540,y+20);
 ctx.fillStyle='#0d4a36'; ctx.font='bold 52px Cairo, Arial';
 ctx.fillText('نور الله',540,930);
 ctx.fillStyle='rgba(13,74,54,.65)'; ctx.font='26px Cairo, Arial';
 ctx.fillText('تطبيق نور الله الإسلامي',540,978);
 const fname='بطاقة-آية-نور-الله.png';
 cv.toBlob(async blob=>{
 const file=new File([blob],fname,{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[file]})){
 try{ await navigator.share({files:[file],title:'آية من القرآن — نور الله'}); return; }catch(e){ if(e&&e.name==='AbortError')return; }
 }
 const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=fname; a.click();
 toast('اتحفظت البطاقة كصورة ');
 },'image/png');
}

/* ---------- ربط الشاشات ---------- */
const _show=window.show;
window.show=function(v){
 _show(v);
 if(v==='listen')renderListen();
 if(v==='radio')renderRadio();
 if(v==='hijri')renderHijri();
 if(v==='times')renderPrealert();
};
document.addEventListener('DOMContentLoaded',()=>{
 const b=$('#lsPlayBtn'); if(b) b.onclick=()=>{ if(lsAudio&&!lsAudio.paused){stopListen();updListenUI();} else playListen(); };
 const nx=$('#lsNext'); if(nx) nx.onclick=()=>{ if(isGolden()){ getGolden().then(g=>{ const gk=g[goldenKey()]; if(gk&&gClip<gk.clips.length-1){ gClip++; playListen(); renderListen(); } }); } else if(lsSurah<114){lsSurah++;$('#lsSurah').value=String(lsSurah);playListen();} };
 const pv=$('#lsPrev'); if(pv) pv.onclick=()=>{ if(isGolden()){ if(gClip>0){ gClip--; playListen(); renderListen(); } } else if(lsSurah>1){lsSurah--;$('#lsSurah').value=String(lsSurah);playListen();} };
 const rb=$('#radioBtn'); if(rb) rb.onclick=toggleRadio;
 const pt=$('#prealertToggle'); if(pt) pt.onclick=togglePrealert;
 const btn=$('#dayAyahShare'); if(btn) btn.onclick=ayaCard;
 document.addEventListener('click',e=>{
 const t=e.target&&e.target.closest?e.target.closest('#moreTiles .mtile'):null;
 if(!t) return;
 window.show(t.dataset.view);
 });
 homeReminders(); hadithOfDay();
});
})();

/* ---------- دفعة ٢: بحث الأحاديث + مواقيت أي مدينة + وضع ليلي ---------- */
(function(){

const $=s=>document.querySelector(s);
const normAr=s=>String(s).replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');

/* بحث الأحاديث */
let ahSearchData=null, ahTimer=null;
function renderAhList(list){
 const box=$('#ahList'); box.innerHTML='';
 list.forEach(h=>{
 const el=document.createElement('div'); el.className='ah-item';
 el.innerHTML='<span class="ah-badge">'+h.n+'</span><span class="ah-snippet">'+h.t.slice(0,55)+'…</span>';
 el.onclick=()=>openHadithLocal(h);
 box.appendChild(el);
 });
}
function openHadithLocal(h){
 $('#ahNum').textContent='الحديث '+h.n+' — عن '+h.r;
 $('#ahText').textContent=h.t;
 $('#ahMeta').textContent=h.src||'';
 $('#ahListCard').style.display='none';$('#ahReaderCard').style.display='';
}
function bindAhSearch(){
 const inp=$('#ahSearch'); if(!inp||inp._bound)return; inp._bound=true;
 inp.addEventListener('input',()=>{
 clearTimeout(ahTimer);
 const q=normAr(inp.value.trim());
 if(q.length<3){
 if(ahSearchData) renderAhList(ahSearchData);
 else if(window.loadAhadith) loadAhadith();
 return;
 }
 ahTimer=setTimeout(async()=>{
 if(!ahSearchData) ahSearchData=await (await fetch('data/ahadith.json')).json();
 const hits=ahSearchData.filter(h=>normAr(h.t).includes(q)||normAr(h.r||'').includes(q));
 const box=$('#ahList');
 if(!hits.length){ box.innerHTML='<div class="sr-more">لا نتائج — جرّب كلمة أخرى</div>'; return; }
 renderAhList(hits);
 },300);
 });
}

/* مواقيت أي مدينة */
function bindCity(){
 const btn=$('#cityBtn'); if(!btn||btn._bound)return; btn._bound=true;
 btn.onclick=async()=>{
 const city=$('#cityInput').value.trim();
 if(city.length<2)return;
 try{localStorage.setItem('nour_city',city);}catch(e){}
 btn.disabled=true; btn.textContent='جارٍ الجلب…';
 try{
 const d0=new Date();
 const ds=String(d0.getDate()).padStart(2,'0')+'-'+String(d0.getMonth()+1).padStart(2,'0')+'-'+d0.getFullYear();
 const ck='nour_times_city_'+ds+'_'+city;
 let data=JSON.parse(localStorage.getItem(ck)||'null');
 if(!data){
 const r=await fetch('https://api.aladhan.com/v1/timingsByCity/'+ds+'?city='+encodeURIComponent(city)+'&country='+encodeURIComponent('Saudi Arabia')+'&method=4');
 const j=await r.json();
 if(!j||!j.data||!j.data.timings) throw new Error('bad');
 data=j.data; localStorage.setItem(ck,JSON.stringify(data));
 }
 timings=data.timings;
 const hj=data.date.hijri;
 $('#timesLoc').textContent='مدينة '+city+' — طريقة أم القرى';
 $('#timesHijri').textContent=hj.weekday.ar+'، '+String(hj.day).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])+' '+hj.month.ar+' '+String(hj.year).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])+' هـ';
 renderTimes();
 $('#cityReset').style.display='';
 }catch(e){
 $('#timesLoc').textContent='مش قادر أجيب مواقيت «'+city+'» — اتأكد من الاسم أو جرّب بالإنجليزي';
 }
 btn.disabled=false; btn.textContent='عرض';
 };
 $('#cityInput').addEventListener('keydown',e=>{ if(e.key==='Enter')btn.click(); });
 const rs=$('#cityReset'); if(rs&&!rs._bound){ rs._bound=true; rs.onclick=()=>{ rs.style.display='none'; $('#cityInput').value=''; loadTimes(false); }; }
}

/* الوضع الليلي للقراءة */
function bindNight(){
 const b=$('#nightToggle'); if(!b||b._bound)return; b._bound=true;
 const apply=on=>{ document.body.classList.toggle('night-reader',on); b.classList.toggle('on',on); b.textContent=on?' عادي':' ليلي'; };
 apply(JSON.parse(localStorage.getItem('nour_night')||'false'));
 b.onclick=()=>{ const on=!document.body.classList.contains('night-reader'); localStorage.setItem('nour_night',JSON.stringify(on)); apply(on); };
}

const _show2=window.show;
window.show=function(v){
 _show2(v);
 if(v==='ahadith')bindAhSearch();
 if(v==='times')bindCity();
 if(v==='reader'||v==='quran')bindNight();
};
document.addEventListener('DOMContentLoaded',()=>{ bindAhSearch(); bindCity(); bindNight(); });
})();

/* ---------- مباشر مكة — بث مرئي من المسجد الحرام ---------- */
(function(){
const $=s=>document.querySelector(s);
/* المصادر بالترتيب — أول واحد يشتغل هو اللي بيتعرض */
const MK_SRC=[
 {k:'hls',u:'https://cdn-globecast.akamaized.net/live/eds/saudi_quran/hls_roku/index.m3u8',n:'قناة القرآن الكريم — مكة'},
 {k:'yt', ch:'UCos52azQNBgW63_9uDJoPDA', n:'يوتيوب — قناة القرآن الكريم'},
 {k:'hls',u:'https://qatartv.akamaized.net/hls/live/20000612/qtvquran/master.m3u8',n:'قناة القرآن الكريم — قطر'}
];
const YT_LIVE='https://www.youtube.com/@SaudiQuranTv/live';
let mkHls=null, mkFrame=null, mkOn=false, mkIdx=0, mkWatch=null;
const VID=()=>document.querySelector('#makkahVideo');
function mkState(t){ const e=$('#makkahState'); if(e) e.textContent=t; }
function mkBtn(t){ const b=$('#makkahBtn'); if(b) b.textContent=t; }
function mkShowYt(show){ const y=$('#makkahYt'); if(y) y.style.display=show?'':'none'; }
function mkSnd(show){ const s=$('#makkahSnd'); if(s) s.style.display=show?'':'none'; }
function mkClearWatch(){ if(mkWatch){ clearTimeout(mkWatch); mkWatch=null; } }
function mkClean(){
 mkClearWatch();
 if(mkHls){ try{ mkHls.destroy(); }catch(e){} mkHls=null; }
 if(mkFrame){ try{ mkFrame.remove(); }catch(e){} mkFrame=null; }
 const v=VID();
 if(v){ try{ v.pause(); v.removeAttribute('src'); v.load(); }catch(e){} v.onerror=null; v.onplaying=null; v.style.display=''; }
}
function mkUnlock(){ try{ if(screen.orientation&&screen.orientation.unlock) screen.orientation.unlock(); }catch(e){} }
function mkExitFs(){
 const st=$('#makkahStage'); if(st) st.classList.remove('mk-fake');
 mkUnlock();
 try{ if(document.fullscreenElement&&document.exitFullscreen) document.exitFullscreen().catch(()=>{});
 else if(document.webkitFullscreenElement&&document.webkitExitFullscreen) document.webkitExitFullscreen(); }catch(e){}
}
function mkStop(){
 mkOn=false; mkIdx=0;
 mkClean();
 const st=$('#makkahStage'); if(st){ st.classList.remove('on'); st.classList.remove('mk-fake'); }
 const tl=$('#makkahTools'); if(tl) tl.style.display='none';
 mkBtn('▶ شاهد البث المباشر'); mkShowYt(false); mkSnd(false); mkState('');
 mkExitFs();
}
function mkAllFailed(){
 mkClean(); mkOn=false;
 mkBtn('▶ إعادة المحاولة');
 mkShowYt(true); mkSnd(false);
 mkState(' كل المصادر مش متاحة دلوقتي — جرّب بعد شوية، أو افتح البث على يوتيوب');
}
function mkOk(name){
 mkClearWatch();
 mkState(' بث مباشر — '+name);
}
function mkTryNext(){
 if(!mkOn) return;
 mkIdx++;
 if(mkIdx>=MK_SRC.length){ mkAllFailed(); return; }
 mkStart(mkIdx);
}
function mkHlsGo(s){
 const v=VID(); if(!v){ mkTryNext(); return; }
 mkHls=new Hls({liveSyncDurationCount:3});
 mkHls.loadSource(s.u);
 mkHls.attachMedia(v);
 mkHls.on(Hls.Events.MANIFEST_PARSED,()=>{ try{ if(mkHls.levels&&mkHls.levels.length) mkHls.currentLevel=mkHls.levels.length-1; }catch(e){} v.play().catch(()=>{}); });
 mkHls.on(Hls.Events.ERROR,(e,d)=>{ if(d&&d.fatal&&mkOn) mkTryNext(); });
}
function mkStart(i){
 const s=MK_SRC[i]; if(!s){ mkAllFailed(); return; }
 mkClean();
 const st=$('#makkahStage'); if(st) st.classList.add('on');
 const tl=$('#makkahTools'); if(tl) tl.style.display='flex';
 mkBtn(' إيقاف'); mkSnd(false);
 mkState(' جارٍ الاتصال بالبث… (المصدر '+(i+1)+' من '+MK_SRC.length+')');
 if(s.k==='yt'){
 const v=VID(); if(v) v.style.display='none';
 const f=document.createElement('iframe');
 f.src='https://www.youtube-nocookie.com/embed/live_stream?channel='+s.ch+'&autoplay=1&rel=0&playsinline=1';
 f.setAttribute('allow','autoplay; encrypted-media; picture-in-picture');
 f.setAttribute('allowfullscreen','');
 f.style.cssText='width:100%;aspect-ratio:16/9;border:0;display:block;background:#000';
 const host=(v&&v.parentNode)||st;
 if(v&&v.nextSibling) host.insertBefore(f,v.nextSibling); else host.appendChild(f);
 mkFrame=f;
 f.onload=()=>{ if(mkOn&&mkFrame===f) mkOk(s.n); };
 return;
 }
 const v=VID(); if(!v){ mkTryNext(); return; }
 v.style.display=''; v.muted=false;
 v.onplaying=()=>{ if(mkOn) mkOk(s.n); };
 v.onerror=()=>{ if(mkOn) mkTryNext(); };
 mkWatch=setTimeout(()=>{ if(mkOn&&!(v.currentTime>0)) mkTryNext(); }, 15000);
 const playSafe=()=>{
 v.play().then(()=>{}).catch(()=>{
 v.muted=true; if(mkSnd) mkSnd(true);
 const b=$('#makkahSnd'); if(b) b.textContent=' تشغيل الصوت';
 v.play().catch(()=>{});
 });
 };
 if(v.canPlayType('application/vnd.apple.mpegurl')){
 v.src=s.u; playSafe();
 }else if(window.Hls&&Hls.isSupported()){
 mkHlsGo(s); playSafe();
 }else{
 const sc=document.createElement('script');
 sc.src='https://cdn.jsdelivr.net/npm/hls.js@1';
 sc.onload=()=>{ if(window.Hls&&Hls.isSupported()){ mkHlsGo(s); playSafe(); } else mkTryNext(); };
 sc.onerror=()=>mkTryNext();
 document.head.appendChild(sc);
 }
}
function mkPlay(){
 mkOn=true; mkIdx=0;
 mkShowYt(false); mkSnd(false);
 mkStart(0);
}
function mkFakeFs(land){
 const st=$('#makkahStage'); if(!st) return;
 if(st.classList.contains('mk-fake')){ st.classList.remove('mk-fake'); mkUnlock(); return; }
 st.classList.add('mk-fake');
 if(land&&screen.orientation&&screen.orientation.lock) screen.orientation.lock('landscape').catch(()=>{});
}
function mkFull(land){
 const st=$('#makkahStage'), v=VID();
 if(!st) return;
 if(st.classList.contains('mk-fake')){ mkFakeFs(land); return; }
 if(document.fullscreenElement||document.webkitFullscreenElement){
 if(land&&screen.orientation&&screen.orientation.lock) screen.orientation.lock('landscape').catch(()=>{});
 return;
 }
 const lock=()=>{ if(land&&screen.orientation&&screen.orientation.lock) screen.orientation.lock('landscape').catch(()=>{}); };
 if(st.requestFullscreen){ st.requestFullscreen().then(lock).catch(()=>mkFakeFs(land)); }
 else if(st.webkitRequestFullscreen){ try{ st.webkitRequestFullscreen(); lock(); }catch(e){ mkFakeFs(land); } }
 else if(v&&v.webkitEnterFullscreen){ try{ v.webkitEnterFullscreen(); }catch(e){ mkFakeFs(land); } }
 else mkFakeFs(land);
}
function bindMakkah(){
 const b=$('#makkahBtn'); if(!b||b._bound) return; b._bound=true;
 b.onclick=()=>{ if(mkOn){ mkStop(); } else { mkPlay(); } };
 const f=$('#makkahFull'); if(f) f.onclick=()=>mkFull(false);
 const r=$('#makkahRot'); if(r) r.onclick=()=>mkFull(true);
 const sd=$('#makkahSnd'); if(sd) sd.onclick=()=>{ const v=VID(); if(!v) return; v.muted=!v.muted; sd.textContent=v.muted?' الصوت مقفول':' الصوت شغال'; };
 const yt=$('#makkahYt'); if(yt) yt.href=YT_LIVE;
 const st=$('#makkahStage');
 if(st) st.addEventListener('click',e=>{ if(st.classList.contains('mk-fake')&&e.target===st) mkFakeFs(false); });
 document.addEventListener('fullscreenchange',()=>{ if(!document.fullscreenElement) mkUnlock(); });
 document.addEventListener('webkitfullscreenchange',()=>{ if(!document.webkitFullscreenElement) mkUnlock(); });
}
const _show3=window.show;
window.show=function(v){ _show3(v); if(v==='makkah') bindMakkah(); else if(mkOn) mkStop(); };
document.addEventListener('DOMContentLoaded',bindMakkah);
})();
/* ---------- الشعراوي وكشك ---------- */
(function(){
const $=s=>document.querySelector(s);
const SCH={shaarawy:{url:'data/shaarawy.json',label:'خواطر الشعراوي في التفسير'},kishk:{url:'data/kishk.json',label:'محاضرات الشيخ عبد الحميد كشك'}};
let schTab='shaarawy', schData={}, schAudio=null, schTimer=null;
const normAr=s=>String(s).replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
function renderSch(){
 const box=$('#schList'); if(!box) return;
 const d=schData[schTab];
 if(!d){ box.innerHTML='<div class="sr-more">جارٍ التحميل…</div>'; return; }
 const q=normAr(($('#schSearch')||{}).value||'');
 const list=q.length>=2?d.filter(x=>normAr(x.t).includes(q)):d;
 if(!list.length){ box.innerHTML='<div class="sr-more">لا نتائج</div>'; return; }
 box.innerHTML=list.slice(0,120).map((x,i)=>'<div class="ah-item sch-item" role="button" tabindex="0" data-i="'+d.indexOf(x)+'"><span class="ah-badge">▶</span><span class="ah-snippet">'+esc(x.t)+'</span></div>').join('')+(list.length>120?'<div class="sr-more">أول ١٢٠ نتيجة — استخدم البحث للتضييق</div>':'');
 box.querySelectorAll('.sch-item').forEach(el=>{ el.onclick=()=>playSch(+el.dataset.i); el.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); playSch(+el.dataset.i); } }; });
}
function playSch(i){
 const tr=schData[schTab][i]; if(!tr) return;
 if(schAudio){ schAudio.pause(); schAudio=null; }
 schAudio=new Audio(tr.u);
 schAudio.onerror=()=>{ $('#schNow').textContent=' تعذر التشغيل — جرّب بعد شوية'; };
 schAudio.play().catch(()=>{});
 $('#schPlayer').style.display='flex';
 $('#schNow').textContent=tr.t;
 document.querySelectorAll('#schList .sch-item .ah-badge').forEach(b=>b.textContent='▶');
 const items=document.querySelectorAll('#schList .sch-item');
 items.forEach(el=>{ if(+el.dataset.i===i) el.querySelector('.ah-badge').textContent=''; });
}
function stopSch(){
 if(schAudio){ schAudio.pause(); schAudio=null; }
 $('#schPlayer').style.display='none';
 document.querySelectorAll('#schList .sch-item .ah-badge').forEach(b=>b.textContent='▶');
}
async function loadSch(){
 if(!schData[schTab]){
 renderSch();
 const r=await fetch(SCH[schTab].url);
 schData[schTab]=await r.json();
 }
 renderSch();
}
function bindScholars(){
 const tabs=$('#schTabs'); if(!tabs||tabs._bound) return; tabs._bound=true;
 tabs.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{
 tabs.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));
 schTab=c.dataset.tab; stopSch(); loadSch();
 });
 const inp=$('#schSearch'); if(inp) inp.addEventListener('input',()=>{ clearTimeout(schTimer); schTimer=setTimeout(renderSch,250); });
 const st=$('#schStop'); if(st) st.onclick=stopSch;
 loadSch();
}
const _show4=window.show;
window.show=function(v){ _show4(v); if(v==='scholars') bindScholars(); };
})();

/* ---------- السيرة النبوية ---------- */
(function(){
const $=s=>document.querySelector(s);
let srhData=null, srhBound=false;
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
function renderSeerah(){
 const box=$('#seerahList'); if(!box) return;
 if(!srhData){ box.innerHTML='<div class="sr-more">جارٍ التحميل…</div>'; return; }
 box.innerHTML=srhData.map((c,i)=>'<div class="ah-item" role="button" tabindex="0" data-i="'+i+'"><span class="ah-badge">'+c.id+'</span><span class="ah-snippet">'+esc(c.title)+'<div class="seerah-period">'+esc(c.period)+'</div></span></div>').join('');
 box.querySelectorAll('.ah-item').forEach(el=>{ el.onclick=()=>openSeerahCh(+el.dataset.i); el.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); openSeerahCh(+el.dataset.i); } }; });
}
function openSeerahCh(i){
 const c=srhData&&srhData[i]; if(!c) return;
 $('#seerahListCard').style.display='none';
 $('#seerahReadCard').style.display='block';
 $('#seerahTitle').textContent=c.title;
 $('#seerahPeriod').textContent=c.period;
 $('#seerahBody').innerHTML=c.paras.map(p=>'<p class="seerah-p">'+esc(p)+'</p>').join('');
 window.scrollTo(0,0);
}
async function loadSeerah(){
 if(!srhData){ const r=await fetch('data/seerah.json'); srhData=await r.json(); }
 renderSeerah();
}
function bindSeerah(){
 if(srhBound) return; srhBound=true;
 const b=$('#seerahBack'); if(b) b.onclick=()=>{ $('#seerahReadCard').style.display='none'; $('#seerahListCard').style.display='block'; };
 loadSeerah();
}
const _show5=window.show;
window.show=function(v){ _show5(v); if(v==='seerah') bindSeerah(); };
})();

/* ---------- السيرة: تاب الفيديو + الرقية صوت + بطاقة الجمعة ---------- */
(function(){
const $=s=>document.querySelector(s);
/* --- تابات السيرة --- */
let srhVidLoaded=false;
/* --- تاب الفيديو: أكتر من شيخ --- */
const SRH_VID=[
 {id:'sergany',n:'راغب السرجاني',list:'PL4aBqnO2MtcFT7jgUVs5WwYa9Vi053HeU',d:'السيرة النبوية كاملة — د. راغب السرجاني (٤٦ حلقة بالترتيب)'},
 {id:'suwaidan',n:'طارق السويدان',list:'PLATlJNRzYr-C4scyewXpY0gQJ2nMB3Wbt',d:'سلسلة السيرة النبوية — د. طارق السويدان'},
 {id:'awadi',n:'نبيل العوضي',list:'PLL_AO6N0hqD-2j5-VkCCIKBp7Wj2d5dRP',d:'برنامج السيرة النبوية — الشيخ نبيل العوضي'},
 {id:'samir',n:'سمير مصطفى',list:'PL6C03BCFE87398A78',d:'سلسلة السيرة النبوية — الشيخ سمير مصطفى'}
];
let srhVidSel='sergany';
function renderSeerahVideo(){
 const box=$('#seerahVideoSeries'); if(!box) return;
 box.innerHTML=SRH_VID.map(s=>'<button class="chip'+(s.id===srhVidSel?' on':'')+'" data-svid="'+s.id+'">'+s.n+'</button>').join('');
 box.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{ srhVidSel=c.dataset.svid; renderSeerahVideo(); });
 const s=SRH_VID.find(x=>x.id===srhVidSel)||SRH_VID[0];
 const note=$('#seerahVideoNote'); if(note) note.textContent=s.d;
 const wrap=$('#seerahYtWrap');
 if(wrap) wrap.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/videoseries?list='+s.list+'" title="'+s.d+'" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
}
function bindSeerahTabs(){
 const tabs=$('#seerahTabs'); if(!tabs||tabs._bound) return; tabs._bound=true;
 tabs.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{
 tabs.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));
 const st=c.dataset.stab;
 $('#seerahList').style.display=st==='read'?'':'none';
 $('#seerahVideo').style.display=st==='video'?'block':'none';
 const sa=$('#seerahAudio'); if(sa) sa.style.display=st==='audio'?'block':'none';
 if(st!=='audio') stopSeerahAudio();
 if(st==='audio') renderSeerahAudio();
 if(st==='video'&&!srhVidLoaded){ srhVidLoaded=true; renderSeerahVideo(); }
 });
}
const _show6=window.show;
window.show=function(v){ _show6(v); if(v==='seerah') bindSeerahTabs(); };

/* --- الرقية الشرعية صوت --- */
let rqData=null, rqAudio=null;
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
async function injectRuqya(){
 const items=$('#azkarItems'); if(!items||$('#ruqyaAudioCard')) return;
 const card=document.createElement('div');
 card.id='ruqyaAudioCard'; card.className='dhikr-card ruqya-audio';
 card.innerHTML='<div class="dhikr-text" style="text-align:center;color:var(--gold2)"> استمع للرقية الشرعية</div>'+
 '<div class="dhikr-info" style="text-align:center">بأصوات ٨ قراء — اختر واستمع مباشرة</div>'+
 '<div id="ruqyaList" style="margin-top:8px"><div class="sr-more">جارٍ التحميل…</div></div>'+
 '<div class="sch-player" id="ruqyaPlayer" style="display:none;position:static;margin-top:8px"><div class="sch-now" id="ruqyaNow"></div><button class="btn gold" id="ruqyaStop"> إيقاف</button></div>';
 const list=$('#azkarList');
 items.insertBefore(card,list);
 if(!rqData){ try{ rqData=await (await fetch('data/ruqya.json')).json(); }catch(e){ rqData=[]; } }
 const rl=$('#ruqyaList');
 rl.innerHTML=rqData.map((r,i)=>'<div class="ah-item" role="button" tabindex="0" data-i="'+i+'"><span class="ah-badge">▶</span><span class="ah-snippet">'+esc(r.n)+'<div class="seerah-period">'+esc(r.d)+'</div></span></div>').join('');
 rl.querySelectorAll('.ah-item').forEach(el=>{ el.onclick=()=>playRuqya(+el.dataset.i); el.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); playRuqya(+el.dataset.i); } }; });
 $('#ruqyaStop').onclick=stopRuqya;
}
function playRuqya(i){
 const r=rqData&&rqData[i]; if(!r) return;
 stopRuqya();
 rqAudio=new Audio(r.u);
 rqAudio.onerror=()=>{ $('#ruqyaNow').textContent=' تعذر التشغيل — جرّب بعد شوية'; };
 rqAudio.play().catch(()=>{});
 $('#ruqyaPlayer').style.display='flex';
 $('#ruqyaNow').textContent='الرقية الشرعية — '+r.n;
 document.querySelectorAll('#ruqyaList .ah-badge').forEach(b=>b.textContent='▶');
 const el=document.querySelector('#ruqyaList .ah-item[data-i="'+i+'"] .ah-badge');
 if(el) el.textContent='';
}
function stopRuqya(){
 if(rqAudio){ rqAudio.pause(); rqAudio=null; }
 const p=$('#ruqyaPlayer'); if(p) p.style.display='none';
 document.querySelectorAll('#ruqyaList .ah-badge').forEach(b=>b.textContent='▶');
}
const _openAzkarCat=window.openAzkarCat;
if(typeof _openAzkarCat==='function'){
 window.openAzkarCat=function(cat){
 const r=_openAzkarCat(cat);
 stopRuqya();
 const old=$('#ruqyaAudioCard'); if(old) old.remove();
 if(cat&&cat.name==='الرقية الشرعية') injectRuqya();
 return r;
 };
}

/* --- بطاقة الجمعة: الكهف والبقرة --- */
function fridayCanvas(photo){
 const cv=document.createElement('canvas'); cv.width=1080; cv.height=1080;
 const ctx=cv.getContext('2d');
 const g=ctx.createLinearGradient(0,0,1080,1080);
 g.addColorStop(0,'#fdf8ea'); g.addColorStop(.55,'#f8f1de'); g.addColorStop(1,'#f3e8cd');
 ctx.fillStyle=g; ctx.fillRect(0,0,1080,1080);
 if(photo&&photo.width){
 const sc=Math.max(1080/photo.width,1080/photo.height);
 const dw=photo.width*sc, dh=photo.height*sc;
 ctx.drawImage(photo,(1080-dw)/2,(1080-dh)/2,dw,dh);
 const ov=ctx.createLinearGradient(0,0,0,1080);
 ov.addColorStop(0,'rgba(253,248,234,.90)'); ov.addColorStop(.45,'rgba(250,244,228,.86)'); ov.addColorStop(1,'rgba(245,236,214,.94)');
 ctx.fillStyle=ov; ctx.fillRect(0,0,1080,1080);
 }
 ctx.strokeStyle='rgba(201,162,39,.9)'; ctx.lineWidth=6; ctx.strokeRect(38,38,1004,1004);
 ctx.strokeStyle='rgba(201,162,39,.45)'; ctx.lineWidth=2; ctx.strokeRect(56,56,968,968);
 ctx.textAlign='center'; ctx.direction='rtl';
 ctx.fillStyle='#c9a227'; ctx.font='bold 40px Cairo, Arial';
 ctx.fillText('◆ ◆ ◆',540,150);
 ctx.fillStyle='#0d4a36'; ctx.font='bold 78px Cairo, Arial';
 ctx.fillText('يوم الجمعة',540,280);
 ctx.fillStyle='#a9822a'; ctx.font='bold 58px "Amiri Quran", Amiri, serif';
 ctx.fillText('سورة الكهف',540,420);
 ctx.fillText('سورة البقرة',540,510);
 ctx.fillStyle='#3f6353'; ctx.font='34px Cairo, Arial';
 ctx.fillText('«من قرأ سورة الكهف في يوم الجمعة',540,620);
 ctx.fillText('أضاء له من النور ما بين الجمعتين»',540,670);
 ctx.fillText('«اقرءوا البقرة فإن أخذها بركة وتركها حسرة»',540,750);
 ctx.fillStyle='#0d4a36'; ctx.font='bold 52px Cairo, Arial';
 ctx.fillText('نور الله',540,930);
 ctx.fillStyle='rgba(13,74,54,.65)'; ctx.font='26px Cairo, Arial';
 ctx.fillText('تطبيق نور الله الإسلامي',540,978);
 return cv;
}
function fridayCardInject(force){
 const el=$('#remindLine'); if(!el||(!force&&new Date().getDay()!==5)||$('#fridayCardImg')) return;
 const wrap=document.createElement('div'); wrap.className='rem-card';
 wrap.innerHTML='<img id="fridayCardImg" alt="بطاقة تذكير الجمعة: سورة الكهف وسورة البقرة"><button class="btn gold" id="fridayShare" style="margin-top:8px"> مشاركة البطاقة</button>';
 el.appendChild(wrap);
 const draw=photo=>{
 const cv=fridayCanvas(photo);
 $('#fridayCardImg').src=cv.toDataURL('image/png');
 $('#fridayShare').onclick=()=>{
 cv.toBlob(async blob=>{
 const file=new File([blob],'تذكير-الجمعة-نور-الله.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[file]})){
 try{ await navigator.share({files:[file],title:'تذكير الجمعة — نور الله'}); return; }catch(e){ if(e&&e.name==='AbortError')return; }
 }
 const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='تذكير-الجمعة-نور-الله.png'; a.click();
 toast('اتحفظت البطاقة كصورة ');
 },'image/png');
 };
 };
 const ph=new Image();
 ph.onload=()=>draw(ph);
 ph.onerror=()=>draw(null);
 ph.src='img/masjid-nabawi.webp';
}
window._fridayCardInject=fridayCardInject;
document.addEventListener('DOMContentLoaded',()=>{ setTimeout(function(){fridayCardInject(false);},1200); });
})();

/* --- أدعية صوتية (حصن المسلم صوتي) --- */
let duaData=null, duaAudio=null;
async function injectDuasTile(){
 const box=$('#azkarCats'); if(!box||$('#duasAudioTile')) return;
 const t=document.createElement('div');
 t.className='azkar-cat'; t.id='duasAudioTile';
 t.innerHTML='<span class="ic"></span><span class="nm">أدعية صوتية — حصن المسلم</span><span class="ct">١٣٤ دعاءً</span>';
 box.appendChild(t);
 t.onclick=openDuasAudio;
}
async function openDuasAudio(){
 if(!duaData){ try{ duaData=await (await fetch('data/duas.json?v=1')).json(); }catch(e){ duaData=null; } }
 if(!duaData) return;
 $('#azkarCats').style.display='none';
 $('#azkarItems').style.display='';
 $('#azkarTitle').textContent=' '+duaData.name;
 const list=$('#azkarList');
 list.innerHTML='<div class="sch-player" id="duaPlayer" style="display:none;position:static;margin-bottom:8px"><div class="sch-now" id="duaNow"></div><button class="btn gold" id="duaStop"> إيقاف</button></div>'+
 duaData.tracks.map((r,i)=>'<div class="ah-item" role="button" tabindex="0" data-i="'+i+'"><span class="ah-badge">▶</span><span class="ah-snippet">'+esc(r.t)+'</span></div>').join('');
 list.querySelectorAll('.ah-item').forEach(el=>{ el.onclick=()=>playDua(+el.dataset.i); el.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); playDua(+el.dataset.i); } }; });
 $('#duaStop').onclick=stopDua;
}
function duaUrl(r){ return 'https://archive.org/download/'+duaData.item+'/'+encodeURIComponent(r.f); }
function playDua(i){
 const r=duaData&&duaData.tracks[i]; if(!r) return;
 stopDua();
 duaAudio=new Audio(duaUrl(r));
 duaAudio.onerror=()=>{ $('#duaNow').textContent=' تعذر التشغيل — جرّب بعد شوية'; };
 duaAudio.onended=()=>{ stopDua(); if(i<duaData.tracks.length-1) playDua(i+1); };
 duaAudio.play().catch(()=>{});
 $('#duaPlayer').style.display='flex';
 $('#duaNow').textContent=r.t;
 document.querySelectorAll('#azkarList .ah-badge').forEach(b=>b.textContent='▶');
 const el=document.querySelector('#azkarList .ah-item[data-i="'+i+'"] .ah-badge');
 if(el) el.textContent='';
}
function stopDua(){
 if(duaAudio){ duaAudio.pause(); duaAudio=null; }
 const p=$('#duaPlayer'); if(p) p.style.display='none';
 document.querySelectorAll('#azkarList .ah-badge').forEach(b=>b.textContent='▶');
}
const _show7=window.show;
window.show=function(v){ _show7(v); if(v==='azkar'){ stopDua(); let n=0; const iv=setInterval(()=>{ n++; if($('#azkarCats .azkar-cat')) injectDuasTile(); if($('#duasAudioTile')||n>10) clearInterval(iv); },600); } };
const _back=$('#azkarBack');
if(_back){ _back.addEventListener('click',stopDua); }

/* --- السيرة صوت: سلاسل صوتية لعدة مشايخ --- */
let srhAData=null, srhAudio=null, srhSeries=null;
async function renderSeerahAudio(){
 if(!srhAData){ try{ srhAData=await (await fetch('data/seerah_audio.json?v=1')).json(); }catch(e){ srhAData={}; } }
 const keys=Object.keys(srhAData); if(!keys.length) return;
 if(!srhSeries||!srhAData[srhSeries]) srhSeries=keys[0];
 const box=$('#seerahAudioSeries');
 box.innerHTML=keys.map(k=>'<button class="chip'+(k===srhSeries?' on':'')+'" data-k="'+k+'">'+esc(srhAData[k].name)+' ('+srhAData[k].clips.length+')</button>').join('');
 box.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{ srhSeries=b.dataset.k; stopSeerahAudio(); renderSeerahAudio(); });
 const ser=srhAData[srhSeries];
 const list=$('#seerahAudioList');
 list.innerHTML=ser.clips.map((c,i)=>'<div class="ah-item" role="button" tabindex="0" data-i="'+i+'"><span class="ah-badge">▶</span><span class="ah-snippet">'+esc(c.t)+'</span></div>').join('');
 list.querySelectorAll('.ah-item').forEach(el=>{ el.onclick=()=>playSeerahAudio(+el.dataset.i); el.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); playSeerahAudio(+el.dataset.i); } }; });
 const stp=$('#seerahAudioStop'); if(stp) stp.onclick=stopSeerahAudio;
}
function playSeerahAudio(i){
 const ser=srhAData&&srhAData[srhSeries]; if(!ser||!ser.clips[i]) return;
 stopSeerahAudio();
 const c=ser.clips[i];
 srhAudio=new Audio('https://archive.org/download/'+ser.item+'/'+encodeURIComponent(c.f));
 srhAudio.onerror=()=>{ $('#seerahAudioNow').textContent=' تعذر التشغيل — جرّب بعد شوية'; };
 srhAudio.onended=()=>{ stopSeerahAudio(); if(i<ser.clips.length-1) playSeerahAudio(i+1); };
 srhAudio.play().catch(()=>{});
 $('#seerahAudioPlayer').style.display='flex';
 $('#seerahAudioNow').textContent=ser.name+' — '+c.t;
 document.querySelectorAll('#seerahAudioList .ah-badge').forEach(b=>b.textContent='▶');
 const el=document.querySelector('#seerahAudioList .ah-item[data-i="'+i+'"] .ah-badge');
 if(el) el.textContent='';
}
function stopSeerahAudio(){
 if(srhAudio){ srhAudio.pause(); srhAudio=null; }
 const p=$('#seerahAudioPlayer'); if(p) p.style.display='none';
 document.querySelectorAll('#seerahAudioList .ah-badge').forEach(b=>b.textContent='▶');
}
