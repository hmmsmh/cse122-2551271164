/* Bài 20 - Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter */
'use strict';

const image = document.querySelector('.khung-anh img');
const toolbar = document.querySelector('.thanh-nut');

// Một trình lắng nghe chung cho cả thanh điều khiển: bấm nút nào thì ảnh nhận hiệu ứng của nút đó
toolbar.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) {
        return;                                     // bấm vào khoảng trống giữa các nút
    }

    // Tắt nút đang sáng, bật nút vừa bấm
    const current = toolbar.querySelector('.active');
    current.classList.remove('active');
    current.setAttribute('aria-pressed', 'false');
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');

    // Mỗi hiệu ứng là một lớp CSS (gray, xray, invert, ...) lấy từ thuộc tính data-effect của nút
    image.className = button.dataset.effect;
});
