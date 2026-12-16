/* Bài 22 - Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS */
'use strict';

const toggle = document.querySelector('.cong-gat');
const note = document.querySelector('.ghi-chu');

// Đặt chế độ: thêm class "toi" cho <body> khi isDark là true, bỏ đi khi là false
function setTheme(isDark) {
    document.body.classList.toggle('toi', isDark);

    // Báo trạng thái bật / tắt cho trình đọc màn hình và đổi dòng ghi chú cuối trang
    toggle.setAttribute('aria-checked', isDark);
    note.textContent = `Đây là giao diện ở chế độ ${isDark ? 'TỐI' : 'SÁNG'} (đang bật).`;
}

// Bấm nút gạt: đảo chế độ đang dùng
toggle.addEventListener('click', () => {
    setTheme(!document.body.classList.contains('toi'));
});

// Mở trang: máy đang để giao diện tối thì bắt đầu ngay ở chế độ Tối
setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches);
