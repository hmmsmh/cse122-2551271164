/* Bài 15 - Máy tính bỏ túi đơn giản (Calculator) */
'use strict';

const expressionLine = document.querySelector('.phep-tinh');
const resultLine = document.querySelector('.ket-qua');
const keypad = document.querySelector('.keypad');

// Biểu thức đang nhập, dòng kết quả, vừa bấm "=" hay chưa
let expr = '';
let result = '0';
let justEvaluated = false;

// Phím trên bàn phím máy tính → ký hiệu của nút
const KEYBOARD_KEYS = { '*': '×', '/': '÷', '-': '−', ',': '.', '(': '()', ')': '()', Enter: '=', Escape: 'C', c: 'C' };

// Tự phân tích biểu thức, không dùng eval; tokens, pos là biến cục bộ
function calculate(text) {
    const tokens = text.match(/\d+\.?\d*|[+−×÷%()]/g) || [];
    let pos = 0;

    // Bước 1 - cộng trừ các tích
    const sum = () => {
        let value = product();
        while (tokens[pos] === '+' || tokens[pos] === '−') {
            value = tokens[pos++] === '+' ? value + product() : value - product();
        }
        return value;
    };

    // Bước 2 - nhân chia, tính trước cộng trừ
    const product = () => {
        let value = factor();
        while (tokens[pos] === '×' || tokens[pos] === '÷') {
            value = tokens[pos++] === '×' ? value * factor() : value / factor();
        }
        return value;
    };

    // Bước 3 - số, số âm hoặc (biểu thức); dấu % phía sau chia cho 100
    const factor = () => {
        const token = tokens[pos++];
        if (token === '−') return -factor();
        let value = Number(token);
        if (token === '(') {
            value = sum();
            pos += tokens[pos] === ')' ? 1 : 0;     // thiếu ")" ở cuối vẫn tính
        }
        while (tokens[pos] === '%') {
            value /= 100;
            pos++;
        }
        return value;
    };

    const value = sum();
    return pos === tokens.length ? value : NaN;     // còn thừa phần tử: viết sai
}

// Bỏ sai số số thực; chia cho 0 hoặc viết sai thì báo "Lỗi"
function formatResult(value) {
    return Number.isFinite(value) ? String(Number(value.toFixed(10))).replace('-', '−') : 'Lỗi';
}

// Thêm một phím vào biểu thức
function press(key) {
    const afterValue = /[\d.)%]$/.test(expr);
    const times = /[)%]$/.test(expr) ? ' × ' : '';   // gõ số sau ")" hoặc "%": phép nhân

    if (/^\d$/.test(key)) {
        expr += times + key;
    } else if (key === '.') {
        const number = times ? '' : expr.match(/[\d.]*$/)[0];
        if (!number.includes('.')) {    // mỗi số chỉ có một dấu chấm
            expr += times + (number ? '.' : '0.');
        }
    } else if (key === '%') {
        expr += /[\d)]$/.test(expr) ? '%' : '';
    } else if (key === '()') {
        // Đang mở ngoặc và vừa xong một giá trị thì đóng, còn lại thì mở
        const open = expr.split('(').length - expr.split(')').length;
        expr += open > 0 && afterValue ? ')' : (afterValue ? ' × (' : '(');
    } else if (expr === '' || expr.endsWith('(')) {
        expr += key === '−' ? '−' : '';   // dấu trừ đứng đầu: số âm
    } else if (!expr.endsWith('−')) {
        expr = expr.replace(/ [+−×÷] $/, '') + ` ${key} `;  // hai phép tính liền nhau: lấy phép sau
    }
}

// Xử lý một phím, cập nhật màn hình
function handleKey(key) {
    if (key === 'C') {
        expr = '';
        result = '0';
        justEvaluated = false;
    } else if (key === '=') {
        if (expr !== '') {
            result = formatResult(calculate(expr));
            justEvaluated = true;
        }
    } else {
        // Vừa bấm "=": phép tính thì tính tiếp từ kết quả, phím khác thì làm lại
        if (justEvaluated) {
            expr = '+−×÷%'.includes(key) && result !== 'Lỗi' ? result : '';
            result = '0';
            justEvaluated = false;
        }
        press(key);
    }
    if (expressionLine) expressionLine.textContent = expr;
    if (resultLine) resultLine.textContent = result;
}

// Bấm chuột: một trình nghe chung cho 19 nút
keypad?.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button) {
        handleKey(button.dataset.key);
    }
});

// Gõ phím; bỏ qua tổ hợp Ctrl, Alt
document.addEventListener('keydown', (event) => {
    const key = KEYBOARD_KEYS[event.key] || event.key;
    const hasButton = [...(keypad?.children ?? [])].some((button) => button.dataset.key === key);

    if (hasButton && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();     // Enter không bấm lại nút đang chọn
        handleKey(key);
    }
});
