const display = document.getElementById('display');
const exprEl = document.getElementById('expr');

let current = '0';
let previous = '';
let operator = null;
let justCalcd = false;

function updateDisplay(val) {
    display.textContent = val;
    /* Size the font based on length */
    const len = String(val).replace('-', '').length;
    display.className = 'display-value' + (len > 14 ? ' xsmall' : len > 9 ? ' small' : '');
}

function inputDigit(digit) {
    if (justCalcd && digit !== '.') {
        current = digit;
        justCalcd = false;
    } else {
        if (digit === '.' && current.includes('.')) return;
        current = current === '0' && digit !== '.' ? digit : current + digit;
    }
    updateDisplay(current);
}

function inputOperator(op) {
    if (operator && !justCalcd) calculate(false);
    previous = current;
    operator = op;
    justCalcd = false;
    exprEl.textContent = `${previous} ${op}`;
    current = '0';
}

function calculate(final = true) {
    if (!operator || !previous) return;
    const a = parseFloat(previous);
    const b = parseFloat(current);
    let result;
    if (operator === '+') result = a + b;
    if (operator === '−') result = a - b;
    if (operator === '×') result = a * b;
    if (operator === '÷') {
        if (b === 0) {
            updateDisplay('Error');
            display.classList.add('error');
            exprEl.textContent = '';
            operator = null; previous = ''; current = '0';
            return;
        }
        result = a / b;
    }
    const resultStr = parseFloat(result.toPrecision(12)).toString();
    if (final) {
        exprEl.textContent = `${previous} ${operator} ${current} =`;
        operator = null;
        previous = '';
        justCalcd = true;
    }
    current = resultStr;
    display.classList.remove('error');
    updateDisplay(current);
}

function clearAll() {
    current = '0'; previous = ''; operator = null; justCalcd = false;
    exprEl.textContent = '';
    display.classList.remove('error');
    updateDisplay('0');
}

function toggleSign() {
    current = String(parseFloat(current) * -1);
    updateDisplay(current);
}

function applyPercent() {
    current = String(parseFloat(current) / 100);
    updateDisplay(current);
}

/* Button clicks */
document.querySelectorAll('[data-num]').forEach(btn => {
    btn.addEventListener('click', () => {
        flash(btn);
        inputDigit(btn.dataset.num);
    });
});

document.querySelectorAll('[data-op]').forEach(btn => {
    btn.addEventListener('click', () => {
        flash(btn);
        inputOperator(btn.dataset.op);
    });
});

document.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
        flash(btn);
        const a = btn.dataset.action;
        if (a === 'clear') clearAll();
        if (a === 'sign') toggleSign();
        if (a === 'percent') applyPercent();
        if (a === 'equals') calculate(true);
    });
});

/* Visual flash on click */
function flash(el) {
    el.classList.add('flash');
    setTimeout(() => el.classList.remove('flash'), 120);
}

/* Keyboard support */
document.addEventListener('keydown', e => {
    const key = e.key;
    const keyMap = {
        '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
        '5': '5', '6': '6', '7': '7', '8': '8', '9': '9', '.': '.'
    };
    const opMap = { '+': '+', '-': '−', '*': '×', '/': '÷' };

    if (keyMap[key]) {
        e.preventDefault();
        inputDigit(keyMap[key]);
        flashByData('num', key === '.' ? '.' : key);
    } else if (opMap[key]) {
        e.preventDefault();
        inputOperator(opMap[key]);
    } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        calculate(true);
        flashBySelector('[data-action="equals"]');
    } else if (key === 'Backspace') {
        if (current.length > 1) {
            current = current.slice(0, -1);
        } else {
            current = '0';
        }
        updateDisplay(current);
    } else if (key === 'Escape') {
        clearAll();
    } else if (key === '%') {
        applyPercent();
    }
});

function flashByData(attr, val) {
    const el = document.querySelector(`[data-${attr}="${val}"]`);
    if (el) flash(el);
}
function flashBySelector(sel) {
    const el = document.querySelector(sel);
    if (el) flash(el);
}