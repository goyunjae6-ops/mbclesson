/**
 * UI Interaction Script
 */
document.addEventListener('DOMContentLoaded', function() {
    const actionButtons = document.querySelectorAll('.btn-action');

    // 모든 액션 버튼에 클릭 이벤트 리스너 추가
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const actionNumber = this.getAttribute('data-action');
            const actionText = this.innerText;

            console.log(`[Event] ${actionText} clicked.`);
            
            // 클릭 시 사용자 피드백 (예시: 알림창)
            handleAction(actionNumber, actionText);
        });
    });

    /**
     * 액션 처리 함수
     * @param {string} id 
     * @param {string} text 
     */
    function handleAction(id, text) {
        // 실제 운영 환경에서는 이곳에서 각 버튼에 맞는 기능을 분기 처리합니다.
        alert(`${text}를 선택하셨습니다.`);
        
        // 예: Action 1 클릭 시 특정 페이지 이동 등
        if(id === "1") {
            // window.location.href = 'action1_detail.html';
        }
    }
});
