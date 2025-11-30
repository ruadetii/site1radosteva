
const burger = document.getElementById('tree');
const menu = document.getElementById('menu');
burger.addEventListener('click', function() {
    this.classList.toggle('active');
    menu.classList.toggle('active');
});
document.addEventListener('DOMContentLoaded', function() {
    const sliderContainer = document.querySelector('.slider-container');
    const slides = document.querySelectorAll('.slider-container section');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.querySelector('.slider-arrow.prev');
    const nextBtn = document.querySelector('.slider-arrow.next');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    
    // Функция для обновления позиции слайдера
    function updateSlider() {
        // Определяем количество видимых слайдов в зависимости от ширины экрана
        let slidesToShow = 1;
        if (window.innerWidth >= 768 && window.innerWidth < 1024) {
            slidesToShow = 2;
        } else if (window.innerWidth >= 1024) {
            slidesToShow = 3;
        }
        
        // Рассчитываем смещение
        const slideWidth = 100 / slidesToShow;
        const translateX = -currentSlide * slideWidth;
        sliderContainer.style.transform = `translateX(${translateX}%)`;
        
        // Обновляем активную точку
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }
    
    // Переход к следующему слайду
    function nextSlide() {
        let slidesToShow = 1;
        if (window.innerWidth >= 768 && window.innerWidth < 1024) {
            slidesToShow = 2;
        } else if (window.innerWidth >= 1024) {
            slidesToShow = 3;
        }
        
        currentSlide = (currentSlide + 1) % (totalSlides - slidesToShow + 1);
        updateSlider();
    }
    
    // Переход к предыдущему слайду
    function prevSlide() {
        let slidesToShow = 1;
        if (window.innerWidth >= 768 && window.innerWidth < 1024) {
            slidesToShow = 2;
        } else if (window.innerWidth >= 1024) {
            slidesToShow = 3;
        }
        
        currentSlide = currentSlide === 0 ? (totalSlides - slidesToShow) : currentSlide - 1;
        updateSlider();
    }
    
    // Обработчики событий для кнопок
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Обработчики событий для точек навигации
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            updateSlider();
        });
    });
    
    // Обновление слайдера при изменении размера окна
    window.addEventListener('resize', updateSlider);
    
    // Автопрокрутка слайдера (опционально)
    let autoSlide = setInterval(nextSlide, 5000);
    
    // Остановка автопрокрутки при наведении
    sliderContainer.addEventListener('mouseenter', () => {
        clearInterval(autoSlide);
    });
    
    // Возобновление автопрокрутки при уходе курсора
    sliderContainer.addEventListener('mouseleave', () => {
        autoSlide = setInterval(nextSlide, 5000);
    });
    
    // Инициализация слайдера
    updateSlider();
});
const modal = document.querySelector('#modal');
const btn = document.querySelector('.bt2');
const close = document.querySelector('.close');

btn.onclick = function(){
  modal.style.display = 'block';
};

close.onclick = function() {
  modal.style.display = 'none';
};

window.onclick = function (event) {
  if (event.target == modal) {
    modal.style.display = 'none';
  }
};