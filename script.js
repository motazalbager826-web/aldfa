// تاريخ اليوم في التوب بار
(function showDate(){
  const dayNames = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  const now = new Date();
  const d = dayNames[now.getDay()] + "، " + now.toLocaleDateString('ar-EG');
  document.getElementById('today').textContent = d;
})();

// NAV active عند التمرير
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if(window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if(link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
});

// NEWS carousel scrolling بسيط (prev / next)
const track = document.querySelector('.news-carousel .track');
const prev = document.querySelector('.news-carousel .prev');
const next = document.querySelector('.news-carousel .next');

if(track){
  const cardWidth = () => track.querySelector('.news-item').getBoundingClientRect().width + 12;
  let pos = 0;
  prev.addEventListener('click', ()=> {
    pos = Math.max(pos - cardWidth(), 0);
    track.scrollTo({left: pos, behavior:'smooth'});
  });
  next.addEventListener('click', ()=> {
    pos = Math.min(pos + cardWidth(), track.scrollWidth - track.clientWidth);
    track.scrollTo({left: pos, behavior:'smooth'});
  });

  // auto scroll every 5s
  setInterval(()=> {
    pos = (pos + cardWidth()) % (track.scrollWidth - track.clientWidth + cardWidth());
    track.scrollTo({left: pos, behavior:'smooth'});
  },5000);
}

// إرسال نموذج تواصل (مع رسالة نجاح محلية)
// (يمكنك لاحقًا ربطه بـ EmailJS أو send.php)
const clubForm = document.getElementById('clubContactForm');
if(clubForm){
  clubForm.addEventListener('submit', function(e){
    e.preventDefault();
    document.getElementById('responseMessage').textContent = "تم إرسال الطلب. سنوافيكم بالرد عبر البريد الإلكتروني أو الواتساب.";
    clubForm.reset();
  });
}
