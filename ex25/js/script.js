/* Bài 25 - Trang du lịch với Navbar & Grid (Bootstrap 6) */

const menu = document.getElementById('menu');
const closeButton = menu?.querySelector('[data-bs-dismiss="drawer"]');
const links = menu ? [...menu.querySelectorAll('.nav-link')] : [];     // trang thiếu menu thì danh sách rỗng

// Đánh dấu mục menu đang xem: lớp .active cho mắt nhìn, aria-current cho trình đọc màn hình
function markCurrent(current) {
    for (const link of links) {
        const isCurrent = link === current;
        link.classList.toggle('active', isCurrent);

        if (isCurrent) {
            // "Điểm đến", "Liên hệ" là một vị trí trong trang; "Trang chủ" là cả trang
            link.setAttribute('aria-current', link.hash ? 'location' : 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    }
}

if (menu && closeButton) {
    // Một trình nghe trên cả menu xử lý mọi lần bấm vào các mục bên trong
    menu.addEventListener('click', (event) => {
        const link = event.target.closest('.nav-link');
        if (!link) return;

        markCurrent(link);

        // Trên màn hình hẹp menu là một drawer: chọn xong thì đóng lại để thấy nội dung.
        // menu.open chỉ đúng khi drawer đang mở; nhờ chính nút đóng của Bootstrap để giữ hiệu ứng trượt
        if (menu.open) {
            closeButton.click();
        }
    });

    // Mở trang bằng địa chỉ có sẵn #destinations hoặc #contact: đánh dấu đúng mục đó
    const opened = links.find((link) => link.hash && link.hash === location.hash);
    if (opened) markCurrent(opened);
}
