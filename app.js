import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

const translations = {
ps:{hospital:"میرویس حوزوي روغتون",navHome:"کورپاڼه",navAbout:"زموږ په اړه",navServices:"خدمات",navDepartments:"څانګې",navAchievements:"لاسته راوړنې",navNews:"خبرونه",navContact:"اړیکه",heroEyebrow:"د کندهار د عامې روغتیا خدمتونه",heroTitle:"روغتیا، پاملرنه او هیله",heroText:"میرویس حوزوي روغتون د ناروغانو د درملنې او روغتیايي خدمتونو د وړاندې کولو لپاره ستاسو ترڅنګ دی.",exploreServices:"زموږ خدمات وګورئ",contactUs:"اړیکه ونیسئ",emergency:"بیړني خدمات",care:"د ناروغ پاملرنه",careSub:"د ناروغ خوندیتوب او درناوی",service:"روغتیايي خدمتونه",serviceSub:"د بېلابېلو څانګو خدمتونه",emergencySub:"د بیړنیو ناروغانو خدمت",aboutEyebrow:"زموږ په اړه",aboutTitle:"د خلکو لپاره روغتیايي خدمتونه",aboutText:"میرویس حوزوي روغتون په کندهار کې د روغتیايي خدمتونو یو مهم مرکز دی. روغتون هڅه کوي چې ناروغانو ته د مسلکي کارکوونکو او اړینو طبي خدمتونو له لارې باکیفیته پاملرنه وړاندې کړي.",seeDepartments:"زموږ څانګې وګورئ →",whatWeDo:"زموږ خدمتونه",servicesTitle:"د ناروغانو لپاره روغتیايي خدمتونه",servicesIntro:"د روغتون د بېلابېلو څانګو له لارې روغتیايي خدمتونه وړاندې کېږي.",departmentsEyebrow:"طبي څانګې",departmentsTitle:"زموږ تخصصي څانګې",achievementsEyebrow:"پرمختګ او نوښت",achievementsTitle:"زموږ لاسته راوړنې",achievementsNote:"د روغتون د پرمختګونو او فعالیتونو تازه معلومات",newsEyebrow:"تازه معلومات",newsTitle:"خبرونه او اعلانونه",newsNote:"د روغتون وروستي خبرونه او خبرتیاوې",loading:"Loading...",contactEyebrow:"له موږ سره اړیکه",contactTitle:"موږ ستاسو د پوښتنو لپاره چمتو یو",contactText:"د روغتون د اړیکو معلومات او پته دلته درج کړئ.",addressLabel:"پته:",addressValue:"کندهار، افغانستان",phoneLabel:"ټیلیفون:",emailLabel:"برېښنالیک:",rights:"ټول حقونه خوندي دي.",adminLogin:"د مدیر ننوتل",readMore:"نور ولولئ",noNews:"تر اوسه کوم معلومات نه دي خپاره شوي.",noAchievements:"تر اوسه لاسته راوړنې نه دي خپرې شوې.",dateLabel:"نېټه"},
dr:{hospital:"شفاخانه حوزوی میرویس",navHome:"صفحه اصلی",navAbout:"درباره ما",navServices:"خدمات",navDepartments:"بخش‌ها",navAchievements:"دستاوردها",navNews:"اخبار",navContact:"تماس",heroEyebrow:"خدمات صحت عامه کندهار",heroTitle:"صحت، مراقبت و امید",heroText:"شفاخانه حوزوی میرویس برای تداوی بیماران و ارائه خدمات صحی در کنار شما است.",exploreServices:"مشاهده خدمات",contactUs:"تماس با ما",emergency:"خدمات عاجل",care:"مراقبت از بیمار",careSub:"مصونیت و احترام به بیمار",service:"خدمات صحی",serviceSub:"خدمات بخش‌های مختلف",emergencySub:"خدمات برای بیماران عاجل",aboutEyebrow:"درباره ما",aboutTitle:"خدمات صحی برای مردم",aboutText:"شفاخانه حوزوی میرویس یکی از مراکز مهم ارائه خدمات صحی در کندهار است. شفاخانه تلاش می‌کند از طریق کارمندان مسلکی و خدمات طبی ضروری، مراقبت باکیفیت به بیماران ارائه کند.",seeDepartments:"مشاهده بخش‌ها →",whatWeDo:"خدمات ما",servicesTitle:"خدمات صحی برای بیماران",servicesIntro:"خدمات صحی از طریق بخش‌های مختلف شفاخانه ارائه می‌گردد.",departmentsEyebrow:"بخش‌های طبی",departmentsTitle:"بخش‌های تخصصی ما",achievementsEyebrow:"پیشرفت و نوآوری",achievementsTitle:"دستاوردهای ما",achievementsNote:"تازه‌ترین معلومات درباره پیشرفت‌ها و فعالیت‌های شفاخانه",newsEyebrow:"تازه‌ها",newsTitle:"اخبار و اعلان‌ها",newsNote:"آخرین اخبار و اطلاعیه‌های شفاخانه",loading:"در حال بارگذاری...",contactEyebrow:"با ما در تماس شوید",contactTitle:"برای پاسخ‌گویی به پرسش‌های شما آماده‌ایم",contactText:"معلومات تماس و آدرس شفاخانه را در اینجا درج کنید.",addressLabel:"آدرس:",addressValue:"کندهار، افغانستان",phoneLabel:"تلفن:",emailLabel:"ایمیل:",rights:"تمام حقوق محفوظ است.",adminLogin:"ورود مدیر",readMore:"بیشتر بخوانید",noNews:"هنوز مطلبی نشر نشده است.",noAchievements:"هنوز دستاوردی نشر نشده است.",dateLabel:"تاریخ"},
en:{hospital:"Mirwais Regional Hospital",navHome:"Home",navAbout:"About",navServices:"Services",navDepartments:"Departments",navAchievements:"Achievements",navNews:"News",navContact:"Contact",heroEyebrow:"Kandahar Public Health Services",heroTitle:"Health, Care and Hope",heroText:"Mirwais Regional Hospital is here to provide treatment and essential healthcare services to our community.",exploreServices:"Explore Services",contactUs:"Contact Us",emergency:"Emergency Services",care:"Patient Care",careSub:"Patient safety and respect",service:"Healthcare Services",serviceSub:"Services across departments",emergencySub:"Care for emergency patients",aboutEyebrow:"ABOUT US",aboutTitle:"Healthcare services for our community",aboutText:"Mirwais Regional Hospital is an important healthcare center in Kandahar. The hospital strives to provide quality care through professional staff and essential medical services.",seeDepartments:"Explore our departments →",whatWeDo:"WHAT WE DO",servicesTitle:"Healthcare services for patients",servicesIntro:"Healthcare services are delivered through the hospital's different departments.",departmentsEyebrow:"MEDICAL DEPARTMENTS",departmentsTitle:"Our specialist departments",achievementsEyebrow:"PROGRESS & INNOVATION",achievementsTitle:"Our achievements",achievementsNote:"Updates on hospital improvements and activities",newsEyebrow:"LATEST UPDATES",newsTitle:"News and announcements",newsNote:"The latest hospital news and notices",loading:"Loading...",contactEyebrow:"GET IN TOUCH",contactTitle:"We are ready to hear from you",contactText:"Add the hospital's official contact information and address here.",addressLabel:"Address:",addressValue:"Kandahar, Afghanistan",phoneLabel:"Phone:",emailLabel:"Email:",rights:"All rights reserved.",adminLogin:"Administrator login",readMore:"Read more",noNews:"No news has been published yet.",noAchievements:"No achievements have been published yet.",dateLabel:"Date"}
};
const content = {
services:[
{icon:"✚",ps:["بیړنۍ درملنه","د بیړنیو ناروغانو ارزونه او لومړنۍ درملنه."],dr:["تداوی عاجل","ارزیابی و تداوی ابتدایی بیماران عاجل."],en:["Emergency Care","Assessment and initial treatment for emergency patients."]},
{icon:"♡",ps:["داخلې څانګې","د داخله ناروغانو معاینه او درملنه."],dr:["بخش‌های داخله","معاینه و تداوی بیماران داخله."],en:["Internal Medicine","Examination and treatment for medical patients."]},
{icon:"⚕",ps:["جراحي خدمات","د اړتیا له مخې جراحي ارزونه او عملیات."],dr:["خدمات جراحی","ارزیابی جراحی و عملیات در صورت نیاز."],en:["Surgical Services","Surgical assessment and operations when indicated."]},
{icon:"母",ps:["د مور او ماشوم روغتیا","د میندو او ماشومانو روغتیايي پاملرنه."],dr:["صحت مادر و کودک","مراقبت‌های صحی برای مادران و کودکان."],en:["Maternal & Child Health","Healthcare for mothers and children."]},
{icon:"⌕",ps:["تشخیصي خدمات","لابراتوار، رادیولوژي او نور تشخیصي خدمات."],dr:["خدمات تشخیصی","لابراتوار، رادیولوژی و سایر خدمات تشخیصی."],en:["Diagnostic Services","Laboratory, radiology and other diagnostic services."]},
{icon:"＋",ps:["درملتون","د روغتون د خدمتونو اړوند د درملو برابرول."],dr:["فارمسی","تهیه ادویه مرتبط با خدمات شفاخانه."],en:["Pharmacy","Medicine dispensing related to hospital services."]}
],
departments:[
{icon:"🚑",ps:"بیړنۍ څانګه",dr:"بخش عاجل",en:"Emergency"},
{icon:"⚕",ps:"جراحي څانګه",dr:"بخش جراحی",en:"Surgery"},
{icon:"👶",ps:"د ماشومانو څانګه",dr:"بخش اطفال",en:"Pediatrics"},
{icon:"🤰",ps:"نسایي ولادي څانګه",dr:"بخش نسایی ولادی",en:"Obstetrics & Gynecology"},
{icon:"🩺",ps:"داخله څانګه",dr:"بخش داخله",en:"Internal Medicine"},
{icon:"⌕",ps:"لابراتوار",dr:"لابراتوار",en:"Laboratory"},
{icon:"▣",ps:"رادیولوژي",dr:"رادیولوژی",en:"Radiology"},
{icon:"👂",ps:"غوږ، پوزه او ستوني",dr:"گوش، گلو و بینی",en:"ENT"},
{icon:"💊",ps:"درملتون",dr:"فارمسی",en:"Pharmacy"}
]};
let lang="ps", supabase=null;
const ready=SUPABASE_URL.startsWith("https://") && !SUPABASE_ANON_KEY.includes("YOUR_");
if(ready) supabase=createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
function applyLanguage(value){lang=value;document.documentElement.lang=value;document.documentElement.dir=value==="en"?"ltr":"rtl";document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(translations[value][k])el.textContent=translations[value][k]});renderStatic();loadPosts();}
function renderStatic(){
 document.getElementById("serviceGrid").innerHTML=content.services.map(x=>`<article class="service-card"><div class="service-icon">${x.icon}</div><h3>${x[lang][0]}</h3><p>${x[lang][1]}</p></article>`).join("");
 document.getElementById("departmentGrid").innerHTML=content.departments.map(x=>`<article class="department-card"><div class="service-icon">${x.icon}</div><div><h3>${x[lang]}</h3><p>${lang==="ps"?"د روغتون اړوند طبي خدمتونه":lang==="dr"?"خدمات طبی مرتبط شفاخانه":"Hospital medical services"}</p></div></article>`).join("");
}
function safe(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function pick(obj){return obj?.[lang]||obj?.en||obj?.ps||"";}
function postCard(p){const title=pick(p.title),body=pick(p.body),date=p.published_at?new Date(p.published_at).toLocaleDateString(lang==="en"?"en-US":lang==="dr"?"fa-AF":"ps-AF"):"";return `<article class="content-card"><div class="content-image">${p.image_url?`<img src="${safe(p.image_url)}" alt="">`:"✚"}</div><div class="content-body"><div class="content-meta">${safe(date)}</div><h3>${safe(title)}</h3><p>${safe(body).slice(0,190)}${body.length>190?"…":""}</p></div></article>`}
async function loadPosts(){
 const a=document.getElementById("achievementList"),n=document.getElementById("newsList");
 if(!supabase){a.innerHTML=`<div class="empty-state">${lang==="ps"?"د لاسته راوړنو او خبرونو د خپرولو لپاره د مدیر ډشبورډ او ډیټابېس تنظیم کړئ.":lang==="dr"?"برای نشر دستاوردها و اخبار، داشبورد مدیر و دیتابیس را تنظیم کنید.":"Connect Supabase to publish live news and achievements from the admin dashboard."}</div>`;n.innerHTML=a.innerHTML;return;}
 try{
  const [{data:ach,error:ae},{data:news,error:ne}]=await Promise.all([
   supabase.from("posts").select("*").eq("kind","achievement").eq("published",true).order("published_at",{ascending:false}).limit(6),
   supabase.from("posts").select("*").eq("kind","news").eq("published",true).order("published_at",{ascending:false}).limit(6)]);
  if(ae||ne)throw ae||ne;
  a.innerHTML=ach.length?ach.map(postCard).join():`<div class="empty-state">${translations[lang].noAchievements}</div>`;
  n.innerHTML=news.length?news.map(postCard).join():`<div class="empty-state">${translations[lang].noNews}</div>`;
 }catch(e){console.error(e);a.innerHTML=n.innerHTML=`<div class="empty-state">Unable to load updates. Please check the database configuration.</div>`;}
}
document.getElementById("language").addEventListener("change",e=>applyLanguage(e.target.value));
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
applyLanguage("ps");
