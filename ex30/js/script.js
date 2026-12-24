/* Bài 30 - Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6) */
'use strict';

// Bấm một mục trong thanh bên: trang cuộn tới khối tương ứng và mục đó được tô sáng.
const sidebar = document.querySelector('.sidebar');
const links = sidebar ? [...sidebar.querySelectorAll('.nav-link')] : [];   // trang thiếu thanh bên thì danh sách rỗng

// Lớp của mục đang chọn và lớp của mục thường, đúng như đề quy định
const ACTIVE = ['active', 'bg-primary', 'rounded'];
const MUTED = 'fg-opacity-50';

function markCurrent(current) {
    for (const link of links) {
        const isCurrent = link === current;

        for (const name of ACTIVE) link.classList.toggle(name, isCurrent);
        link.classList.toggle(MUTED, !isCurrent);

        if (isCurrent) {
            // Mục có #... là một vị trí trong trang; "Tổng quan" là cả trang
            link.setAttribute('aria-current', link.hash ? 'location' : 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    }
}

if (sidebar) {
    // Một trình nghe trên cả thanh bên xử lý mọi lần bấm vào các mục
    sidebar.addEventListener('click', (event) => {
        // Ctrl / Cmd / Shift + bấm mở tab hoặc cửa sổ mới, trang này không đổi vị trí nên không tô mục khác
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;

        const link = event.target.closest('.nav-link');
        if (link) markCurrent(link);
    });

    // Tô sáng mục khớp với #stats, #assignments hoặc #progress trên địa chỉ; không có # thì là "Tổng quan"
    const markFromAddress = () => {
        const target = links.find((link) => link.hash === location.hash);
        if (target) markCurrent(target);
    };

    // Lúc mở trang, và khi dùng nút Back / Forward của trình duyệt
    markFromAddress();
    window.addEventListener('hashchange', markFromAddress);
}

// Thanh tiến độ của 4 thẻ chỉ số: trình đọc màn hình đọc cả con số trên thẻ chứ không chỉ phần trăm,
// ví dụ "Điểm TB: 7.8 (78%)" thay vì "78%"
for (const bar of document.querySelectorAll('#stats [role="progressbar"]')) {
    const value = bar.parentElement.querySelector('h3')?.textContent.trim();
    if (value) bar.setAttribute('aria-valuetext', `${value} (${bar.getAttribute('aria-valuenow')}%)`);
}
