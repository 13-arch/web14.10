let ImgObj = {
    array : [
        "https://avatarko.ru/img/kartinka/1/Crazy_Frog.jpg",
        "https://avatarko.ru/img/kartinka/1/multfilm_pingviny.jpg",
        "https://avatarko.ru/img/kartinka/9/igra_multfilm_minion_Hitman_8973.jpg",
    ],
    array_3 : [
        'img1',
        'img2',
        'img3',
    ],
    
    array_2 : [
        'frog',
        'striper',
        'black man',                    
    ],
    image_box : document.getElementById("image"),
    forward_button : document.getElementById("forward"),
    backward_button : document.getElementById("backward"),
    button_pressed_counter : 0,
    text_box : document.getElementById("text"),
    info_button : document.getElementById('moreinf'),
    infoDiv : document.getElementById("info"),


    set_info_button : function(){
        this.image_box.setAttribute("src", this.array[this.button_pressed_counter])
        this.info_button.innerText = this.array_2[this.button_pressed_counter ]  
    },
    // info_button.setAttribute("src" , array_2[button_pressed_counter]),


    forward_1 : function (){
        this.button_pressed_counter = (this.button_pressed_counter + 1) % this.array.length;
        this.image_box.setAttribute("src", this.array[this.button_pressed_counter]);
        this.info_button.innerText = this.array_2[this.button_pressed_counter ]

        this.infoDiv.style.display = 'none'
    },

    backward : function (){
        this.button_pressed_counter = (this.button_pressed_counter - 1 + this.array.length) % this.array.length;
        this.image_box.setAttribute("src", this.array[this.button_pressed_counter]);
        this.info_button.innerText = this.array_2[this.button_pressed_counter ]

        this.infoDiv.style.display = 'none'
    },

    info : function (){
        this.infoDiv.style.display = 'block'
        this.infoDiv.innerHTML = `${this.array_3[this.button_pressed_counter]}`

    },
    init : function(){
        this.forward_button.addEventListener("click",this.forward_1.bind(this));
        this.set_info_button();
        this.backward_button.addEventListener("click",this.backward.bind(this));
        this.info_button.addEventListener('click',this.info.bind(this))
    },

}

ImgObj.init()