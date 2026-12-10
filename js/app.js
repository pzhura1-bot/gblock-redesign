// Simple Node.js backend for GBlock magic link functionality
const translations = {
  en: {
    lang: 'English',
    navHome: 'Home',
    navFeatures: 'Features',
    navCTA: 'Get Started',
    heroTitle: 'Where reputation becomes your strongest asset',
    heroSubtitle: 'Register with your email and a secure magic link to access the private B2B marketplace.',
    feature1Title: 'Secure Authentication',
    feature1Desc: 'Magic link login eliminates passwords. Secure, phishing-resistant access to your account.',
    feature2Title: 'Reputation System',
    feature2Desc: 'Build your professional reputation through successful deals and verified connections on the platform.',
    feature3Title: 'Private Marketplace',
    feature3Desc: 'Curated B2B opportunities with verified partners. Only visible to trusted members.',
    ctaTitle: 'Join the community',
    ctaDesc: 'Enter your email to receive your magic link and start exploring.',
    btnGetLink: 'Get Magic Link',
    footer: '2024 GBlock. All rights reserved.',
    stat1: '50K+',
    stat1Label: 'Registered Users',
    stat2: '12K+',
    stat2Label: 'Verified Deals',
    stat3: '45+',
    stat3Label: 'Countries'
  },
  ru: {
    lang: 'Русский',
    navHome: 'Главная',
    navFeatures: 'Функции',
    navCTA: 'Начать',
    heroTitle: 'Где репутация становится вашим самым сильным активом',
    heroSubtitle: 'Зарегистрируйтесь с помощью email и Secure Magic Link для доступа к частному B2B рынку.',
    feature1Title: 'Безопасная аутентификация',
    feature1Desc: 'Magic link вход избавляет от паролей. Безопасный вход, устойчивый к фишингу.',
    feature2Title: 'Система репутации',
    feature2Desc: 'Набирайте профессиональную репутацию через успешные сделки и проверенные контакты на платформе.',
    feature3Title: 'Частный marketplace',
    feature3Desc: 'Подборка B2B возможностей с проверенными партнерами. Видна только доверенным членам.',
    ctaTitle: 'Присоединяйтесь к сообществу',
    ctaDesc: 'Введите свой email, чтобы получить magic link и начать исследование.',
    btnGetLink: 'Получить Magic Link',
    footer: '2024 GBlock. Все права защищены.',
    stat1: '50K+',
    stat1Label: 'Зарегистрированных пользователей',
    stat2: '12K+',
    stat2Label: 'Верифицированных сделок',
    stat3: '45+',
    stat3Label: 'Страны'
  }
};

// Current language state
let currentLang = 'en';

// DOM elements
const langBtn = document.getElementById('langBtn');
const langList = document.querySelector('.lang-list');
const htmlEl = document.documentElement;

// Load translations from JSON if available
async function loadTranslations() {
  try {
    const enRes = await fetch('/lang/en.json');
    const ruRes = await fetch('/lang/ru.json');
    if (enRes.ok) {
      const enData = await enRes.json();
      translations.en = { ...translations.en, ...enData };
    }
    if (ruRes.ok) {
      const ruData = await ruRes.json();
      translations.ru = { ...translations.ru, ...ruData };
    }
  } catch (e) {
    console.log('Translation files not found, using inline translations');
  }
}

// Initialize language
function initLang() {
  const savedLang = localStorage.getItem('gblock-lang');
  if (savedLang && translations[savedLang]) {
    currentLang = savedLang;
  }
  updateLangUI();
  setLangAttr(currentLang);
}

// Set HTML lang attribute
function setLangAttr(lang) {
  htmlEl.setAttribute('lang', lang);
  htmlEl.setAttribute('data-lang', lang);
}

// Update language UI
function updateLangUI() {
  const t = translations[currentLang];
  
  // Update language button text
  if (langBtn) {
    langBtn.textContent = t.lang;
  }
  
  // Update lang list items
  const langItems = langList?.querySelectorAll('a');
  if (langItems) {
    langItems.forEach((item, i) => {
      item.textContent = i === 0 ? 'English' : 'Русский';
      item.dataset.lang = i === 0 ? 'en' : 'ru';
    });
  }
  
  // Translate page content
  translateContent(t);
}

