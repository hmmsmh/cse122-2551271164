/* Bài 28 - Trình chiếu ảnh Carousel & Tabs (Bootstrap 6) */

// Cùng địa chỉ với thẻ <script> trong trang nên trình duyệt dùng lại đúng một bản Bootstrap
import { Tab } from 'https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js';

const tabs = [...document.querySelectorAll('[data-bs-toggle="tab"]')];

// Địa chỉ có sẵn #t1, #t2 hoặc #t3 (ví dụ gửi link "ex28/#t3"): mở đúng tab đó
function openFromHash() {
    const tab = tabs.find((button) => button.dataset.bsTarget === location.hash);
    if (tab) Tab.getOrCreateInstance(tab).show();
}

// Đổi tab: ghi #t… lên thanh địa chỉ để chép link là mở lại đúng tab.
// replaceState không thêm mục vào lịch sử và không làm trang cuộn.
for (const tab of tabs) {
    tab.addEventListener('shown.bs.tab', () => {
        history.replaceState(null, '', tab.dataset.bsTarget);
    });
}

openFromHash();
window.addEventListener('hashchange', openFromHash);
