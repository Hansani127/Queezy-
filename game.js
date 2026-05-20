// ============================================
// QUEEZY QUIZ APP - WEBSITE LOGIC
// ============================================

// ============================================
// QUESTIONS DATABASE
// ============================================

const questionsDB = {
    Science: [
        { question: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], correct: 2 },
        { question: "What planet is known as the Red Planet?", options: ["Venus", "Jupiter", "Mars", "Saturn"], correct: 2 },
        { question: "What is the speed of light?", options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "100,000 km/s"], correct: 0 },
        { question: "Which gas do plants absorb from the air?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], correct: 1 },
        { question: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Platinum"], correct: 2 },
        { question: "How many bones are in the adult human body?", options: ["206", "208", "210", "212"], correct: 0 }
    ],
    Geography: [
        { question: "Which is the largest ocean on Earth?", options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], correct: 3 },
        { question: "What is the capital city of Japan?", options: ["Beijing", "Seoul", "Tokyo", "Bangkok"], correct: 2 },
        { question: "Which country has the largest population?", options: ["India", "China", "USA", "Indonesia"], correct: 0 },
        { question: "What is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], correct: 1 },
        { question: "Which continent is Egypt located in?", options: ["Asia", "Africa", "Europe", "South America"], correct: 1 },
        { question: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], correct: 1 }
    ],
    History: [
        { question: "In which year did World War II end?", options: ["1943", "1944", "1945", "1946"], correct: 2 },
        { question: "Who was the first President of the United States?", options: ["Thomas Jefferson", "George Washington", "John Adams", "Abraham Lincoln"], correct: 1 },
        { question: "When did the Berlin Wall fall?", options: ["1987", "1988", "1989", "1990"], correct: 2 },
        { question: "Who discovered America in 1492?", options: ["Ferdinand Magellan", "Christopher Columbus", "Vasco da Gama", "James Cook"], correct: 1 },
        { question: "Ancient Egypt was built along which river?", options: ["Tigris", "Euphrates", "Nile", "Jordan"], correct: 2 },
        { question: "In which year did World War I begin?", options: ["1912", "1913", "1914", "1915"], correct: 2 }
    ],
    Technology: [
        { question: "Who founded Microsoft?", options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Elon Musk"], correct: 1 },
        { question: "What does CPU stand for?", options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Central Processor Unit"], correct: 1 },
        { question: "What year was the first iPhone released?", options: ["2005", "2006", "2007", "2008"], correct: 2 },
        { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], correct: 0 },
        { question: "Which company owns the Android operating system?", options: ["Apple", "Microsoft", "Google", "Samsung"], correct: 2 },
        { question: "What is the main programming language for Android apps?", options: ["Swift", "Kotlin", "Python", "C#"], correct: 1 }
    ],
    Sports: [
        { question: "How many players are on a standard soccer team?", options: ["9", "10", "11", "12"], correct: 2 },
        { question: "Which country won the 2022 FIFA World Cup?", options: ["France", "Brazil", "Argentina", "Germany"], correct: 2 },
        { question: "How many rings are in the Olympic symbol?", options: ["4", "5", "6", "7"], correct: 1 },
        { question: "What sport uses a shuttlecock?", options: ["Tennis", "Badminton", "Squash", "Table Tennis"], correct: 1 },
        { question: "In which sport is the Stanley Cup awarded?", options: ["Basketball", "Baseball", "Ice Hockey", "American Football"], correct: 2 },
        { question: "How many points is a touchdown worth in American football?", options: ["5", "6", "7", "8"], correct: 1 }
    ],
    Entertainment: [
        { question: "Who wrote 'Romeo and Juliet'?", options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], correct: 1 },
        { question: "Which movie won Best Picture at the 2023 Oscars?", options: ["Avatar: The Way of Water", "Top Gun: Maverick", "Everything Everywhere All At Once", "Elvis"], correct: 2 },
        { question: "Who is the main character in the Harry Potter series?", options: ["Ron Weasley", "Hermione Granger", "Harry Potter", "Draco Malfoy"], correct: 2 },
        { question: "What band was Freddie Mercury the lead singer of?", options: ["The Beatles", "Queen", "Led Zeppelin", "Pink Floyd"], correct: 1 },
        { question: "Which Disney movie features the character Elsa?", options: ["Tangled", "Frozen", "Moana", "Brave"], correct: 1 },
        { question: "Who directed the movie 'Inception'?", options: ["Steven Spielberg", "Christopher Nolan", "Quentin Tarantino", "Martin Scorsese"], correct: 1 }
    ]
};

