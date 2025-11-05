// Opinions data
const opinions = [
    "5.7 without a removable magazine > putting a man on the moon",
    "KLR650, one cylinder don't over do it",
    "LC500, luxury cars aren't supposed to sound like that",
    "991.1 Turbo 3RS",
    "sardines > food you can eat",
    "CJ5 = best sports car"
];

// DOM elements
const wheel = document.getElementById('wheel');
const resultContent = document.getElementById('resultContent');
const result = document.getElementById('result');

// Colors for the wheel segments - deeper, more masculine tones
const colors = [
    '#8B0000', // Dark Red
    '#1E3A8A', // Dark Blue
    '#14532D', // Dark Green
    '#713F12', // Brown
    '#4C1D95', // Deep Purple
    '#0F766E'  // Teal
];

// Create wheel segments
function createWheel() {
    const segmentAngle = 360 / opinions.length;
    
    opinions.forEach((opinion, index) => {
        const segment = document.createElement('div');
        segment.className = 'wheel-segment';
        segment.style.backgroundColor = colors[index % colors.length];
        segment.style.transform = `rotate(${index * segmentAngle}deg) skewY(${90 - segmentAngle}deg)`;
        
        const text = document.createElement('div');
        text.textContent = opinion.split(',')[0]; // Just show the first part for the wheel
        text.style.transform = `skewY(${segmentAngle - 90}deg) rotate(${segmentAngle/2}deg)`;
        text.style.width = '100%';
        text.style.padding = '0 20% 0 0';
        text.style.fontSize = '0.9rem';
        
        segment.appendChild(text);
        wheel.insertBefore(segment, wheel.firstChild);
    });
}

let isSpinning = false;

// Spin the wheel
function spinWheel() {
    if (isSpinning) return; // Prevent multiple simultaneous spins
    
    isSpinning = true;
    
    // Reset result display
    resultContent.classList.remove('visible');
    
    // Reset transform to avoid cumulative rotations
    wheel.style.transition = 'none';
    wheel.style.transform = 'rotate(0deg)';
    
    // Force reflow to apply the reset
    void wheel.offsetWidth;
    
    // Re-enable transition
    wheel.style.transition = 'transform 5s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
    
    // Generate a random segment to land on (0 to number of opinions - 1)
    const selectedIndex = Math.floor(Math.random() * opinions.length);
    
    // Calculate the angle for the selected segment
    const segmentAngle = 360 / opinions.length;
    // Calculate the target angle to position the selected segment at the top
    const targetAngle = 360 - (selectedIndex * segmentAngle);
    
    // Calculate full rotations (5-7 full rotations)
    const fullRotations = 5 + Math.floor(Math.random() * 3);
    const spinDegrees = (fullRotations * 360);
    
    // Calculate final rotation (full rotations + offset to position selection at top)
    const finalDegree = spinDegrees + targetAngle;
    
    // Apply the rotation (negative for clockwise rotation)
    wheel.style.transform = `rotate(${-finalDegree}deg`;
    
    // Show the result after the spin and allow spinning again
    setTimeout(() => {
        showResult(selectedIndex);
        isSpinning = false; // Reset the spinning flag
    }, 5000); // Slightly less than the CSS transition duration
}

// Show the selected opinion
function showResult(index) {
    resultContent.textContent = opinions[index];
    resultContent.classList.add('visible');
}

// Click anywhere to spin
wheel.addEventListener('click', () => {
    spinWheel();
});

// Initialize the wheel
createWheel();

// Add keyboard support
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        spinWheel();
    }
});
