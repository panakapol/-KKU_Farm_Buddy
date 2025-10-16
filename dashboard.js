document.addEventListener('DOMContentLoaded', () => {
    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
        window.location.href = 'index.html';
        return;
    }

    const pageTitle = document.getElementById('page-title');
    const usernameDisplay = document.getElementById('username-display');
    const userAvatar = document.getElementById('user-avatar');
    const menuItems = document.querySelectorAll('.menu-item');
    const pages = document.querySelectorAll('.page');
    const logoutBtn = document.getElementById('logout-btn');

    usernameDisplay.textContent = loggedInUser.username;
    userAvatar.src = `https://i.pravatar.cc/150?u=${loggedInUser.email}`; // Dynamic avatar based on email

    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const pageId = item.dataset.page;
            menuItems.forEach(mi => mi.classList.remove('active'));
            item.classList.add('active');
            pages.forEach(p => p.classList.remove('active'));
            document.getElementById(`${pageId}-page`).classList.add('active');
            pageTitle.textContent = item.querySelector('span').textContent;
        });
    });

    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        sessionStorage.removeItem('loggedInUser');
        window.location.href = 'index.html';
    });

    const startGameBtn = document.getElementById('start-game-btn');
    const gameArea = document.getElementById('game-area');
    const target = document.getElementById('target');
    const scoreEl = document.getElementById('score');
    const timeEl = document.getElementById('time');
    
    let score = 0, timeLeft = 10, gameInterval;

    startGameBtn.addEventListener('click', startGame);

    function startGame() {
        score = 0;
        timeLeft = 10;
        scoreEl.textContent = score;
        timeEl.textContent = timeLeft;
        startGameBtn.disabled = true;
        target.style.display = 'block';
        moveTarget();
        gameInterval = setInterval(() => {
            timeLeft--;
            timeEl.textContent = timeLeft;
            if (timeLeft <= 0) endGame();
        }, 1000);
    }

    function endGame() {
        clearInterval(gameInterval);
        target.style.display = 'none';
        alert(`เกมจบแล้ว! คุณได้ ${score} คะแนน`);
        startGameBtn.disabled = false;
    }

    function moveTarget() {
        const gameAreaRect = gameArea.getBoundingClientRect();
        target.style.left = `${Math.floor(Math.random() * (gameAreaRect.width - target.offsetWidth))}px`;
        target.style.top = `${Math.floor(Math.random() * (gameAreaRect.height - target.offsetHeight))}px`;
    }

    target.addEventListener('click', () => {
        if (timeLeft > 0) {
            score++;
            scoreEl.textContent = score;
            moveTarget();
        }
    });
});