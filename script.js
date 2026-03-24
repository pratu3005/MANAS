//- JavaScript

// Motivational Quotes Database - Sanskrit 
const motivationalQuotes = [
    "🕉️ 'मन एव मनुष्यानां कारणं बन्धमोक्षयोः' - The mind is the cause of both bondage and liberation. You control your destiny.",
    "🕉️ 'योगः कर्मसु कौशलम्' - Yoga is skill in action. Master your thoughts, master your life.",
    "🕉️ 'आत्मनो मोक्षार्थं जगत् हिताय च' - Work for your peace AND the welfare of others. True healing spreads.",
    "🕉️ 'श्रद्धा ही शक्ति है' - Faith is strength. Believe in your own power to heal.",
    "🕉️ 'प्रज्ञानं ब्रह्म' - Consciousness is divine. Your awareness is your greatest asset.",
    "🕉️ 'अहिंसा परमो धर्मः' - Non-violence is the highest duty. Start with being gentle to yourself.",
    "🕉️ 'तद्भवति तत्त्वमसि' - As you think, so you become. Choose your thoughts wisely.",
    "🕉️ 'कर्मणि एव अधिकारः ते फले मा कदाचन' - Do your duty without attachment to results. Peace lies in effort, not outcomes.",
    "🕉️ 'सत्यमेव जयते' - Truth alone triumphs. Your feelings and struggles are valid and real.",
    "🕉️ 'आत्मा आत्मनो बन्धुः' - The soul is its own friend. Be your own greatest ally.",
    "🕉️ 'दुःखेष्वनुद्विग्नमनाः सुखेषु विगतस्पृहः' - Remain calm in sorrow and unattached in joy. Balance brings peace.",
    "🕉️ 'भयं द्वितीयाभवति' - Fear arises from separation. You are one with all; you are never truly alone.",
    "🕉️ 'शान्तिः शान्तिः शान्तिः' - Peace, peace, peace. Speak it, breathe it, live it.",
    "🕉️ 'विद्या ददाति विनयं' - Knowledge gives humility. Learning about yourself leads to growth.",
    "🕉️ 'कालः सर्वस्य भक्षकः' - Time heals all wounds. Be patient with your journey.",
    "🕉️ 'ब्रह्मचर्यं तपो दमः' - Self-discipline is austerity. Master your mind, transform your life.",
    "🕉️ 'संयमः परमं सुखम्' - Self-control is the highest happiness. Choose peace over chaos.",
    "🕉️ 'आधि व्याधि न मे प्रिये' - Mental and physical ailments have no power over me. I am the healer.",
    "🕉️ 'सदा सत्यं वदामि' - Always speak truth (especially to yourself). Honesty heals.",
    "🕉️ 'परमात्मा सर्वत्र विद्यते' - The divine exists everywhere. Including within you.",
    "🕉️ 'नैव कुञ्चन नाश्यते' - Nothing is ever truly lost. What seems broken can be rebuilt.",
    "🕉️ 'प्रत्येकं कर्मः फलदायकः' - Every action has fruit. Your small efforts matter.",
    "🕉️ 'मा शोचः' - Grieve not. This too shall pass. Your struggle is temporary.",
    "🕉️ 'वीर्यं विजयते सर्वम्' - Courage conquers all. You are braver than you believe.",
    "🕉️ 'आत्मनः प्रथमम् देहि' - Give to yourself first. You cannot pour from an empty cup.",
    "🕉️ 'ज्ञानं शक्तिः' - Knowledge is power. Understanding yourself is the first step to healing.",
    "🕉️ 'निष्काम कर्मं मुक्तिः' - Action without attachment brings freedom. Do your best, release the rest.",
    "🕉️ 'तपः शुद्धि करोति' - Discipline purifies. Your practice today is your peace tomorrow.",
    "🕉️ 'सदगुणः शरणं गच्छ' - Seek good qualities. Cultivate positivity in every moment.",
    "🕉️ 'आत्मा अजरामरः' - The soul is eternal and deathless. Your essence transcends pain.",
    "🕉️ 'समत्वं योगः उच्यते' - Equanimity is yoga. Balance in all things is the goal.",
    "🕉️ 'प्रभु हे, मुझे शक्ति दो' - O Divine, grant me strength. You are worthy of blessings.",
    "🕉️ 'मनोबलं परमं धनम्' - Mental strength is supreme wealth. Invest in your inner world.",
    "🕉️ 'सत्यमार्गः सुखमार्गः' - The path of truth is the path of happiness. Authenticity brings joy.",
    "🕉️ 'जीवनं संघर्षः नहीं, उत्सवः अस्ति' - Life is not struggle, it is celebration. Find joy in the present."
];


// Data Storage
let currentUser = null;
let users = JSON.parse(localStorage.getItem('manas_users')) || {};
let moodEntries = JSON.parse(localStorage.getItem('manas_moods')) || {};
let exerciseLog = JSON.parse(localStorage.getItem('manas_exercises')) || {};

// Admin credentials (persisted in localStorage)
let admins = JSON.parse(localStorage.getItem('manas_admins')) || {'admin@manas.com':'admin123'};
// ensure initial admin list is saved (will be triggered on DOMContentLoaded)

// Current mood tracking
let currentMoodValue = 0;

// Breathing exercise variables
let exerciseRunning = false;
let currentRound = 0;
let totalRounds = 0;
let exercisePattern = {};

// ==================== FULLSCREEN MODE ====================

function requestFullscreenMode() {
    const doc = document.documentElement;
    
    // Check if user is on a desktop (not mobile)
    if (!/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        // Try to request fullscreen
        if (doc.requestFullscreen) {
            doc.requestFullscreen().catch(err => {
                console.log('Fullscreen request denied (user interaction required)');
            });
        } else if (doc.webkitRequestFullscreen) {
            doc.webkitRequestFullscreen();
        } else if (doc.mozRequestFullScreen) {
            doc.mozRequestFullScreen();
        } else if (doc.msRequestFullscreen) {
            doc.msRequestFullscreen();
        }
    }
}

// Exit fullscreen function
function exitFullscreen() {
    if (document.fullscreenElement) {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
    }
}

// theme management removed per user request

// update footer visibility based on which page is active
function updateFooterVisibility() {
    const footer = document.querySelector('footer.footer');
    const dashboard = document.getElementById('dashboard');
    if (!footer) return;
    if (dashboard && dashboard.classList.contains('active')) {
        footer.classList.remove('hidden');
    } else {
        footer.classList.add('hidden');
    }
}  


// ==================== GREETINGS & MOTIVATION ====================

function getGreeting() {
    const hour = new Date().getHours();
    
    if (hour < 5) {
        return "🌙 Good night, night owl!";
    } else if (hour < 12) {
        return "🌅 Good morning, it's a beautiful day!";
    } else if (hour < 17) {
        return "☀️ Good afternoon, keep up the great work!";
    } else if (hour < 21) {
        return "🌆 Good evening, time to unwind!";
    } else {
        return "🌙 Good night, rest well!";
    }
}

function getDailyQuote() {
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
    const quoteIndex = dayOfYear % motivationalQuotes.length;
    return motivationalQuotes[quoteIndex];
}

function displayGreetingAndQuote() {
    const greeting = getGreeting();
    const quote = getDailyQuote();
    const userName = currentUser.name || 'Friend';
    
    const greetingEl = document.getElementById('greetingText');
    const userGreetingEl = document.getElementById('userName-greeting');
    const quoteEl = document.getElementById('quoteText');
    
    if (greetingEl) greetingEl.textContent = greeting;
    if (userGreetingEl) userGreetingEl.textContent = `${userName}, you've got this! 💪`;
    if (quoteEl) quoteEl.textContent = `"${quote}"`;
}

// ==================== TO-DO LIST ====================

function toggleTodo(element) {
    const checkbox = element.querySelector('input[type="checkbox"]');
    checkbox.checked = !checkbox.checked;
    saveTodoState();
}

