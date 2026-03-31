// Révélation au scroll
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), idx * 70);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach((el) => observer.observe(el));

// Gestion de la langue
let currentLang = 'fr';
const langToggle = document.getElementById('lang-toggle');
const phoneNumber = '14185554321'; // Remplacer par ton vrai numéro WhatsApp

function updateText() {
  document.querySelectorAll('[data-fr][data-en]').forEach((el) => {
    el.textContent = el.getAttribute(`data-${currentLang}`);
  });
  document.querySelectorAll('[data-placeholder-fr][data-placeholder-en]').forEach((el) => {
    el.placeholder = el.getAttribute(`data-placeholder-${currentLang}`);
  });
  localStorage.setItem('veilleDouceLang', currentLang);
}

if (langToggle) {
  langToggle.value = currentLang;
  langToggle.addEventListener('change', (e) => {
    currentLang = e.target.value;
    updateText();
  });
  currentLang = localStorage.getItem('veilleDouceLang') || 'fr';
  updateText();
}

// WhatsApp integration
function handleContactForm(e) {
  e.preventDefault();
  const nom = document.getElementById('nom').value;
  const tel = document.getElementById('tel').value;
  const msg = document.getElementById('message').value;
  
  if (!nom || !tel) {
    document.getElementById('form-feedback').textContent = currentLang === 'fr' ? 'Veuillez remplir tous les champs requiert' : 'Please fill in all required fields';
    return;
  }
  
  const text = `${currentLang === 'fr' ? 'Bonjour Veille Douce' : 'Hello Veille Douce'}!\n${currentLang === 'fr' ? 'Nom' : 'Name'}: ${nom}\n${currentLang === 'fr' ? 'Tel' : 'Phone'}: ${tel}\n${currentLang === 'fr' ? 'Besoin' : 'Needs'}: ${msg || (currentLang === 'fr' ? 'Evaluation genérale' : 'General assessment')}`;
  const encoded = encodeURIComponent(text);
  window.open(`https://wa.me/${phoneNumber}?text=${encoded}`, '_blank');
  
  document.getElementById('form-feedback').textContent = currentLang === 'fr' ? 'Redirection vers WhatsApp...' : 'Redirecting to WhatsApp...';
}
