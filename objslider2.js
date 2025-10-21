class Slider{
    constructor(urlarr , butarr , txtarr) {
        this.array = urlarr
        this.array_2 = butarr
        this.array_3 = txtarr
    }


    div
    image_box
    forward_button
    button_pressed_counter = 0
    backward_button
    info_button
    infoDiv


    set = function(){
        this.div = document.createElement('div')

        this.div = document.createElement('div')
        this.image_box = document.createElement('img')
        this.image_box.setAttribute('class','image')
        this.div.append(this.image_box)

        this.forward_button = document.createElement('button')
        this.forward_button.setAttribute('class','forward')
        this.forward_button.textContent = "вперед"
        this.div.append(this.forward_button)

        this.backward_button = document.createElement('button')
        this.backward_button.setAttribute('class','backward')
        this.backward_button.textContent = 'назад'
        this.div.append(this.backward_button)

        this.info_button = document.createElement('button')
        this.info_button.setAttribute('class','moreinf')
        this.div.append(this.info_button)

        this.infoDiv = document.createElement('div')
        this.infoDiv.setAttribute('class','info')
        this.div.append(this.infoDiv)

        document.body.appendChild(this.div)
    }

    forward_1 = function (){
        this.button_pressed_counter = (this.button_pressed_counter + 1) % this.array.length;
        this.image_box.setAttribute("src", this.array[this.button_pressed_counter]);
        this.info_button.innerText = this.array_2[this.button_pressed_counter ]

        this.infoDiv.style.display = 'none'
    }

    backward = function (){
        this.button_pressed_counter = (this.button_pressed_counter - 1 + this.array.length) % this.array.length;
        this.image_box.setAttribute("src", this.array[this.button_pressed_counter]);
        this.info_button.innerText = this.array_2[this.button_pressed_counter ]

        this.infoDiv.style.display = 'none'
    }

    info = function (){
        this.infoDiv.style.display = 'block'
        this.infoDiv.innerHTML = `${this.array_3[this.button_pressed_counter]}`

    }
    init = function(){
        this.set()
        this.forward_button.addEventListener("click",this.forward_1.bind(this));
        this.image_box.setAttribute("src", this.array[this.button_pressed_counter])
        this.info_button.innerText = this.array_2[this.button_pressed_counter ]  
        this.backward_button.addEventListener("click",this.backward.bind(this));
        this.info_button.addEventListener('click',this.info.bind(this))
  
    }

}

array = [
    "https://avatarko.ru/img/kartinka/1/Crazy_Frog.jpg",
    "https://avatarko.ru/img/kartinka/1/multfilm_pingviny.jpg",
    "https://avatarko.ru/img/kartinka/9/igra_multfilm_minion_Hitman_8973.jpg",
]
array_3 = [
    'img1',
    'img2',
    'img3',
]

array_2 = [
    'frog',
    'striper',
    'black man',                    
]

let imgarray = [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Testudo_horsfieldii%3B_Baikonur_001.jpg/1200px-Testudo_horsfieldii%3B_Baikonur_001.jpg',
    'https://wallpapers.com/images/hd/close-up-beaver-face-emurvrcvbt6z5enq.jpg',
    'https://cdn.profile.ru/wp-content/uploads/2021/04/koshka-zloi-vzlyad.jpg',
]

let textarray = [
    'horsefield',
    'face',
    'cat',
]

let butarr = [
    'horsefield',
    'face',
    'cat',
]

let obj1 = new Slider(array,array_2,array_3)
let obj2 = new Slider(imgarray,textarray,butarr)


obj1.init()
obj2.init()