function saveTodoState() {
    const todoStatuses = {};
    document.querySelectorAll('.todo-item input[type="checkbox"]').forEach(checkbox => {
        todoStatuses[checkbox.id] = checkbox.checked;
    });
    localStorage.setItem('manas_todo_status', JSON.stringify(todoStatuses));
}

function loadTodoState() {
    const stored = JSON.parse(localStorage.getItem('manas_todo_status') || '{}');
    document.querySelectorAll('.todo-item input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = stored[checkbox.id] || false;
    });
}

// ==================== AUTHENTICATION ====================

function toggleAuthMode() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const toggleText = document.querySelector('.toggle-text');
    const toggleBack = document.getElementById('toggleBack');

    loginForm.style.display = loginForm.style.display === 'none' ? 'block' : 'none';
    signupForm.style.display = signupForm.style.display === 'none' ? 'block' : 'none';
    toggleText.style.display = toggleText.style.display === 'none' ? 'block' : 'none';
    toggleBack.style.display = toggleBack.style.display === 'none' ? 'block' : 'none';
}

// Form handlers will be initialized in DOMContentLoaded event below

function loginSuccess() {
    document.getElementById('userName').textContent = currentUser.name;
    
    // Hide login page
    const loginPage = document.getElementById('loginPage');
    loginPage.classList.remove('active');
    loginPage.style.display = 'none';
    
    // Show dashboard
    const dashboard = document.getElementById('dashboard');
    dashboard.classList.add('active');
    dashboard.style.display = 'flex';
    
    // Initialize user data
    if (!moodEntries[currentUser.email]) {
        moodEntries[currentUser.email] = [];
    }
    if (!exerciseLog[currentUser.email]) {
        exerciseLog[currentUser.email] = [];
    }

    // persist session
    sessionStorage.setItem('manas_currentUser', currentUser.email);

    updateDashboardCards();
    loadMoodHistory();
    loadTodoState();
    
    // Display greeting and quote
    displayGreetingAndQuote();
    
    // Show first section
    setTimeout(() => {
        showSection('overview', null);
    }, 100);
}

function logout() {
    currentUser = null;
    sessionStorage.removeItem('manas_currentUser');
    
    // Show login page
    const loginPage = document.getElementById('loginPage');
    loginPage.classList.add('active');
    loginPage.style.display = 'flex';
    
    // Hide dashboard
    const dashboard = document.getElementById('dashboard');
    dashboard.classList.remove('active');
    dashboard.style.display = 'none';
    
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
    document.getElementById('fullname').value = '';
    document.getElementById('signupEmail').value = '';
    document.getElementById('signupPassword').value = '';
    
    // update footer after taking user off dashboard
    updateFooterVisibility();
}

// ==================== UI HELPERS ====================

// toggle password visibility on login/signup/admin forms
function togglePasswordVisibility(inputId) {
    const input = document.getElementById(inputId);
    if (input) {
        if (input.type === 'password') {
            input.type = 'text';
        } else {
            input.type = 'password';
        }
    }
}

// toggle sidebar on user dashboard
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.classList.toggle('collapsed');
    }
}

// ==================== NAVIGATION ====================

// Section metadata
const sectionMetadata = {
    overview: {
        title: 'Dashboard',
        description: 'Welcome back! Here\'s your mental health overview.'
    },
    mood: {
        title: 'Mood Tracker',
        description: 'Track and log your daily mood and feelings.'
    },
    breathing: {
        title: 'Breathing Exercises',
        description: 'Guided breathing exercises to calm your mind.'
    },
    insights: {
        title: 'AI Insights',
        description: 'Get personalized mental health recommendations.'
    },
    analytics: {
        title: 'Reports & Analytics',
        description: 'Weekly activity heatmap, mood distribution, and key statistics.'
    },
    resources: {
        title: 'Resources',
        description: 'Helpful information and mental health support.'
    }
};

function showSection(sectionId, event) {
    // Prevent default and stop propagation
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }

    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active from menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });

    // Show selected section
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('active');
    }

    // Mark menu item as active
    document.querySelectorAll('.menu-item').forEach(item => {
        if (item.getAttribute('data-section') === sectionId) {
            item.classList.add('active');
        }
    });

    // Update header
    updateSectionHeader(sectionId);

    // Load data based on section
    if (sectionId === 'analytics') {
        updateAnalytics();
        generateVisualizations();
    } else if (sectionId === 'insights') {
        generateAIInsights();
    } else if (sectionId === 'visualizations') {
        generateVisualizations();
    }

    // manage export button visibility
    const exportBtn = document.getElementById('exportBtn');
    const exportControls = document.getElementById('exportControls');
    if (exportBtn) {
        exportBtn.style.display = sectionId === 'analytics' ? 'inline-block' : 'none';
    }
    if (exportControls) {
        exportControls.style.display = sectionId === 'analytics' ? 'block' : 'none';
    }

    // Scroll to top
    window.scrollTo(0, 0);
    // update footer based on active page
    updateFooterVisibility();

    return false;
}

function updateSectionHeader(sectionId) {
    const metadata = sectionMetadata[sectionId] || { title: 'Manas', description: 'Mental Health Tracker' };
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    
    document.getElementById('sectionTitle').textContent = metadata.title;
    document.getElementById('sectionDescription').textContent = metadata.description;
    document.getElementById('headerDate').textContent = dateStr;
}

// ==================== MOOD TRACKING ====================

function recordMood(emoji, value, element) {
    currentMoodValue = value;
    document.querySelectorAll('.mood-option').forEach(option => {
        option.classList.remove('selected');
    });
    if (element) {
        element.classList.add('selected');
    }
}

function clearMoodHistory() {
    if (!currentUser?.email) return;
    if (!confirm('Delete all mood entries for your account? This cannot be undone.')) return;

    moodEntries[currentUser.email] = [];
    localStorage.setItem('manas_moods', JSON.stringify(moodEntries));

    loadMoodHistory();
    updateDashboardCards();
    updateAnalytics();
    alert('Mood history cleared successfully.');
}

function filterMoodHistory() {
    const filterValue = document.getElementById('moodFilter').value.toLowerCase();
    document.querySelectorAll('#moodList .mood-entry').forEach(entry => {
        const text = entry.textContent.toLowerCase();
        entry.style.display = text.includes(filterValue) ? '' : 'none';
    });
}

function saveMood() {
    if (currentMoodValue === 0) {
        alert('Please select a mood');
        return;
    }

    const notes = document.getElementById('moodNotes').value;
    const date = new Date().toLocaleString();

    const moodEntry = {
        emoji: ['😢', '😕', '😐', '🙂', '😄'][currentMoodValue - 1],
        value: currentMoodValue,
        notes: notes,
        date: date,
        timestamp: Date.now()
    };

    if (!moodEntries[currentUser.email]) {
        moodEntries[currentUser.email] = [];
    }

    moodEntries[currentUser.email].push(moodEntry);
    localStorage.setItem('manas_moods', JSON.stringify(moodEntries));

    alert('Mood entry saved!');
    document.getElementById('moodNotes').value = '';
    document.querySelectorAll('.mood-option').forEach(option => {
        option.classList.remove('selected');
    });
    currentMoodValue = 0;

    loadMoodHistory();
    updateDashboardCards();
}

function loadMoodHistory() {
    const moodList = document.getElementById('moodList');
    moodList.innerHTML = '';

    const userMoods = moodEntries[currentUser.email] || [];
    const recentMoods = userMoods.slice(-5).reverse();

    if (recentMoods.length === 0) {
        moodList.innerHTML = '<p style="color: #999;">No mood entries yet. Start tracking!</p>';
        return;
    }

    recentMoods.forEach(entry => {
        const div = document.createElement('div');
        div.className = 'mood-entry';
        div.innerHTML = `
            <strong>${entry.emoji} Mood: ${getMoodLabel(entry.value)}</strong>
            <div class="date">${entry.date}</div>
            ${entry.notes ? `<div class="notes">"${entry.notes}"</div>` : ''}
        `;
        moodList.appendChild(div);
    });
}

