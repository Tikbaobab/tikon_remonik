// Динамический год в футере
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Установка минимальной даты (сегодня)
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// Обработка формы
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const emailInput = document.getElementById('email').value;
    
    // Валидация email (если заполнен)
    if (emailInput && !emailInput.includes('@')) {
        formMessage.className = 'form-message error';
        formMessage.style.display = 'block';
        formMessage.textContent = '❌ Ошибка: Введите корректный Email (должен содержать @)';
        return;
    }

    // Успешная отправка
    formMessage.className = 'form-message success';
    formMessage.style.display = 'block';
    formMessage.textContent = '✅ Спасибо! Ваша заявка принята. Я свяжусь с вами в течение 15 минут!';
    
    form.reset();
    
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
});

// Плавная прокрутка для всех ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});