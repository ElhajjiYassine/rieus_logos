// Sponsor logo configuration
const sponsorLogos = [
    { id: "rieus_SL-logo1", name: "logo1" },
    { id: "rieus_SL-logo3", name: "logo3" },
    { id: "rieus_SL-logo2", name: "logo2" }
];

const DISPLAY_DURATION = 10000; // 10 seconds display time
const LOOP_INTERVAL = 1800000; // 30 minutes between sponsor displays
let isShowing = false;

const sponsorContainer = document.getElementById("rieus_SL-In");
const colorCanvas = document.getElementById("rieus_SL-ColorCanvas");
const ctx = colorCanvas.getContext("2d");

// Function to initialize all sponsor logos (no shadows)
function initializeAllLogos() {
    sponsorLogos.forEach(logo => {
        const logoElement = document.getElementById(logo.id);
        if (logoElement) {
            // Just ensure the logo is loaded, no shadow effects
            if (!logoElement.complete) {
                logoElement.onload = () => {
                    console.log(`Logo loaded: ${logo.name}`);
                };
            }
        }
    });
}

// Function to show sponsor logos with slide-up animation
function showSponsorLogos() {
    if (sponsorLogos.length === 0) {
        console.log("No sponsor logos available");
        return;
    }
    
    if (isShowing) return; // Prevent multiple simultaneous displays
    
    isShowing = true;
    
    // Initialize all logos
    initializeAllLogos();
    
    // Show the container with slide-up animation
    sponsorContainer.style.visibility = 'visible';
    sponsorContainer.classList.remove('hide');
    sponsorContainer.classList.add('show');
    
    
    // Hide after display duration
    setTimeout(() => {
        hideSponsorLogos();
    }, DISPLAY_DURATION);
}

// Function to hide sponsor logos with slide-down animation
function hideSponsorLogos() {
    sponsorContainer.classList.remove('show');
    sponsorContainer.classList.add('hide');
    
    
    // Set visibility hidden after animation completes
    setTimeout(() => {
        sponsorContainer.style.visibility = 'hidden';
        isShowing = false;
    }, 800); // Match CSS transition duration
}

// Start the sponsor logo system
function startSponsorSystem() {
    if (sponsorLogos.length === 0) {
        console.log("No sponsor logos configured");
        return;
    }
    
    
    // Show first sponsor display immediately
    setTimeout(() => {
        showSponsorLogos();
    }, 2000); // Wait 2 seconds after page load
    
    // Then show sponsors every 30 minutes
    setInterval(() => {
        if (!isShowing) {
            showSponsorLogos();
        }
    }, LOOP_INTERVAL);
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    startSponsorSystem();
});