function getMoodLabel(value) {
    const labels = ['', 'Very Bad', 'Bad', 'Neutral', 'Good', 'Excellent'];
    return labels[value] || '';
}

// ==================== BREATHING EXERCISES ====================

function startExercise(type, rounds) {
    totalRounds = rounds;
    currentRound = 1;
    exerciseRunning = true;

    document.querySelector('.exercise-selector').style.display = 'none';
    document.getElementById('exerciseContainer').style.display = 'block';
    document.getElementById('totalRounds').textContent = rounds;
    document.getElementById('currentRound').textContent = 1;

    const patterns = {
        'box': { inhale: 4, hold: 4, exhale: 4, pause: 4 },
        '4-7-8': { inhale: 4, hold: 7, exhale: 8, pause: 0 },
        'deep': { inhale: 5, hold: 2, exhale: 5, pause: 1 }
    };

    exercisePattern = patterns[type];
    runBreathingCycle();
}

function runBreathingCycle() {
    if (!exerciseRunning || currentRound > totalRounds) {
        completeExercise();
        return;
    }

    const { inhale, hold, exhale, pause } = exercisePattern;
    const steps = [
        { text: '🌬️ Breathe In...', duration: inhale * 1000 },
        { text: '⏸️ Hold...', duration: hold * 1000 },
        { text: '💨 Breathe Out...', duration: exhale * 1000 },
        ...(pause > 0 ? [{ text: '⏸️ Rest...', duration: pause * 1000 }] : [])
    ];

    let stepIndex = 0;

    function executeStep() {
        if (stepIndex >= steps.length) {
            currentRound++;
            document.getElementById('currentRound').textContent = currentRound;
            if (currentRound <= totalRounds) {
                setTimeout(runBreathingCycle, 1000);
            } else {
                completeExercise();
            }
            return;
        }

        const step = steps[stepIndex];
        document.getElementById('breathText').textContent = step.text;
        stepIndex++;

        setTimeout(executeStep, step.duration);
    }

    executeStep();
}

function completeExercise() {
    exerciseRunning = false;

    // Log exercise
    if (!exerciseLog[currentUser.email]) {
        exerciseLog[currentUser.email] = [];
    }

    exerciseLog[currentUser.email].push({
        date: new Date().toLocaleString(),
        timestamp: Date.now(),
        rounds: totalRounds
    });

    localStorage.setItem('manas_exercises', JSON.stringify(exerciseLog));

    alert(`Great job! You completed ${totalRounds} rounds of breathing exercise!`);
    stopExercise();
}

function stopExercise() {
    exerciseRunning = false;
    document.querySelector('.exercise-selector').style.display = 'grid';
    document.getElementById('exerciseContainer').style.display = 'none';
    currentRound = 0;
    totalRounds = 0;
}

// ==================== DASHBOARD ====================

function updateDashboardCards() {
    const userMoods = moodEntries[currentUser.email] || [];
    const userExercises = exerciseLog[currentUser.email] || [];

    // Today's mood
    const today = new Date().toDateString();
    const todayMood = userMoods.find(m => new Date(m.date).toDateString() === today);
    document.getElementById('todayMood').textContent = todayMood 
        ? `${todayMood.emoji} ${getMoodLabel(todayMood.value)}` 
        : 'Not tracked yet';

    // Exercises count
    const todayExercises = userExercises.filter(e => new Date(e.date).toDateString() === today);
    document.getElementById('exerciseCount').textContent = todayExercises.length;

    // Week stats
    const weekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
    const weekEntries = userMoods.filter(m => m.timestamp > weekAgo);
    document.getElementById('weekStats').textContent = `${weekEntries.length} entries`;
}

// ==================== ANALYTICS ====================

function updateAnalytics() {
    const userMoods = moodEntries[currentUser.email] || [];
    const userExercises = exerciseLog[currentUser.email] || [];

    // Total entries
    document.getElementById('totalEntries').textContent = userMoods.length;

    // Average mood
    if (userMoods.length > 0) {
        const avgValue = userMoods.reduce((sum, m) => sum + m.value, 0) / userMoods.length;
        document.getElementById('userAvgMood').textContent = avgValue.toFixed(1) + '/5';
    } else {
        document.getElementById('userAvgMood').textContent = 'N/A';
    }

    // Total exercises
    document.getElementById('totalExercises').textContent = userExercises.length;

    // Streak days
    const streakDays = calculateStreak(userMoods);
    document.getElementById('streakDays').textContent = streakDays;

    // Draw chart
    drawMoodChart(userMoods);
}

function calculateStreak(moods) {
    if (moods.length === 0) return 0;

    let streak = 0;
    const dates = moods.map(m => new Date(m.date).toDateString());
    const uniqueDates = [...new Set(dates)].sort((a, b) => new Date(b) - new Date(a));

    let today = new Date();
    for (let date of uniqueDates) {
        const moodDate = new Date(date);
        if (Math.floor((today - moodDate) / (1000 * 60 * 60 * 24)) <= streak + 1) {
            streak++;
            today = moodDate;
        } else {
            break;
        }
    }

    return streak;
}

