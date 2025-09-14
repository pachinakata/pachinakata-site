document.addEventListener('DOMContentLoaded', () => {
  // ===== 1) 上へ戻るボタン =====
  const toTopBtn = document.createElement('button');
  toTopBtn.id = 'toTop';
  toTopBtn.textContent = '↑';
  document.body.appendChild(toTopBtn);

  const toggleToTop = () => {
    // 150px以上スクロールしたら表示
    if (window.scrollY > 150) toTopBtn.style.display = 'block';
    else toTopBtn.style.display = 'none';
  };
  window.addEventListener('scroll', toggleToTop);
  toggleToTop();

  toTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===== 2) スクロールでふわっと表示（差し替え版） =====
document.addEventListener('DOMContentLoaded', () => {
  const targets = Array.from(document.querySelectorAll('.reveal'));

  const revealNow = () => {
    targets.forEach(el => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      // 画面下から10%入ったら表示（ゆるめに判定）
      if (rect.top < vh * 0.9) el.classList.add('show');
    });
  };

  // 初回＆スクロールのたびに判定
  revealNow();
  window.addEventListener('scroll', revealNow, { passive: true });
});

  // ===== 3) ハンバーガーメニュー =====
  // HTMLの onclick から呼べるようにグローバルへ
  window.toggleNav = function(){
    const ul = document.querySelector('nav ul');
    ul.classList.toggle('open');
  };
});
