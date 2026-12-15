/* Bài 15 - Ứng dụng Máy tính bỏ túi đơn giản (Calculator) */
'use strict';

// ===== Lấy các phần tử cần dùng trên trang =====
const expressionLine = document.querySelector('.phep-tinh');
const resultLine = document.querySelector('.ket-qua');
const keypad = document.querySelector('.ban-phim');

// ===== Trạng thái của máy tính =====
let expression = '';            // biểu thức đang nhập, ví dụ "12 + 8 × 3"
let result = '0';               // nội dung dòng kết quả
let justEvaluated = false;      // true khi vừa bấm "=" xong

// Phím trên bàn phím máy tính được đổi sang ký hiệu của nút tương ứng
const KEYBOARD_KEYS = {
    '*': '×',
    '/': '÷',
    '-': '−',
    ',': '.',
    '(': '()',
    ')': '()',
    'Enter': '=',
    'Escape': 'C',
    'c': 'C'
};

// ====================================================================
// PHẦN 1 - TÍNH GIÁ TRỊ BIỂU THỨC (tự phân tích, không dùng eval nên an toàn)
// ====================================================================

// Tách biểu thức thành các phần tử: số, dấu phép tính, dấu ngoặc, dấu %
function tokenize(text) {
    return text.match(/\d+\.?\d*|[+−×÷%()]/g) || [];
}

function calculate(text) {
    const tokens = tokenize(text);
    let position = 0;           // vị trí phần tử đang đọc

    // Biểu thức = các số hạng nối với nhau bằng + hoặc −
    function parseExpression() {
        let value = parseTerm();

        while (tokens[position] === '+' || tokens[position] === '−') {
            const operator = tokens[position++];
            const right = parseTerm();
            value = operator === '+' ? value + right : value - right;
        }
        return value;
    }

    // Số hạng = các thừa số nối với nhau bằng × hoặc ÷ (nhân chia được tính trước cộng trừ)
    function parseTerm() {
        let value = parseFactor();

        while (tokens[position] === '×' || tokens[position] === '÷') {
            const operator = tokens[position++];
            const right = parseFactor();
            value = operator === '×' ? value * right : value / right;
        }
        return value;
    }

    // Thừa số = một số, một số âm, hoặc cả một biểu thức nằm trong ngoặc
    function parseFactor() {
        const token = tokens[position++];
        let value;

        if (token === '−') {
            return -parseFactor();                  // dấu trừ đứng trước: số âm
        }

        if (token === '(') {
            value = parseExpression();
            if (tokens[position] === ')') {
                position++;                         // thiếu ngoặc đóng ở cuối thì coi như đã đóng
            }
        } else {
            value = Number(token);                  // không phải số thì thành NaN, báo lỗi ở bước sau
        }

        while (tokens[position] === '%') {
            value = value / 100;                    // dấu % sau một số: chia số đó cho 100
            position++;
        }
        return value;
    }

    const value = parseExpression();

    // Còn phần tử chưa đọc tới nghĩa là biểu thức viết sai
    return position === tokens.length ? value : NaN;
}

// Đổi kết quả thành chuỗi để hiện lên màn hình
function formatResult(value) {
    if (!Number.isFinite(value)) {
        return 'Lỗi';                               // chia cho 0 hoặc biểu thức viết sai
    }
    const rounded = Number(value.toFixed(10));      // bỏ sai số số thực, ví dụ 0.1 + 0.2
    return String(rounded).replace('-', '−');
}

// ====================================================================
// PHẦN 2 - XỬ LÝ TỪNG LOẠI NÚT
// ====================================================================

// Số chữ ngoặc mở chưa được đóng
function countOpenParentheses() {
    const opened = expression.split('(').length - 1;
    const closed = expression.split(')').length - 1;
    return opened - closed;
}

// Sau một số, dấu ")" hoặc dấu "%" mà gõ tiếp số hay "(" thì hiểu là phép nhân
function addImplicitMultiply() {
    if (/[\d.)%]$/.test(expression)) {
        expression += ' × ';
    }
}

function pressDigit(digit) {
    if (/[)%]$/.test(expression)) {
        expression += ' × ';
    }
    expression += digit;
}

function pressDot() {
    if (/[)%]$/.test(expression)) {
        expression += ' × ';
    }
    const currentNumber = expression.match(/[\d.]*$/)[0];   // số đang gõ dở ở cuối biểu thức

    if (currentNumber.includes('.')) {
        return;                                     // mỗi số chỉ có một dấu chấm
    }
    expression += currentNumber === '' ? '0.' : '.';
}

function pressOperator(operator) {
    if (expression === '' || expression.endsWith('(')) {
        if (operator === '−') {
            expression += '−';                      // dấu trừ đầu biểu thức: bắt đầu một số âm
        }
        return;
    }
    if (expression.endsWith('−')) {
        return;                                     // đang chờ gõ số âm, bỏ qua phép tính khác
    }
    if (/ [+−×÷] $/.test(expression)) {
        expression = expression.slice(0, -3);       // bấm hai phép tính liền nhau: lấy phép tính sau
    }
    expression += ` ${operator} `;
}

function pressPercent() {
    if (/[\d)]$/.test(expression)) {
        expression += '%';
    }
}

// Một nút "( )" dùng cho cả hai dấu: đang có ngoặc mở và vừa gõ xong một số thì đóng ngoặc, còn lại thì mở ngoặc
function pressParentheses() {
    if (countOpenParentheses() > 0 && /[\d.)%]$/.test(expression)) {
        expression += ')';
    } else {
        addImplicitMultiply();
        expression += '(';
    }
}

function pressEquals() {
    if (expression === '') {
        return;
    }
    result = formatResult(calculate(expression));
    justEvaluated = true;
}

function clearAll() {
    expression = '';
    result = '0';
    justEvaluated = false;
}

// ====================================================================
// PHẦN 3 - NHẬN PHÍM VÀ CẬP NHẬT MÀN HÌNH
// ====================================================================

function render() {
    expressionLine.textContent = expression;
    resultLine.textContent = result;
}

function handleKey(key) {
    if (key === 'C') {
        clearAll();
    } else if (key === '=') {
        pressEquals();
    } else {
        // Vừa bấm "=" xong: gõ phép tính thì tính tiếp từ kết quả cũ, gõ phím khác thì bắt đầu biểu thức mới
        if (justEvaluated) {
            const isOperator = '+−×÷%'.includes(key);
            expression = isOperator && result !== 'Lỗi' ? result : '';
            result = '0';
            justEvaluated = false;
        }

        if (/^\d$/.test(key)) {
            pressDigit(key);
        } else if (key === '.') {
            pressDot();
        } else if (key === '%') {
            pressPercent();
        } else if (key === '()') {
            pressParentheses();
        } else {
            pressOperator(key);
        }
    }
    render();
}

// Bấm chuột vào bàn phím: một trình lắng nghe chung cho cả 19 nút
keypad.addEventListener('click', (event) => {
    const button = event.target.closest('button');

    if (button) {
        handleKey(button.dataset.key);
    }
});

// Gõ bàn phím máy tính: số, + - * / % ( ) . Enter (=), Esc hoặc C (xóa)
document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;                     // giữ nguyên các phím tắt của trình duyệt như Ctrl + C, Ctrl + R
    }
    const key = KEYBOARD_KEYS[event.key] || event.key;
    const button = [...keypad.querySelectorAll('button')].find((item) => item.dataset.key === key);

    if (button) {
        event.preventDefault();     // không để Enter bấm lại nút đang được chọn
        handleKey(key);
    }
});

render();
