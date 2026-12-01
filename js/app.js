// Asistente educativo local: no utiliza APIs ni envía datos fuera de la página.
const aiToggle = document.getElementById('aiToggle');
const aiStatus = document.getElementById('aiStatus');
const chatBody = document.getElementById('chatBody');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const chatForm = document.getElementById('chatForm');
let assistantEnabled = false;

const answers = [
  { keys: ['red', 'redes'], answer: 'Una red informática conecta dispositivos para que puedan compartir datos y recursos. Puede ser una red local (LAN) o una red más amplia (WAN).' },
  { keys: ['ciberseguridad', 'seguridad'], answer: 'La ciberseguridad protege sistemas, redes y datos frente a accesos no autorizados. Algunas medidas básicas son usar contraseñas robustas, actualizar los equipos y desconfiar de enlaces sospechosos.' },
  { keys: ['ip', 'dirección ip', 'direccion ip'], answer: 'Una dirección IP es un identificador lógico que permite localizar un dispositivo dentro de una red y enviarle información.' },
  { keys: ['router', 'enrutador'], answer: 'Un router conecta redes diferentes y decide por dónde enviar los paquetes de datos para que lleguen a su destino.' },
  { keys: ['switch', 'conmutador'], answer: 'Un switch conecta dispositivos dentro de una misma red local y reenvía los datos al dispositivo correspondiente.' },
  { keys: ['internet', 'web'], answer: 'Internet es una red mundial de redes que utiliza protocolos comunes, como TCP/IP, para comunicar dispositivos.' }
];

function setAssistantState(enabled) {
  assistantEnabled = enabled;
  aiToggle.setAttribute('aria-pressed', String(enabled));
  aiToggle.textContent = enabled ? 'Asistente IA: encendido' : 'Asistente IA: apagado';
  aiStatus.classList.toggle('active', enabled);
  aiStatus.innerHTML = '<span class="status-dot"></span> ' + (enabled ? 'Asistente activado' : 'Asistente desactivado');
  chatInput.disabled = !enabled;
  chatSend.disabled = !enabled;
  document.querySelectorAll('.quick-question').forEach(button => button.disabled = !enabled);
  if (enabled) {
    addMessage('assistant', 'Asistente activado. Puedes escribir una pregunta o elegir una de las sugerencias.');
    chatInput.focus();
  } else {
    addMessage('assistant', 'Asistente desactivado. Pulsa el botón de la cabecera cuando quieras volver a utilizarlo.');
  }
}

function addMessage(type, message) {
  const element = document.createElement('div');
  element.className = 'chat-message ' + (type === 'user' ? 'user-message' : 'assistant-message');
  element.textContent = message;
  chatBody.appendChild(element);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function getAnswer(question) {
  const normalized = question.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const found = answers.find(item => item.keys.some(key => normalized.includes(key.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))));
  return found ? found.answer : 'Todavía no tengo una respuesta preparada para esa pregunta. Prueba con temas como redes, dirección IP, router, switch o ciberseguridad.';
}

function askAssistant(question) {
  const cleanQuestion = question.trim();
  if (!assistantEnabled || cleanQuestion === '') return;
  addMessage('user', cleanQuestion);
  addMessage('assistant', getAnswer(cleanQuestion));
  chatInput.value = '';
}

aiToggle.addEventListener('click', () => setAssistantState(!assistantEnabled));
chatForm.addEventListener('submit', event => {
  event.preventDefault();
  askAssistant(chatInput.value);
});
document.querySelectorAll('.quick-question').forEach(button => {
  button.addEventListener('click', () => askAssistant(button.dataset.question));
});
