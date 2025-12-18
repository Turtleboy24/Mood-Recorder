// Mood Data & Assets
const MOODS = [
    {
        id: 'amazing',
        label: 'Amazing',
        color: 'var(--mood-amazing)',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line><path d="M12 21v-2"></path><path d="M12 5V3"></path><path d="M21 12h-2"></path><path d="M5 12H3"></path></svg>`,
        // Replaced with custom "Star Eyes" or similar feeling below in render if needed, but using standard emoji-like SVG for consistency
        // Let's use custom paths for distinctive faces
        svgPath: `<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8 14s1.5 2 4 2 4-2 4-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9 9 l1 -1 m4 1 l-1 -1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="9" r="1" fill="currentColor"/>`,
        title: "That's wonderful!",
        tips: [
            "Capture this feeling! What went right?",
            "Share this energy with someone you care about.",
            "Take a photo or write down what made you smile.",
            "Use this momentum to tackle a goal."
        ]
    },
    {
        id: 'good',
        label: 'Good',
        color: 'var(--mood-good)',
        svgPath: `<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8 14s1.5 2 4 2 4-2 4-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="9" r="1.5" fill="currentColor"/><circle cx="15" cy="9" r="1.5" fill="currentColor"/>`,
        title: "Glad to hear it.",
        tips: [
            "Keep doing what makes you feel balanced.",
            "Take a moment to appreciate the small things.",
            "Stay hydrated and keep the vibe going.",
            "A short walk might make it even better."
        ]
    },
    {
        id: 'neutral',
        label: 'Okay',
        color: 'var(--mood-neutral)',
        svgPath: `<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none"/><line x1="8" y1="15" x2="16" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="9" r="1.5" fill="currentColor"/><circle cx="15" cy="9" r="1.5" fill="currentColor"/>`,
        title: "Just okay is okay.",
        tips: [
            "Sometimes a pause is all we need.",
            "Maybe listen to your favorite song?",
            "Take 5 deep breaths to center yourself.",
            "It's a good time for a quick stretch."
        ]
    },
    {
        id: 'sad',
        label: 'Sad',
        color: 'var(--mood-sad)',
        svgPath: `<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none"/><path d="M16 16s-1.5-2-4-2-4 2-4 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="9" r="1.5" fill="currentColor"/><circle cx="15" cy="9" r="1.5" fill="currentColor"/><path d="M15 10c0 .5-.5 1-1 1" stroke="currentColor" stroke-width="1" opacity="0.5"/>`,
        title: "It's tough right now.",
        tips: [
            "Be gentle with yourself today.",
            "It's okay to not be okay.",
            "Try writing down one thing you're grateful for, no matter how small.",
            "Reach out to a friend if you feel up to it."
        ]
    },
    {
        id: 'angry',
        label: 'Stressed',
        color: 'var(--mood-angry)',
        svgPath: `<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none"/><path d="M16 16s-1.5-2-4-2-4 2-4 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M7.5 8l2.5 2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M16.5 8l-2.5 2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="11.5" r="1.5" fill="currentColor"/><circle cx="15" cy="11.5" r="1.5" fill="currentColor"/>`,
        title: "Deep breaths.",
        tips: [
            "Step away from the situation for a moment.",
            "Try the 4-7-8 breathing technique.",
            "Write it all out—get the frustration out of your system.",
            "Physical movement can help release tension."
        ]
    }
];

// DOM Elements
const moodSelection = document.getElementById('moodSelection');
const reflectionCard = document.getElementById('reflectionCard');
const reflectionInput = document.getElementById('reflectionInput');
const selectedMoodIcon = document.getElementById('selectedMoodIcon');
const feedbackTitle = document.getElementById('feedbackTitle');
const feedbackText = document.getElementById('feedbackText');
const logBtn = document.getElementById('logBtn');
const cancelBtn = document.getElementById('cancelBtn');
const historyList = document.getElementById('historyList');
const dateDisplay = document.getElementById('dateDisplay');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

