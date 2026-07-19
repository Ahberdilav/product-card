// Покрасить все карточки

const productCards = document.querySelectorAll('.product-card');
const changeColorAllCard = document.querySelector('#change-color-all-card');


changeColorAllCard.addEventListener('click', () => {
productCards.forEach(card => {card.style.backgroundColor = 'green'});
});

// Покрасить все карточки с переключением цвета

const toggleColorCards = document.querySelectorAll('.product-card');
const toggleColorButton = document.querySelector('#toggle-color');

toggleColorButton.addEventListener('click', () => {
const currentColor = productCards[0].style.backgroundColor;
productCards.forEach(card => {
    card.style.backgroundColor = currentColor === 'red' ? 'yellow' : 'red';
});
});

// Покрасить первую карточку

const firstProductCard = document.querySelector('.product-card');
const changeColorFirstCard = document.querySelector('#change-color-first-card');


changeColorFirstCard.addEventListener('click', () => {
firstProductCard.style.backgroundColor = 'blue';
});

// Открыть Google

const openGoogleButton = document.querySelector('#open-google');
openGoogleButton.addEventListener('click', openGoogle);

function openGoogle() {
const answer = confirm('Вы действительно хотите открыть Google?');

if (answer===true) {
window.open('https://www.google.com', '_blank');
} else {
return;
}
}

// Вывод консоль лог

const outputLogButton = document.querySelector('#output-console-log');
outputLogButton.addEventListener('click', () => outputConsoleLog('ДЗ №6'));
function outputConsoleLog(message){
console.log(message);
}

// Вывод заголовка страницы в консоль лог

const pageTitle = document.querySelector('h1');
pageTitle.addEventListener('mouseover', () => {
console.log(pageTitle.textContent);
});