function drawMoodChart(moods) {
    const canvas = document.getElementById('moodChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const moodCounts = [0, 0, 0, 0, 0];

    moods.forEach(mood => {
        moodCounts[mood.value - 1]++;
    });

    const labels = ['😢 Very Bad', '😕 Bad', '😐 Neutral', '🙂 Good', '😄 Excellent'];
    const colors = ['#ff6b6b', '#ffa500', '#ffd700', '#90ee90', '#32cd32'];
    const barWidth = canvas.width / 5;
    const maxCount = Math.max(...moodCounts, 1);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    moodCounts.forEach((count, i) => {
        const barHeight = (count / maxCount) * (canvas.height - 40);
        const x = i * barWidth + 10;
        const y = canvas.height - barHeight - 30;

        ctx.fillStyle = colors[i];
        ctx.fillRect(x, y, barWidth - 20, barHeight);

        ctx.fillStyle = '#333';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(count, x + (barWidth - 20) / 2, canvas.height - 10);
    });
}

function exportData(format) {
    const userMoods = moodEntries[currentUser.email] || [];
    const userExercises = exerciseLog[currentUser.email] || [];

    const data = {
        user: currentUser.name,
        exportDate: new Date().toLocaleString(),
        moodEntries: userMoods,
        exercises: userExercises,
        summary: {
            totalMoodEntries: userMoods.length,
            averageMood: userMoods.length > 0 ? (userMoods.reduce((sum, m) => sum + m.value, 0) / userMoods.length).toFixed(1) : 'N/A',
            totalExercises: userExercises.length
        }
    };

    // prepare content based on format
    let dataStr = '';
    let mime = 'text/plain';
    let ext = 'txt';

    if (format === 'excel') {
        dataStr = jsonToCsv(data);
        mime = 'application/vnd.ms-excel';
        ext = 'xls';
    } else if (format === 'pdf') {
        // generate report-formatted PDF
        const report = formatReport('Manas - Personal Report', data);
        exportPdf(`manas_data_${Date.now()}`, report);
        alert('Data exported successfully!');
        return;
    } else {
        // default: human readable text
        dataStr = objectToReadable(data);
        mime = 'text/plain';
        ext = 'txt';
    }

    // for non-pdf formats we can still create file blobs
    const dataBlob = new Blob([dataStr], { type: mime });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `manas_data_${Date.now()}.${ext}`;
    link.click();
    URL.revokeObjectURL(url);

    alert('Data exported successfully!');
}

// export PDF using jsPDF if available, otherwise fall back to print dialogue
function exportPdf(filename, text) {
    if (window.jspdf && window.jspdf.jsPDF) {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        const lines = text.split('\n');
        let y = 10;
        lines.forEach(line => {
            doc.text(line, 10, y);
            y += 7;
            if (y > 280) { // new page if near bottom
                doc.addPage();
                y = 10;
            }
        });
        doc.save(filename + '.pdf');
    } else {
        // fallback for environments without jsPDF
        const w = window.open('', '_blank');
        w.document.write('<pre>' + text.replace(/</g,'&lt;') + '</pre>');
        w.document.close();
        w.focus();
        w.print();
    }
}

// convert simple array of objects to CSV
function arrayToCsv(arr) {
    if (!arr || !arr.length) return '';
    const keys = Object.keys(arr[0]);
    const lines = [keys.join(',')];
    arr.forEach(item => {
        const row = keys.map(k => `"${(item[k]||'').toString().replace(/"/g,'""')}"`).join(',');
        lines.push(row);
    });
    return lines.join('\n');
}

function exportAnalytics(format) {
    const tableData = [];
    for (let email in users) {
        const moods = moodEntries[email] || [];
        const exercises = exerciseLog[email] || [];
        tableData.push({ email, moodCount: moods.length, exerciseCount: exercises.length });
    }
    if (format === 'excel') {
        const csv = arrayToCsv(tableData);
        const blob = new Blob([csv], { type: 'application/vnd.ms-excel' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `analytics_${Date.now()}.xls`;
        a.click();
        URL.revokeObjectURL(url);
    } else if (format === 'pdf') {
        const reportObj = { exportDate: new Date().toLocaleString(), summary: { totalUsers: tableData.length }, entries: tableData };
        // build readable text
        let lines = [];
        lines.push('='.repeat(60));
        lines.push('Platform Analytics Report');
        lines.push('='.repeat(60));
        lines.push(`Export Date: ${reportObj.exportDate}`);
        lines.push(`Total Users: ${reportObj.summary.totalUsers}`);
        lines.push('');
        lines.push('--- User Activity ---');
        tableData.forEach((r, i) => {
            lines.push(`${i + 1}. ${r.email} - Mood entries: ${r.moodCount}, Exercises: ${r.exerciseCount}`);
        });
        const text = lines.join('\n');
        exportPdf(`analytics_${Date.now()}`, text);
    }
    alert('Analytics exported');
}


// convert plain object to simple readable text
function objectToReadable(obj, indent = '') {
    let text = '';
    for (let key in obj) {
        if (!obj.hasOwnProperty(key)) continue;
        let value = obj[key];
        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
            text += `${indent}${key}:\n`;
            text += objectToReadable(value, indent + '  ');
        } else {
            if (Array.isArray(value)) value = JSON.stringify(value);
            text += `${indent}${key}: ${value}\n`;
        }
    }
    return text;
}

// Format a human-friendly report for PDF/email
function formatReport(title, data) {
    let lines = [];
    lines.push('='.repeat(60));
    lines.push(`${title}`);
    lines.push('='.repeat(60));
    if (data.user) {
        lines.push(`Name: ${data.user}`);
    }
    if (data.email) {
        lines.push(`Email: ${data.email}`);
    }
    lines.push(`Export Date: ${data.exportDate || new Date().toLocaleString()}`);
    lines.push('');

    // Summary
    if (data.summary) {
        lines.push('--- Summary ---');
        for (const k in data.summary) {
            lines.push(`${k}: ${data.summary[k]}`);
        }
        lines.push('');
    }

    // Mood entries
    const moods = data.moodEntries || [];
    lines.push(`--- Mood Entries (${moods.length}) ---`);
    if (moods.length === 0) lines.push('No mood entries recorded.');
    moods.forEach((m, i) => {
        const note = m.notes ? ` Notes: ${m.notes}` : '';
        lines.push(`${i + 1}. ${m.date} - ${m.emoji} (${m.value}/5)${note}`);
    });
    lines.push('');

    // Exercises
    const exercises = data.exercises || [];
    lines.push(`--- Breathing Exercises (${exercises.length}) ---`);
    if (exercises.length === 0) lines.push('No exercises recorded.');
    exercises.forEach((ex, i) => {
        lines.push(`${i + 1}. ${ex.date} - Rounds: ${ex.rounds || ex.count || 'N/A'}`);
    });
    lines.push('');

    // Raw fallback for any other keys
    const otherKeys = Object.keys(data).filter(k => !['user','email','exportDate','moodEntries','exercises','summary'].includes(k));
    if (otherKeys.length) {
        lines.push('--- Additional Data ---');
        otherKeys.forEach(k => {
            lines.push(`${k}: ${JSON.stringify(data[k])}`);
        });
        lines.push('');
    }

    lines.push('End of Report');
    return lines.join('\n');
}

function emailData() {
    const userMoods = moodEntries[currentUser.email] || [];
    const userExercises = exerciseLog[currentUser.email] || [];
    const data = {
        user: currentUser.name,
        email: currentUser.email,
        exportDate: new Date().toLocaleString(),
        moodEntries: userMoods,
        exercises: userExercises,
        summary: {
            totalMoodEntries: userMoods.length,
            totalExercises: userExercises.length
        }
    };

    const bodyText = formatReport('Manas - Personal Report', data);
    const body = encodeURIComponent(bodyText);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&su=Manas%20Personal%20Report&body=${body}`;
    window.open(gmailUrl, '_blank');
}

// simple JSON-to-CSV converter for flat objects
function jsonToCsv(obj) {
    const lines = [];
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            let value = obj[key];
            if (typeof value === 'object') {
                value = JSON.stringify(value);
            }
            lines.push(`${key},"${value.toString().replace(/"/g, '""')}"`);
        }
    }
    return lines.join('\n');
}

// admin export helper for different formats
function adminExportObject(obj, filenameBase, format) {
    let dataStr = '';
    let mime = 'text/plain';
    let ext = 'txt';
    if (format === 'excel') {
        dataStr = arrayToCsv(Array.isArray(obj) ? obj : [obj]);
        mime = 'application/vnd.ms-excel';
        ext = 'xls';
    } else if (format === 'pdf') {
        const report = formatReport('Manas - Backup Report', obj);
        exportPdf(`${filenameBase}_${Date.now()}`, report);
        alert('Data exported successfully!');
        return;
    } else {
        dataStr = objectToReadable(obj);
        mime = 'text/plain';
    }
    const blob = new Blob([dataStr], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filenameBase}_${Date.now()}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
}

// export data for a specific user (admin)
function exportUserData(email, format) {
    const user = users[email];
    if (!user) return alert('User not found');

    const userMoods = moodEntries[email] || [];
    const userExercises = exerciseLog[email] || [];
    const data = {
        user: user.name || email,
        email: email,
        exportDate: new Date().toLocaleString(),
        moodEntries: userMoods,
        exercises: userExercises,
        summary: {
            totalMoodEntries: userMoods.length,
            averageMood: userMoods.length > 0 ? (userMoods.reduce((sum, m) => sum + m.value, 0) / userMoods.length).toFixed(1) : 'N/A',
            totalExercises: userExercises.length
        }
    };
    adminExportObject(data, `manas_user_${email.replace(/[^a-z0-9]/gi,'_')}`, format);
    alert('User data exported successfully!');
}



// ==================== AI INSIGHTS ====================