let currentMood = null;

// Initialize
function init() {
    renderMoods();
    renderHistory();
    updateDate();
}

// Render Mood Grid
function renderMoods() {
    moodSelection.innerHTML = MOODS.map(mood => `
        <div class="mood-btn" data-id="${mood.id}" style="--hover-color: ${mood.color}">
            <svg viewBox="0 0 24 24" width="48" height="48" style="color: ${mood.color};">
                ${mood.svgPath}
            </svg>
            <span class="mood-label">${mood.label}</span>
        </div>
    `).join('');

    // Attach listeners
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.addEventListener('click', () => selectMood(btn.dataset.id));
    });
}

// Handle Mood Selection
function selectMood(moodId) {
    const mood = MOODS.find(m => m.id === moodId);
    if (!mood) return;

    currentMood = mood;

    // UI Update
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.classList.remove('selected');
        if (btn.dataset.id === moodId) btn.classList.add('selected');
    });

    // Show Reflection Card
    reflectionCard.classList.remove('hidden');

    // Update Feedback
    selectedMoodIcon.innerHTML = `<svg viewBox="0 0 24 24" width="40" height="40" style="color: ${mood.color}">${mood.svgPath}</svg>`;
    feedbackTitle.innerText = mood.title;
    feedbackText.innerText = getRandomTip(mood.tips);

    // Scroll to reflection
    reflectionCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function getRandomTip(tips) {
    return tips[Math.floor(Math.random() * tips.length)];
}

// Log Entry
logBtn.addEventListener('click', () => {
    if (!currentMood) return;

    const entry = {
        id: Date.now(),
        moodId: currentMood.id,
        note: reflectionInput.value.trim(),
        timestamp: new Date().toISOString()
    };

    saveEntry(entry);
    resetForm();
    renderHistory();
});

// Cancel Entry
cancelBtn.addEventListener('click', resetForm);

// Reset Form
function resetForm() {
    currentMood = null;
    reflectionInput.value = '';
    reflectionCard.classList.add('hidden');
    document.querySelectorAll('.mood-btn').forEach(btn => btn.classList.remove('selected'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Local Storage
function getHistory() {
    return JSON.parse(localStorage.getItem('moodHistory') || '[]');
}

function saveEntry(entry) {
    const history = getHistory();
    history.unshift(entry); // Add to beginning
    localStorage.setItem('moodHistory', JSON.stringify(history));
}

function clearHistory() {
    if (confirm('Are you sure you want to clear your history?')) {
        localStorage.removeItem('moodHistory');
        renderHistory();
    }
}

clearHistoryBtn.addEventListener('click', clearHistory);

// Render History
function renderHistory() {
    const history = getHistory();
    historyList.innerHTML = '';

    if (history.length === 0) {
        historyList.innerHTML = '<div class="empty-state">No entries yet. Start by logging your mood!</div>';
        return;
    }

    history.forEach(entry => {
        const mood = MOODS.find(m => m.id === entry.moodId);
        if (!mood) return;

        const date = new Date(entry.timestamp);
        const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const dateStr = date.toLocaleDateString([], { month: 'short', day: 'numeric' });

        const item = document.createElement('div');
        item.className = 'history-item';
        item.innerHTML = `
            <div class="history-mood-icon" style="color: ${mood.color}">
                <svg viewBox="0 0 24 24">${mood.svgPath}</svg>
            </div>
            <div class="history-content">
                <div class="history-top">
                    <span class="history-mood-name">${mood.label}</span>
                    <span class="history-time">${dateStr} • ${timeStr}</span>
                </div>
                ${entry.note ? `<p class="history-note">"${entry.note}"</p>` : ''}
            </div>
        `;
        historyList.appendChild(item);
    });
}

// Date Display
function updateDate() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateDisplay.innerText = now.toLocaleDateString(undefined, options);
}

// Start
init();