const categories = [
    { name: "Science", emoji: "🔬", color: "#00CEC9" },
    { name: "Geography", emoji: "🌍", color: "#0984E3" },
    { name: "History", emoji: "🏛️", color: "#E17055" },
    { name: "Technology", emoji: "💻", color: "#6C5CE7" },
    { name: "Sports", emoji: "⚽", color: "#00B894" },
    { name: "Entertainment", emoji: "🎬", color: "#FD79A8" }
];

// ============================================
// GAME STATE
// ============================================

const state = {
    currentQuestion: 0,
    score: 0,
    timer: 15,
    timerInterval: null,
    answered: false,
    selectedQuestions: [],
    selectedCategory: null,
    correctCount: 0,
    wrongCount: 0,
    timeUsed: [],
    leaderboard: [
        { name: "Alex King", avatar: "👑", score: 50, category: "Science", date: "2026-05-19" },
        { name: "Sam Lee", avatar: "🚀", score: 45, category: "Technology", date: "2026-05-18" },
        { name: "Mia Chen", avatar: "🌟", score: 40, category: "History", date: "2026-05-17" },
        { name: "Jordan Smith", avatar: "🔥", score: 35, category: "Sports", date: "2026-05-16" },
        { name: "Taylor Ray", avatar: "💎", score: 30, category: "Geography", date: "2026-05-15" },
        { name: "Riley Park", avatar: "🎯", score: 28, category: "Entertainment", date: "2026-05-14" },
        { name: "Casey Blake", avatar: "⚡", score: 25, category: "Science", date: "2026-05-13" },
        { name: "Avery Hill", avatar: "🌈", score: 20, category: "Technology", date: "2026-05-12" }
    ]
};

// ============================================
// DOM ELEMENTS
// ============================================

const elements = {
    // Sections
    homeSection: document.getElementById('home-section'),
    categoriesSection: document.getElementById('categories-section'),
    quizSection: document.getElementById('quiz-section'),
    resultsSection: document.getElementById('results-section'),
    leaderboardSection: document.getElementById('leaderboard-section'),
    
    // Navigation
    navLinks: document.querySelectorAll('.nav-link'),
    
    // Home
    startQuizBtn: document.getElementById('start-quiz-btn'),
    howToPlayBtn: document.getElementById('how-to-play-btn'),
    
    // Categories
    categoriesGrid: document.getElementById('categories-grid'),
    
    // Quiz
    quizCategory: document.getElementById('quiz-category'),
    questionCounter: document.getElementById('question-counter'),
    timer: document.getElementById('timer'),
    timerProgress: document.getElementById('timer-progress'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    currentScore: document.getElementById('current-score'),
    nextBtn: document.getElementById('next-btn'),
    
    // Results
    finalScore: document.getElementById('final-score'),
    totalScore: document.getElementById('total-score'),
    scoreProgress: document.getElementById('score-progress'),
    scorePercentage: document.getElementById('score-percentage'),
    scoreMessage: document.getElementById('score-message'),
    correctCount: document.getElementById('correct-count'),
    wrongCount: document.getElementById('wrong-count'),
    avgTime: document.getElementById('avg-time'),
    playAgainBtn: document.getElementById('play-again-btn'),
    backHomeBtn: document.getElementById('back-home-btn'),
    
    // Leaderboard
    leaderboardList: document.getElementById('leaderboard-list'),
    
    // Modal
    howToModal: document.getElementById('how-to-modal'),
    modalClose: document.getElementById('modal-close'),
    modalStartBtn: document.getElementById('modal-start-btn')
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function showSection(sectionId) {
    // Hide all sections
    elements.homeSection.classList.add('hidden');
    elements.categoriesSection.classList.add('hidden');
    elements.quizSection.classList.add('hidden');
    elements.resultsSection.classList.add('hidden');
    elements.leaderboardSection.classList.add('hidden');
    
    // Show target section
    document.getElementById(sectionId).classList.remove('hidden');
    
    // Update nav active state
    const sectionMap = {
        'home-section': 'home',
        'categories-section': 'categories',
        'leaderboard-section': 'leaderboard'
    };
    
    elements.navLinks.forEach(link => {
        link.classList.remove('active');
        if (sectionMap[sectionId] === link.dataset.section) {
            link.classList.add('active');
        }
    });
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// ============================================
// NAVIGATION
// ============================================

elements.navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const section = link.dataset.section;
        
        if (section === 'home') {
            showSection('home-section');
        } else if (section === 'categories') {
            renderCategories();
            showSection('categories-section');
        } else if (section === 'leaderboard') {
            renderLeaderboard();
            showSection('leaderboard-section');
        }
    });
});

// ============================================
// HOME SECTION
// ============================================

