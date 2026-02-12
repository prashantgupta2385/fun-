/**
 * LoveOS v2.0 - Core Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    initBootLoader();
    initMatrixEffect();
});

// Matrix Effect
function initMatrixEffect() {
    const canvas = document.getElementById('matrix-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const letters = "λ∑θ∂π∇ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789";
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function draw() {
        ctx.fillStyle = "rgba(5, 5, 5, 0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#ff2d55";
        ctx.font = fontSize + "px 'JetBrains Mono'";

        for (let i = 0; i < drops.length; i++) {
            const text = letters.charAt(Math.floor(Math.random() * letters.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    }
    setInterval(draw, 33);
}

// Cinematic Boot Loader
async function initBootLoader() {
    const loader = document.getElementById('boot-loader');
    const logsContainer = document.getElementById('boot-logs');
    const startBtn = document.getElementById('start-btn');

    const logs = [
        "Initializing LoveOS_v2.0 Kernel...",
        "CPU: Emotional Processing Unit @ 5.0GHz",
        "RAM Check: 100% Memories Loaded.",
        "GPU: Heartbeat Sync Acceleration Enabled.",
        "Mounting /dev/heart...",
        "Loading Neural Network Weights (Relationship_v2.h5)...",
        "Fine-tuning global_joy_parameter...",
        "Scanning for Happiness Anomalies... [NONE FOUND]",
        "Dataset Injection: 2024-2026 Memories... SUCCESS",
        "Status: System Optimal.",
        "Launching LoveOS Display Manager..."
    ];

    for (let log of logs) {
        const p = document.createElement('div');
        p.className = 'boot-line';
        p.innerHTML = `<span style="color: #ff2d55;">[OK]</span> ${log}`;
        logsContainer.appendChild(p);
        await new Promise(r => setTimeout(r, 300));
        p.style.opacity = '1';
    }

    // After logs, show the button
    setTimeout(() => {
        startBtn.classList.remove('hidden');
    }, 500);

    // Handle Start Button Click
    startBtn.onclick = () => {
        loader.style.transition = 'opacity 1s';
        loader.style.opacity = '0';

        // Play music (Must be inside user gesture)
        // Music auto-play removed by user request
        /*
        const music = document.getElementById('music-standard');
        music.play().then(() => {
            console.log("Music started successfully");
        }).catch(err => {
            console.error("Music failed to start:", err);
            // Fallback: try again on next click
        });
        */

        setTimeout(() => {
            loader.classList.add('hidden');
            document.getElementById('app-window').classList.remove('hidden');
        }, 1000);
    };
}

// Global Core
const sections = ['dashboard', 'mood-section', 'tune-layer', 'memories-layer', 'proposal-layer', 'success-layer'];
function showSection(id, event = null) {
    if (event) event.preventDefault();

    // Switch Sections
    sections.forEach(s => document.getElementById(s).classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');

    // Update Nav Active State
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const itemAction = item.getAttribute('onclick');
        if (itemAction.includes(`'${id}'`)) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Specific Logic for Sections (Resets)
    if (id === 'mood-section') resetMoodStory();
    if (id === 'tune-layer') loadQ();
    if (id === 'memories-layer') loadMemories();
}

async function loadMemories() {
    const container = document.getElementById('memories-container');
    container.innerHTML = '<span class="prompt">>>></span> Loading encrypted_data...';

    try {
        const res = await fetch('/api/get-memories');
        const data = await res.json();

        if (data.length === 0) {
            container.innerHTML = '<p class="keyword">No shared memories yet. Go to "Chat" to fine-tune our heart model! ❤️</p>';
            return;
        }

        container.innerHTML = '';
        data.forEach(m => {
            const div = document.createElement('div');
            div.className = 'card';
            div.style.marginBottom = '20px';
            div.innerHTML = `
                <p class="stat-label" style="color: var(--neon-cyan);">${m.time} - ${m.id.toUpperCase()}</p>
                <p class="stat-value" style="font-size: 1.1rem; margin-top: 10px;">"${m.response}"</p>
            `;
            container.appendChild(div);
        });
    } catch (e) {
        container.innerHTML = '<p style="color: red;">Error fetching memories. Please try again.</p>';
    }
}

// Interaction 1: Surprise
document.getElementById('btn-infer').addEventListener('click', async () => {
    const display = document.getElementById('dynamic-log');
    display.innerHTML = '<span class="prompt">>>></span> Searching for something sweet for my babes...';

    const res = await fetch('/api/get-line');
    const data = await res.json();

    setTimeout(() => {
        display.innerHTML = `
            <span class="prompt">>>></span> Message for you, Babes: <span class="keyword">${data.line}</span><br>
            <span class="prompt">>>></span> My Love for You: <span style="color: var(--neon-cyan);">Infinite & Forever ❤️</span>
        `;
    }, 1000);
});

// Interaction 2: Mood Repair
document.getElementById('btn-mood').addEventListener('click', () => {
    showSection('mood-section');
});

const charDisplay = document.getElementById('char-display');
const boyChar = document.getElementById('boy-char');
const girlChar = document.getElementById('girl-char');
const storyText = document.getElementById('story-text');
const actionBtns = document.getElementById('action-btns');
const bhatureContainer = document.getElementById('final-bhature-container');
const bhatureBtn = document.getElementById('bhature-btn');

function resetMoodStory() {
    boyChar.className = '';
    girlChar.className = '';
    boyChar.style.transform = '';
    girlChar.style.transform = '';
    girlChar.textContent = "🙎‍♀️";
    boyChar.textContent = "🙇‍♂️";
    storyText.textContent = "She seems a bit annoyed... What should the boy do?";
    actionBtns.classList.remove('hidden');
    bhatureContainer.classList.add('hidden');
}

window.takeAction = function (action) {
    // Clear previous
    boyChar.className = '';
    girlChar.className = '';

    if (action === 'song') {
        boyChar.classList.add('sway-boy');
        storyText.textContent = 'The boy sings: "Tera hone laga hoon... jab se mila hoon..." 🎶';

        // Play Singing Music
        const standard = document.getElementById('music-standard');
        const sing = document.getElementById('music-sing');
        standard.pause();
        sing.currentTime = 44; // Start from 00:44 as requested
        sing.play().catch(e => console.log("Singing audio blocked", e));

        // Spawn notes
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const note = document.createElement('span');
                note.textContent = '🎶';
                note.className = 'floating-note';
                note.style.left = (50 + (Math.random() * 20)) + '%';
                note.style.top = '40%';
                document.getElementById('mood-story-container').appendChild(note);
                setTimeout(() => note.remove(), 2000);
            }, i * 400);
        }
    } else if (action === 'shayari') {
        boyChar.classList.add('boy-approach');
        storyText.textContent = `The boy recites: "lahre chahe kitni prabal ho hum kinare hi rhege, hum tumhaare the
        tumhare hai tumhare hi rhege" 📜`;
    } else if (action === 'kiss') {
        boyChar.classList.add('kiss-action');
        girlChar.classList.add('blush-girl');
        storyText.textContent = 'The boy gently kisses her forehead. 💋';

        // Spawn heart
        const h = document.createElement('span');
        h.textContent = '❤️';
        h.className = 'floating-note';
        h.style.left = '45%';
        h.style.top = '40%';
        document.getElementById('mood-story-container').appendChild(h);
        setTimeout(() => h.remove(), 2000);
    }

    // Direct transition to Hug and Music
    setTimeout(() => {
        actionBtns.classList.add('hidden');
        document.getElementById('repair-success').classList.remove('hidden');

        boyChar.className = 'hug-anim';
        girlChar.className = 'blush-girl';
        girlChar.textContent = "👩‍❤️‍👨";
        boyChar.style.display = 'none';
        storyText.textContent = 'Everything is perfect again! ❤️ I love you so much, Babes. Playing our song...';

        // Change background
        document.body.classList.add('couple-bg');

        // Play romantic song (Keep singing music playing)
        document.getElementById('music-standard').pause();
        // document.getElementById('music-sing').pause(); // Removed to keep song playing
        // document.getElementById('music-premium').play(); // Removed
    }, 2500);
};

