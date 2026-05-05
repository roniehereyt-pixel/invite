// Countdown
let eventDate = new Date("Dec 25, 2026 00:00:00").getTime();

setInterval(function () {
  let now = new Date().getTime();
  let distance = eventDate - now;

  let days = Math.floor(distance / (1000 * 60 * 60 * 24));
  let hours = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));
  
  document.getElementById("timer").innerHTML =
    days + " Days " + hours + " Hours Left";
}, 1000);

// Music
function playMusic() {
  document.getElementById("bgMusic").play();
}