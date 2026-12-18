/* Bài 25 - Trang du lịch với Navbar & Grid (Bootstrap 6) */

// Trên màn hình hẹp, menu là một drawer. Bấm "Điểm đến" hoặc "Liên hệ" thì trang cuộn tới phần đó,
// nhưng drawer vẫn che màn hình. Đoạn mã này đóng drawer ngay sau khi người dùng chọn một mục.
const menu = document.getElementById('menu');
const closeButton = menu?.querySelector('[data-bs-dismiss="drawer"]');

if (menu && closeButton) {
    menu.addEventListener('click', (event) => {
        const link = event.target.closest('.nav-link');

        // menu.open chỉ đúng khi drawer đang mở; trên màn hình rộng menu nằm ngang nên bỏ qua
        if (link && menu.open) {
            closeButton.click();    // nhờ chính nút đóng của Bootstrap, giữ nguyên hiệu ứng trượt
        }
    });
}
