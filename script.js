// 1. Get Participant ID from URL
const urlParams = new URLSearchParams(window.location.search);
const pid = urlParams.get('pid') || "GUEST_USER";
document.getElementById('display-pid').innerText = pid;

// 2. Your Specific Google Form Resources
const formLinks = {
    "spinner": "https://docs.google.com/forms/d/e/1FAIpQLSdtV-Ual6bMsdQUL5q9tBxaO9tCKqjXb0oLj7pp6NfyKf3dBg/viewform",
    "skeleton": "https://docs.google.com/forms/d/e/1FAIpQLScK-5gbNfOplQ4rMQZQKUMKvgdVIiLrhu15Vcp1yxrPSK59ug/viewform",
    "progress": "https://docs.google.com/forms/d/e/1FAIpQLSfjC2Ao6wNoqMCXcD6TsmWvlz4mUxeWaEe0ibUGEA7e0DGkTA/viewform?" // Update with actual URL
};

const entryID = "entry.956473600"; // Your Secret Key

function startTest(type) {
    // Hide controls and show animation area
    document.getElementById('controls').classList.add('hidden');
    document.getElementById('test-area').classList.remove('hidden');
    document.getElementById('condition-name').innerText = "Testing " + type.toUpperCase() + "...";
    
    // Show specific animation
    document.querySelectorAll('.loader-box').forEach(b => b.classList.add('hidden'));
    document.getElementById(type + '-test').classList.remove('hidden');

    if (type === 'progress') {
        let elem = document.getElementById("myBar");
        let width = 0;
        let id = setInterval(() => {
            if (width >= 100) clearInterval(id);
            else { width++; elem.style.width = width + '%'; }
        }, 50); // 50ms * 100 = 5 seconds
    }

    // Wait 5 seconds then show survey
    setTimeout(() => {
        showSurvey(type);
    }, 5000);
}

function showSurvey(type) {
    document.getElementById('test-area').classList.add('hidden');
    document.getElementById('survey-container').classList.remove('hidden');
    
    // Build the pre-filled URL
    const finalUrl = `${formLinks[type]}?usp=pp_url&${entryID}=${pid}`;
    document.getElementById('survey-iframe').src = finalUrl;
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBack() {
    location.reload(); // Returns to selection screen
}