function generateAIInsights() {
    const userMoods = moodEntries[currentUser.email] || [];
    const userExercises = exerciseLog[currentUser.email] || [];

    if (userMoods.length === 0) {
        document.getElementById('moodTrend').innerHTML = '<p>Start tracking your mood to get insights!</p>';
        document.getElementById('aiRecommendations').innerHTML = '<p>Track more moods to get personalized recommendations.</p>';
        document.getElementById('wellnessAlerts').innerHTML = '<p>No alerts at this time.</p>';
        document.getElementById('suggestedActivities').innerHTML = '<p>Try breathing exercises to get started!</p>';
        return;
    }

    // Mood Trend Analysis
    const recentMoods = userMoods.slice(-7);
    const avgRecentMood = recentMoods.reduce((sum, m) => sum + m.value, 0) / recentMoods.length;
    const trend = getTrendDirection(recentMoods);
    const moodTrendText = `
        <p><strong>Average Recent Mood:</strong> ${avgRecentMood.toFixed(1)}/5 ${getMoodEmoji(avgRecentMood)}</p>
        <p><strong>Trend:</strong> ${trend}</p>
        <p>${getTrendAdvice(avgRecentMood)}</p>
    `;
    document.getElementById('moodTrend').innerHTML = moodTrendText;

    // AI Recommendations
    const recommendations = getAIRecommendations(userMoods, userExercises);
    const recText = recommendations.map(rec => `<p>✓ ${rec}</p>`).join('');
    document.getElementById('aiRecommendations').innerHTML = recText;

    // Wellness Alerts
    const alerts = getWellnessAlerts(userMoods, userExercises);
    const alertsText = alerts.length > 0 ? alerts.map(a => `<p style="color: #ff6b6b;">⚠️ ${a}</p>`).join('') : '<p>✓ All good! Keep up the great work!</p>';
    document.getElementById('wellnessAlerts').innerHTML = alertsText;

    // Suggested Activities
    const activities = getSuggestedActivities(avgRecentMood);
    const actText = activities.map(act => `<p>🎯 ${act}</p>`).join('');
    document.getElementById('suggestedActivities').innerHTML = actText;
}

function getTrendDirection(moods) {
    if (moods.length < 2) return 'Not enough data';
    const first = moods.slice(0, Math.floor(moods.length / 2)).reduce((sum, m) => sum + m.value, 0) / Math.floor(moods.length / 2);
    const second = moods.slice(Math.floor(moods.length / 2)).reduce((sum, m) => sum + m.value, 0) / (moods.length - Math.floor(moods.length / 2));
    
    if (second > first + 0.5) return '📈 Improving';
    if (second < first - 0.5) return '📉 Declining';
    return '➡️ Stable';
}

function getTrendAdvice(mood) {
    if (mood >= 4) return '💪 You\'re doing great! Maintain your positive habits.';
    if (mood >= 3) return '🙂 Doing okay. Consider incorporating more self-care activities.';
    if (mood >= 2) return '🤔 You might want to reach out to someone or practice stress-relief techniques.';
    return '💙 Please reach out for support. Try breathing exercises or contact a professional.';
}

function getMoodEmoji(value) {
    if (value >= 4.5) return '😄';
    if (value >= 3.5) return '🙂';
    if (value >= 2.5) return '😐';
    if (value >= 1.5) return '😕';
    return '😢';
}

function getAIRecommendations(moods, exercises) {
    const recommendations = [];
    const avgMood = moods.reduce((sum, m) => sum + m.value, 0) / moods.length;
    
    if (exercises.length < 2) {
        recommendations.push('Try breathing exercises at least 2-3 times per week for better stress management');
    }
    if (avgMood < 3) {
        recommendations.push('Consider practicing mindfulness meditation daily');
    }
    if (moods.slice(-3).some(m => m.value <= 2)) {
        recommendations.push('Reach out to friends or family to share how you\'re feeling');
    }
    recommendations.push('Keep a journal of your thoughts and feelings');
    recommendations.push('Maintain a consistent sleep schedule (7-9 hours)');
    
    return recommendations.slice(0, 4);
}

function getWellnessAlerts(moods, exercises) {
    const alerts = [];
    const recentMoods = moods.slice(-3);
    const avgRecent = recentMoods.reduce((sum, m) => sum + m.value, 0) / recentMoods.length;
    
    if (avgRecent <= 2) {
        alerts.push('Your recent mood scores are concerning. Consider reaching out to a mental health professional.');
    }
    if (exercises.length === 0) {
        alerts.push('You haven\'t done any breathing exercises yet. Start with a guided session today!');
    }
    
    return alerts;
}

function getSuggestedActivities(mood) {
    const activities = [];
    
    if (mood < 3) {
        activities.push('Try a 5-minute Box Breathing exercise to calm your mind');
        activities.push('Go for a 10-minute walk in nature');
        activities.push('Listen to your favorite calming music');
        activities.push('Practice gratitude by writing 3 things you\'re thankful for');
    } else if (mood < 4) {
        activities.push('Do a 10-minute workout or yoga session');
        activities.push('Call a friend or family member');
        activities.push('Read an inspirational book or article');
        activities.push('Try a new hobby or creative activity');
    } else {
        activities.push('Share your positive energy with others');
        activities.push('Help someone in need');
        activities.push('Challenge yourself with a new goal');
        activities.push('Celebrate your progress!');
    }
    
    return activities;
}

function drawPatternChart(moods) {
    // Chart removed - function kept for compatibility
}

// ==================== VISUALIZATIONS ====================

function generateVisualizations() {
    const userMoods = moodEntries[currentUser.email] || [];
    const userExercises = exerciseLog[currentUser.email] || [];

    drawMoodTimelineChart(userMoods);
    drawExerciseFrequencyChart(userExercises);
    drawWeeklyHeatmap(userMoods);
    drawMoodPieChart(userMoods);
}

