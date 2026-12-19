/* Bài 20 - Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter */
'use strict';

const image = document.querySelector('.khung-anh img');
const toolbar = document.querySelector('.thanh-nut');

// Một trình lắng nghe chung: bấm nút nào thì nút đó sáng lên và ảnh nhận hiệu ứng của nút đó
toolbar?.addEventListener('click', (event) => {
    const button = event.target.closest('button');

    // Bấm vào khoảng trống giữa các nút, hoặc trang thiếu ảnh: không làm gì
    if (!button || !image) {
        return;
    }

    // Nút đang sáng (nếu có) trở về trạng thái thường
    const current = toolbar.querySelector('.active');
    if (current) {
        current.classList.remove('active');
        current.setAttribute('aria-pressed', 'false');
    }
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');

    // Mỗi hiệu ứng là một lớp CSS (gray, xray, ...) lấy từ thuộc tính data-effect của nút
    image.className = button.dataset.effect;
});
