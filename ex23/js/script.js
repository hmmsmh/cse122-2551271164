/* Bài 23 - Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom */
'use strict';

// Hiệu ứng phóng to của đề dùng :hover, mà bàn phím và màn hình cảm ứng thì không rê chuột được
const gallery = document.querySelector('.gallery');
const photos = gallery ? [...gallery.querySelectorAll('.o-anh')] : [];     // trang thiếu lưới ảnh thì danh sách rỗng

// Bàn phím: mỗi ô ảnh nhận được tiêu điểm bằng phím Tab, CSS phóng to ô đang được chọn.
// aria-label cho trình đọc màn hình biết đây là ô ảnh nào và vì sao dừng lại ở đó
photos.forEach((photo) => {
    const name = photo.querySelector('figcaption')?.textContent.trim();

    photo.tabIndex = 0;
    if (name) photo.setAttribute('aria-label', `Ảnh ${name}, phóng to khi được chọn`);
});

if (gallery) {
    // Ghi lại lần chạm gần nhất là chuột, ngón tay hay bút. Kiểm tra ở từng lần chạm chứ không phải
    // một lần lúc tải trang, nhờ vậy máy vừa có chuột vừa có màn hình cảm ứng vẫn chạy đúng
    let lastPointer = 'mouse';
    gallery.addEventListener('pointerdown', (event) => {
        lastPointer = event.pointerType;
    });

    // Chạm bằng ngón tay hoặc bút: ô đó phóng to, chạm lần nữa hoặc chạm ô khác thì thu về.
    // Bấm chuột thì bỏ qua, vì chuột đã có :hover
    gallery.addEventListener('click', (event) => {
        if (lastPointer === 'mouse') return;

        const tapped = event.target.closest('.o-anh');

        photos.forEach((photo) => {
            photo.classList.toggle('zoomed', photo === tapped && !photo.classList.contains('zoomed'));
        });
    });
}
