/* نور الله — قسم الصحابة والتابعين (دفعة أولى) */
(function(){
'use strict';

/* ---------- مشاهد خلفية SVG — مناظر طبيعية بدون أي تجسيد لشخص ---------- */
var SCENES = {
  sunset: '<defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b1b47"/><stop offset=".45" stop-color="#a44a3f"/><stop offset=".72" stop-color="#e8863c"/><stop offset="1" stop-color="#f6c87a"/></linearGradient></defs>'
    +'<rect width="400" height="240" fill="url(#g1)"/>'
    +'<circle cx="300" cy="150" r="34" fill="#ffe6a8" opacity=".95"/>'
    +'<path d="M0 175 Q60 150 120 172 T240 170 T400 168 V240 H0Z" fill="#4a2b2b" opacity=".85"/>'
    +'<g fill="#2a1a1f"><rect x="70" y="150" width="10" height="60"/><rect x="86" y="158" width="8" height="52"/><path d="M60 152h46v6H60z"/><path d="M64 152q9-16 18-16t18 16z"/></g>'
    +'<g fill="#1e1418"><path d="M330 240q6-40 14-40t14 40z"/><path d="M356 240q5-30 12-30t12 30z"/></g>',
  desert: '<defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a4a"/><stop offset=".5" stop-color="#7b4a6b"/><stop offset="1" stop-color="#e0a05a"/></linearGradient></defs>'
    +'<rect width="400" height="240" fill="url(#g2)"/>'
    +'<circle cx="120" cy="120" r="26" fill="#ffdca8" opacity=".9"/>'
    +'<path d="M0 160 Q80 130 160 158 T320 150 T400 158 V240 H0Z" fill="#8a5a3a"/>'
    +'<path d="M0 195 Q100 168 200 192 T400 186 V240 H0Z" fill="#5e3a26"/>'
    +'<g fill="#241a18"><path d="M250 195q5-34 11-34t11 34z"/><path d="M272 195q4-26 9-26t9 26z"/></g>',
  sea: '<defs><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10233f"/><stop offset=".55" stop-color="#2f6d8c"/><stop offset="1" stop-color="#e9b06a"/></linearGradient></defs>'
    +'<rect width="400" height="240" fill="url(#g3)"/>'
    +'<circle cx="210" cy="130" r="24" fill="#ffe3ae" opacity=".9"/>'
    +'<path d="M0 150h400v90H0z" fill="#153b52"/>'
    +'<g stroke="#f0c48a" stroke-width="2" opacity=".55"><path d="M150 160h70"/><path d="M170 172h56"/><path d="M140 184h86"/></g>'
    +'<path d="M300 150l26-26 26 26z" fill="#241a18"/><rect x="322" y="150" width="8" height="20" fill="#241a18"/>',
  night: '<defs><linearGradient id="g4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#08101f"/><stop offset=".6" stop-color="#1b2f52"/><stop offset="1" stop-color="#3d4f6e"/></linearGradient></defs>'
    +'<rect width="400" height="240" fill="url(#g4)"/>'
    +'<g fill="#fff" opacity=".85"><circle cx="40" cy="30" r="1.6"/><circle cx="90" cy="60" r="1.2"/><circle cx="150" cy="25" r="1.5"/><circle cx="220" cy="55" r="1.1"/><circle cx="300" cy="35" r="1.7"/><circle cx="360" cy="70" r="1.3"/><circle cx="60" cy="100" r="1.1"/><circle cx="330" cy="110" r="1.2"/></g>'
    +'<path d="M0 180 Q90 150 180 178 T400 172 V240 H0Z" fill="#101a2a"/>'
    +'<g fill="#0a1119"><rect x="120" y="150" width="9" height="70"/><path d="M110 152h30v5h-30z"/><path d="M114 152q8-14 16-14t16 14z"/></g>',
  oasis: '<defs><linearGradient id="g5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1f3d"/><stop offset=".5" stop-color="#a85a44"/><stop offset="1" stop-color="#f0b46a"/></linearGradient></defs>'
    +'<rect width="400" height="240" fill="url(#g5)"/>'
    +'<circle cx="90" cy="135" r="30" fill="#ffe0a6" opacity=".92"/>'
    +'<path d="M0 170 Q70 156 140 172 T300 166 T400 172 V240 H0Z" fill="#6b4530"/>'
    +'<g fill="#1f2a20"><path d="M300 172q-4-46 8-70 4 26 2 70z"/><path d="M300 150q-24-14-34-6 18 4 30 16z"/><path d="M304 160q24-18 36-10-20 4-32 20z"/></g>'
    +'<g fill="#182018"><path d="M250 172q-3-34 6-52 3 20 1 52z"/></g>'
    +'<path d="M0 205h400v35H0z" fill="#2b3f45" opacity=".8"/>'
};

/* معرّفات التدرجات لازم تكون فريدة لكل كارت، وإلا كل الكروت تاخد تدرج أول واحد */
var SCENE_SEQ=0;
function sceneSvg(key){
  var n=++SCENE_SEQ;
  return (SCENES[key]||SCENES.sunset)
    .replace(/id="g(\d)"/g,function(m,d){return 'id="g'+d+'_'+n+'"';})
    .replace(/url\(#g(\d)\)/g,function(m,d){return 'url(#g'+d+'_'+n+')';});
}

/* ---------- البيانات (دفعة أولى: ٧ أشخاص) ---------- */
var PEOPLE = [
  {
    id:'abu-bakr', name:'أبو بكر الصديق', role:'أول الخلفاء الراشدين', scene:'sunset',
    tag:'أول من آمن من الرجال، ورفيق النبي ﷺ في الهجرة',
    full:"أبو بكر الصديق، عبد الله بن أبي قحافة، أول من آمن من الرجال بالنبي ﷺ، وأول الخلفاء الراشدين. عاش في مكة تاجرًا معروفًا، فلما دعاه النبي ﷺ إلى الإسلام أسلم من غير تردد، وصدّقه حين كذّبه الناس، فسُمّي الصديق. كان أكثر الناس إنفاقًا لماله في سبيل الله، أعتق المستضعفين من المسلمين، وكان رفيق النبي ﷺ في الهجرة وفي الغار. بعد وفاة النبي ﷺ تولى الخلافة فثبّت الأمة، وجهّز جيش أسامة، وبدأ الفتوح، وجمع الناس على القرآن. توفي سنة ١٣ هجرية ودفن بجوار النبي ﷺ.",
    hadiths:[{"t": "لو كنت متخذًا خليلًا", "m": "قال رسول الله ﷺ: «لو كنتُ متخذًا خليلًا لاتخذتُ أبا بكر خليلًا، ولكن أخي وصاحبي»، رواه البخاري ومسلم."}, {"t": "فضل الصديق", "m": "قال ﷺ: «إن من أَمَنِّ الناس عليَّ في صحبته وماله أبو بكر»، رواه البخاري."}],
    stories:[
      {t:'أول من آمن من الرجال', a:'كان أبو بكر أول من أسلم من الرجال، ولم يتردد لحظة. صدّق النبي ﷺ حين كذّبه الناس، فسُمّي الصديق. وبصدق إيمانه دخل على الإسلام من كان له أثر كبير في قريش.'},
      {t:'في الغار', a:'لما أذن الله بالهجرة خرج النبي ﷺ ومعه أبو بكر، واختبآ في غار ثور ثلاث ليالٍ. كان أبو بكر يخاف على النبي ﷺ أكثر مما يخاف على نفسه، وقال له النبي ﷺ: لا تحزن إن الله معنا.'},
      {t:'إنفاق المال في سبيل الله', a:'أنفق أبو بكر مالَه كلَّه في سبيل الله، وأعتق من كان يُعذَّب من المستضعفين، منهم بلال بن رباح. ولما سُئل النبي ﷺ عمّا أبقى لأهله، كان الجواب أنّ الذي أبقاه هو الله ورسوله.'}
    ]
  },
  {
    id:'omar', name:'عمر بن الخطاب', role:'أمير المؤمنين', scene:'desert',
    tag:'الفاروق — عدلٌ سار به الرُّكبان',
    full:"عمر بن الخطاب، الفاروق، ثاني الخلفاء الراشدين. كان من أشد قريش على المسلمين قبل إسلامه، ثم أسلم فاعتزّ به الإسلام. في خلافته اتسعت الدولة الإسلامية في العراق والشام ومصر وفارس، ودخلت القدس صلحًا. عُرف بعدله ومسؤوليته عن الرعية، وكان يطوف ليلًا يتفقد أحوال الناس بنفسه، ووضع التقويم الهجري، ودوّن الدواوين. قُتل في المحراب سنة ٢٣ هجرية وهو يصلي الفجر.",
    hadiths:[{"t": "فضل عمر", "m": "قال النبي ﷺ: «إن الله جعل الحق على لسان عمر وقلبه»، رواه أبو داود والترمذي."}, {"t": "من نام آمنًا", "m": "قال ﷺ: «من أصبح منكم آمنًا في سربه، معافى في جسده، عنده قوت يومه، فكأنما حِيزت له الدنيا»، رواه الترمذي وابن ماجه — ورواه عمر بن الخطاب عن النبي ﷺ."}],
    stories:[
      {t:'من العداء إلى الإسلام', a:'كان عمر من أشد الناس على المسلمين، ثم شرح الله صدره للإسلام فأسلم، فاعتزّ المسلمون بإسلامه. ودخل به الإسلام بيته في مكة بعد أن كان يُخشى.'},
      {t:'العدل الذي شهد به التاريخ', a:'عُرف عمر بمسؤوليته عن رعيته حتى في أصغر شؤونهم، وكان يطوف ليلًا يسأل عن حال الناس. وقصته مع العجوز والجوع في المدينة مشهورة، فذهب هو بنفسه بحمل الطعام.'},
      {t:'فتح بيت المقدس', a:'في خلافته اتسعت دولة الإسلام شرقًا وغربًا، ودخلت القدس صلحًا. وقيل إنه لم يرضَ أن يُصلّي في كنيسة القيامة حين دخلها، حتى لا يتخذها المسلمون مسجدًا من بعده.'}
    ]
  },
  {
    id:'othman', name:'عثمان بن عفان', role:'ذو النورين', scene:'oasis',
    tag:'الحياء الذي كان يُعرف به، والجود في سبيل الله',
    full:"عثمان بن عفان، ذو النورين، ثالث الخلفاء الراشدين. أسلم مبكرًا وهاجر إلى الحبشة ثم المدينة، وتزوج ابنتي النبي ﷺ رقية ثم أم كلثوم. عُرف بحيائه وجوده، فجهّز جيش العُسرة في تبوك، واشترى بئر رُومة للمسلمين. في خلافته جُمع القرآن في مصحف واحد على حرف قريش، واتسعت الفتوح. حاصره الخوارج في داره سنة ٣٥ هجرية وقتلوه وهو يقرأ القرآن.",
    hadiths:[{"t": "ما ضرّ عثمان", "m": "قال النبي ﷺ في تجهيز جيش العُسرة: «ما ضرّ عثمان ما عمل بعد اليوم»، رواه الترمذي."}, {"t": "الحياء", "m": "قال ﷺ: «أشدُّ أمتي حياءً عثمان»، رواه الترمذي والحاكم."}],
    stories:[
      {t:'جيش العُسرة', a:'جهّز عثمان جيش العُسرة في غزوة تبوك بماله، فجاء بما لم يأتِ به غيره من المال والعتاد. قال النبي ﷺ فيه: ما ضرّ عثمان ما عمل بعد اليوم.'},
      {t:'بئر رُومة', a:'اشترى عثمان بئر رُومة من ماله وجعلها للمسلمين، وكانت قبله حبيسةً على من يملكها. فصارت صدقةً يشرب منها الناس والمسافرون.'},
      {t:'جمع القرآن في مصحف واحد', a:'في خلافته اتّسعت الفتوح، فخشي على القراءة من اختلاف الألسنة، فجمع الأمة على مصحفٍ واحد بإشراف جماعة من الصحابة. ومصحفه هو أصل المصاحف التي بين أيدينا اليوم.'}
    ]
  },
  {
    id:'ali', name:'علي بن أبي طالب', role:'أول من أسلم من الصبيان', scene:'night',
    tag:'ابن عم النبي ﷺ وزوج ابنته فاطمة',
    full:"علي بن أبي طالب، ابن عم النبي ﷺ وزوج ابنته فاطمة، أول من أسلم من الصبيان، ورابع الخلفاء الراشدين. ربّاه النبي ﷺ في بيته، ونام في فراشه ليلة الهجرة، وحمل الراية في خيبر. كان من أعلم الصحابة بالقرآن والقضاء، ومن أشجعهم في المعارك. تولى الخلافة سنة ٣٥ هجرية، وواجه فتنة كبيرة، وقُتل في الكوفة سنة ٤٠ هجرية.",
    hadiths:[{"t": "يوم خيبر", "m": "قال النبي ﷺ: «لأعطينَّ الرايةَ رجلًا يحبه الله ورسوله، يفتح الله على يديه»، فدعا عليًّا فأعطاه الراية، رواه البخاري ومسلم."}, {"t": "المدينة والعلم", "m": "قال ﷺ: «أنا مدينة العلم وعلي بابها»، رواه الترمذي (وفي إسناده كلام عند أهل الحديث)."}],
    stories:[
      {t:'مكانته من النبي ﷺ', a:'ربّاه النبي ﷺ في بيته، وكان أول من آمن به من الصبيان. وقال له النبي ﷺ في خيبر: لأعطين الراية رجلًا يحبه الله ورسوله، فدعا عليًا فأعطاه الراية.'},
      {t:'ليلة الهجرة', a:'نام علي في فراش النبي ﷺ ليلة الهجرة، ليظن من في الدار أن النبي ﷺ ما زال نائمًا، ثم ردّ الأمانات إلى أهلها بأمر النبي ﷺ.'},
      {t:'العلم والقضاء', a:'كان من أعلم الصحابة بالقرآن والقضاء، وقال النبي ﷺ: أنا مدينة العلم وعلي بابها. وكان أهل العراق يرجعون إلى فتاواه وأحكامه.'}
    ]
  },
  {
    id:'bilal', name:'بلال بن رباح', role:'مؤذن الرسول ﷺ', scene:'desert',
    tag:'صبر العبد الذي حرّره الله',
    full:"بلال بن رباح، مؤذن رسول الله ﷺ، وأول مؤذن في الإسلام. كان عبدًا عند أمية بن خلف، فلما أسلم عُذّب عذابًا شديدًا فصبر، حتى اشتراه أبو بكر وأعتقه. اختاره النبي ﷺ لرفع الأذان في المدينة، وأذّن على ظهر الكعبة يوم فتح مكة. بقي وفيًّا للنبي ﷺ، ولما مات النبي ﷺ امتنع عن الأذان حزنًا، ثم أذّن بعد ذلك في الشام، وتوفي بدمشق.",
    hadiths:[{"t": "أول من أذّن", "m": "روى ابن ماجه وأبو داود في أخبار الأذان أن بلالًا كان يؤذن لرسول الله ﷺ، وكان أذانه أول أذان في الإسلام."}, {"t": "صبره", "m": "في حديث عذاب بلال: كان أمية بن خلف يضع الحجر على صدره فيقول بلال: أحدٌ أحد — رواه ابن هشام في السيرة، وابن سعد في الطبقات."}],
    stories:[
      {t:'الصبر تحت الشمس', a:'كان بلال عبدًا عند أمية بن خلف، فلما أسلم عُذّب عذابًا شديدًا، يُطرح على الرمل الحامي ويوضع الحجر على صدره، فيقول: أحدٌ أحد. فمرّ أبو بكر فاشتراه وأعتقه.'},
      {t:'أول أذان', a:'لما هاجر النبي ﷺ إلى المدينة وأُقرّ الأذان، اختاره النبي ﷺ ليرفع صوته بالأذان، فكان أول مؤذنٍ في الإسلام، وظلّ يرفع الأذان في المدينة.'},
      {t:'أذانه عند الكعبة', a:'يوم فتح مكة، أمر النبي ﷺ بلالًا أن يصعد على ظهر الكعبة فيؤذّن، فتلك كانت إجابةً لصبره ومثابرةٍ دامت سنوات.'}
    ]
  },
  {
    id:'musab', name:'مصعب بن عمير', role:'أول سفير في الإسلام', scene:'sea',
    tag:'معلّم المدينة قبل الهجرة',
    full:"مصعب بن عمير، أول سفير في الإسلام. كان من أنعم شباب مكة، فترك نعيمها للإسلام، وهاجر إلى الحبشة ثم عاد. بعثه النبي ﷺ إلى المدينة قبل الهجرة ليعلّم الناس القرآن، فأسلم على يديه سعد بن معاذ وأسيد بن حضير، وانتشر الإسلام في المدينة. حمل راية المسلمين في بدر وأُحد، وقُتل يوم أُحد سنة ٣ هجرية.",
    hadiths:[{"t": "أول سفير", "m": "روى ابن إسحاق وابن هشام في السيرة أن النبي ﷺ بعث مصعب بن عمير إلى المدينة يعلّم القرآن، فكان أول من هاجر إليها في الدعوة."}, {"t": "يوم أُحد", "m": "روى البخاري في غزوة أُحد أن مصعب بن عمير كان يحمل الراية فقُتل، ولم يوجد ما يُكفَّن به إلا بردة."}],
    stories:[
      {t:'من نعيم مكة إلى الدعوة', a:'كان مصعب من أنعم شباب مكة، فترك ذلك كله للإسلام. هاجر إلى الحبشة ثم عاد، فكان من أول من صبر على تضييق قريش.'},
      {t:'إلى المدينة معلّمًا', a:'بعثه النبي ﷺ إلى المدينة قبل الهجرة ليعلّم الناس القرآن، فكان أول سفير في الإسلام. أسلم على يديه سعد بن معاذ وأسيد بن حضير، ودخلت المدينة في الإسلام.'},
      {t:'يوم أُحد', a:'حمل راية المسلمين في غزوة أُحد، فلما اشتد القتال قاتل حتى قُتل، ولم يوجد ما يُكفَّن به إلا بردةٌ قصيرة. وكان عمره يوم قُتل في حدود الثلاثين.'}
    ]
  },
  {
    id:'salman', name:'سلمان الفارسي', role:'الباحث عن الحق', scene:'oasis',
    tag:'من فارس إلى المدينة، رحلة عمر كامل في البحث عن الدين الحق',
    full:"سلمان الفارسي، الباحث عن الحق. نشأ في بلاد فارس، وخرج يبحث عن الدين الحق فتنقّل بين الرهبان والأسفار حتى وصل إلى المدينة، فأسلم على يد النبي ﷺ بعد أن تحرّى علامات النبوة. أشار بحفر الخندق في غزوة الأحزاب، وكان من أعلم الصحابة، وروى عنه أهل العلم. عاش عمرًا طويلًا، وتوفي في المدائن.",
    hadiths:[{"t": "سلمان منا أهل البيت", "m": "قال النبي ﷺ: «سلمان منا أهل البيت»، رواه الحاكم والطبراني (وفي إسناده كلام)."}, {"t": "الخندق", "m": "روى البخاري ومسلم خبر حفر الخندق في غزوة الأحزاب، وكانت المشورة فيها لسلمان الفارسي."}],
    stories:[
      {t:'الرحلة الطويلة', a:'كان من بلاد فارس، خرج باحثًا عن دين الحق، فتنقّل بين الرهبان والأسفار حتى وصل إلى المدينة. ودلّه أحد الرهبان على أن زمان نبيٍّ قد اقترب، وعلاماتٍ في نبوّته.'},
      {t:'علامات النبوة', a:'لما وصل المدينة جعل يتحرّى الصدقات والهدايا في النبي ﷺ، فوجد فيه ما وصفه له الراهب، فآمن به. واشتُري من سيده بعقدٍ من المال والغرس، فأعانه النبي ﷺ وأصحابه حتى عتق.'},
      {t:'خندق المدينة', a:'في غزوة الأحزاب أشار سلمان بحفر خندق حول المدينة، وهي خطة عرفها في بلاد فارس. أخذ النبي ﷺ برأيه، فحُفر الخندق، وكان سببًا في ردّ الأحزاب.'}
    ]
  }
];

/* ---------- أدوات ---------- */
var AR='٠١٢٣٤٥٦٧٨٩';
function ar(n){return String(n).replace(/\d/g,function(d){return AR[d];});}
function el(id){return document.getElementById(id);}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var curAudio=null, curBtn=null;

function stopAudio(){
  if(curAudio){try{curAudio.pause();}catch(e){}curAudio=null;}
  if(curBtn){curBtn.textContent='▶ اسمع الحكاية';curBtn.classList.remove('playing');curBtn=null;}
}

function playStory(person, idx, btn){
  var p=PEOPLE.find(function(x){return x.id===person;});
  if(!p)return;
  var st=p.stories[idx];
  if(!st)return;
  var file='audio/sahaba/'+p.id+'-'+(idx+1)+'.mp3';
  var wasSame=(curBtn===btn);
  stopAudio();
  if(wasSame)return;
  var a=new Audio(file);
  curAudio=a;curBtn=btn;
  btn.textContent='⏸ إيقاف';
  btn.classList.add('playing');
  a.onended=stopAudio;
  a.onerror=function(){
    stopAudio();
    var w=el('sahWarn');
    if(w)w.textContent='الصوت لسه بيتجهّز — الملف الصوتي للحكاية دي هيبقى متاح في التحديث الجاي.';
  };
  a.play().catch(function(){stopAudio();});
}

function playFull(person, btn){
  var p=PEOPLE.find(function(x){return x.id===person;});
  if(!p)return;
  var wasSame=(curBtn===btn);
  stopAudio();
  if(wasSame)return;
  var a=new Audio('audio/sahaba/'+p.id+'-full.mp3');
  curAudio=a;curBtn=btn;
  btn.textContent='⏸ إيقاف';
  btn.classList.add('playing');
  a.onended=stopAudio;
  a.onerror=function(){
    stopAudio();
    var w=el('sahWarn');
    if(w)w.textContent='ملف صوت القصة الكاملة لسه بيتجهّز — هيتضاف في التحديث الجاي.';
  };
  a.play().catch(function(){stopAudio();});
}

/* ---------- عرض القائمة ---------- */
function renderList(){
  var box=el('sahList');
  if(!box)return;
  box.innerHTML='';
  PEOPLE.forEach(function(p){
    var card=document.createElement('article');
    card.className='sah-card';
    card.innerHTML='<div class="sah-scene">'
      +'<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+SCENES[p.scene]+'</svg>'
      +'<div class="sah-scene-ov"></div>'
      +'<div class="sah-scene-txt"><div class="sah-role">'+esc(p.role)+'</div>'
      +'<h3 class="sah-name">'+esc(p.name)+'</h3>'
      +'<p class="sah-tag">'+esc(p.tag)+'</p>'
      +'<div class="sah-badges"><span class="sah-badge">القصص '+ar(p.stories.length)+'</span>'
      +'<span class="sah-badge ghost">بدون صوت بعد</span></div></div></div>'
      +'<button class="sah-play">▶ اسمع الحكاية</button>';
    card.querySelector('.sah-play').onclick=function(){
      var open=el('sahDetail');
      openPerson(p.id);
    };
    box.appendChild(card);
  });
}

/* ---------- تفاصيل الشخص ---------- */
function openPerson(id){
  var p=PEOPLE.find(function(x){return x.id===id;});
  if(!p)return;
  stopAudio();
  var list=el('sahListWrap'), det=el('sahDetail');
  if(list)list.style.display='none';
  if(det){
    det.style.display='block';
    det.innerHTML='<div class="card sah-detail">'
      +'<button class="btn ghost" id="sahBack">‹ كل الصحابة</button>'
      +'<div class="sah-scene small"><svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+sceneSvg(p.scene)+'</svg><div class="sah-scene-ov"></div>'
      +'<div class="sah-scene-txt"><div class="sah-role">'+esc(p.role)+'</div><h3 class="sah-name">'+esc(p.name)+'</h3><p class="sah-tag">'+esc(p.tag)+'</p></div></div>'
      +'<div class="sah-full"><h4>القصة كاملة</h4><p>'+esc(p.full||'')+'</p>'
      +'<button class="sah-play" id="sahFullPlay">▶ اسمع القصة كاملة</button></div>'
      +'<div class="sah-hadiths"><h4>أحاديث رواها</h4>'
      + (p.hadiths||[]).map(function(h){return '<div class="sah-had"><b>'+esc(h.t)+'</b><p>'+esc(h.m)+'</p></div>';}).join('')
      +'</div>'
      +'<div class="sah-stories"><h4>حكايات من حياته</h4></div>'
      +'<p class="sah-warn" id="sahWarn"></p>'
      +'</div>';
    var wrap=det.querySelector('.sah-stories');
    p.stories.forEach(function(st,i){
      var row=document.createElement('div');
      row.className='sah-story';
      row.innerHTML='<div class="sah-story-n">'+ar(i+1)+'</div><div class="sah-story-b"><h4>'+esc(st.t)+'</h4><p>'+esc(st.a)+'</p>'
        +'<button class="sah-play small" data-i="'+i+'">▶ اسمع الحكاية</button></div>';
      wrap.appendChild(row);
      row.querySelector('.sah-play').onclick=function(){playStory(p.id,i,this);};
    });
    det.querySelector('#sahFullPlay').onclick=function(){playFull(p.id,this);};
    det.querySelector('#sahBack').onclick=function(){
      stopAudio();
      det.style.display='none';
      if(list)list.style.display='block';
    };
    det.scrollIntoView({behavior:'smooth',block:'start'});
  }
}

window.renderSahaba=function(){
  renderList();
  var det=el('sahDetail');
  if(det){det.style.display='none';det.innerHTML='';}
  var lw=el('sahListWrap');
  if(lw)lw.style.display='block';
};
window.SAHABA={people:PEOPLE,open:openPerson};
})();
