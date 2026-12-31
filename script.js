function updateOrientation() {
  const angle = window.screen.orientation.angle;
  showOnly('');

  if (angle === 0) {
    showOnly('alarm');
  } else if (angle === 90) {
    showOnly('stopwatch');
  } else if (angle === 180) {
    showOnly('timer');
  } else if (angle === 270) {
    showOnly('weather');
    getWeather();
  }
}

function showOnly(id) {
  document.querySelectorAll('.module').forEach(el => {
    el.classList.remove('visible');
  });
  if (id) document.getElementById(id).classList.add('visible');
}

//for Alarm Logic
let alarmTime = null;
function setAlarm() {
  const time = document.getElementById('alarmTime').value;
  if (!time) return;
  alarmTime = time;
  document.getElementById('alarmStatus').innerText = `Alarm set for ${time}`;
}

setInterval(() => {
  const now = new Date();
  const nowStr = now.toTimeString().slice(0, 5);
  if (alarmTime === nowStr) {
    alert("The  Alarm  is  ringing!");
    alarmTime = null;
  }
}, 1000);

// for Stopwatch
let swInterval, swTime = 0;
function startStopwatch() {
  if (swInterval) return;
  swInterval = setInterval(() => {
    swTime++;
    document.getElementById('swDisplay').innerText = formatTime(swTime);
  }, 1000);
}
function stopStopwatch() {
  clearInterval(swInterval);
  swInterval = null;
}
function resetStopwatch() {
  stopStopwatch();
  swTime = 0;
  document.getElementById('swDisplay').innerText = '00:00:00';
}
function formatTime(t) {
  const h = String(Math.floor(t / 3600)).padStart(2, '0');
  const m = String(Math.floor((t % 3600) / 60)).padStart(2, '0');
  const s = String(t % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

//for  Timer
function startTimer() {
  const seconds = parseInt(document.getElementById('timerInput').value);
  if (!seconds) return;
  let remaining = seconds;
  document.getElementById('timerDisplay').innerText = `${remaining}s`;

  const interval = setInterval(() => {
    remaining--;
    document.getElementById('timerDisplay').innerText = `${remaining}s`;
    if (remaining <= 0) {
      clearInterval(interval);
      alert("Now time is  up!");
    }
  }, 1000);
}

//for  Weather
function getWeather() {
const myInput = document.getElementById('location');
  //const apiKey = 'YOUR_OPENWEATHERMAP_API_KEY';
const part1 =  "d1bc67f1"
const part2 =  "630bee48"
const part3 =  "778347e3"
const part4 =  "d4eddce5"
const apiKey = part1 + part2 + part3 + part4;
// myInput = London, for example
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      const weather = data.weather[0].main;
      const temp = data.main.temp;
      document.getElementById('weatherDisplay').innerText = `${weather}, ${temp}°C`;
    })
    .catch(() => {
      document.getElementById('weatherDisplay').innerText = 'Error loading weather.';
    });
}
window.addEventListener('load', updateOrientation);
window.screen.orientation.addEventListener('change', updateOrientation);

// new riddle
// user id: d1bc67f1630bee48
// phone no.: 778347e3d4eddce5