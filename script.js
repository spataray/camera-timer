// Initialize inputs
const realNowInput = document.getElementById('real-now');
const cameraNowInput = document.getElementById('camera-now');
const targetRealInput = document.getElementById('target-real');
const offsetDisplay = document.getElementById('offset-display');
const cameraResult = document.getElementById('camera-result');
const dateResult = document.getElementById('date-result');

// Pre-fill with user's provided data (Offset: -4.85 hours / -291 mins)
// To achieve this offset: if real is 12:13:39, camera is 07:22:39
window.onload = () => {
    const savedCamera = localStorage.getItem('cameraOffset_cameraNow');
    const savedReal = localStorage.getItem('cameraOffset_realNow');
    
    if (savedCamera && savedReal) {
        cameraNowInput.value = savedCamera;
        realNowInput.value = savedReal;
    } else {
        // Set defaults to achieve the -291 minute offset
        const real = new Date();
        const camera = new Date(real.getTime() - (291 * 60000));
        
        realNowInput.value = real.toLocaleString('sv').replace(' ', 'T');
        cameraNowInput.value = camera.toLocaleString('sv').replace(' ', 'T');
    }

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