// Translate page content
function translateContent(t) {
  // Hero
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) heroTitle.textContent = t.heroTitle;
  
  const heroSubtitle = document.querySelector('.hero-subtitle');
  if (heroSubtitle) heroSubtitle.textContent = t.heroSubtitle;
  
  // Features
  const featureTitles = document.querySelectorAll('.feature-title');
  featureTitles.forEach((el, i) => {
    const keys = ['feature1Title', 'feature2Title', 'feature3Title'];
    if (t[keys[i]]) el.textContent = t[keys[i]];
  });
  
  const featureDescs = document.querySelectorAll('.feature-desc');
  featureDescs.forEach((el, i) => {
    const keys = ['feature1Desc', 'feature2Desc', 'feature3Desc'];
    if (t[keys[i]]) el.textContent = t[keys[i]];
  });
  
  // CTA
  const ctaTitle = document.querySelector('.cta-title');
  if (ctaTitle) ctaTitle.textContent = t.ctaTitle;
  
  const ctaDesc = document.querySelector('.cta-desc');
  if (ctaDesc) ctaDesc.textContent = t.ctaDesc;
  
  // Button
  const btn = document.querySelector('.btn-primary');
  if (btn) btn.textContent = t.btnGetLink;
  
  // Stats
  const statNumbers = document.querySelectorAll('.stat-number');
  const statLabels = document.querySelectorAll('.stat-label');
  if (statNumbers.length === 3 && statLabels.length === 3) {
    statNumbers[0].textContent = t.stat1;
    statNumbers[1].textContent = t.stat2;
    statNumbers[2].textContent = t.stat3;
    statLabels[0].textContent = t.stat1Label;
    statLabels[1].textContent = t.stat2Label;
    statLabels[2].textContent = t.stat3Label;
  }
  
  // Footer
  const footer = document.querySelector('.footer');
  if (footer) footer.textContent = t.footer;
}

// Language switcher event
function initLangSwitcher() {
  if (langBtn && langList) {
    // Toggle list
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langList.classList.toggle('lang-open');
    });
    
    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!langBtn.contains(e.target) && !langList.contains(e.target)) {
        langList.classList.remove('lang-open');
      }
    });
    
    // Language items
    const langItems = langList.querySelectorAll('a');
    langItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const lang = item.dataset.lang;
        if (lang && translations[lang]) {
          currentLang = lang;
          setLangAttr(lang);
          localStorage.setItem('gblock-lang', lang);
          updateLangUI();
          langList.classList.remove('lang-open');
        }
      });
    });
  }
}

// Smooth form submission for magic link
function initMagicLinkForm() {
  const form = document.querySelector('form');
  if (!form) return;
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    const email = input?.value?.trim();
    
    if (!email) return;
    
    const btn = form.querySelector('button');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Sending...';
    }
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Show success
      showMessage('Magic link sent to ' + email, 'success');
      input.value = '';
    } catch (err) {
      showMessage('Failed to send magic link. Please try again.', 'error');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Get Magic Link';
      }
    }
  });
}

// Show message
function showMessage(text, type) {
  // Remove existing messages
  const existing = document.querySelector('.message');
  if (existing) existing.remove();
  
  const msg = document.createElement('div');
  msg.className = `message message-${type}`;
  msg.style.cssText = `
    position: fixed;
    top: 2rem;
    left: 50%;
    transform: translateX(-50%);
    background: var(--card);
    border: 1px solid ${type === 'success' ? 'rgba(74, 222, 128, 0.3)' : 'rgba(239, 68, 68, 0.3)};
    padding: 1rem 1.5rem;
    border-radius: 12px;
    color: ${type === 'success' ? '#4ade80' : '#f87171'};
    font-size: .875rem;
    z-index: 1000;
    backdrop-filter: blur(12px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  `;
  msg.textContent = text;
  document.body.appendChild(msg);
  
  setTimeout(() => msg.remove(), 5000);
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initLang();
  initLangSwitcher();
  initMagicLinkForm();
  
  // Add subtle entrance animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0' });
  
  document.querySelectorAll('.feature-card, .stat, .cta').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    observer.observe(el);
  });
  
  // Reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--transition-speed', '0s');
  }
});