function drawMoodTimelineChart(moods) {
    const canvas = document.getElementById('moodTimeChart');
    if (!canvas) return;
    
    const recentMoods = moods.slice(-30);
    canvas.width = canvas.offsetWidth;
    canvas.height = 250;
    
    const ctx = canvas.getContext('2d');
    const padding = 40;
    const width = canvas.width - 2 * padding;
    const height = canvas.height - 2 * padding;
    
    // Draw background
    ctx.fillStyle = '#f9f9f9';
    ctx.fillRect(padding, padding, width, height);
    
    // Draw grid
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (height / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();
    }
    
    // Draw line chart
    ctx.strokeStyle = '#764ba2';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    recentMoods.forEach((mood, i) => {
        const x = padding + (width / recentMoods.length) * i;
        const y = canvas.height - padding - (height / 5) * mood;
        
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    
    ctx.stroke();
    
    // Draw points
    ctx.fillStyle = '#764ba2';
    recentMoods.forEach((mood, i) => {
        const x = padding + (width / recentMoods.length) * i;
        const y = canvas.height - padding - (height / 5) * mood;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
    });
    
    // Y-axis labels
    ctx.fillStyle = '#666';
    ctx.font = '12px Arial';
    for (let i = 1; i <= 5; i++) {
        const y = canvas.height - padding - (height / 5) * i;
        ctx.fillText(i, padding - 25, y + 5);
    }
}

function drawExerciseFrequencyChart(exercises) {
    const canvas = document.getElementById('exerciseHistoryChart');
    if (!canvas) return;
    
    canvas.width = canvas.offsetWidth;
    canvas.height = 250;
    
    const ctx = canvas.getContext('2d');
    const weekData = getWeeklyExerciseData(exercises);
    
    const padding = 40;
    const barWidth = (canvas.width - 2 * padding) / 7;
    const maxExercises = Math.max(...Object.values(weekData), 1);
    
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe', '#43e97b', '#fa709a'];
    
    Object.values(weekData).forEach((count, i) => {
        const barHeight = (count / maxExercises) * (canvas.height - 2 * padding);
        const x = padding + barWidth * i + 5;
        const y = canvas.height - padding - barHeight;
        
        ctx.fillStyle = colors[i];
        ctx.fillRect(x, y, barWidth - 10, barHeight);
        
        ctx.fillStyle = '#333';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(count, x + (barWidth - 10) / 2, canvas.height - padding + 20);
        
        ctx.font = '11px Arial';
        ctx.fillText(days[i], x + (barWidth - 10) / 2, canvas.height - padding + 35);
    });
}

function getWeeklyExerciseData(exercises) {
    const data = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
    const weekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
    
    exercises.forEach(ex => {
        if (ex.timestamp > weekAgo) {
            const date = new Date(ex.date);
            const day = date.getDay();
            data[day]++;
        }
    });
    
    return data;
}

function drawWeeklyHeatmap(moods) {
    const container = document.getElementById('heatmap');
    if (!container) return;
    
    const heatmapData = getHeatmapData(moods);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
    
    let html = '<div class="heatmap">';
    html += '<div class="heatmap-row"><div class="heatmap-label"></div>';
    days.forEach(day => {
        html += `<div class="heatmap-label">${day}</div>`;
    });
    html += '</div>';
    
    weeks.forEach((week, i) => {
        html += `<div class="heatmap-row"><div class="heatmap-label">${week}</div>`;
        days.forEach((day, j) => {
            const mood = heatmapData[i * 7 + j] || 0;
            const intensity = Math.max(0, Math.min(1, mood / 5));
            const color = `rgba(102, 126, 234, ${intensity})`;
            html += `<div class="heatmap-cell" style="background-color: ${color};" title="${mood || 'No data'}"></div>`;
        });
        html += '</div>';
    });
    
    html += '</div>';
    container.innerHTML = html;
}

function getHeatmapData(moods) {
    const data = new Array(28).fill(0);
    const fourWeeksAgo = Date.now() - (28 * 24 * 60 * 60 * 1000);
    
    moods.forEach(mood => {
        if (mood.timestamp > fourWeeksAgo) {
            const date = new Date(mood.timestamp);
            const startOfMonth = new Date(fourWeeksAgo);
            const diff = Math.floor((date - startOfMonth) / (24 * 60 * 60 * 1000));
            if (diff >= 0 && diff < 28) {
                data[diff] = Math.max(data[diff], mood.value);
            }
        }
    });
    
    return data;
}

function drawMoodPieChart(moods) {
    const canvas = document.getElementById('moodPieChart');
    if (!canvas) return;
    
    canvas.width = canvas.offsetWidth;
    canvas.height = 250;
    
    const ctx = canvas.getContext('2d');
    const moodCounts = [0, 0, 0, 0, 0];
    
    moods.forEach(mood => {
        moodCounts[mood.value - 1]++;
    });
    
    const colors = ['#ff6b6b', '#ffa500', '#ffd700', '#90ee90', '#32cd32'];
    const labels = ['😢 Very Bad', '😕 Bad', '😐 Neutral', '🙂 Good', '😄 Excellent'];
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 70;
    
    let currentAngle = -Math.PI / 2;
    const total = moodCounts.reduce((a, b) => a + b, 1);
    
    moodCounts.forEach((count, i) => {
        const sliceAngle = (count / total) * Math.PI * 2;
        
        ctx.fillStyle = colors[i];
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.lineTo(centerX, centerY);
        ctx.fill();
        
        // Draw labels
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelX = centerX + Math.cos(labelAngle) * (radius + 30);
        const labelY = centerY + Math.sin(labelAngle) * (radius + 30);
        
        ctx.fillStyle = '#333';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(count, labelX, labelY);
        
        currentAngle += sliceAngle;
    });
}


// ==================== DEMO MODE ====================

function loadDemoData() {
    if (Object.keys(users).length === 0) {
        users['demo@manas.com'] = { name: 'Demo User', password: 'demo123' };
        localStorage.setItem('manas_users', JSON.stringify(users));

        // Add demo mood entries
        moodEntries['demo@manas.com'] = [
            { emoji: '😐', value: 3, notes: 'Regular day', date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toLocaleString(), timestamp: Date.now() - 6 * 24 * 60 * 60 * 1000 },
            { emoji: '🙂', value: 4, notes: 'Had a good workout', date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toLocaleString(), timestamp: Date.now() - 5 * 24 * 60 * 60 * 1000 },
            { emoji: '😄', value: 5, notes: 'Excellent day!', date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toLocaleString(), timestamp: Date.now() - 4 * 24 * 60 * 60 * 1000 },
            { emoji: '😕', value: 2, notes: 'Stressful day', date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toLocaleString(), timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000 },
            { emoji: '🙂', value: 4, notes: 'Better now', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toLocaleString(), timestamp: Date.now() - 1 * 24 * 60 * 60 * 1000 }
        ];
        localStorage.setItem('manas_moods', JSON.stringify(moodEntries));

        exerciseLog['demo@manas.com'] = [
            { date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toLocaleString(), timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000, rounds: 5 },
            { date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toLocaleString(), timestamp: Date.now() - 1 * 24 * 60 * 60 * 1000, rounds: 3 }
        ];
        localStorage.setItem('manas_exercises', JSON.stringify(exerciseLog));
    }
}

// ==================== ADMIN MODE FUNCTIONS ====================

// Switch between user and admin login
function switchMode(mode, clickEvent) {
    const userMode = document.getElementById('userMode');
    const adminMode = document.getElementById('adminMode');
    const modeBtns = document.querySelectorAll('.mode-btn');

    modeBtns.forEach(btn => btn.classList.remove('active'));

    if (mode === 'user') {
        userMode.style.display = 'block';
        adminMode.style.display = 'none';
        if (clickEvent?.target) clickEvent.target.classList.add('active');
    } else {
        userMode.style.display = 'none';
        adminMode.style.display = 'block';
        if (clickEvent?.target) clickEvent.target.classList.add('active');
    }
}

// ==================== FORM HANDLERS SETUP ====================

// Initialize all form handlers when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    loadDemoData();
    
    // ensure footer visibility is correct on load
    updateFooterVisibility();
    // announcement hide timer
    const ann = document.getElementById('announcement');
    if (ann) setTimeout(() => { ann.style.display = 'none'; }, 6000);

    // Auto-login if session exists
    const cachedUser = sessionStorage.getItem('manas_currentUser');
    if (cachedUser && users[cachedUser]) {
        currentUser = { email: cachedUser, name: users[cachedUser].name };
        loginSuccess();
    }
    
    // ===== Enter Fullscreen Mode (Hide URL Bar) =====
    // Request fullscreen on load to hide browser UI
    requestFullscreenMode();
    
    // Exit fullscreen when ESC is pressed
    document.addEventListener('fullscreenchange', function() {
        if (!document.fullscreenElement) {
            // User exited fullscreen
        }
    });
    
    // ===== User Login Form =====
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            if (users[email] && users[email].password === password) {
                currentUser = { email, name: users[email].name };
                loginSuccess();
            } else {
                alert('Invalid email or password');
            }
        });
    }

    // ===== User Signup Form =====
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('fullname').value.trim();
            const email = document.getElementById('signupEmail').value.trim();
            const password = document.getElementById('signupPassword').value.trim();

            // Validate all fields are filled
            if (!name || !email || !password) {
                alert('Please fill in all fields: Full Name, Email, and Password');
                return;
            }

            // Validate email format
            if (!email.includes('@')) {
                alert('Please enter a valid email address');
                return;
            }

            // Validate password strength (at least 4 characters)
            if (password.length < 4) {
                alert('Password must be at least 4 characters long');
                return;
            }

            if (email in users) {
                alert('Email already registered');
                return;
            }

            users[email] = { name, password, joinDate: new Date().toISOString() };
            localStorage.setItem('manas_users', JSON.stringify(users));
            alert('Account created! You can now login.');
            
            document.getElementById('signupForm').style.display = 'none';
            document.getElementById('loginForm').style.display = 'block';
            document.getElementById('toggleBack').style.display = 'none';
            document.getElementById('signupEmail').value = email;
        });
    }

    // ===== Admin Login Form =====
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('adminEmail').value.trim().toLowerCase();
            const password = document.getElementById('adminPassword').value;
            
            // check against stored admin credentials
            if (admins[email] && admins[email] === password) {
                sessionStorage.setItem('adminUser', email);
                
                // Hide login page and show admin dashboard
                const loginPage = document.getElementById('loginPage');
                const adminDash = document.getElementById('adminDashboard');
                
                if (loginPage) loginPage.classList.remove('active');
                if (adminDash) adminDash.classList.add('active');
                // also ensure regular dashboard is hidden
                const userDash = document.getElementById('dashboard');
                if (userDash) {
                    userDash.classList.remove('active');
                    userDash.style.display = 'none';
                }
                // Clear form
                document.getElementById('adminEmail').value = '';
                document.getElementById('adminPassword').value = '';
                
                loadAdminDashboard();
                // footer should hide when admin panel active
                updateFooterVisibility();
            } else {
                alert('Invalid admin credentials. Please make sure you are using a registered admin email and the correct password.');
            }
        });
    }
    
    console.log('Manas Mental Health Tracker loaded.');
    console.log('Demo User: demo@manas.com / demo123');
    console.log('Demo Admins:', Object.keys(admins).join(', '), '/ password: admin123');

    // if this is first run, persist the default admin list
    if (!localStorage.getItem('manas_admins')) saveAdmins();
});

