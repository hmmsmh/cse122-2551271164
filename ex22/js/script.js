/* Bài 22 - Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS */
'use strict';

const toggle = document.querySelector('.cong-gat');
const note = document.querySelector('.ghi-chu');

// Bấm nút gạt: thêm class "toi" cho <body> nếu chưa có, bỏ đi nếu đang có
toggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('toi');   // true khi vừa chuyển sang chế độ Tối

    // Báo trạng thái bật / tắt cho trình đọc màn hình và đổi dòng ghi chú cuối trang
    toggle.setAttribute('aria-checked', isDark);
    note.textContent = `Đây là giao diện ở chế độ ${isDark ? 'TỐI' : 'SÁNG'} (đang bật).`;
});
