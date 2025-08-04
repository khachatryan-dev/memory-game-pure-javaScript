const allImages = [
    'ball.png', 'trophy.png', 'whistle.png', 'jersey.png',
    'goal.png', 'stadium.png', 'cleats.png', 'player.png'
];

let moves = 0;
let flipped = [];
let matched = 0;

const board = document.getElementById('game-board');
const movesDisplay = document.getElementById('moves');
const bestScoreDisplay = document.getElementById('best-score');

// Shuffle helper
function shuffle(array) {
    return array.sort(() => 0.5 - Math.random());
}

// Load best score from localStorage
function loadBestScore() {
    const best = JSON.parse(localStorage.getItem('bestScore'));
    bestScoreDisplay.textContent = best || '--';
}

// Save best score if new record
function saveBestScore() {
    const prev = JSON.parse(localStorage.getItem('bestScore'));
    if (!prev || moves < prev) {
        localStorage.setItem('bestScore', JSON.stringify(moves));
        bestScoreDisplay.textContent = moves;
    }
}

// Flip logic
function flipCard(card) {
    if (flipped.length >= 2 || card.classList.contains('flip')) return;
    card.classList.add('flip');
    flipped.push(card);

    if (flipped.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        checkMatch();
    }
}

// Match check logic
function checkMatch() {
    const [card1, card2] = flipped;
    const isMatch = card1.dataset.image === card2.dataset.image;

    setTimeout(() => {
        if (!isMatch) {
            card1.classList.remove('flip');
            card2.classList.remove('flip');
        } else {
            matched += 2;
            if (matched === 8) {
                saveBestScore();
                setTimeout(() => alert('🎉 You won!'), 200);
            }
        }
        flipped = [];
    }, 800);
}

// Game init
function initGame() {
    const selectedImages = shuffle(allImages).slice(0, 4); // 4 random images
    const cards = shuffle([...selectedImages, ...selectedImages]); // 8 cards (4 pairs)

    board.innerHTML = '';
    matched = 0;
    moves = 0;
    movesDisplay.textContent = '0';

    let cardIndex = 0;
    for (let i = 0; i < 9; i++) {
        if (i === 4) {
            const empty = document.createElement('div');
            empty.classList.add('empty-slot');
            board.appendChild(empty);
            continue;
        }

        const img = cards[cardIndex++];
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.image = img;

        card.innerHTML = `
      <div class="front"></div>
      <div class="back" style="background-image: url('assets/${img}')"></div>
    `;

        card.addEventListener('click', () => flipCard(card));
        board.appendChild(card);
    }

    loadBestScore();
}

document.getElementById('restart-btn').addEventListener('click', initGame);
initGame();
