// عرض القسم
function show(id) {
  // إخفاء جميع الأقسام
  document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
  // إزالة التنشيط من جميع أزرار الملاحة
  document.querySelectorAll('nav button').forEach(btn => btn.classList.remove('active-btn'));

  // تفعيل القسم والزر المختار
  const section = document.getElementById(id);
  if (section) section.classList.add('active');

  const btn = Array.from(document.querySelectorAll('nav button')).find(b => b.getAttribute('onclick').includes(id));
  if (btn) btn.classList.add('active-btn');
}

// إضافة المحتوى التفاعلي مع أيقونات فخمة
document.getElementById('sections').innerHTML = `

<div id="about" class="section active">
  <h2>نبذة عني</h2>
  <div class="card"><i class="fa-solid fa-chalkboard-user" style="color: var(--primary-color); margin-left: 15px; font-size: 24px;"></i> معلمة لغة عربية للمراحل الابتدائية، الإعدادية، والصف الأول الثانوي.</div>
  <div class="card"><i class="fa-solid fa-briefcase" style="color: var(--primary-color); margin-left: 15px; font-size: 24px;"></i> خبرة 11 سنة في مجال التدريس، وسابقًا محررة في جريدة تعليمية.</div>
  <div class="card"><i class="fa-solid fa-lightbulb" style="color: var(--primary-color); margin-left: 15px; font-size: 24px;"></i> متخصصة في تبسيط اللغة العربية وتنمية مهارات الطلاب في القراءة والكتابة.</div>
  <div class="card"><i class="fa-solid fa-bullseye" style="color: var(--primary-color); margin-left: 15px; font-size: 24px;"></i> معروفة بدقة توقعاتها للامتحانات، حيث تعطي الامتحان بالحرف قبل دخوله.</div>
</div>

<div id="achievements" class="section">
  <h2>الإنجازات والشهرة</h2>
  <div class="card"><i class="fa-solid fa-users" style="color: var(--primary-color); margin-left: 15px; font-size: 24px;"></i> أكثر من 75 ألف متابع على فيسبوك.</div>
  <div class="card"><i class="fa-solid fa-crown" style="color: var(--primary-color); margin-left: 15px; font-size: 24px;"></i> ملكة التوقعات في مادة اللغة العربية بين الطلاب والمعلمين.</div>
  <div class="card"><i class="fa-solid fa-laptop-code" style="color: var(--primary-color); margin-left: 15px; font-size: 24px;"></i> إنشاء محتوى تعليمي شامل وفعال عبر الإنترنت.</div>
</div>

<div id="services" class="section">
  <h2>الخدمات التعليمية</h2>
  <div class="card"><i class="fa-solid fa-book" style="color: var(--primary-color); margin-left: 15px; font-size: 24px;"></i> شرح قواعد اللغة العربية بأسلوب مبسط وواضح.</div>
  <div class="card"><i class="fa-solid fa-quran" style="color: var(--primary-color); margin-left: 15px; font-size: 24px;"></i> تحفيظ ومراجعة القرآن الكريم مع الطلاب.</div>
  <div class="card"><i class="fa-solid fa-file-pen" style="color: var(--primary-color); margin-left: 15px; font-size: 24px;"></i> إعداد الطلاب للامتحانات وتوقع الأسئلة بدقة.</div>
  <div class="card"><i class="fa-solid fa-handshake-angle" style="color: var(--primary-color); margin-left: 15px; font-size: 24px;"></i> متابعة الطلاب بشكل شخصي لضمان استيعابهم للمادة.</div>
</div>

<div id="contact" class="section">
  <h2>التواصل</h2>
  <div style="text-align: center;">
    <p style="font-size: 22px; font-family: 'Amiri', serif; margin-bottom: 30px; color: var(--text-light); text-shadow: 0 2px 4px rgba(0,0,0,0.5);">يسعدني تواصلكم وانضمامكم لأسرة "ملكة العربي"</p>
    
    <div class="social-buttons-container">
      <a href="https://wa.me/201280905595" target="_blank" class="social-btn whatsapp-btn">
        <i class="fa-brands fa-whatsapp" style="font-size: 32px;"></i>
        <span>تواصل عبر واتساب (01280905595)</span>
      </a>
      
      <a href="https://www.facebook.com/SuheirAbdelHamid?mibextid=ZbWKwL" target="_blank" class="social-btn facebook-btn">
        <i class="fa-brands fa-facebook" style="font-size: 32px;"></i>
        <span>صفحة فيسبوك الرسمية</span>
      </a>
      
      <a href="https://www.tiktok.com/@missbasant0?_t=8a5YIbvMddt&_r=1" target="_blank" class="social-btn tiktok-btn">
        <i class="fa-brands fa-tiktok" style="font-size: 32px;"></i>
        <span>حساب تيك توك (TikTok)</span>
      </a>

      <a href="https://www.facebook.com/groups/156893051523053/?ref=share_group_link" target="_blank" class="social-btn group-btn">
        <i class="fa-solid fa-people-group" style="font-size: 32px;"></i>
        <span>جروب يلا نحب العربي</span>
      </a>
    </div>
  </div>
</div>
`;

// تفعيل القسم الأول (نبذة عني) عند التحميل
window.onload = function () {
  show('about');
};
