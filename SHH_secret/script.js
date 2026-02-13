// Game State
let currentScreen = 'landing';
let quizStep = 0;
let noClickCount = 0;
let isMuted = true; // Use boolean for state

// DOM Elements
const screens = {
    landing: document.getElementById('landing-screen'),
    quizIntro: document.getElementById('quiz-intro-screen'),
    q1: document.getElementById('question-1-screen'),
    q2: document.getElementById('question-2-screen'),
    q3: document.getElementById('question-3-screen'),
    proposal: document.getElementById('proposal-screen'),
    success: document.getElementById('success-screen')
};

const bgMusic = document.getElementById('bg-music');
const muteBtn = document.getElementById('mute-btn');
const popupOverlay = document.getElementById('popup-overlay');
const popupTitle = document.getElementById('popup-title');
const popupMessage = document.getElementById('popup-message');
const popupBtn = document.getElementById('popup-btn');

// Audio Control
muteBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        muteBtn.textContent = '🔊';
        isMuted = false;
    } else {
        bgMusic.pause();
        muteBtn.textContent = '🔇';
        isMuted = true;
    }
});

// Cursor Logic
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    follower.style.left = e.clientX + 'px';
    follower.style.top = e.clientY + 'px';
});

// Particle System
function createParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        // Random properties
        const size = Math.random() * 10 + 5;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = '100vh';
        particle.style.animationDuration = (Math.random() * 5 + 5) + 's';
        particle.style.opacity = Math.random() * 0.5 + 0.2;

        container.appendChild(particle);

        // Remove after animation
        setTimeout(() => {
            particle.remove();
        }, 10000);
    }
}

setInterval(createParticles, 1000);

// Screen Transitions
function switchScreen(newScreenName) {
    // Hide all screens
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
        screen.style.opacity = 0;
    });

    // Show new screen
    const target = screens[newScreenName];
    target.classList.add('active');
    setTimeout(() => {
        target.style.opacity = 1;
    }, 100);

    currentScreen = newScreenName;
}

// Landing Page Logic
const landingText = document.getElementById('landing-text');
const phrase = "Happy Valentine's Day ❤️";
let charIndex = 0;

function typeWriter() {
    if (charIndex < phrase.length) {
        landingText.innerHTML += phrase.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 100);
    }
}

// Start typing on load
window.onload = () => {
    typeWriter();
    createParticles();
};

// Transition from Landing
screens.landing.addEventListener('click', () => {
    // Play sound if not muted (handled by browser policy, might need interaction first)
    if (!isMuted) bgMusic.play();
    switchScreen('quizIntro');

    setTimeout(() => {
        switchScreen('q1');
    }, 3000); // 3 seconds for intro
});

// Quiz Logic
const answers = {
    q1: 'c', // Sandhu
    q2: 'd', // Bujji
    q3: 'a'  // Butter Bun
};

document.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const selected = e.target.dataset.answer;
        const currentQ = currentScreen; // q1, q2, or q3

        if (answers[currentQ] === selected) {
            handleCorrectAnswer(currentQ);
        } else {
            handleWrongAnswer();
        }
    });
});

function handleCorrectAnswer(question) {
    let msg, title;

    if (question === 'q1') {
        title = "Correct! 😍✨";
        msg = "Of course! How can it be anyone else?";
    } else if (question === 'q2') {
        title = "Exactlyyy! 🎶";
        msg = "That voice is pure magic 🥹";
    } else if (question === 'q3') {
        title = "You know me too well 😚💕";
        msg = "";
    }

    showPopup(title, msg, () => {
        if (question === 'q1') switchScreen('q2');
        else if (question === 'q2') switchScreen('q3');
        else if (question === 'q3') handleGrandSuccess();
    });
}

function handleWrongAnswer() {
    showPopup("Oh no! You are Totally Wrong 😜", "Try again from the start!", () => {
        location.reload(); // Reset everything
    }, "Retry");
}

function handleGrandSuccess() {
    showPopup("You have won the Quiz 🏆", "and also won my Heart ❤️", () => {
        startProposal();
    }, "Proceed");
}

function showPopup(title, msg, callback, btnText = "Next") {
    popupTitle.textContent = title;
    popupMessage.textContent = msg;
    popupBtn.textContent = btnText;
    popupOverlay.classList.add('active');

    // Create one-time event listener
    const handler = () => {
        popupOverlay.classList.remove('active');
        popupBtn.removeEventListener('click', handler);
        callback();
    };

    popupBtn.addEventListener('click', handler);
}

// Proposal Logic
function startProposal() {
    switchScreen('proposal');
    const propText = document.getElementById('proposal-text');
    propText.style.opacity = 0;

    // Reset text for typing effect
    propText.innerHTML = "";
    const proposalPhrase = "Will You Be My Valentine Sandhya? 💖";
    let pIndex = 0;

    propText.style.opacity = 1;
    function typeProposal() {
        if (pIndex < proposalPhrase.length) {
            propText.innerHTML += proposalPhrase.charAt(pIndex);
            pIndex++;
            setTimeout(typeProposal, 100);
        }
    }
    typeProposal();
}

const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');

noBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    noClickCount++;
    const texts = [
        "Are you sure? 🥺",
        "Think again 😏",
        "This is getting suspicious 😜",
        "You don’t really mean that 😌"
    ];

    if (noClickCount <= 4) {
        // Show popup for each stage
        showPopup("Wait!", texts[noClickCount - 1], () => {
            // After popup closes:
            // Move button
            const x = Math.random() * 200 - 100;
            const y = Math.random() * 200 - 100;
            noBtn.style.transform = `translate(${x}px, ${y}px)`;

            // Grow YES button
            const scale = 1 + (noClickCount * 0.5);
            yesBtn.style.transform = `scale(${scale})`;
            yesBtn.classList.add('bounce');
            setTimeout(() => yesBtn.classList.remove('bounce'), 500); // Remove animation class

            if (noClickCount === 4) {
                noBtn.style.display = 'none';
                yesBtn.style.transform = 'scale(2)';
            }
        }, "Close");
    }
});

yesBtn.addEventListener('click', () => {
    switchScreen('success');
    triggerConfetti();
});

// Success Screen
function triggerConfetti() {
    // Simple confetti using particles system or additional logic
    // For now, intensifying the existing particle system
    setInterval(createParticles, 100); // 10x more particles
}

// Hidden Feature
let lastClick = 0;
document.addEventListener('click', (e) => {
    if (currentScreen === 'success') {
        const now = new Date().getTime();
        if (now - lastClick < 300) {
            // Double click detected
            document.querySelector('.hidden-hint').style.display = 'none';
            document.getElementById('hidden-message').style.display = 'block';
            document.getElementById('hidden-message').classList.remove('hidden');
        }
        lastClick = now;
    }
});

const music = document.getElementById("bg-music");

music.volume = 0; // start silent

document.addEventListener("click", function startMusic() {
    music.play().catch(err => console.log(err));

    // Smooth fade in
    let fade = setInterval(() => {
        if (music.volume < 0.5) {
            music.volume += 0.02;
        } else {
            clearInterval(fade);
        }
    }, 200);

    document.removeEventListener("click", startMusic);
});



muteBtn.addEventListener("click", function () {
    if (music.paused) {
        music.play();
        muteBtn.textContent = "🔊";
    } else {
        music.pause();
        muteBtn.textContent = "🔇";
    }
});

