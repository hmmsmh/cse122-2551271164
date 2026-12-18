/* Bài 27 - Danh lam thắng cảnh với Card, Dialog & Accordion (Bootstrap 6) */

// Cả 3 nút "Chi tiết" mở chung một hộp thoại #md. Ngay trước khi hộp thoại hiện ra,
// Bootstrap phát sự kiện show.bs.dialog; event.relatedTarget chính là nút vừa được bấm.
const dialog = document.getElementById('md');
const title = document.getElementById('mdTitle');
const body = document.getElementById('mdBody');

if (dialog && title && body) {
    dialog.addEventListener('show.bs.dialog', (event) => {
        const button = event.relatedTarget;

        // Hộp thoại được mở bằng cách khác (không qua nút "Chi tiết") thì giữ nguyên nội dung cũ
        if (!button) return;

        // textContent chỉ ghi chữ thuần, không diễn giải nội dung thành mã HTML
        title.textContent = button.dataset.title ?? '';
        body.textContent = button.dataset.info ?? '';
    });
}
