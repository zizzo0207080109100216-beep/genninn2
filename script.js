document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const currentNumDisplay = document.getElementById('current-num');
    const container = document.getElementById('slider-container');
    let currentIndex = 0;

    function updateSlides() {
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentIndex);
        });
        currentNumDisplay.textContent = currentIndex + 1;
    }

    // タップ操作（左半分で戻る、右半分で進む）
    container.addEventListener('click', (e) => {
        const width = window.innerWidth;
        if (e.clientX > width / 2) {
            if (currentIndex < slides.length - 1) currentIndex++;
        } else {
            if (currentIndex > 0) currentIndex--;
        }
        updateSlides();
    });

    // スワイプ操作（スマホ用）
    let touchStartX = 0;
    container.addEventListener('touchstart', e => touchStartX = e.changedTouches[0].screenX);
    container.addEventListener('touchend', e => {
        let touchEndX = e.changedTouches[0].screenX;
        if (touchStartX - touchEndX > 50) { // 左スワイプ
            if (currentIndex < slides.length - 1) currentIndex++;
        } else if (touchEndX - touchStartX > 50) { // 右スワイプ
            if (currentIndex > 0) currentIndex--;
        }
        updateSlides();
    });

    updateSlides();
});