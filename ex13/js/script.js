/* Bài 13 - Đồng hồ số điện tử thời gian thực (setInterval) */
'use strict';

// Lấy 6 ảnh chữ số và dòng lời chào
const hourTens = document.getElementById('hour-tens');
const hourUnits = document.getElementById('hour-units');
const minuteTens = document.getElementById('minute-tens');
const minuteUnits = document.getElementById('minute-units');
const secondTens = document.getElementById('second-tens');
const secondUnits = document.getElementById('second-units');

const greeting = document.getElementById('greeting');
const clock = document.getElementById('clock');

// Tải sẵn 10 ảnh chữ số để lúc đổi số không bị chớp
for (let digit = 0; digit <= 9; digit++) {
    new Image().src = `images/0${digit}.gif`;
}

// Hiện một chữ số (0-9) bằng ảnh tương ứng: 0 là 00.gif, 1 là 01.gif, ..., 9 là 09.gif
function showDigit(image, digit) {
    const file = `images/0${digit}.gif`;

    // Chỉ đổi ảnh khi chữ số thật sự thay đổi
    if (image.getAttribute('src') !== file) {
        image.src = file;
        image.alt = digit;
    }
}

// Đổi một số từ 0 đến 59 thành 2 ảnh: hàng chục và hàng đơn vị
function showNumber(n, tensImage, unitsImage) {
    showDigit(tensImage, Math.floor(n / 10));   // chữ số hàng chục
    showDigit(unitsImage, n % 10);              // chữ số hàng đơn vị
}

// Lời chào theo giờ hệ thống
function showGreeting(hour) {
    let text = 'Chào buổi tối!';        // từ 18h trở đi

    if (hour < 12) {
        text = 'Chào buổi sáng!';       // trước 12h
    } else if (hour < 18) {
        text = 'Chào buổi chiều!';      // 12h - 17h
    }

    // Chỉ ghi lại khi lời chào thật sự đổi, để trình đọc màn hình không đọc lặp mỗi giây
    if (greeting.textContent !== text) {
        greeting.textContent = text;
    }
}

// Cập nhật đồng hồ theo giờ : phút : giây hiện tại
function tick() {
    const now = new Date();

    showNumber(now.getHours(), hourTens, hourUnits);
    showNumber(now.getMinutes(), minuteTens, minuteUnits);
    showNumber(now.getSeconds(), secondTens, secondUnits);
    showGreeting(now.getHours());
    // Nhãn đọc trọn giờ:phút:giây cho trình đọc màn hình
    clock.setAttribute('aria-label', `Bây giờ là ${now.toLocaleTimeString('vi-VN', { hour12: false })}`);
}

tick();                      // hiện giờ ngay khi mở trang
// Chờ tới đúng đầu giây kế tiếp rồi mới bật setInterval, để đồng hồ không lệch nhịp với giờ hệ thống
setTimeout(() => {
    tick();
    setInterval(tick, 1000);
}, 1000 - (Date.now() % 1000));
