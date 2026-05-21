/* =============================================
   index.js — index.html 전용 JavaScript
   (카운터 애니메이션 · Swiper 후기 슬라이더)
   ============================================= */

   document.addEventListener('DOMContentLoaded', () => {

    /* =============================================
       ② 카운터 스트립 — IntersectionObserver 숫자 카운팅
       counter-num 요소가 뷰포트에 들어오는 순간 0 → target 으로 카운팅
       ============================================= */
    const counters = document.querySelectorAll('.counter-num'); /* 카운터 숫자 요소 모두 선택 */
  
    /* 개별 카운터 실행 함수 */
    function runCounter(el) {
      const target  = parseInt(el.getAttribute('data-target'), 10); /* data-target 속성 숫자 읽기 */
      const duration = 1800;                  /* 전체 카운팅 시간 ms */
      const start   = performance.now();      /* 시작 타임스탬프 */
  
      function ease(t) { return 1 - Math.pow(1 - t, 3); } /* easeOutCubic: 처음 빠르고 끝 천천히 */
  
      function step(now) {
        const elapsed  = now - start;                         /* 경과 시간 */
        const progress = Math.min(elapsed / duration, 1);     /* 0 ~ 1 클램프 */
        const value    = Math.round(ease(progress) * target); /* 이징 적용 현재 값 */
        el.textContent = value.toLocaleString();               /* 천단위 콤마 표시 */
        if (progress < 1) requestAnimationFrame(step);         /* 완료 전이면 다음 프레임 */
        else el.textContent = target.toLocaleString();         /* 완료 시 정확한 최종값 고정 */
      }
  
      requestAnimationFrame(step); /* 첫 프레임 시작 */
    }
  
    /* IntersectionObserver: 요소가 화면에 30% 이상 들어올 때 카운터 시작 */
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return; /* 뷰포트 밖이면 건너뜀 */
          runCounter(entry.target);           /* 카운터 실행 */
          observer.unobserve(entry.target);   /* 한 번만 실행, 이후 관찰 해제 */
        });
      }, { threshold: 0.3 }); /* 30% 보일 때 트리거 (0.5는 너무 늦게 발동될 수 있음) */
  
      counters.forEach((c) => {
        c.textContent = '0'; /* 초기값 0으로 세팅 */
        observer.observe(c); /* 관찰 등록 */
      });
    } else {
      /* IntersectionObserver 미지원 브라우저 폴백: 바로 최종값 표시 */
      counters.forEach((c) => {
        const t = parseInt(c.getAttribute('data-target'), 10);
        c.textContent = t.toLocaleString();
      });
    }
  
    /* =============================================
       ③ 교차 레이아웃 — 이미지↔텍스트 서로 마주보며 슬라이드인
       블록1: 이미지 왼쪽←, 텍스트 오른쪽→ (가운데서 만남)
       블록2(.reverse): 이미지 오른쪽→, 텍스트 왼쪽← (가운데서 만남)
       ============================================= */
    const crossBlocks = document.querySelectorAll('.cross-block'); /* 교차 레이아웃 블록 */
  
    const crossObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view'); /* .in-view → translateX(0) 제자리 이동 */
        crossObserver.unobserve(entry.target); /* 한 번만 실행 */
      });
    }, {
      threshold: 0,
      rootMargin: '0px 0px -100px 0px' /* 뷰포트 하단 100px 안에 들어올 때 트리거 */
    });
  
    crossBlocks.forEach((b) => crossObserver.observe(b)); /* 각 블록 관찰 등록 */
  
    /* =============================================
       ④ Swiper — 참여 후기 슬라이더
       PC 기준 3개, 모바일 1개
       ============================================= */
    if (typeof Swiper !== 'undefined') {
      const voicesSwiper = new Swiper('.voices-swiper', {
        slidesPerView: 1,      /* 기본(모바일) 1개 */
        spaceBetween: 24,      /* 슬라이드 간 간격 px */
        loop: true,            /* 무한 반복 */
        grabCursor: true,      /* 드래그 시 grab 커서 */
        pagination: {
          el: '.voices-pagination', /* 페이지네이션 컨테이너 */
          clickable: true,           /* 점 클릭 이동 */
          dynamicBullets: true,      /* 활성 점 동적 확대 */
        },
        navigation: {
          nextEl: '.voices-next', /* 다음 버튼 */
          prevEl: '.voices-prev', /* 이전 버튼 */
        },
        breakpoints: {
          640:  { slidesPerView: 1,   spaceBetween: 20 }, /* ~ 640px: 1개 */
          768:  { slidesPerView: 2,   spaceBetween: 24 }, /* ~ 768px: 2개 */
          1024: { slidesPerView: 3,   spaceBetween: 28 }, /* 1024px~: 3개 */
        },
      });
  
      /* 커스텀 버튼 — navigation 설정과 동일 요소라 이벤트 중복 방지 목적으로 비워둠 */
      /* Swiper의 navigation.nextEl/prevEl 이 이미 처리하므로 별도 이벤트 불필요 */
    }
  
  });