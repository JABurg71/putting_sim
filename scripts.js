// ============== PUTTING ODDS DATA ==============
const PUTTING_ODDS = {
    tourPro: [
        [2,  99, 1, 0],
        [3,  96, 4, 0],
        [4,  88, 12, 0],
        [5,  77, 23, 0],
        [6,  66, 34, 0],
        [7,  58, 41, 1],
        [8,  50, 49, 1],
        [9,  45, 54, 1],
        [10, 40, 59, 1],
        [15, 23, 76, 1],
        [20, 15, 83, 2],
        [30, 7, 88, 5],
        [40, 4, 86, 10],
        [50, 3, 80, 17],
        [60, 2, 75, 23],
        [Infinity, 1, 70, 29]
    ],
    scratch: [
        [2,  99, 0.5, 0.5],
        [3,  93, 6.5, 0.5],
        [4,  80, 19.5, 0.5],
        [5,  66, 33.5, 0.5],
        [6,  55, 44.5, 0.5],
        [7,  47, 52, 1],
        [8,  41, 58, 1],
        [9,  36, 63, 1],
        [10, 33, 66, 1],
        [15, 21, 77, 2],
        [20, 14, 82, 4],
        [30, 6, 85, 9],
        [40, 2, 83, 15],
        [50, 1, 76, 23],
        [60, 0.5, 69.5, 30],
        [Infinity, 0.5, 62, 37.5]
    ],
    highHandicap: [
        [2,  95, 4.5, 0.5],
        [3,  84, 15.5, 0.5],
        [4,  65, 34.5, 0.5],
        [5,  50, 49.5, 0.5],
        [6,  39, 60, 1],
        [7,  32, 67, 1],
        [8,  27, 71, 2],
        [9,  23, 75, 2],
        [10, 20, 78, 2],
        [15, 11, 84, 5],
        [20, 6, 86, 8],
        [30, 2, 80, 18],
        [40, 0.5, 69.5, 30],
        [50, 0.5, 58.5, 41],
        [60, 0.5, 48.5, 51],
        [Infinity, 0.5, 39, 60.5]
    ]
};

// ============== STATE ==============
let stats = {
    onePutt: 0,
    twoPutt: 0,
    threePutt: 0
};

// ============== DOM ELEMENTS ==============
const distanceInput = document.getElementById('distance');
const puttButton = document.getElementById('putt-button');
const resetButton = document.getElementById('reset-button');
const resultDisplay = document.getElementById('result-display');
const errorMessage = document.getElementById('error-message');
const odds1 = document.getElementById('odds-1');
const odds2 = document.getElementById('odds-2');
const odds3 = document.getElementById('odds-3');
const stat1Putt = document.getElementById('stat-1-putt');
const stat2Putt = document.getElementById('stat-2-putt');
const stat3Putt = document.getElementById('stat-3-putt');
const totalPutts = document.getElementById('total-putts');
const avgPutts = document.getElementById('avg-putts');

// ============== FUNCTIONS ==============
function getSelectedSkill() {
    const selected = document.querySelector('input[name="skill"]:checked');
    return selected ? selected.value : 'scratch';
}

function getOdds(distance, skillLevel) {
    const oddsTable = PUTTING_ODDS[skillLevel];
    for (const [maxDist, onePutt, twoPutt, threePutt] of oddsTable) {
        if (distance <= maxDist) {
            return { onePutt, twoPutt, threePutt };
        }
    }
    // Fallback to last entry
    const last = oddsTable[oddsTable.length - 1];
    return { onePutt: last[1], twoPutt: last[2], threePutt: last[3] };
}

function simulatePutt(odds) {
    const random = Math.random() * 100;
    
    if (random < odds.onePutt) {
        return '1-putt';
    } else if (random < odds.onePutt + odds.twoPutt) {
        return '2-putt';
    } else {
        return '3-putt';
    }
}

function updateStatsDisplay() {
    const total = stats.onePutt + stats.twoPutt + stats.threePutt;
    
    stat1Putt.textContent = stats.onePutt;
    stat2Putt.textContent = stats.twoPutt;
    stat3Putt.textContent = stats.threePutt;
    totalPutts.textContent = total;
    
    if (total > 0) {
        const avg = (stats.onePutt * 1 + stats.twoPutt * 2 + stats.threePutt * 3) / total;
        avgPutts.textContent = avg.toFixed(2);
    } else {
        avgPutts.textContent = '0.00';
    }
}

function putt() {
    const distance = parseFloat(distanceInput.value);
    
    // Validate input
    if (isNaN(distance) || distance <= 0 || distance > 100) {
        errorMessage.classList.add('show');
        return;
    }
    errorMessage.classList.remove('show');
    
    // Get odds for this distance and skill level
    const skillLevel = getSelectedSkill();
    const odds = getOdds(distance, skillLevel);
    
    // Update odds display
    odds1.textContent = odds.onePutt + '%';
    odds2.textContent = odds.twoPutt + '%';
    odds3.textContent = odds.threePutt + '%';
    
    // Simulate the putt
    const result = simulatePutt(odds);
    
    // Update result display
    resultDisplay.className = 'result-display';
    
    if (result === '1-putt') {
        resultDisplay.textContent = '1-Putt! ✅';
        resultDisplay.classList.add('one-putt');
        stats.onePutt++;
    } else if (result === '2-putt') {
        resultDisplay.textContent = '2-Putt 👍';
        resultDisplay.classList.add('two-putt');
        stats.twoPutt++;
    } else {
        resultDisplay.textContent = '3-Putt 😬';
        resultDisplay.classList.add('three-putt');
        stats.threePutt++;
    }
    
    // Update statistics
    updateStatsDisplay();
}

function resetStats() {
    stats = { onePutt: 0, twoPutt: 0, threePutt: 0 };
    updateStatsDisplay();
    
    resultDisplay.className = 'result-display waiting';
    resultDisplay.textContent = '---';
    
    odds1.textContent = '--%';
    odds2.textContent = '--%';
    odds3.textContent = '--%';
}

// ============== EVENT LISTENERS ==============
puttButton.addEventListener('click', putt);
resetButton.addEventListener('click', resetStats);

// Allow Enter key to putt
distanceInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        putt();
    }
});
