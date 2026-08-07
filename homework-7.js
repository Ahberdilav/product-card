function showWeather(city, temperature) {
    console.log(`В городе ${city} сейчас ${temperature} градусов по Цельсию`);
}
showWeather('Махачкала', 30);

const speedOfLight = 299792458;
function checkSpeed(speed) {
    if (speed > speedOfLight) {
        console.log("Сверхсветовая скорость");
    } else if (speed < speedOfLight) {
        console.log("Субсветовая скорость.");
    } else {
        console.log("Скорость равна скорости света.");
    }
}
checkSpeed(300000000); 
checkSpeed(299792458);
checkSpeed(200000000);

const product =("giftSet");
const price = 4750;
function budget(myBudget) {
    if (myBudget >= price) {
        console.log(`${product} приобретён. Спасибо за покупку!`);
    } else {
        console.log(`Вам не хватает ${price - myBudget}.`);
    }
}
budget(5000); 
budget(4000);

function sayHello(greeting) {
    console.log(greeting);
}

sayHello("Ас саляму алейкум");


const name = "Ахбердилав";
const age = 34;
const city = "Махачкала";

