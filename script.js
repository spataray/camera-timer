// Initialize inputs
const realNowInput = document.getElementById('real-now');
const cameraNowInput = document.getElementById('camera-now');
const targetRealInput = document.getElementById('target-real');
const offsetDisplay = document.getElementById('offset-display');
const cameraResult = document.getElementById('camera-result');
const dateResult = document.getElementById('date-result');

// Pre-fill with user's provided data
const initialCameraTime = "2026-04-08T07:22:00";
cameraNowInput.value = initialCameraTime;

// Load saved values from localStorage if available
window.onload = () => {
    const savedCamera = localStorage.getItem('cameraOffset_cameraNow');
    const savedReal = localStorage.getItem('cameraOffset_realNow');
    
    if (savedCamera) cameraNowInput.value = savedCamera;
    if (savedReal) realNowInput.value = savedReal;
    else syncNow(); // Default to current time if no saved real time

    calculate();
};

function syncNow() {
    const now = new Date();
    // Format to YYYY-MM-DDTHH:MM:SS
    const formatted = now.toLocaleString('sv').replace(' ', 'T');
    realNowInput.value = formatted;
    calculate();
}

function calculate() {
    const realNow = new Date(realNowInput.value);
    const cameraNow = new Date(cameraNowInput.value);
    const targetReal = new Date(targetRealInput.value);

    // Save for convenience
    localStorage.setItem('cameraOffset_cameraNow', cameraNowInput.value);
    localStorage.setItem('cameraOffset_realNow', realNowInput.value);

    if (isNaN(realNow) || isNaN(cameraNow)) {
        offsetDisplay.innerText = "Please calibrate first";
        return;
    }

    const offsetMs = cameraNow - realNow;
    const offsetHours = (offsetMs / (1000 * 60 * 60)).toFixed(2);
    offsetDisplay.innerText = `Offset: ${offsetHours} hours (${offsetMs > 0 ? '+' : ''}${Math.round(offsetMs/60000)} mins)`;

    if (isNaN(targetReal)) {
        cameraResult.innerText = "--:--:--";
        dateResult.innerText = "Select target real time";
        return;
    }

    // Calculation: Target Camera = Target Real + Offset
    const targetCameraDate = new Date(targetReal.getTime() + offsetMs);

    // Display Result
    cameraResult.innerText = targetCameraDate.toLocaleTimeString('en-GB', { hour12: false });
    dateResult.innerText = targetCameraDate.toLocaleDateString('en-US', { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'numeric', 
        day: 'numeric' 
    });
}

function clearAll() {
    localStorage.clear();
    targetRealInput.value = '';
    syncNow();
    calculate();
}

// Auto-calculate when calibration changes
realNowInput.addEventListener('input', calculate);
cameraNowInput.addEventListener('input', calculate);