// Show admin section
function showAdminSection(sectionId, clickEvent) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.remove('active');
        // ensure inline styles don't keep sections hidden
        section.style.display = 'none';
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.admin-nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected section (remove any inline display:none)
    const targetId = 'admin' + sectionId.charAt(0).toUpperCase() + sectionId.slice(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
        targetEl.style.display = 'block';
        targetEl.classList.add('active');
    }
    
    // Add active class to clicked button
    if (clickEvent && clickEvent.target) {
        clickEvent.target.classList.add('active');
    }
    
    // Ensure the main user dashboard is hidden when admin panels are active
    const userDash = document.getElementById('dashboard');
    if (userDash) {
        userDash.classList.remove('active');
        userDash.style.display = 'none';
    }

    // Load section data
    if (sectionId === 'overview') loadAdminDashboard();
    else if (sectionId === 'users') loadAdminUsers();
    else if (sectionId === 'analytics') loadAdminAnalytics();
    else if (sectionId === 'settings') loadAdminSettings();
}

// Load admin dashboard
function loadAdminDashboard() {
    const totalUsers = Object.keys(users).length;
    let totalMoodEntries = 0;
    let totalExercises = 0;

    for (let u in moodEntries) {
        totalMoodEntries += (moodEntries[u]?.length || 0);
    }
    for (let u in exerciseLog) {
        totalExercises += (exerciseLog[u]?.length || 0);
    }
    
    document.getElementById('totalUsers').textContent = totalUsers;
    document.getElementById('totalMoodEntriesAdmin').textContent = totalMoodEntries;
    document.getElementById('totalExercisesAdmin').textContent = totalExercises;
    document.getElementById('lastUpdated').textContent = new Date().toLocaleString();
    
    // Calculate storage usage
    const storageSize = new Blob([JSON.stringify(localStorage)]).size / 1024;
    document.getElementById('storageUsage').textContent = storageSize.toFixed(2) + ' KB';
}

// Draw admin mood distribution chart
function drawAdminMoodChart() {
    const canvas = document.getElementById('adminMoodChart');
    if (!canvas) return;
    
    const moodCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    
    for (let user in moodEntries) {
        if (moodEntries[user]) {
            moodEntries[user].forEach(entry => {
                moodCounts[entry.value]++;
            });
        }
    }
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = 300;
    const max = Math.max(...Object.values(moodCounts));
    
    ctx.fillStyle = '#f5f7fa';
    ctx.fillRect(0, 0, width, height);
    
    const barWidth = width / 5;
    const labels = ['😢 Very Bad', '😕 Bad', '😐 Neutral', '🙂 Good', '😄 Great'];
    const colors = ['#e74c3c', '#f39c12', '#f1c40f', '#3498db', '#2ecc71'];
    
    for (let i = 0; i < 5; i++) {
        const barHeight = (moodCounts[i + 1] / max) * (height - 60);
        const x = i * barWidth + 20;
        const y = height - barHeight - 30;
        
        ctx.fillStyle = colors[i];
        ctx.fillRect(x, y, barWidth - 40, barHeight);
        
        // Label
        ctx.fillStyle = '#666';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(moodCounts[i + 1], x + (barWidth - 40) / 2, y - 10);
        ctx.fillText(labels[i], x + (barWidth - 40) / 2, height - 5);
    }
}

