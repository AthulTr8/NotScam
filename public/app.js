const ELEMENTS = {
    homeView: document.getElementById('home-view'),
    resultView: document.getElementById('result-view'),
    loadingView: document.getElementById('loading-view'),

    fileInput: document.getElementById('file-input'),
    uploadBtn: document.getElementById('upload-btn'),
    dropZone: document.getElementById('drop-zone'),
    textInput: document.getElementById('text-input'),
    checkBtn: document.getElementById('check-btn'),
    backBtn: document.getElementById('back-btn'),

    previewContainer: document.getElementById('preview-container'),
    imagePreview: document.getElementById('image-preview'),
    clearImageBtn: document.getElementById('clear-image'),

    fontIncrease: document.getElementById('font-increase'),
    fontDecrease: document.getElementById('font-decrease'),

    resultContent: document.getElementById('result-content'),
    verdictTitle: document.getElementById('verdict-title'),
    verdictReason: document.getElementById('verdict-reason'),
    iconContainer: document.querySelector('.icon-container'),
    actionBox: document.getElementById('action-box'),
    verdictAction: document.getElementById('verdict-action')
};

let currentImageBase64 = null;
let fontScale = 1;

// --- Event Listeners ---

ELEMENTS.uploadBtn.addEventListener('click', () => ELEMENTS.fileInput.click());
ELEMENTS.fileInput.addEventListener('change', handleFileSelect);
ELEMENTS.clearImageBtn.addEventListener('click', clearImage);
ELEMENTS.checkBtn.addEventListener('click', performCheck);
ELEMENTS.backBtn.addEventListener('click', showHome);

ELEMENTS.fontIncrease.addEventListener('click', () => updateFontScale(0.1));
ELEMENTS.fontDecrease.addEventListener('click', () => updateFontScale(-0.1));

// Drag and Drop
ELEMENTS.dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    ELEMENTS.dropZone.style.borderColor = '#0056b3';
});
ELEMENTS.dropZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    ELEMENTS.dropZone.style.borderColor = 'rgba(0,0,0,0.1)';
});
ELEMENTS.dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    ELEMENTS.dropZone.style.borderColor = 'rgba(0,0,0,0.1)';
    if (e.dataTransfer.files.length) {
        processFile(e.dataTransfer.files[0]);
    }
});

// --- Functions --- //

function handleFileSelect(e) {
    if (e.target.files.length) {
        processFile(e.target.files[0]);
    }
}

function processFile(file) {
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        currentImageBase64 = e.target.result;
        ELEMENTS.imagePreview.src = currentImageBase64;
        ELEMENTS.previewContainer.classList.remove('hidden');
        ELEMENTS.uploadBtn.classList.add('hidden');
    };
    reader.readAsDataURL(file);
}

function clearImage() {
    currentImageBase64 = null;
    ELEMENTS.fileInput.value = '';
    ELEMENTS.previewContainer.classList.add('hidden');
    ELEMENTS.uploadBtn.classList.remove('hidden');
}

function updateFontScale(delta) {
    fontScale += delta;
    if (fontScale < 0.8) fontScale = 0.8;
    if (fontScale > 1.5) fontScale = 1.5;
    document.documentElement.style.setProperty('--font-scale', fontScale);
}

async function performCheck() {
    const text = ELEMENTS.textInput.value.trim();
    if (!text && !currentImageBase64) {
        alert("Please enter text or upload an image.");
        return;
    }

    showLoading();

    try {
        const response = await fetch('/api/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, image: currentImageBase64 })
        });

        if (!response.ok) throw new Error("Server error");

        const data = await response.json();
        showResult(data);

    } catch (error) {
        console.error(error);
        alert("An error occurred while checking. Please try again.");
        showHome();
    }
}

function showResult(data) {
    ELEMENTS.loadingView.classList.add('hidden');
    ELEMENTS.homeView.classList.add('hidden');
    ELEMENTS.resultView.classList.remove('hidden');

    const score = data.score || 5;
    let theme, title, icon;

    if (score <= 3) {
        theme = 'var(--safe-bg)';
        title = 'SAFE!';
        icon = `<svg viewBox="0 0 24 24" fill="white"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>`;
    } else if (score <= 7) {
        theme = 'var(--warning-bg)';
        title = 'SUSPICIOUS!';
        icon = `<svg viewBox="0 0 24 24" fill="white"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>`;
    } else {
        theme = 'var(--danger-bg)';
        title = 'NOT SAFE!';
        icon = `<svg viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>`;
    }

    document.body.style.backgroundColor = theme;
    ELEMENTS.verdictTitle.innerText = title;
    ELEMENTS.iconContainer.innerHTML = icon;
    ELEMENTS.verdictReason.innerText = data.reason || "No reason provided.";

    if (data.action) {
        ELEMENTS.actionBox.classList.remove('hidden');
        ELEMENTS.verdictAction.innerText = data.action;
    } else {
        ELEMENTS.actionBox.classList.add('hidden');
    }
}

function showHome() {
    ELEMENTS.resultView.classList.add('hidden');
    ELEMENTS.loadingView.classList.add('hidden');
    ELEMENTS.homeView.classList.remove('hidden');

    document.body.style.backgroundColor = 'var(--home-bg)';

    // Clear inputs? Maybe optional, user might want to check another similar thing.
    // For now, let's keep them content but reset view.
}

function showLoading() {
    ELEMENTS.homeView.classList.add('hidden');
    ELEMENTS.resultView.classList.add('hidden');
    ELEMENTS.loadingView.classList.remove('hidden');
}
