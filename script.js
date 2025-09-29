//DATE
//структура
// YYYY-MM-DDTHH:mm:ss.sssZ
//властивості та методи
/*

* create Date
* let newDate = new Date();

* NUmber
* let newDate = new Date(число_мілісекунд);

* String
* 
* let str = "2025-08-23T17:18";
* let newDate = new Date(str);


*/






//let newDate = new Date(birthDate); // 0 - січень, 11 - грудень
//let newDate = new Date(121212212128888); //кількість мілісекунд, що пройшли з 1970 року
//let birthDate = new Date("2009-03-06");
//let today = new Date();
//let diff = today - birthDate;
//let diffD = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
//console.log(diffD);



//методы
/*

* get() - отримання
* set() - встановлення



*/

// let today = new Date();
// console.log(today);
// today.setDate(today.getDate()-1);
// console.log(today);

// последний день прошлого месацом

// today.setDate(0);
// console.log(today);

/*

* parse() - розбір дати з рядка

*/
//Date -> String
// toString() date, time
// toTimeString() time
// toDateString() date
// toLocaleString() date, time
// console.log(today.toDateString());
// console.log(today.toTimeString());
// console.log(today.toString());
// console.log(today.toLocaleString());

// подсчёт времени 
// let start = new Date();
// for(let i=0; i<1000000; i++)
// {
//     let doSomething = i * i * i;
// }
// let end = new Date();
// console.log(`Time = ${end - start} ms`);
//  let timer = document.getElementById("timer");
//  let ttimer = new Date(`2000-01-01T00:00:00`);


// /*
// timer -> без повторов
// interval -> повторение функции

// */

//  let interval = null;
//  let startInterval=()=>
//  {
//      interval = setInterval(()=>
//      {
//          let timer = document.getElementById("timer");
//          ttimer.setSeconds(ttimer.getSeconds() + 1);  
//     timer.innerHTML = ttimer.toTimeString().split(' ')[0];
//      }, 1000);
// }
// let stopInterval = () =>clearInterval(interval);

function addZero(num) {
    return num < 10 ? '0' + num : num;
}   

function CDataTime() {
    let now = new Date();
    let hours = addZero(now.getHours());
    let minutes = addZero(now.getMinutes());
    let seconds = addZero(now.getSeconds());

    let day = addZero(now.getDate());
    let month = addZero(now.getMonth() + 1);
    let year = now.getFullYear();

    return `${hours}:${minutes}:${seconds} ${day}.${month}.${year}`;
}

function updateClock() {
    document.getElementById("clock").innerHTML = "<h3>" + CDataTime() + "</h3>";
}
setInterval(updateClock, 1000);
updateClock();

let currentDate = new Date(); 

const monthNames = [
    "Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень",
    "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень"
];

let holidays = ["01.01","08.03","24.08"];

function convertDay(d) {
    if(d === 0) d = 7; 
    return d;
}

function drawCalendar(year, month) {
    let today = new Date();
    let mBegin = new Date(year, month, 1);
    let m = month;

    let tabel = `<table border=1>`;
    tabel+= `<tr><th>ПН</th><th>ВТ</th><th>СР</th><th>ЧТ</th><th>ПТ</th><th class='weekend'>СБ</th><th class='weekend'>НД</th></tr><tr>`;

    for(let i = 1; i < convertDay(mBegin.getDay()); i++) {
        tabel += `<td>&nbsp;</td>`;
    }

    while(mBegin.getMonth() === m) {
        let d = mBegin.getDate();
        let wd = mBegin.getDay();

        let classes = [];
        let dateStr = addZero(d) + "." + addZero(m+1);

        if(wd === 0 || wd === 6) classes.push("weekend");
        if(holidays.includes(dateStr)) classes.push("holiday");
        if(d === today.getDate() && m === today.getMonth() && year === today.getFullYear()) {
            classes.push("today");
        }

        tabel += `<td class='${classes.join(" ")}'>${d}</td>`;

        if(wd === 0) tabel += `</tr><tr>`; 
        mBegin.setDate(mBegin.getDate() + 1);
    }

    tabel += `</tr></table>`;
    document.getElementById("calendar").innerHTML = tabel;

    document.getElementById("monthYear").innerText = monthNames[month] + " " + year;
}

function prevMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    drawCalendar(currentDate.getFullYear(), currentDate.getMonth());
}

function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    drawCalendar(currentDate.getFullYear(), currentDate.getMonth());
}
drawCalendar(currentDate.getFullYear(), currentDate.getMonth());