elements.startQuizBtn.addEventListener('click', () => {
    renderCategories();
    showSection('categories-section');
});

elements.howToPlayBtn.addEventListener('click', () => {
    elements.howToModal.classList.remove('hidden');
});

elements.modalClose.addEventListener('click', () => {
    elements.howToModal.classList.add('hidden');
});

elements.modalStartBtn.addEventListener('click', () => {
    elements.howToModal.classList.add('hidden');
    renderCategories();
    showSection('categories-section');
});

// Close modal on overlay click
document.querySelector('.modal-overlay').addEventListener('click', () => {
    elements.howToModal.classList.add('hidden');
});

// ============================================
// CATEGORY SELECTION
// ============================================

function renderCategories() {
    elements.categoriesGrid.innerHTML = '';
    
    categories.forEach(cat => {
        const card = document.createElement('div');
        card.className = 'category-card';
        card.innerHTML = `
            <div class="category-emoji">${cat.emoji}</div>
            <div class="category-name">${cat.name}</div>
            <div class="category-count">${questionsDB[cat.name].length} questions</div>
        `;
        card.addEventListener('click', () => selectCategory(cat.name));
        elements.categoriesGrid.appendChild(card);
    });
}

function selectCategory(categoryName) {
    state.selectedCategory = categoryName;
    initQuiz();
}

// ============================================
// TIMER FUNCTIONS
// ============================================

function startTimer() {
    state.timer = 15;
    updateTimerDisplay();
    
    // Remove warning
    document.querySelector('.timer-box').classList.remove('timer-warning');
    
    state.timerInterval = setInterval(() => {
        state.timer--;
        updateTimerDisplay();
        
        if (state.timer <= 5) {
            document.querySelector('.timer-box').classList.add('timer-warning');
        }
        
        if (state.timer <= 0) {
            clearInterval(state.timerInterval);
            handleTimeUp();
        }
    }, 1000);
}

function updateTimerDisplay() {
    elements.timer.textContent = state.timer;
    const percentage = (state.timer / 15) * 100;
    elements.timerProgress.setAttribute('stroke-dasharray', `${percentage}, 100`);
}

function stopTimer() {
    clearInterval(state.timerInterval);
    state.timeUsed.push(15 - state.timer);
}

function handleTimeUp() {
    state.answered = true;
    state.wrongCount++;
    
    const options = document.querySelectorAll('.option');
    const correctIndex = state.selectedQuestions[state.currentQuestion].correct;
    
    options.forEach((opt, index) => {
        opt.classList.add('disabled');
        if (index === correctIndex) {
            opt.classList.add('correct');
        }
    });
    
    elements.nextBtn.classList.remove('hidden');
}

// ============================================
// QUIZ FUNCTIONS
// ============================================

function initQuiz() {
    state.currentQuestion = 0;
    state.score = 0;
    state.answered = false;
    state.correctCount = 0;
    state.wrongCount = 0;
    state.timeUsed = [];
    
    // Get 5 random questions from selected category
    const categoryQuestions = questionsDB[state.selectedCategory] || questionsDB.Science;
    state.selectedQuestions = shuffleArray(categoryQuestions).slice(0, 5);
    
    elements.totalScore.textContent = state.selectedQuestions.length * 10;
    elements.currentScore.textContent = '0';
    
    showSection('quiz-section');
    loadQuestion();
}

function loadQuestion() {
    const question = state.selectedQuestions[state.currentQuestion];
    
    state.answered = false;
    elements.nextBtn.classList.add('hidden');
    
    elements.quizCategory.textContent = state.selectedCategory;
    elements.questionCounter.textContent = `Question ${state.currentQuestion + 1} of ${state.selectedQuestions.length}`;
    elements.questionText.textContent = question.question;
    
    elements.optionsContainer.innerHTML = '';
    
    const letters = ['A', 'B', 'C', 'D'];
    question.options.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'option';
        optionEl.innerHTML = `
            <div class="option-letter">${letters[index]}</div>
            <div class="option-text">${option}</div>
        `;
        optionEl.addEventListener('click', () => handleAnswer(index));
        elements.optionsContainer.appendChild(optionEl);
    });
    
    startTimer();
}

function handleAnswer(selectedIndex) {
    if (state.answered) return;
    
    state.answered = true;
    stopTimer();
    
    const question = state.selectedQuestions[state.currentQuestion];
    const options = document.querySelectorAll('.option');
    const isCorrect = selectedIndex === question.correct;
    
    options.forEach(opt => opt.classList.add('disabled'));
    
    if (isCorrect) {
        options[selectedIndex].classList.add('correct');
        state.score += 10;
        state.correctCount++;
    } else {
        options[selectedIndex].classList.add('wrong');
        options[question.correct].classList.add('correct');
        state.wrongCount++;
    }
    
    elements.currentScore.textContent = state.score;
    elements.nextBtn.classList.remove('hidden');
}