// Load admin users
function loadAdminUsers() {
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = '';
    
    if (Object.keys(users).length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 20px;">No users registered yet</td></tr>';
        return;
    }
    
    for (let email in users) {
        const user = users[email];
        const joinDate = new Date(users[email].joinDate || Date.now()).toLocaleDateString();
        const isActive = user.active !== false;
        
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${email}</td>
            <td>${user.name || 'N/A'}</td>
            <td>${joinDate}</td>
            <td><input type="checkbox" ${isActive ? 'checked' : ''} onclick="toggleUserActive('${email}', this.checked)"></td>
            <td>
                <button class="action-btn edit-btn" onclick="editUser('${email}')">✏️ Edit</button>
                <button class="action-btn view-btn" onclick="viewUser('${email}')">👁️ View</button>
                <button class="action-btn export-btn" onclick="exportUserData('${email}','excel')">📥</button>
                <button class="action-btn export-btn" onclick="exportUserData('${email}','pdf')">📄</button>
                <button class="action-btn delete-btn" onclick="deleteUser('${email}')">🗑️ Delete</button>
            </td>
        `;
    }
}

// toggle active status
function toggleUserActive(email, state) {
    if (users[email]) {
        users[email].active = state;
        localStorage.setItem('manas_users', JSON.stringify(users));
    }
}

// Search users
function searchUsers() {
    const searchTerm = document.getElementById('userSearch').value.toLowerCase();
    const rows = document.querySelectorAll('.admin-table tbody tr');
    
    rows.forEach(row => {
        const email = row.cells[0].textContent.toLowerCase();
        const name = row.cells[1].textContent.toLowerCase();
        
        if (email.includes(searchTerm) || name.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Add new user
function addNewUser() {
    const name = document.getElementById('newUserName')?.value.trim();
    const email = document.getElementById('newUserEmail')?.value.trim();
    const password = document.getElementById('newUserPassword')?.value.trim();
    
    // Validation
    if (!name || !email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    if (!email.includes('@')) {
        alert('Please enter a valid email');
        return;
    }
    
    if (users[email]) {
        alert('User with this email already exists');
        return;
    }
    
    // Add new user
    users[email] = {
        name: name,
        email: email,
        password: password,
        joinDate: new Date().toISOString(),
        active: true
    };
    
    // Save to localStorage
    localStorage.setItem('manas_users', JSON.stringify(users));
    
    // Clear inputs
    document.getElementById('newUserName').value = '';
    document.getElementById('newUserEmail').value = '';
    document.getElementById('newUserPassword').value = '';
    
    // Real-time update
    loadAdminUsers();
    loadAdminDashboard();
    alert('User added successfully!');
}

// view user details summary or open detail section
function viewUser(email) {
    const user = users[email];
    if (!user) return alert('User not found');
    const userMoods = moodEntries[email] || [];
    const userExercises = exerciseLog[email] || [];

    // populate the detail section
    const content = document.getElementById('userDetailContent');
    if (content) {
        content.innerHTML = `
            <p><strong>Name:</strong> ${user.name || 'N/A'}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Mood entries:</strong> ${userMoods.length}</p>
            <p><strong>Exercises logged:</strong> ${userExercises.length}</p>
            <p style="margin-top:10px;">
                <button class="btn btn-secondary" onclick="exportUserData('${email}','excel');">Export Excel</button>
                <button class="btn btn-secondary" onclick="exportUserData('${email}','pdf');">Export PDF</button>
                <button class="btn btn-danger" onclick="deleteUser('${email}')">Delete User</button>
            </p>
        `;
    }

    // show the detail section and hide others
    document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
    const detailSec = document.getElementById('adminUserDetail');
    if (detailSec) detailSec.classList.add('active');
}

function closeUserDetail() {
    const detailSec = document.getElementById('adminUserDetail');
    if (detailSec) detailSec.classList.remove('active');
    // go back to user list
    showAdminSection('users');
}

// edit user name/password
function editUser(email) {
    const user = users[email];
    if (!user) return alert('User not found');
    const newName = prompt('Enter new full name', user.name);
    if (newName !== null) {
        user.name = newName.trim();
    }
    const newPass = prompt('Enter new password (leave blank to keep current)');
    if (newPass !== null && newPass.trim() !== '') {
        user.password = newPass.trim();
    }
    users[email] = user;
    localStorage.setItem('manas_users', JSON.stringify(users));
    loadAdminUsers();
    alert('User updated');
}


// Delete user
function deleteUser(email) {
    if (confirm(`Are you sure you want to delete ${email}? This action cannot be undone.`)) {
        delete users[email];
        delete moodEntries[email];
        delete exerciseLog[email];
        
        localStorage.setItem('manas_users', JSON.stringify(users));
        localStorage.setItem('manas_moods', JSON.stringify(moodEntries));
        localStorage.setItem('manas_exercises', JSON.stringify(exerciseLog));
        
        // Real-time update
        loadAdminUsers();
        loadAdminDashboard();
    }
}

// Load admin analytics
function loadAdminAnalytics() {
    // Calculate average mood
    let totalMood = 0;
    let moodCount = 0;
    
    for (let user in moodEntries) {
        if (moodEntries[user]) {
            moodEntries[user].forEach(entry => {
                totalMood += entry.value;
                moodCount++;
            });
        }
    }
    
    const avgMood = moodCount > 0 ? (totalMood / moodCount).toFixed(1) : 'N/A';
    document.getElementById('adminAvgMood').textContent = moodCount > 0 ? avgMood + '/5' : 'N/A';
    
    // Calculate active users percentage
    const today = new Date().toDateString();
    const totalUsers = Object.keys(users).length;
    let activeToday = 0;
    
    for (let user in moodEntries) {
        if (moodEntries[user]?.some(entry => new Date(entry.timestamp).toDateString() === today)) {
            activeToday++;
        }
    }
    
    const activePercent = totalUsers > 0 ? Math.round((activeToday / totalUsers) * 100) : 0;
    document.getElementById('activePercent').textContent = activePercent + '%';
    
    // Most common mood
    const moodCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (let user in moodEntries) {
        if (moodEntries[user]) {
            moodEntries[user].forEach(entry => {
                moodCounts[entry.value]++;
            });
        }
    }
    
    const moodEmojis = ['😢', '😕', '😐', '🙂', '😄'];
    const topMoodValue = Object.keys(moodCounts).reduce((a, b) => moodCounts[a] > moodCounts[b] ? a : b);
    document.getElementById('topMood').textContent = moodEmojis[topMoodValue - 1];
    
    // Draw charts
    drawAdminCharts();
}

// Draw admin analytics charts
function drawAdminCharts() {
    // Exercise participation chart
    const exerciseCanvas = document.getElementById('exerciseChart');
    if (exerciseCanvas) {
        const ctx = exerciseCanvas.getContext('2d');
        const width = exerciseCanvas.width = exerciseCanvas.offsetWidth;
        const height = exerciseCanvas.height = 250;
        
        const totalExercises = Object.keys(exerciseLog).reduce((sum, user) => sum + (exerciseLog[user]?.length || 0), 0);
        const totalUsers = Object.keys(users).length;
        const exercisePercent = totalUsers > 0 ? (totalExercises / (totalUsers * 5)) * 100 : 0;
        
        // Pie chart
        ctx.fillStyle = '#667eea';
        ctx.beginPath();
        ctx.arc(width / 4, height / 2, 60, 0, (exercisePercent / 100) * 2 * Math.PI);
        ctx.lineTo(width / 4, height / 2);
        ctx.fill();
        
        ctx.fillStyle = '#e9ecef';
        ctx.beginPath();
        ctx.arc(width / 4, height / 2, 60, (exercisePercent / 100) * 2 * Math.PI, 2 * Math.PI);
        ctx.lineTo(width / 4, height / 2);
        ctx.fill();
        
        ctx.fillStyle = '#333';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(exercisePercent.toFixed(0) + '%', width / 4, height / 2 + 10);
    }
}

// Persist admin list helper
function saveAdmins() {
    localStorage.setItem('manas_admins', JSON.stringify(admins));
}

// Load admin settings
function loadAdminSettings() {
    // render admins
    const adminListDiv = document.getElementById('adminList');
    adminListDiv.innerHTML = '';
    for (const email in admins) {
        const item = document.createElement('div');
        item.className = 'settings-list-item';
        item.innerHTML = `<span>${email}</span> <button class="action-btn delete-btn" onclick="removeAdmin('${email}')">Remove</button>`;
        adminListDiv.appendChild(item);
    }

    // to-do list portion
    const todoList = document.getElementById('todoItemsList');
    todoList.innerHTML = '';
    
    const defaultTodos = ['🥤 Drink water', '🧘 Meditation/Mindfulness', '💪 Exercise/Movement', '😴 Get 7-9 hours sleep', '🤝 Connect with someone', '🥗 Eat healthy'];
    
    defaultTodos.forEach((todo, index) => {
        const item = document.createElement('div');
        item.className = 'settings-list-item';
        item.innerHTML = `
            <span>${todo}</span>
            <button class="action-btn" onclick="removeTodo(${index})">Remove</button>
        `;
        todoList.appendChild(item);
    });
}

// add new admin account
function addAdmin() {
    const emailInput = document.getElementById('newAdminEmail');
    if (!emailInput) return;
    const email = emailInput.value.trim().toLowerCase();
    if (!email || !email.includes('@')) {
        alert('Please enter a valid email address');
        return;
    }
    if (admins[email]) {
        alert('This email is already an admin');
        return;
    }
    admins[email] = 'admin123'; // default password
    saveAdmins();
    loadAdminSettings();
    emailInput.value = '';
    alert('Admin added. Default password is admin123. Ask the new admin to change it.');
}

// remove an existing admin (must leave at least one)
function removeAdmin(email) {
    if (Object.keys(admins).length <= 1) {
        alert('Cannot remove the last admin account.');
        return;
    }
    if (confirm(`Remove admin \"${email}\"?`)) {
        delete admins[email];
        saveAdmins();
        loadAdminSettings();
    }
}

// Reset default todos
function resetDefaultTodos() {
    if (confirm('Reset all to-do items to default? This will not affect user data.')) {
        alert('Default to-do items have been reset');
        loadAdminSettings();
    }
}

// Export all data
function exportAllData(format) {
    const exportData = {
        users: users,
        moodEntries: moodEntries,
        exerciseLog: exerciseLog,
        exportDate: new Date().toISOString()
    };
    adminExportObject(exportData, 'manas_backup', format);
}


// Clear all data
function clearAllData() {
    if (confirm('⚠️ WARNING: This will delete ALL user data permanently. Are you sure?')) {
        if (confirm('This action CANNOT be undone. Type "DELETE" to confirm')) {
            localStorage.removeItem('manas_users');
            localStorage.removeItem('manas_moods');
            localStorage.removeItem('manas_exercises');
            users = {};
            moodEntries = {};
            exerciseLog = {};
            alert('All data has been cleared');
            adminLogout();
        }
    }
}

// Admin logout
function adminLogout() {
    sessionStorage.removeItem('adminUser');
    sessionStorage.removeItem('manas_currentUser');
    
    // Hide admin dashboard and show login page
    const adminDash = document.getElementById('adminDashboard');
    const loginPage = document.getElementById('loginPage');
    
    if (adminDash) adminDash.classList.remove('active');
    if (loginPage) loginPage.classList.add('active');
    
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
    document.getElementById('adminEmail').value = '';
    document.getElementById('adminPassword').value = '';
    
    // hide footer because no dashboard shown
    updateFooterVisibility();
}