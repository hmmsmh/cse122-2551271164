/* Bài 19 - Trang địa danh "Mũi Né - Huyền bí và quyến rũ" */
'use strict';

// Xem ảnh lớn: bấm vào ảnh thì ảnh giãn ra hết chiều ngang trang ở đúng kích thước gốc, bấm lần nữa thì thu về cột 300px
const zoomButton = document.querySelector('.zoom');
const figure = zoomButton.closest('figure');

// Ảnh nằm trong thẻ <button> nên phím Enter và phím cách cũng kích hoạt được sự kiện click
zoomButton.addEventListener('click', () => {
    const isLarge = figure.classList.toggle('enlarged');

    zoomButton.setAttribute('aria-pressed', isLarge);
});