// Interaction 3: Personal Questions
const questions = [
    { id: 'safe', text: "What makes you feel happiest when we're together? ✨" },
    { id: 'dream', text: "What's a dream for our future you'd like to share? 🌌" },
    { id: 'love', text: "How do you like to be loved most? (Kind words, small gifts, quality time?) 😉" },
    { id: 'wish', text: "If you could have one wish right now, what would it be? 🤫" }
];
let qIndex = 0;

document.getElementById('btn-tune').addEventListener('click', () => {
    showSection('tune-layer');
});

function loadQ() {
    if (qIndex >= questions.length) {
        showSection('dashboard');
        return;
    }
    document.getElementById('q-text').textContent = questions[qIndex].text;
    document.getElementById('a-input').value = '';
    document.getElementById('tease-log').textContent = '';
}

document.getElementById('next-para-btn').addEventListener('click', async () => {
    const val = document.getElementById('a-input').value;
    if (val.length < 2) return;

    // Send to DB
    await fetch('/api/submit-response', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: questions[qIndex].id, response: val })
    });

    // Tease
    const res = await fetch('/api/tease');
    const data = await res.json();
    document.getElementById('tease-log').textContent = data.tease;

    setTimeout(() => {
        qIndex++;
        loadQ();
    }, 2500);
});

// Interaction 4: Proposal
document.getElementById('btn-deploy').addEventListener('click', async () => {
    showSection('proposal-layer');
    const res = await fetch('/api/get-shayari');
    const data = await res.json();
    document.getElementById('shayari-text').textContent = data.shayari;
});

const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
let noCount = 0;

noBtn.addEventListener('mouseover', () => {
    if (noCount < 8) {
        const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
        const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
        noBtn.style.position = 'fixed';
        noBtn.style.left = x + 'px';
        noBtn.style.top = y + 'px';
    }
});

noBtn.addEventListener('click', () => {
    noCount++;
    const fs = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = (fs + 8) + 'px';
    if (noCount >= 8) {
        noBtn.textContent = "Okay, I give up! ❤️";
        noBtn.style.position = 'static';
    }
});

yesBtn.addEventListener('click', () => {
    showSection('success-layer');
    document.getElementById('music-standard').pause();
    // Play Kithe Reh Gaya (premium) starting at 30s
    document.getElementById('music-sing').pause(); // Ensure this is off
    const song = document.getElementById('music-premium');
    song.currentTime = 30; // Start from 00:30 as requested
    song.play();
});

// Stop Music Button
document.getElementById('btn-stop-music').addEventListener('click', () => {
    ['music-standard', 'music-sing', 'music-premium'].forEach(id => {
        const audio = document.getElementById(id);
        if (audio) {
            audio.pause();
            audio.currentTime = 0;
        }
    });
});
