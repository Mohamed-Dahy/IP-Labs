const resultEl = document.getElementById('result');
const exprEl = document.getElementById('expression');


let current = '0';  
let previous = '';   
let operator = '';   
let waitingForNext = false; 


function updateDisplay() {
  resultEl.style.fontSize = current.length > 9 ? '1.8rem' : current.length > 6 ? '2.5rem' : '3.5rem';
  resultEl.textContent = current;
}


function compute(a, op, b) {
  a = parseFloat(a);
  b = parseFloat(b);
  if (op === '+') return a + b;
  if (op === '-') return a - b;
  if (op === 'x') return a * b;
  if (op === '÷') return b !== 0 ? a / b : 'Error';
}


function format(n) {
  if (n === 'Error' || isNaN(n) || !isFinite(n)) return 'Error';
  return String(parseFloat(n.toPrecision(10)));
}


document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === 'digit') {

      if (waitingForNext || current === '0') {
        current = value;
        waitingForNext = false;
      } else if (current.length < 10) {
        current += value;
      }

    } else if (action === 'decimal') {
      if (waitingForNext) { current = '0'; waitingForNext = false; }
      if (!current.includes('.')) current += '.';

    } else if (action === 'operator') {
    
      if (operator && !waitingForNext) {
        current = format(compute(previous, operator, current));
      }
      previous = current;      
      operator = value;        
      waitingForNext = true;   
      exprEl.textContent = `${previous} ${operator}`;

    } else if (action === 'equals') {
      if (!operator || !previous) return;
      exprEl.textContent = `${previous} ${operator} ${current} =`;
      current = format(compute(previous, operator, current));
      previous = '';
      operator = '';
      waitingForNext = true;   // allow typing a new number after result

    } else if (action === 'clear') {
      current = '0';
      previous = '';
      operator = '';
      waitingForNext = false;
      exprEl.textContent = '';
      btn.textContent = 'AC';

    } else if (action === 'plusminus') {
      if (current !== '0') current = current.startsWith('-') ? current.slice(1) : '-' + current;

    } else if (action === 'percent') {
      current = format(parseFloat(current) / 100);
    }


    document.querySelectorAll('.btn-orange[data-action="operator"]').forEach(b =>
      b.classList.toggle('active', b.dataset.value === operator)
    );

    if (action !== 'clear') document.querySelector('[data-action="clear"]').textContent = 'C';

    updateDisplay();
  });
});