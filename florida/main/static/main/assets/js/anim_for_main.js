// Ждем полной загрузки страницы
window.addEventListener('load', function() {
    // Находим наш элемент
    const element = document.querySelector('.menu');

    // Запускаем анимацию через небольшую задержку
    setTimeout(() => {
        element.classList.add('visible');
    }, 300);
});