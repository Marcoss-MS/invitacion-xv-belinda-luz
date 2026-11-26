// XV años de Belinda Luz — música local, cuenta regresiva y confirmación.
const EVENT_DATE = new Date('2026-12-04T17:00:00-04:00');

const welcomeScreen = document.getElementById('welcomeScreen');
const enterButton = document.getElementById('enterInvitation');
const audio = document.getElementById('eventMusic');
const audioStatus = document.getElementById('audioStatus');
let audioStarted = false;

async function startInvitation() {
  // Este evento nace de un toque real del invitado, por lo que el navegador
  // normalmente permite iniciar el audio con sonido.
  if (!audioStarted) {
    try {
      audio.volume = 0.85;
      await audio.play();
      audioStarted = true;
      audioStatus.textContent = '♫ Música reproduciéndose';
    } catch (error) {
      audioStatus.textContent = 'No se pudo iniciar la música. Revisa que musica.mp3 esté en la carpeta.';
      console.warn('No fue posible reproducir musica.mp3:', error);
    }
  }

  welcomeScreen.classList.add('welcome-hidden');
  document.body.classList.add('invitation-open');
  window.setTimeout(() => welcomeScreen.setAttribute('hidden', ''), 850);
}

enterButton.addEventListener('click', startInvitation);

// Cuenta regresiva en vivo, usando la hora local de Bolivia (UTC-4).
const countdownFields = {
  days: document.getElementById('days'),
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds')
};
const countdownMessage = document.getElementById('countdownMessage');
const pad = value => String(value).padStart(2, '0');

function updateCountdown() {
  let diff = EVENT_DATE.getTime() - Date.now();

  if (diff <= 0) {
    Object.values(countdownFields).forEach(node => node.textContent = '00');
    countdownMessage.textContent = diff > -86400000
      ? '¡Llegó el gran día! Que comience la celebración.'
      : '¡Gracias por compartir esta noche tan especial!';
    return;
  }

  const days = Math.floor(diff / 86400000); diff %= 86400000;
  const hours = Math.floor(diff / 3600000); diff %= 3600000;
  const minutes = Math.floor(diff / 60000); diff %= 60000;
  const seconds = Math.floor(diff / 1000);

  countdownFields.days.textContent = pad(days);
  countdownFields.hours.textContent = pad(hours);
  countdownFields.minutes.textContent = pad(minutes);
  countdownFields.seconds.textContent = pad(seconds);
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

// Confirmación de asistencia: abre WhatsApp con el texto listo para enviar.
document.getElementById('rsvpForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('guestName').value.trim();
  const attendance = document.getElementById('attendance').value;
  if (!name || !attendance) return;

  const message = `Hola, soy ${name}. ${attendance} a los XV años de Belinda Luz, el viernes 4 de diciembre de 2026 a las 17:00. ¡Gracias por la invitación!`;
  const whatsappUrl = `https://wa.me/59163155199?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});
