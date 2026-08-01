document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       DATA STRUCTURES & STATE MANAGEMENT
       ========================================================================== */
    const loadingTexts = [
        "Looking for every reason I love you...",
        "Remembering our conversations...",
        "Thinking about us...",
        "Almost ready...",
        "Done ❤️"
    ];

    const quizQuestions = [
        {
            question: "Favourite football player",
            options: ["Lionel Messi", "Cristiano Ronaldo", "Neymar Jr", "Kylian Mbappé"],
            correctIndex: 1
        },
        {
            question: "Favourite hobby",
            options: ["Reading", "Cooking", "Gaming", "Dancing"],
            correctIndex: 2
        },
        {
            question: "Favourite music",
            options: ["Classical", "Hip Hop / Rap", "Pop", "Rock"],
            correctIndex: 1
        },
        {
            question: "Favourite person",
            options: ["Babbyyyyyyy ❤️", "Nobody", "A Celebrity", "Someone Else"],
            correctIndex: 0
        },
        {
            question: "What do you call me?",
            options: ["Dude", "Bro", "Jaanu ❤️", "Hey You"],
            correctIndex: 2
        },
        {
            question: "How did we meet?",
            options: ["Through Friends", "Random Yappers GC ❤️", "At School", "On Instagram"],
            correctIndex: 1
        },
        {
            question: "When did we confess?",
            options: ["15 May", "27 June ❤️", "10 August", "1 December"],
            correctIndex: 1
        },
        {
            question: "What do we have in common?",
            options: ["Nothing", "A few things", "Almost everything ❤️", "Just music taste"],
            correctIndex: 2
        },
        {
            question: "Which word do you say the most?",
            options: ["Um", "Like ❤️", "Basically", "Actually"],
            correctIndex: 1
        },
        {
            question: "Who was this website made for?",
            options: ["Babbyyyyyyy ❤️", "Just a test", "Everyone", "Myself"],
            correctIndex: 0
        }
    ];

    const endingLetterLines = [
        "If I could meet you again,\n",
        "I'd still choose you.\n",
        "Again.\n",
        "And again.\n\n",
        "Thank you for being my safe place.\n",
        "Thank you for every laugh.\n",
        "Every fight.\n",
        "Every \"Like...\"\n",
        "Every late night.\n",
        "Every memory.\n\n",
        "Happy Girlfriend's Day.\n",
        "I love you.\n",
        "Always.\n\n",
        "--- Your Jaanu ❤️"
    ];

    let currentQuestionIndex = 0;

    /* ==========================================================================
       DOM ELEMENTS
       ========================================================================== */
    const screens = {
        loading: document.getElementById('screen-loading'),
        welcome: document.getElementById('screen-welcome'),
        request: document.getElementById('screen-request'),
        quiz: document.getElementById('screen-quiz'),
        memoryGc: document.getElementById('screen-memory-gc'),
        memoryDate: document.getElementById('screen-memory-date'),
        drunkConfession: document.getElementById('screen-drunk-confession'),
        memoryLike: document.getElementById('screen-memory-like'),
        voice: document.getElementById('screen-voice'),
        endingLetter: document.getElementById('screen-ending-letter'),
        countdown: document.getElementById('screen-countdown'),
        final: document.getElementById('screen-final')
    };

    const loadingTextEl = document.getElementById('loading-text');
    const loadingBarEl = document.getElementById('loading-bar');

    const btnWelcomeNext = document.getElementById('btn-welcome-next');
    const btnRequestNext = document.getElementById('btn-request-next');
    
    const quizProgressText = document.getElementById('quiz-progress-text');
    const quizQuestionEl = document.getElementById('quiz-question');
    const quizOptionsEl = document.getElementById('quiz-options');

    const btnGcContinue = document.getElementById('btn-gc-continue');
    const btnDateContinue = document.getElementById('btn-date-continue');
    const btnDrunkContinue = document.getElementById('btn-drunk-continue');
    const btnLikeContinue = document.getElementById('btn-like-continue');
    const btnVoiceContinue = document.getElementById('btn-voice-continue');

    const typewriterContainer = document.getElementById('typewriter-container');
    const countdownNumberEl = document.getElementById('countdown-number');
    const heartsContainer = document.getElementById('hearts-container');

    /* ==========================================================================
       SCREEN NAVIGATION HELPER
       ========================================================================== */
    function showScreen(targetScreen) {
        Object.values(screens).forEach(screen => {
            screen.classList.remove('active');
        });
        setTimeout(() => {
            targetScreen.classList.add('active');
        }, 50);
    }

    /* ==========================================================================
       FLOATING HEARTS GENERATOR
       ========================================================================== */
    function createFloatingHearts() {
        const heartSymbols = ['❤️', '💖', '💕', '💗', '💓'];
        const count = 18;

        for (let i = 0; i < count; i++) {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = `${Math.random() * 100}vw`;
            heart.style.animationDuration = `${6 + Math.random() * 6}s`;
            heart.style.animationDelay = `${Math.random() * 5}s`;
            heart.style.fontSize = `${1 + Math.random() * 1.2}rem`;
            heartsContainer.appendChild(heart);
        }
    }

    /* ==========================================================================
       1. LOADING SCREEN LOGIC
       ========================================================================== */
    function startLoadingSequence() {
        let textIndex = 0;
        const totalDuration = 5000; // 5 seconds
        const stepTime = 1000; // 1 second per text line

        // Smooth progress bar update
        let startTime = null;
        function updateProgress(timestamp) {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min((elapsed / totalDuration) * 100, 100);
            loadingBarEl.style.width = `${progress}%`;

            if (elapsed < totalDuration) {
                requestAnimationFrame(updateProgress);
            }
        }
        requestAnimationFrame(updateProgress);

        // Text transition interval
        const textInterval = setInterval(() => {
            textIndex++;
            if (textIndex < loadingTexts.length) {
                loadingTextEl.style.opacity = '0';
                setTimeout(() => {
                    loadingTextEl.innerText = loadingTexts[textIndex];
                    loadingTextEl.style.opacity = '1';
                }, 200);
            } else {
                clearInterval(textInterval);
                setTimeout(() => {
                    showScreen(screens.welcome);
                }, 600);
            }
        }, stepTime);
    }

    /* ==========================================================================
       4. QUIZ LOGIC
       ========================================================================== */
    function renderQuizQuestion() {
        const currentData = quizQuestions[currentQuestionIndex];
        quizProgressText.innerText = `Question ${currentQuestionIndex + 1} of 10`;
        quizQuestionEl.innerText = currentData.question;
        quizOptionsEl.innerHTML = '';

        currentData.options.forEach((optionText, index) => {
            const button = document.createElement('button');
            button.classList.add('option-btn');
            button.innerHTML = `<span>${optionText}</span>`;
            button.addEventListener('click', () => handleOptionClick(index, button));
            quizOptionsEl.appendChild(button);
        });
    }

    function handleOptionClick(selectedIndex, buttonEl) {
        const currentData = quizQuestions[currentQuestionIndex];

        if (selectedIndex === currentData.correctIndex) {
            buttonEl.classList.add('correct');
            // Lock all buttons
            const allButtons = quizOptionsEl.querySelectorAll('.option-btn');
            allButtons.forEach(btn => btn.style.pointerEvents = 'none');

            setTimeout(() => {
                handleQuizProgression();
            }, 700);
        } else {
            buttonEl.classList.add('shake');
            setTimeout(() => {
                buttonEl.classList.remove('shake');
            }, 400);
        }
    }

    function handleQuizProgression() {
        // Intercept after specific questions
        if (currentQuestionIndex === 5) { // Q6 finished
            showScreen(screens.memoryGc);
        } else if (currentQuestionIndex === 6) { // Q7 finished
            showScreen(screens.memoryDate);
        } else if (currentQuestionIndex === 8) { // Q9 finished
            showScreen(screens.memoryLike);
        } else if (currentQuestionIndex === 9) { // Q10 finished
            showScreen(screens.voice);
        } else {
            currentQuestionIndex++;
            renderQuizQuestion();
            showScreen(screens.quiz);
        }
    }

    /* ==========================================================================
       10. TYPEWRITER EFFECT & COUNTDOWN
       ========================================================================== */
    function startTypewriter() {
        typewriterContainer.innerHTML = '';
        let lineIndex = 0;
        let charIndex = 0;

        const cursor = document.createElement('span');
        cursor.classList.add('cursor');

        function type() {
            if (lineIndex < endingLetterLines.length) {
                const currentLine = endingLetterLines[lineIndex];
                if (charIndex < currentLine.length) {
                    typewriterContainer.innerHTML = typewriterContainer.innerHTML.replace('<span class="cursor"></span>', '');
                    typewriterContainer.innerHTML += currentLine.charAt(charIndex);
                    typewriterContainer.appendChild(cursor);
                    charIndex++;
                    setTimeout(type, 45);
                } else {
                    lineIndex++;
                    charIndex = 0;
                    setTimeout(type, 200);
                }
            } else {
                // Typewriter completed -> Trigger Countdown after brief pause
                setTimeout(() => {
                    startCountdown();
                }, 2000);
            }
        }

        type();
    }

    function startCountdown() {
        showScreen(screens.countdown);
        let count = 3;
        countdownNumberEl.innerText = count;

        const interval = setInterval(() => {
            count--;
            if (count > 0) {
                countdownNumberEl.innerText = count;
                // Restart animation pulse
                countdownNumberEl.style.animation = 'none';
                void countdownNumberEl.offsetWidth; // Trigger reflow
                countdownNumberEl.style.animation = 'countPulse 0.9s ease-in-out infinite';
            } else {
                clearInterval(interval);
                showScreen(screens.final);
            }
        }, 1000);
    }

    /* ==========================================================================
       EVENT LISTENERS
       ========================================================================== */
    btnWelcomeNext.addEventListener('click', () => {
        showScreen(screens.request);
    });

    btnRequestNext.addEventListener('click', () => {
        currentQuestionIndex = 0;
        renderQuizQuestion();
        showScreen(screens.quiz);
    });

    btnGcContinue.addEventListener('click', () => {
        currentQuestionIndex = 6; // Move to Q7
        renderQuizQuestion();
        showScreen(screens.quiz);
    });

    btnDateContinue.addEventListener('click', () => {
        showScreen(screens.drunkConfession);
    });

    btnDrunkContinue.addEventListener('click', () => {
        currentQuestionIndex = 7; // Move to Q8
        renderQuizQuestion();
        showScreen(screens.quiz);
    });

    btnLikeContinue.addEventListener('click', () => {
        currentQuestionIndex = 9; // Move to Q10
        renderQuizQuestion();
        showScreen(screens.quiz);
    });

    btnVoiceContinue.addEventListener('click', () => {
        showScreen(screens.endingLetter);
        startTypewriter();
    });

    /* ==========================================================================
       INITIALIZATION
       ========================================================================== */
    createFloatingHearts();
    startLoadingSequence();
});