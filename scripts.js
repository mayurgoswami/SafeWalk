// Screen management
const screens = {
    splash: document.querySelector('.screen-splash'),
    welcome: document.querySelector('.screen-welcome'),
    login: document.querySelector('.screen-login'),
    signup: document.querySelector('.screen-signup'),
    home: document.querySelector('.screen-home')
};

function switchScreen(from, to) {
    screens[from].classList.remove('active');
    screens[to].classList.add('active');
}

// Simulate splash screen
document.addEventListener('DOMContentLoaded', () => {
    // Show splash screen for 2 seconds, then welcome screen
    setTimeout(() => {
        switchScreen('splash', 'welcome');
    }, 2000);
});

// Button functions
function continueAsReturning() {
    console.log('Continuing as returning user');
    switchScreen('welcome', 'login');
}

function continueAsNew() {
    console.log('Continuing as new user');
    switchScreen('welcome', 'signup');
}

function goBackToWelcome()
{
    switchScreen('login', 'welcome');
}

function sendOtp() {
    alert("you will get otp!");
    // confirm by otp or making demo call
    switchScreen('login', 'home');
}

document.addEventListener('DOMContentLoaded', function() {
    const countrySelect = document.getElementById('country-select');
    const countryCodeDisplay = document.getElementById('country-code-display');
    
    if (countrySelect && countryCodeDisplay) {
        countrySelect.addEventListener('change', function() {
            const selectedOption = this.options[this.selectedIndex];
            const countryCode = selectedOption.value.split(' ')[0]; // Get just the code
            countryCodeDisplay.textContent = countryCode;
        });
    }
});

function goBackToWelcomeFromSignup() {
    switchScreen('signup', 'welcome');
}

function goToLogin() {
    switchScreen('signup', 'login');
}

function createAccount() {
    // backend work
    switchScreen('signup', 'home');
}

function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleButton = document.querySelector('.toggle-password');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleButton.textContent = '👁️‍🗨️';
    } else {
        passwordInput.type = 'password';
        toggleButton.textContent = '👁️';
    }
}

// home page js by ai
// Function to show home screen
function showHomeScreen() {
    document.querySelector('.screen-welcome').classList.remove('active');
    document.querySelector('.screen-login').classList.remove('active');
    document.querySelector('.screen-signup').classList.remove('active');
    document.querySelector('.screen-home').classList.add('active');
}

// Toggle between map and guide views
function switchToMapView() {
    document.getElementById('mapToggle').classList.add('active');
    document.getElementById('guideToggle').classList.remove('active');
    document.getElementById('mapView').classList.add('active');
    document.getElementById('guideView').classList.remove('active');
}

function switchToGuideView() {
    document.getElementById('guideToggle').classList.add('active');
    document.getElementById('mapToggle').classList.remove('active');
    document.getElementById('guideView').classList.add('active');
    document.getElementById('mapView').classList.remove('active');
}

// Navigation functions
function startNavigation() {
    console.log('Starting safe navigation...');
    alert('Safe navigation started! Follow the highlighted route.');
}

function refreshRoute() {
    console.log('Refreshing safe route...');
    alert('Finding new safe routes...');
}

function shareLocation() {
    console.log('Sharing live location...');
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            alert(`Location shared! Coordinates: ${position.coords.latitude}, ${position.coords.longitude}`);
        });
    } else {
        alert('Location sharing not available');
    }
}

// Guide view functions
function viewContacts() {
    console.log('Opening emergency contacts...');
    alert('Emergency contacts opened');
}

function openChecklist() {
    console.log('Opening safety checklist...');
    alert('Safety checklist opened');
}

function showEmergencyNumbers() {
    console.log('Showing emergency numbers...');
    alert('Emergency numbers:\n\nPolice: 911\nAmbulance: 911\nFire: 911\nLocal Police: 100');
}

// SOS functions
function triggerAlert() {
    console.log('Alerting nearby users...');
    if (confirm('Alert people nearby about your situation?')) {
        alert('Alert sent to nearby SafeWalk users!');
    }
}

function triggerSOS() {
    console.log('Triggering SOS emergency...');
    if (confirm('⚠️ EMERGENCY SOS\n\nThis will:\n1. Contact emergency services\n2. Share your location\n3. Alert your emergency contacts\n\nAre you sure?')) {
        // Simulate SOS activation
        const sosButton = document.querySelector('.sos-option.primary');
        sosButton.innerHTML = '<div class="sos-icon">🚨</div><div class="sos-name">SOS ACTIVATED</div><div class="sos-desc">Help is coming</div>';
        sosButton.style.animation = 'pulse 1s infinite';
        
        alert('🚨 EMERGENCY SOS ACTIVATED!\n\nEmergency services have been notified. Stay safe, help is on the way.');
        
        // Reset after 5 seconds
        setTimeout(() => {
            sosButton.innerHTML = '<div class="sos-icon">🆘</div><div class="sos-name">SOS Emergency</div><div class="sos-desc">Contact authorities</div>';
            sosButton.style.animation = '';
        }, 5000);
    }
}

function shareLiveLocation() {
    console.log('Sharing live location with trusted contacts...');
    alert('Live location sharing activated for 1 hour with your emergency contacts.');
}

// Settings function
function openSettings() {
    console.log('Opening settings...');
    alert('Settings menu would open here');
}

// Update existing navigation functions
function goToHome() {
    showHomeScreen();
}

// Initialize home screen when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Set default view to map
    switchToMapView();
    
    // Update user name if available
    const userName = localStorage.getItem('userName') || 'User';
    document.querySelector('.user-name').textContent = `Welcome back, ${userName}`;
});