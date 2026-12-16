/* Bài 24 - Bảng giá dịch vụ 3 gói */
'use strict';

// Bấm nút của một gói: nút đó được đánh dấu đã chọn và dòng xác nhận dưới bảng giá ghi tên gói kèm giá
const plans = document.querySelector('.plans');
const buttons = [...plans.querySelectorAll('.btn')];
const status = document.getElementById('plan-status');

// Một trình lắng nghe chung cho cả 3 nút
plans.addEventListener('click', (event) => {
    const chosen = event.target.closest('.btn');

    if (!chosen) {
        return;
    }

    const plan = chosen.closest('.plan');
    const name = plan.querySelector('h2').textContent;
    const price = plan.querySelector('.price').textContent;

    buttons.forEach((button) => {
        button.setAttribute('aria-pressed', button === chosen);
    });
    status.textContent = `Bạn đã chọn gói ${name} (${price}).`;
    status.hidden = false;
});
