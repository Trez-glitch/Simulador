const questions = [
    {
        q: "Un servidor requiere corregir errores de bits en tiempo real. ¿Qué tipo de RAM instalas?",
        options: ["SDRAM", "Memoria ECC", "DDR5 Non-ECC", "VRAM"],
        correct: 1,
        feedback: "La memoria ECC detecta y corrige errores de datos, algo crítico en servidores."
    },
    {
        q: "¿Cuál es una ventaja técnica de DDR5?",
        options: ["Menos pines", "Dos canales de 32 bits por módulo", "No necesita voltaje", "Es más lenta que DDR4"],
        correct: 1,
        feedback: "DDR5 mejora la eficiencia con sub-canales independientes."
    },
    {
        q: "Estás en una laptop con RAM soldada de bajo consumo. ¿Qué formato es?",
        options: ["DIMM", "LPDDR4X", "GDDR6", "SRAM"],
        correct: 1,
        feedback: "LPDDR está optimizada para ahorrar batería."
    },
    {
        q: "¿Qué pasa con los datos en DRAM sin energía?",
        options: ["Se guardan", "Se cifran", "Se pierden inmediatamente", "Se van al disco"],
        correct: 2,
        feedback: "La RAM es volátil; requiere electricidad para retener datos."
    },
    {
        q: "¿Para qué sirve la muesca (notch) en la RAM?",
        options: ["Disipar calor", "Evitar instalaciones incompatibles", "Ahorrar peso", "Es decorativo"],
        correct: 1,
        feedback: "Evita que pongas un módulo en una ranura de generación distinta."
    }
];

let currentIdx = 0;
let score = 0;

// Animación de Emojis
function initEmojis() {
    const container = document.getElementById('emoji-container');
    const icons = ['💻', '⚙️', '⚡', '🖥️'];
    for(let i=0; i<12; i++) {
        const div = document.createElement('div');
        div.className = 'floating-emoji';
        div.innerText = icons[Math.floor(Math.random()*icons.length)];
        div.style.left = Math.random() * 90 + '%';
        div.style.animationDuration = (Math.random() * 3 + 2) + 's';
        container.appendChild(div);
    }
}

// Control de pantallas
document.getElementById('start-btn').onclick = () => {
    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    loadQuestion();
};

function loadQuestion() {
    const current = questions[currentIdx];
    document.getElementById('current-step').innerText = `Desafío ${currentIdx + 1} de 5`;
    document.getElementById('question-text').innerText = current.q;
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    
    document.getElementById('progress-fill').style.width = (currentIdx / 5 * 100) + '%';

    current.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.className = 'option-btn';
        btn.onclick = () => checkAnswer(i);
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(selected) {
    const current = questions[currentIdx];
    const win = selected === current.correct;
    
    if(win) score++;

    Swal.fire({
        title: win ? '¡Correcto!' : 'Incorrecto',
        text: current.feedback,
        icon: win ? 'success' : 'error',
        confirmButtonText: 'Siguiente',
        confirmButtonColor: '#38bdf8',
        background: '#1e293b',
        color: '#fff'
    }).then(() => {
        currentIdx++;
        if(currentIdx < questions.length) loadQuestion();
        else showResults();
    });
}

function showResults() {
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('result-screen').style.display = 'block';
    document.getElementById('final-score').innerText = `${score}/5`;
    document.getElementById('result-message').innerText = score > 3 ? "¡Buen trabajo, equipo!" : "Sigan practicando.";
}

initEmojis();