// Theme Switcher
const themeSwitcher = document.getElementById('themeSwitcher');
const themeIcon = themeSwitcher.querySelector('.theme-icon');
const html = document.documentElement;

const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');

// Check saved theme
const currentTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeSwitcher.addEventListener('click', () => {
    const newTheme = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme){
    themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click', e=>{
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    });
});

// Contact form validation
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');
const messageInput = document.getElementById('messageInput');
const successMessage = document.getElementById('successMessage');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

contactForm.addEventListener('submit', e=>{
    e.preventDefault();
    let isValid = true;
    [nameInput,emailInput,messageInput].forEach(input=>input.closest('.form-group').classList.remove('error'));
    successMessage.classList.remove('show');

    if(!nameInput.value.trim()){nameInput.closest('.form-group').classList.add('error'); isValid=false;}
    if(!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())){
        emailInput.closest('.form-group').classList.add('error');
        emailInput.closest('.form-group').querySelector('.error-message').textContent = 'Пожалуйста, введите корректный email';
        isValid=false;
    }
    if(!messageInput.value.trim()){messageInput.closest('.form-group').classList.add('error'); isValid=false;}

    if(isValid){
        successMessage.classList.add('show');
        [nameInput,emailInput,messageInput].forEach(input=>input.value='');
        setTimeout(()=>successMessage.classList.remove('show'),5000);
        successMessage.scrollIntoView({behavior:'smooth', block:'nearest'});
    }
});

// Remove error on input
[nameInput,emailInput,messageInput].forEach(input=>{
    input.addEventListener('input',()=>input.closest('.form-group').classList.remove('error'));
});

// Copy phone number
const phoneBtn = document.getElementById('phoneBtn');
const phoneNumber = '+996227282918';
phoneBtn.addEventListener('click', e=>{
    e.preventDefault();
    navigator.clipboard.writeText(phoneNumber).then(()=>{
        const note = document.createElement('div');
        note.textContent='Номер скопирован!';
        Object.assign(note.style,{
            position:'fixed', bottom:'25px', right:'25px', background:'#00e0c6',
            color:'#0f172a', padding:'10px 18px', borderRadius:'10px',
            boxShadow:'0 4px 10px rgba(0,0,0,0.3)', fontWeight:'bold', transition:'opacity 0.5s ease', opacity:'0', zIndex:'10000'
        });
        document.body.appendChild(note);
        setTimeout(()=>note.style.opacity='1',50);
        setTimeout(()=>{note.style.opacity='0'; setTimeout(()=>note.remove(),500)},2000);
    }).catch(()=>alert('Номер телефона: '+phoneNumber));
});

// Scroll to top
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", ()=>{scrollTopBtn.style.display = window.scrollY>300?'flex':'none';});
scrollTopBtn.addEventListener("click", ()=>{window.scrollTo({top:0, behavior:"smooth"});});

// Hamburger menu
hamburger.addEventListener('click', ()=>{hamburger.classList.toggle('is-open'); menu.classList.toggle('active');});
document.querySelectorAll('nav a').forEach(link=>link.addEventListener('click', ()=>{menu.classList.remove('active'); hamburger.classList.remove('is-open');}));
