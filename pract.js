let array = [
    "https://avatarko.ru/img/kartinka/1/Crazy_Frog.jpg",
    "https://avatarko.ru/img/kartinka/1/multfilm_pingviny.jpg",
    "https://avatarko.ru/img/kartinka/9/igra_multfilm_minion_Hitman_8973.jpg",
];

let image_box = document.getElementById("image");
const forward_button = document.getElementById("forward");
const backward_button = document.getElementById("backward");
let button_pressed_counter = 0;
let text_box = document.getElementById("text");
const info_button = document.getElementById('moreinf')
const infoDiv = document.getElementById("info")
let array_3 = [
    'img1',
    'img2',
    'img3',
]

let array_2 = [
    'frog',
    'striper',
    'black man',                    
]

info_button.setAttribute("src" , array_2[button_pressed_counter])
image_box.setAttribute("src", array[button_pressed_counter])
info_button.innerText = array_2[button_pressed_counter ]

function forward(){
    button_pressed_counter = (button_pressed_counter + 1) % array.length;
    image_box.setAttribute("src", array[button_pressed_counter]);
    info_button.innerText = array_2[button_pressed_counter ]
    console.log(button_pressed_counter);
    infoDiv.style.display = 'none'
};

function backward(){
    button_pressed_counter = (button_pressed_counter - 1 + array.length) % array.length;
    image_box.setAttribute("src", array[button_pressed_counter]);
    info_button.innerText = array_2[button_pressed_counter ]
    console.log(button_pressed_counter);
    infoDiv.style.display = 'none'
};

function info(){
    infoDiv.style.display = 'block'
    infoDiv.innerHTML = `${array_3[button_pressed_counter]}`

}

forward_button.addEventListener("click",forward);
backward_button.addEventListener("click",backward);
info_button.addEventListener('click', info)
