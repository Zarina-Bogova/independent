
function oneOne(){

    let name = "строка";
    let age = 10;
    let isStudent  = true;

    console.log(typeof "строка");
    console.log(typeof 10);
    console.log(typeof true);
}

function oneFee(){
    let name = prompt("Введите имя");
    let age = Number(prompt("Введите возраст"));
    console.log(`Привет, меня зовут ${name} мне ${age} лет.`)
}

function oneTwo(){
    let meal = 250;
    let transport = 100;
    let result = ((meal + transport) * 30)
    console.log(result)
}

function oneFor(){
    let age = 17;
    console.log(age >= 18 ? true: false)
}

function twoOne(){
    let a = Number (prompt("введите число"));
    if (a === 5)
        console.log("Отлично");
    else if (a === 4)
        console.log("Хорошо");
    else if (a === 3)
        console.log("Удовлетворительно");
    else
        console.log("Попробуй снова");
}

function twoTwo(){
    let input = prompt("введите пароль");
    let password = "js2025";
    if (input === "js2025")
        console.log("Доступ разрешен");
    else
        console.log("Ошибка входа");
}

function twoFee(){
    let isStudent = true;
    console.log(isStudent === true ? "Скидка активирована": "Без скидки")
}


function freeOne(){
    let i = 0;
    while (i<=10){
        console.log(i);
        i++;
    }
}

// function freeFee(){
//     let i = 0;
//     while (i<=10){
//         console.log(i);
//         i*5;
//     }
// }


function forOne(){
    let a = prompt("Имя");
    console.log(`Привет, ${a}!`)
}

function forTwo(){
    let a = Number (prompt("введите число"));
    let n = Number (prompt("введите число"));
    let result = (a + n)
    console.log(result)
}

function forFree(){
    let age = Number(prompt("введите возраст"));
    if (age >= 18)
        console.log('true');

    else if (age < 17)
        console.log("false");
}


function forFor(){
    let a = Number (prompt("введите число"));
    let b = Number (prompt("введите число"));
    let operator = prompt("введите символ");
    
    if ( operator === "-")
        result = a - b;

    else if ( operator === "+" )
        result = a + b;

    else if ( operator === "*")
        result = a * b;

    else if ( operator === "/")
        result = a / b;

    console.log(result);

}


function fiveOne(){
    let array = [
    "Крестный отец",
    "Форест Гамп",
    "Скуби Ду",
    "Список Шиндлера",
    ]
    console.log(
        array.filter((film) => {
             if (film.length > 12 )
                return film;
        })
    );

}

function fiveTwo(){
    let array = [
        1,
        2,
        3,
        4,
    ]
    array.push("новый элемен");
    array.shift();
    console.log(array)
}


function fiveFree(){
    let array = [
        "ivan",
        "Dana",
        "Toma",
    ]
    console.log("Hello", array)
}


// !!!!!!!


function fiveFive(){
    let arithmetic = [10, 20, 30, 40, 50];
    let sum = arithmetic.reduce((sum, num) => {
    return sum + num
    }, 0) / arithmetic.length
    console.log(sum);
}

function sixTwo(){
    let array = [
    "дом",
    "машина",
    "окно",
    "река",
    "компьютер",
    ]

    console.log(
        array.filter((name) => {
             if (name.length > 4)
                return name;
        })
    );

}