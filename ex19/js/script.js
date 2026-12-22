/* Bài 19 - Trang địa danh "Mũi Né - Huyền bí và quyến rũ" */
'use strict';

// Xem ảnh lớn: bấm vào ảnh thì ảnh giãn ra hết chiều ngang trang ở đúng kích thước gốc, bấm lần nữa thì thu về cột 300px
const zoomButton = document.querySelector('.zoom');
const figure = zoomButton?.closest('figure');
const zoomStatus = document.querySelector('[role="status"]');

// Chỉ gắn sự kiện khi trang có đủ nút và khung ảnh.
// Ảnh nằm trong thẻ <button> nên phím Enter và phím cách cũng kích hoạt được sự kiện click
if (zoomButton && figure) {
    zoomButton.addEventListener('click', () => {
        const isLarge = figure.classList.toggle('enlarged');

        zoomButton.setAttribute('aria-pressed', String(isLarge));

        // Báo kết quả cho trình đọc màn hình
        if (zoomStatus) {
            zoomStatus.textContent = isLarge ? 'Ảnh đang phóng to.' : 'Ảnh đã thu nhỏ.';
        }
    });
}
