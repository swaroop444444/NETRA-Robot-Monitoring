
function updateClock() {

    // Find the clock element in HTML
    const clock = document.getElementById("clock");

    // Display current time
    if (clock) {
        clock.textContent =
            new Date().toLocaleTimeString();
    }
}

// Update clock immediately
updateClock();

// Update clock every second
setInterval(updateClock, 1000);
