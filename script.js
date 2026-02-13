const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const loading = document.getElementById('loading');
const teaseMessage = document.getElementById('teaseMessage');

let messageTimeout;

// Function to move the No button randomly inside .buttons
function moveNoButton() {
    const container = document.querySelector('.buttons');
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const maxX = containerRect.width - btnRect.width;
    const maxY = containerRect.height - btnRect.height;

    const randomX = Math.max(0, Math.floor(Math.random() * maxX));
    const randomY = Math.max(0, Math.floor(Math.random() * maxY));

    noBtn.style.position = 'absolute';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

// Move button on hover (desktop)
noBtn.addEventListener('mouseenter', moveNoButton);

// For mobile: move on touch start (prevents click)
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // stop click from firing
    moveNoButton();
});

// If somehow the No button is clicked (very rare), show the tease message
noBtn.addEventListener('click', (e) => {
    e.preventDefault(); // just in case
    // Show the "Wrong answer" message
    teaseMessage.classList.remove('hidden');
    // Clear previous timeout and set new one to hide message after 1.5 seconds
    clearTimeout(messageTimeout);
    messageTimeout = setTimeout(() => {
        teaseMessage.classList.add('hidden');
    }, 1500);
    // Also move the button again to make it even harder
    moveNoButton();
});

// When Yes is clicked
yesBtn.addEventListener('click', () => {
    // Hide page1, show loading
    page1.classList.remove('active');
    loading.classList.remove('hidden');

    // After 2 seconds, hide loading and show page2
    setTimeout(() => {
        loading.classList.add('hidden');
        page2.classList.add('active');
    }, 2000);
});