/* Bài 22 - Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS */
'use strict';

const STORAGE_KEY = 'ex22-theme';      // tên ô nhớ trong localStorage
const toggle = document.querySelector('.cong-gat');
const note = document.querySelector('.note');

// Đọc lựa chọn đã lưu. Trình duyệt chặn localStorage (chế độ riêng tư...) thì coi như chưa lưu gì
function readSavedTheme() {
    try {
        return localStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
}

// Đặt chế độ: thêm class "toi" cho <body> khi isDark là true, bỏ đi khi là false
function setTheme(isDark) {
    document.body.classList.toggle('toi', isDark);

    // Báo trạng thái và hành động sắp tới của nút gạt cho trình đọc màn hình
    toggle.setAttribute('aria-checked', String(isDark));
    toggle.setAttribute('aria-label', isDark ? 'Tắt chế độ tối' : 'Bật chế độ tối');

    // Đổi dòng ghi chú cuối trang
    note.textContent = isDark
        ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
        : 'Đây là giao diện ở chế độ SÁNG (mặc định).';

    // Ghi nhớ lựa chọn cho lần mở trang sau; không ghi được thì bỏ qua, trang vẫn chạy
    try {
        localStorage.setItem(STORAGE_KEY, isDark ? 'toi' : 'sang');
    } catch {
        /* localStorage bị chặn */
    }
}

// Chỉ chạy khi trang có đủ nút gạt và dòng ghi chú
if (toggle && note) {
    // Bấm nút gạt: đảo chế độ đang dùng
    toggle.addEventListener('click', () => {
        setTheme(!document.body.classList.contains('toi'));
    });

    // Mở trang: mặc định là chế độ Sáng theo đề; chỉ mở Tối khi lần trước người dùng đã chọn Tối
    setTheme(readSavedTheme() === 'toi');
}
