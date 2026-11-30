const phone = document.getElementById('phone');
const appView = document.getElementById('appView');
const appTitle = document.getElementById('appTitle');
const appContent = document.getElementById('appContent');
const home = document.getElementById('home');

const appDetails = {
  'Settings': ['Settings', '<h1>Settings</h1><div class="app-card">Connections</div><div class="app-card">Sounds and vibration</div><div class="app-card">Notifications</div><div class="app-card">Display</div><div class="app-card">Wallpaper and style</div><div class="app-card">Security and privacy</div>'],
  'Smart Switch': ['Smart Switch', '<h1>Smart Switch</h1><div class="app-card">Transfer your data</div><p>Move contacts, photos, messages and more to your new device.</p><div class="app-card">Receive data　　Send data</div>'],
  'Themes': ['Galaxy Themes', '<h1>Themes</h1><div class="app-card">Featured themes</div><div class="app-card">Wallpapers　　Icons　　AOD</div>'],
  'Health': ['Samsung Health', '<h1>Good evening!</h1><div class="app-card">Steps　　4,350</div><div class="app-card">Active time　　76 min</div><div class="app-card">Activity　　860 kcal</div>'],
  'Phone': ['Phone', '<h1>Phone</h1><div class="app-card">Favourites　　Recents　　Contacts</div><div class="app-card" style="text-align:center;font-size:30px">1　2　3<br>4　5　6<br>7　8　9<br>*　0　#</div>'],
  'Messages': ['Messages', '<h1>Messages</h1><div class="app-card">No conversations yet</div><div class="app-card">Start a conversation</div>'],
  'Gallery': ['Gallery', '<h1>Gallery</h1><div class="app-card">Pictures　　Albums　　Stories</div>'],
  'Camera': ['Camera', '<div style="height:65vh;background:#252525;border-radius:20px;display:grid;place-items:center;color:white">Camera preview</div>']
};

function openApp(name, button) {
  const [title, content] = appDetails[name] || [name, `<h1>${name}</h1><div class="app-card">Welcome to ${name}</div>`];
  appTitle.textContent = title;
  appContent.innerHTML = content;
  phone.classList.remove('closing');
  phone.classList.add('open');
  appView.setAttribute('aria-hidden', 'false');
}
function closeApp() {
  if (!phone.classList.contains('open')) return;
  phone.classList.add('closing');
  phone.classList.remove('open');
  appView.setAttribute('aria-hidden', 'true');
  setTimeout(() => phone.classList.remove('closing'), 500);
}
document.querySelectorAll('.app').forEach(button => button.addEventListener('click', () => openApp(button.dataset.app, button)));
document.getElementById('backButton').addEventListener('click', closeApp);
document.getElementById('navBack').addEventListener('click', closeApp);
document.getElementById('homeButton').addEventListener('click', closeApp);
document.getElementById('recentButton').addEventListener('click', () => openApp('Recent apps'));
document.addEventListener('keydown', e => { if (e.key === 'Escape' || e.key === 'Backspace') closeApp(); });
function updateClock(){ const d=new Date(); document.getElementById('clock').textContent=d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',hour12:false}); }
updateClock(); setInterval(updateClock, 15000);
