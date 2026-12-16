/* Bài 23 - Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom */
'use strict';

// Hiệu ứng phóng to của đề dùng :hover, mà bàn phím và màn hình cảm ứng thì không rê chuột được
const gallery = document.querySelector('.gallery');
const photos = [...gallery.querySelectorAll('.photo')];

// Bàn phím: mỗi ô ảnh nhận được tiêu điểm bằng phím Tab, CSS phóng to ô đang được chọn
photos.forEach((photo) => {
    photo.tabIndex = 0;
});

// Màn hình cảm ứng: chạm vào ô nào thì ô đó phóng to, chạm lần nữa hoặc chạm ô khác thì thu về
if (window.matchMedia('(hover: none)').matches) {
    gallery.addEventListener('click', (event) => {
        const tapped = event.target.closest('.photo');

        photos.forEach((photo) => {
            photo.classList.toggle('zoomed', photo === tapped && !photo.classList.contains('zoomed'));
        });
    });
}
