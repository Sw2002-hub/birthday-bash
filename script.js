// Reveal sections on scroll
const sections = document.querySelectorAll('section');

const revealOnScroll = () => {
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        const trigger = window.innerHeight - 100;

        if (top < trigger) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Birthday surprise
function showSurprise() {
    alert("🎉 Surprise Mumma! Thank you for all your love 💖");
}

// Developer Easter egg
console.log("Happy Birthday! You are the CSS to my HTML. ❤️");

const puzzle = document.getElementById("puzzle");
const size = 3;
let tiles = [];
let emptyIndex = 8;
let moves = 0;

function startGame() {
    puzzle.innerHTML = "";
    tiles = [];
    moves = 0;
    document.getElementById("moves").innerText = "Moves: 0";

    for (let i = 0; i < size * size; i++) {
        const tile = document.createElement("div");
        tile.classList.add("tile");

        if (i === emptyIndex) {
            tile.classList.add("empty");
        } else {
            const x = (i % size) * 100;
            const y = Math.floor(i / size) * 100;
            tile.style.backgroundPosition = `-${x}px -${y}px`;
        }

        tile.addEventListener("click", () => moveTile(i));
        tiles.push(tile);
        puzzle.appendChild(tile);
    }

    shuffle();
}

function moveTile(index) {
    const emptyRow = Math.floor(emptyIndex / size);
    const emptyCol = emptyIndex % size;
    const tileRow = Math.floor(index / size);
    const tileCol = index % size;

    const isAdjacent =
        Math.abs(emptyRow - tileRow) + Math.abs(emptyCol - tileCol) === 1;

    if (!isAdjacent) return;

    puzzle.insertBefore(tiles[index], tiles[emptyIndex]);

    [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
    emptyIndex = index;

    moves++;
    document.getElementById("moves").innerText = `Moves: ${moves}`;
}

function shuffle() {
    for (let i = 0; i < 100; i++) {
        const neighbors = getNeighbors(emptyIndex);
        const rand = neighbors[Math.floor(Math.random() * neighbors.length)];
        moveTile(rand);
    }
    moves = 0;
    document.getElementById("moves").innerText = "Moves: 0";
}

function getNeighbors(index) {
    const row = Math.floor(index / size);
    const col = index % size;
    const neighbors = [];

    if (row > 0) neighbors.push(index - size);
    if (row < size - 1) neighbors.push(index + size);
    if (col > 0) neighbors.push(index - 1);
    if (col < size - 1) neighbors.push(index + 1);

    return neighbors;
}

startGame();