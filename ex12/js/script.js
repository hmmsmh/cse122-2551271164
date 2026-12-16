/* Bài 12 - Ứng dụng In lịch tờ theo Ngày - Tháng - Năm */
'use strict';

// ===== Lấy các phần tử cần dùng trên trang =====
const form = document.getElementById('form-lich');
const dayInput = document.getElementById('day');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');
const errorLine = document.getElementById('date-error');

const calendar = document.getElementById('ket-qua');
const yearLine = calendar.querySelector('.nam');
const monthLine = calendar.querySelector('.thang');
const dayLine = calendar.querySelector('.ngay');
const weekdayLine = calendar.querySelector('.thu');

const greeting = document.getElementById('loi-chao');

// Bộ định dạng tên thứ bằng tiếng Việt, ví dụ "Thứ Năm"
const weekdayFormatter = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

// ===== Lời chào theo giờ thực tế của máy tính =====
function showGreeting() {
    const hour = new Date().getHours();

    if (hour < 12) {
        greeting.textContent = 'Chào buổi sáng!';      // trước 12h
    } else if (hour < 18) {
        greeting.textContent = 'Chào buổi chiều!';     // 12h - 17h
    } else {
        greeting.textContent = 'Chào buổi tối!';       // từ 18h trở đi
    }
}

// ===== Ngày có thật hay không =====
// Ngày không có thật (ví dụ 31/2) thì Date tự nhảy sang tháng sau nên ba giá trị không còn khớp
function isValidDate(day, month, year) {
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

// ===== Trạng thái lỗi: ô Ngày viền đỏ và dòng thông báo dưới biểu mẫu =====
function showError(message) {
    errorLine.textContent = message;
    errorLine.hidden = false;
    dayInput.classList.add('invalid');
    dayInput.setAttribute('aria-invalid', 'true');
}

function clearError() {
    errorLine.hidden = true;
    dayInput.classList.remove('invalid');
    dayInput.removeAttribute('aria-invalid');
}

// ===== In tờ lịch theo 3 số đang có trong biểu mẫu =====
function printCalendar() {
    const day = Number(dayInput.value);
    const month = Number(monthInput.value);
    const year = Number(yearInput.value);

    // Ngày không có thật: hiện trạng thái lỗi và giữ nguyên tờ lịch cũ
    if (!isValidDate(day, month, year)) {
        showError(`Tháng ${month} năm ${year} không có ngày ${day}.`);
        return;
    }
    clearError();

    // Tháng trong Date đếm từ 0 (tháng 1 là 0) nên phải trừ 1
    const date = new Date(year, month - 1, day);

    yearLine.textContent = year;
    monthLine.textContent = `Tháng ${month}`;
    dayLine.textContent = day;
    weekdayLine.textContent = weekdayFormatter.format(date);    // tự tính thứ trong tuần

    // Chạy lại hiệu ứng hiện dần để người dùng thấy tờ lịch vừa đổi
    calendar.classList.remove('cap-nhat');
    void calendar.offsetWidth;      // buộc trình duyệt tính lại bố cục, nhờ đó hiệu ứng chạy lại từ đầu
    calendar.classList.add('cap-nhat');
}

// ===== Gắn sự kiện =====
// Bấm nút "In lịch" (hoặc nhấn Enter) sẽ phát sự kiện submit của biểu mẫu
form.addEventListener('submit', (event) => {
    event.preventDefault();     // chặn trình duyệt tải lại trang
    printCalendar();
});

// Người dùng sửa số thì bỏ trạng thái lỗi cũ
form.addEventListener('input', clearError);

// ===== Chạy lần đầu khi mở trang =====
showGreeting();
printCalendar();
