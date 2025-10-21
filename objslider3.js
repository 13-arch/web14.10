class Slider {
    constructor(urlarr, buttarr, txtarr) {
        this.array = urlarr
        this.array_2 = buttarr
        this.array_3 = txtarr
    }

    div;
    image_box;
    forward_button;
    button_pressed_counter = 0;
    backward_button;
    info_button;
    infoDiv;
    remove_button;

    

    set = function () {
        this.div = document.createElement("div");

        this.image_box = document.createElement("img");
        this.image_box.setAttribute("class", "image");
        this.div.append(this.image_box);

        this.forward_button = document.createElement("button");
        this.forward_button.setAttribute("class", "forward");
        this.forward_button.textContent = "Вперёд";
        this.div.append(this.forward_button);

        this.backward_button = document.createElement("button");
        this.backward_button.setAttribute("class", "backward");
        this.backward_button.textContent = "Назад";
        this.div.append(this.backward_button);

        this.info_button = document.createElement("button");
        this.info_button.setAttribute("class", "moreinfo");
        this.div.append(this.info_button);

        this.infoDiv = document.createElement("div");
        this.infoDiv.setAttribute("class", "info");
        this.div.append(this.infoDiv);

        this.remove_button = document.createElement("button");
        this.remove_button.textContent = "-";
        this.remove_button.setAttribute("class", "remove_button");
        this.div.append(this.remove_button);
        document.body.append(this.div);
    }

    forward = function (){
        this.button_pressed_counter = (this.button_pressed_counter + 1) % this.array.length;
        this.image_box.setAttribute("src", this.array[this.button_pressed_counter]);
        this.info_button.innerText = this.array_2[this.button_pressed_counter]
        console.log(this.button_pressed_counter);
        this.infoDiv.style.display = "none"
    }

    backward = function (){
        this.button_pressed_counter = (this.button_pressed_counter - 1 + this.array.length) % this.array.length;
        this.image_box.setAttribute("src", this.array[this.button_pressed_counter]);
        this.info_button.innerText = this.array_2[this.button_pressed_counter]
        console.log(this.button_pressed_counter);
        this.infoDiv.style.display = "none"
    }

    remove = function (){
        this.div.remove()
    }

    info = function (){
        this.infoDiv.style.display = "block"
        this.infoDiv.innerHTML = `${this.array_3[this.button_pressed_counter]}`
    }

    init = function() {
        this.set();
        this.forward_button.addEventListener("click", this.forward.bind(this));
        this.image_box.setAttribute("src", this.array[this.button_pressed_counter]);
        this.info_button.innerText = this.array_2[this.button_pressed_counter];
        this.backward_button.addEventListener("click", this.backward.bind(this));
        this.info_button.addEventListener("click", this.info.bind(this));
        this.remove_button.addEventListener("click",this.remove.bind(this));
    }

}

let array = [
    "https://avatarko.ru/img/kartinka/1/Crazy_Frog.jpg",
    "https://avatarko.ru/img/kartinka/1/multfilm_pingviny.jpg",
    "https://avatarko.ru/img/kartinka/9/igra_multfilm_minion_Hitman_8973.jpg",
];

let array_2 = [
    'frog',
    'striper',
    'black man'
]

let array_3 = [
    'frog',
    'striper',
    'black man'
]

let imgarray = [
    "https://storage.yandexcloud.net/storage.yasno.media/nat-geo/images/2020/6/25/0fc978aba29e466e8eb4ffc946532d5e.max-1200x800.jpg",
    "https://cdn.prod.website-files.com/5fdb2fcbe8cb905cd95d758f/67456f9763094e02e456f33d_The%20Rizzler.png",
    "https://upload.wikimedia.org/wikipedia/commons/c/ca/Osama_bin_Laden_portrait.jpg"
]

let textarray = [
    'fotoman',
    'rizzup',
    'osama bin laden'
]

let buttarr = [
    'fotoman',
    'rizzup',
    'osama bin laden'
]

let obj1 = new Slider(array, array_2, array_3);
let obj2 = new Slider(imgarray, buttarr, textarray);

let add_button = document.createElement("button");
add_button.textContent = "+";
document.body.append(add_button);

var modal = document.getElementById("myModal");
var span = document.getElementsByClassName("close")[0];
let confirm_button = document.getElementById("confirm_button")
add_button.onclick = function() {
  modal.style.display = "block";
}

span.onclick = function() {
  modal.style.display = "none";
}

window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

confirm_button.onclick = function() {
    let img_url1 = document.getElementsByTagName("input")[0].value
    let img_url2 = document.getElementsByTagName("input")[2].value
    let img_url3 = document.getElementsByTagName("input")[4].value
    let img_name1 = document.getElementsByTagName("input")[1].value
    let img_name2 = document.getElementsByTagName("input")[3].value
    let img_name3 = document.getElementsByTagName("input")[5].value
    let url_array = [
        img_url1,
        img_url2,
        img_url3
    ]
    let name_array = [
        img_name1,
        img_name2,
        img_name3
    ]
    console.log(url_array)
    console.log(name_array)
    let new_obj = new Slider(url_array, name_array, name_array)
    new_obj.init()
}

obj1.init();
obj2.init();