elements.nextBtn.addEventListener('click', () => {
    state.currentQuestion++;
    
    if (state.currentQuestion < state.selectedQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

// ============================================
// RESULTS FUNCTIONS
// ============================================

function showResults() {
    showSection('results-section');
    
    const totalQuestions = state.selectedQuestions.length;
    const maxScore = totalQuestions * 10;
    const percentage = Math.round((state.score / maxScore) * 100);
    const avgTime = state.timeUsed.length > 0 
        ? Math.round(state.timeUsed.reduce((a, b) => a + b, 0) / state.timeUsed.length) 
        : 0;
    
    // Save to leaderboard
    saveToLeaderboard();
    
    // Animate score
    animateValue(elements.finalScore, 0, state.score, 1000);
    
    elements.correctCount.textContent = state.correctCount;
    elements.wrongCount.textContent = state.wrongCount;
    elements.avgTime.textContent = `${avgTime}s`;
    elements.scorePercentage.textContent = `${percentage}%`;
    
    // Animate progress circle
    setTimeout(() => {
        elements.scoreProgress.setAttribute('stroke-dasharray', `${percentage}, 100`);
    }, 300);
    
    // Set message based on score
    let message = '';
    let trophy = '🏆';
    if (percentage >= 90) {
        message = '🌟 Outstanding! You are a genius!';
        trophy = '🌟';
    } else if (percentage >= 70) {
        message = '🎉 Great job! Well done!';
        trophy = '🏆';
    } else if (percentage >= 50) {
        message = '👍 Good effort! Keep practicing!';
        trophy = '🥈';
    } else {
        message = '📚 Keep learning! You will improve!';
        trophy = '📚';
    }
    elements.scoreMessage.textContent = message;
    document.querySelector('.result-trophy').textContent = trophy;
}

function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = end > start ? 1 : -1;
    const stepTime = Math.abs(Math.floor(duration / range));
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        element.textContent = current;
        if (current === end) clearInterval(timer);
    }, stepTime > 0 ? stepTime : 10);
}

function saveToLeaderboard() {
    const entry = {
        name: "You",
        avatar: "🎯",
        score: state.score,
        category: state.selectedCategory,
        date: new Date().toISOString().split('T')[0]
    };
    state.leaderboard.unshift(entry);
    state.leaderboard.sort((a, b) => b.score - a.score);
    state.leaderboard = state.leaderboard.slice(0, 10);
}

elements.playAgainBtn.addEventListener('click', () => {
    renderCategories();
    showSection('categories-section');
});

elements.backHomeBtn.addEventListener('click', () => {
    showSection('home-section');
});

// ============================================
// LEADERBOARD
// ============================================

function renderLeaderboard() {
    elements.leaderboardList.innerHTML = '';
    
    state.leaderboard.forEach((entry, index) => {
        const item = document.createElement('div');
        item.className = 'leaderboard-item';
        
        let rankClass = '';
        if (index === 0) rankClass = 'gold';
        else if (index === 1) rankClass = 'silver';
        else if (index === 2) rankClass = 'bronze';
        
        item.innerHTML = `
            <div class="leaderboard-rank ${rankClass}">${index + 1}</div>
            <div class="leaderboard-avatar">${entry.avatar}</div>
            <div class="leaderboard-info">
                <div class="leaderboard-name">${entry.name}</div>
                <div class="leaderboard-detail">${entry.category} • ${entry.date}</div>
            </div>
            <div class="leaderboard-score">${entry.score}</div>
        `;
        elements.leaderboardList.appendChild(item);
    });
}

// ============================================
// KEYBOARD SUPPORT
// ============================================

document.addEventListener('keydown', (e) => {
    // Number keys 1-4 for options
    if (e.key >= '1' && e.key <= '4' && !state.answered && !elements.quizSection.classList.contains('hidden')) {
        handleAnswer(parseInt(e.key) - 1);
    }
    // Enter or Space for next button
    if ((e.key === 'Enter' || e.key === ' ') && !elements.nextBtn.classList.contains('hidden')) {
        e.preventDefault();
        elements.nextBtn.click();
    }
    // Escape to close modal
    if (e.key === 'Escape' && !elements.howToModal.classList.contains('hidden')) {
        elements.howToModal.classList.add('hidden');
    }
});

// ============================================
// INITIALIZE
// ============================================

window.addEventListener('DOMContentLoaded', () => {
    showSection('home-section');
});