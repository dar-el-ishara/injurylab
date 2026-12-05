/* data25.js — شاشة التعريف بأول فتح. النص كله في الثابت APP_INTRO لتغييره من مكان واحد. */
const APP_INTRO = {
  t: "مختبر الإصابات الرياضية والتأهيل",
  p: "مرجع تعليمي عربي للاعب والمدرب: تفهم الإصابة، وتقيّمها باختبارات، وتبني تأهيلًا بمعايير، وتعرف متى يرجع اللاعب بأمان. تعليمي فقط، وليس تشخيصًا ولا بديلًا عن الطبيب.",
  b: [
    "مكتبة إصابات: ١٢ إصابة بالتشريح وآلية الحدوث وعلامات الخطر ومعايير الرجوع.",
    "معمل التقييم والتأهيل: اختبارات وظيفية ومراحل تُبنى بالمعايير لا بالمواعيد.",
    "وقاية وبرامج: برامج إحماء ووقاية، وحالات من الملعب، ومصادر موثّقة لكل معلومة."
  ],
  cta: "ابدأ"
};
function showIntro(){
  if(document.getElementById('intro'))return;
  var a = (typeof APP_INTRO!=='undefined')?APP_INTRO:null;
  if(!a)return;
  var d=document.createElement('div');
  d.id='intro'; d.className='intro';
  d.innerHTML='<div class="icard"><h1>'+a.t+'</h1><p>'+a.p+'</p><ul>'+a.b.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul><button class="btn" id="introgo">'+a.cta+'</button></div>';
  document.body.appendChild(d);
  document.getElementById('introgo').onclick=function(){
    try{localStorage.setItem('sirl_intro_seen','1');}catch(e){}
    d.parentNode.removeChild(d);
  };
}
