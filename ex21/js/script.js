/* Bài 21 - Bố cục 4 vùng với CSS Grid Areas */
'use strict';

// Menu dọc: ngoài phím Tab, có thể dùng mũi tên lên / xuống và Home / End để chuyển giữa 4 liên kết
const menu = document.querySelector('.menu');
const links = menu ? [...menu.querySelectorAll('a')] : [];     // trang thiếu menu thì danh sách rỗng

menu?.addEventListener('keydown', (event) => {
    const current = links.indexOf(document.activeElement);
    const targets = { ArrowDown: current + 1, ArrowUp: current - 1, Home: 0, End: links.length - 1 };

    if (current === -1 || !(event.key in targets)) {
        return;
    }

    event.preventDefault();     // không để trang cuộn theo phím mũi tên
    // Đi quá mục cuối thì vòng lên mục đầu và ngược lại
    links[(targets[event.key] + links.length) % links.length].focus();
});
