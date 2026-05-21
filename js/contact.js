/* =============================================
   contact.js — contact.html 전용 JavaScript
   ============================================= */

   document.addEventListener('DOMContentLoaded', () => {

    // 1. FAQ 아코디언 (다른 항목 닫고 현재 항목 토글)
    const faqItems = document.querySelectorAll('.faq-item');
  
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
  
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
  
        // 다른 모든 항목 닫기
        faqItems.forEach(i => i.classList.remove('active'));
  
        // 현재 클릭한 항목이 닫혀있었다면 열기
        if (!isActive) {
          item.classList.add('active');
        }
      });
    });
  
    // 2. 신청 폼 유효성 검사 및 폼 제출
    const form = document.querySelector('.challenge-form');
  
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault(); // 기본 새로고침 방지
  
        // 체크박스 (개인정보 동의) 미체크 시 경고 알림창
        const privacyCheck = form.querySelector('.privacy-checkbox');
        if (privacyCheck && !privacyCheck.checked) {
          alert('개인정보 수집 및 이용에 동의해 주세요.');
          return;
        }
  
        // 제출 버튼 성공 메시지 상태로 변경
        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML; // 기존 텍스트 저장
        
        submitBtn.textContent = '✓ 신청이 완료되었습니다!';
        submitBtn.style.background = '#3D8A3D'; // 성공 느낌의 밝은 초록색
        submitBtn.disabled = true; // 중복 제출 방지
  
        // 3초 후 폼 내용 및 버튼 초기화
        setTimeout(() => {
          form.reset();
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = '';
          submitBtn.disabled = false;
        }, 3000);
      });
    }
  
  });