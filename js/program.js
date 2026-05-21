/* program.js — program.html 전용 JavaScript */
/* 카테고리 탭 필터, 추천 미션 Swiper */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. 카테고리 탭 필터 ---------- */
  const tabBtns = document.querySelectorAll('.tab-btn');      /* 탭 버튼들 */
  const missionCards = document.querySelectorAll('.program-card'); /* 두 그리드 모든 카드 포함 */

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active')); /* 모든 탭 비활성 */
      btn.classList.add('active');                          /* 클릭 탭 활성 */
      const filter = btn.dataset.filter;                    /* 필터 카테고리 값 */

      missionCards.forEach(card => {
        /* 전체 탭이거나 카드 카테고리와 일치하면 표시, 아니면 숨김 */
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none'; /* '' = 원래 display 값으로 복원 */
      });
    });
  });

  /* ---------- 2. 추천 미션 Swiper ---------- */
  if (typeof Swiper !== 'undefined' && document.querySelector('.mission-swiper')) {
    new Swiper('.mission-swiper', {
      slidesPerView: 1,    // 한 번에 1개 표시
      spaceBetween: 0,     // 간격 없음 (풀 너비 슬라이드)
      loop: true,          // 무한 반복
      navigation: { nextEl: '.mission-next', prevEl: '.mission-prev' }, // 이전·다음 버튼
    });
  }

});