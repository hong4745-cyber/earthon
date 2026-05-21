/* =============================================
   about.js — about.html 전용 JavaScript
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* =============================================
     ③ 타임라인 인터랙션
     스크롤 내려갈수록 항목이 하나씩 옆에서 등장
     - 홀수(왼쪽 항목): 왼쪽에서 슬라이드인 (-60px → 0)
     - 짝수(오른쪽 항목): 오른쪽에서 슬라이드인 (+60px → 0)
     ============================================= */
  const tlItems = document.querySelectorAll('.tl-item'); /* 타임라인 항목 전체 */

  tlItems.forEach((item, i) => {
    /* 짝수 인덱스(0,2,4) = 왼쪽 항목 → 왼쪽에서 등장 */
    /* 홀수 인덱스(1,3,5) = 오른쪽 항목 → 오른쪽에서 등장 */
    item.style.setProperty('--tl-x', i % 2 === 0 ? '-60px' : '60px');
  });

  /* 뷰포트 하단 기준 -10% 지점에서 트리거 (미리 준비) */
  const tlObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('tl-visible'); /* 진입 시 제자리로 이동 */
      tlObserver.unobserve(entry.target);        /* 한 번만 실행 */
    });
  }, {
    threshold: 0,                 /* 1px이라도 보이면 트리거 */
    rootMargin: '0px 0px -80px 0px' /* 뷰포트 하단 80px 여유 → 항목이 화면에 들어올 때 등장 */
  });

  tlItems.forEach((item) => tlObserver.observe(item));

  /* =============================================
     ④ 가치 카드 — 아래에서 위로 순차 등장
     ============================================= */
  const valueCards = document.querySelectorAll('.value-card');

  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('card-visible');
      cardObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  valueCards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.12}s`; /* 0.12s 간격 순차 등장 */
    cardObserver.observe(card);
  });

});
