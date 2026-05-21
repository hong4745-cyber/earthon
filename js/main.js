/* =============================================
   main.js — 전역 공유 JavaScript
   (모든 페이지에서 공통 사용: 헤더·햄버거·AOS 초기화)
   ============================================= */

   document.addEventListener('DOMContentLoaded', () => {

    /* ---------- 1. 헤더 스크롤 효과 ---------- */
    const header = document.querySelector('.site-header'); // 헤더 요소 선택
    if (header) {
      window.addEventListener('scroll', () => {
        /* 스크롤이 50px 이상 내려가면 .scrolled 클래스 추가 → 배경 불투명 처리 */
        header.classList.toggle('scrolled', window.scrollY > 50);
      });
    }
  
    /* ---------- 2. 햄버거 메뉴 토글 ---------- */
    const hamburger = document.querySelector('.hamburger'); // 햄버거 버튼
    const mobileNav = document.querySelector('.mobile-nav'); // 모바일 메뉴
  
    if (hamburger && mobileNav) {
      hamburger.addEventListener('click', () => {
        /* 클릭 시 .active 클래스 토글 → 햄버거 X 변환 + 메뉴 표시 */
        hamburger.classList.toggle('active');
        mobileNav.classList.toggle('open');
      });
  
      /* 모바일 메뉴 링크 클릭 시 메뉴 닫기 */
      mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          hamburger.classList.remove('active');
          mobileNav.classList.remove('open');
        });
      });
    }
  
    /* ---------- 3. 현재 페이지 GNB 활성 표시 ---------- */
    const currentPath = window.location.pathname.split('/').pop() || 'index.html'; /* 현재 파일명 추출 */
    document.querySelectorAll('.gnb a, .mobile-nav a').forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPath) link.classList.add('active'); /* 현재 페이지 링크에 .active 추가 */
    });
  
    /* ---------- 4. GNB 클릭 시 active 클래스 전환 ---------- */
    const gnbLinks = document.querySelectorAll('.gnb a'); /* GNB 링크 전체 */
    gnbLinks.forEach(link => {
      link.addEventListener('click', () => {
        gnbLinks.forEach(l => l.classList.remove('active')); /* 모든 링크 .active 제거 */
        link.classList.add('active');                         /* 클릭한 링크만 .active 추가 */
      });
    });
  
    /* ---------- 4. AOS (Animate On Scroll) 초기화 ---------- */
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 700,       // 애니메이션 지속 시간 (ms)
        easing: 'ease-out-cubic', // 애니메이션 이징 함수
        once: true,          // 한 번만 실행 (재스크롤 시 재생 안 함)
        offset: 60,          // 뷰포트 하단에서 60px 위에 도달 시 트리거
      });
    }
  
  });