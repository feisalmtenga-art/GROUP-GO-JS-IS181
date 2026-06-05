
// 1. REAL-TIME DIGITAL CLOCK (updates every second)
/*feisal*/
function updateClock() {
  var now = new Date();

  var hours   = now.getHours();
  var minutes = now.getMinutes();
  var seconds = now.getSeconds();
 
  var timeString = hours + ':' + minutes + ':' + seconds;

  var clockElement = document.getElementById('digital-clock');
  if (clockElement) {
    clockElement.textContent = timeString;
  }
}

// Repeat every 1 second
updateClock();
setInterval(updateClock, 1000);

// 2. wellcomed message 

var welcomeMessages = [
  "Welcome to Group O Student Portfolio Website!",
  "BSc Business Information Technology — CoICT, UDSM.",
  "Explore our profiles and discover our unique skills."
];

var messageIndex   = 0;
var charIndex      = 0;
var isDeleting     = false;
var typeSpeed      = 100;   
var deleteSpeed    = 40;   
var pauseAfterType = 1080; 
var CHARACTER_LIMIT = 100;  

function typeWriter() {
  var typewriterEl = document.getElementById('typewriter');
  if (!typewriterEl) return;

  var currentMessage = welcomeMessages[messageIndex];

  var displayMessage = currentMessage.substring(0, CHARACTER_LIMIT);

  if (!isDeleting) {
    // Typing forward
    typewriterEl.textContent = displayMessage.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex >= displayMessage.length) {
      // Finished typing — pause then start deleting
      isDeleting = true;
      setTimeout(typeWriter, pauseAfterType);
      return;
    }
  } else {
    // Deleting backward
    typewriterEl.textContent = displayMessage.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      // Finished deleting — move to next message
      isDeleting = false;
      messageIndex = (messageIndex + 1) % welcomeMessages.length;
    }
  }

  var speed = isDeleting ? deleteSpeed : typeSpeed;
  setTimeout(typeWriter, speed);
}

// Start typewriter after a short delay
setTimeout(typeWriter, 500);
