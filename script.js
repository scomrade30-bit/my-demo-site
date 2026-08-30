let balance = 1000;
let totalSeconds = 30;
let timeLeft = 30;
let currentBet = null;
let period = 20260830001;
let timerInterval = null;

function selectTimer(seconds, element) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
    
    totalSeconds = seconds;
    timeLeft = seconds;
    
    let label = seconds < 60 ? `${seconds}s` : `${seconds / 60} Min`;
    document.getElementById('timer-title').innerText = `Wingo ${label}`;
    
    updateDisplay();
    currentBet = null;
    document.getElementById('bet-status').innerText = '';
    document.querySelectorAll('.btn').forEach(b => b.disabled = false);
}

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    
    timerInterval = setInterval(() => {
        timeLeft--;
        updateDisplay();
        
        if (timeLeft <= 5 && timeLeft > 0) {
            document.querySelectorAll('.btn').forEach(b => b.disabled = true);
        }

        if (timeLeft <= 0) {
            calculateResult();
            timeLeft = totalSeconds;
            period++;
            document.querySelectorAll('.btn').forEach(b => b.disabled = false);
        }
    }, 1000);
}

function updateDisplay() {
    let mins = Math.floor(timeLeft / 60);
    let secs = timeLeft % 60;
    let formatMins = mins < 10 ? '0' + mins : mins;
    let formatSecs = secs < 10 ? '0' + secs : secs;
    document.getElementById('timer').innerText = `${formatMins}:${formatSecs}`;
}

function placeBet(type) {
    let amount = parseInt(document.getElementById('bet-amount').value);
    if (isNaN(amount) || amount <= 0) {
        alert("Sahi amount enter karein!");
        return;
    }
    if (amount > balance) {
        alert("Insufficient balance!");
        return;
    }
    balance -= amount;
    document.getElementById('balance').innerText = balance;
    currentBet = { type, amount };
    document.getElementById('bet-status').innerText = `Bet Placed: ₹${amount} on ${type}`;
}

function calculateResult() {
    const num = Math.floor(Math.random() * 10);
    let resultColor = num % 2 === 0 ? 'Red' : 'Green';
    if (num === 0 || num === 5) resultColor = 'Violet';
    
    let resultSize = num >= 5 ? 'Big' : 'Small';

    if (currentBet) {
        let isWin = false;
        if (currentBet.type === resultColor || currentBet.type === resultSize) {
            isWin = true;
        }

        if (isWin) {
            let winAmount = currentBet.amount * 2;
            balance += winAmount;
            alert(`Result: ${num} (${resultSize} - ${resultColor})\nAap ₹${winAmount} jeet gaye! 🎉`);
        } else {
            alert(`Result: ${num} (${resultSize} - ${resultColor})\nAap haar gaye! ❌`);
        }
        document.getElementById('balance').innerText = balance;
        currentBet = null;
        document.getElementById('bet-status').innerText = '';
    }

    const tbody = document.getElementById('history-body');
    const row = `<tr><td>${period}</td><td>${num}</td><td>${resultSize}</td><td style="color:${resultColor.toLowerCase()}">${resultColor}</td></tr>`;
    tbody.innerHTML = row + tbody.innerHTML;
}

startTimer();