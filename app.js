const choices = document.querySelectorAll('.choice');
const playerScoreEl = document.getElementById('playerScore');
const computerScoreEl = document.getElementById('computerScore');
const resultEl = document.getElementById('result');
const roundEl = document.getElementById('round');
const resetBtn = document.getElementById('reset');
const autoBtn = document.getElementById('auto');

let playerScore = 0, computerScore = 0, round = 0, autoInterval = null;

function computerMove() {
    const arr = ['rock', 'paper', 'scissors'];
    return arr[Math.floor(Math.random() * 3)];
}

function decide(p, c) {
    if (p === c) return 'tie';
    if ((p === 'rock' && c === 'scissors') || (p === 'paper' && c === 'rock') || (p === 'scissors' && c === 'paper')) return 'win';
    return 'lose';
}

function playRound(player) {
    const comp = computerMove();
    const outcome = decide(player, comp);
    round++;
    roundEl.textContent = round;
    if (outcome === 'win') { playerScore++; playerScoreEl.textContent = playerScore; resultEl.textContent = `You ${player} beats ${comp}` }
    else if (outcome === 'lose') { computerScore++; computerScoreEl.textContent = computerScore; resultEl.textContent = `You ${player} lose to ${comp}` }
    else { resultEl.textContent = `Tie — both ${player}` }

    checkEnd();
}

function checkEnd() {
    const target = 5;
    if (playerScore >= target || computerScore >= target) {
        if (playerScore > computerScore) resultEl.textContent = `Game over — You win ${playerScore} to ${computerScore}`;
        else if (computerScore > playerScore) resultEl.textContent = `Game over — Computer wins ${computerScore} to ${playerScore}`;
        stopAuto();
        choices.forEach(c => c.style.pointerEvents = 'none');
    }
}

choices.forEach(c => c.addEventListener('click', e => {
    if (choices[0].style.pointerEvents === 'none') return; // locked
    const move = c.dataset.move;
    playRound(move);
}));

resetBtn.addEventListener('click', () => {
    playerScore = computerScore = round = 0;
    playerScoreEl.textContent = '0'; computerScoreEl.textContent = '0'; roundEl.textContent = '0';
    resultEl.textContent = 'Choose your move';
    choices.forEach(c => c.style.pointerEvents = 'auto');
    stopAuto();
});

function startAuto() {
    if (autoInterval) return;
    autoBtn.textContent = 'Stop Auto';
    autoInterval = setInterval(() => {
        const arr = ['rock', 'paper', 'scissors'];
        playRound(arr[Math.floor(Math.random() * 3)]);
        if (playerScore >= 5 || computerScore >= 5) stopAuto();
    }, 600);
}
function stopAuto() {
    if (!autoInterval) return;
    clearInterval(autoInterval); autoInterval = null; autoBtn.textContent = 'Auto Play';
}

autoBtn.addEventListener('click', () => {
    if (autoInterval) stopAuto(); else startAuto();
});