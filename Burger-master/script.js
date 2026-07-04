let food = {
    plainBurger: {
        name: "GAMBURGER",
        price: 10000,
        amount: 0,
        calories: 500,
        get calcSum() {
            return this.price * this.amount;
        },
        get calcKall() {
            return this.amount * this.calories;
        }
    },
    freshBurger: {
        name: "GAMBURGER FRESH",
        price: 20500,
        amount: 0,
        calories: 650,
        get calcSum() {
            return this.price * this.amount;
        },
        get calcKall() {
            return this.amount * this.calories;
        }
    },
    freshCombo: {
        name: "FRESH COMBO",
        price: 32900,
        amount: 0,
        calories: 900,
        get calcSum() {
            return this.price * this.amount;
        },
        get calcKall() {
            return this.amount * this.calories;
        }
    }
}

let mainProductionBtn = [...document.querySelectorAll(".main__product-btn")]

for (let i = 0; i < mainProductionBtn.length; i++) {
    mainProductionBtn[i].addEventListener("click", () => {
        prepare(mainProductionBtn[i])
    })
}

const prepare = (item) => {
    let parent = item.closest(".main__product");
    let parentId = parent.getAttribute("id"); 
    let num = parent.querySelector(".main__product-num");
    let price = parent.querySelector(".main__product-price");
    let kcall = parent.querySelector(".main__product-kcall");
    let sym = item.getAttribute("data-symbol");
    
    if (!food[parentId]) return;

    let count = food[parentId].amount;

    if (sym == "+") {
        count++;
    } else if (sym == "-" && count > 0) {
        count--;
    }

    food[parentId].amount = count;
    num.textContent = count;

    price.textContent =  ${food[parentId].calcSum} sum
    kcall.textContent =  ${food[parentId].calcKall} calories
}



let mainProductInfo = document.querySelector(".main__product-info");
let mainProductimg = [...document.querySelectorAll(".main__product-img")];
let imgburger = document.querySelector(".imgburger")
let imgburger = document.querySelector(".imgburger")
let view = document.querySelector(".view")
let viewClose = document.querySelector(".view__close")
 

for (let i=0; i<mainProductInfo.length; i++){
    mainProductInfo[i].addEventListener("click",()=>{
        mainProductInfo[i].addEventListener("click",() =>{
            let src = mainProductImg[i].getAttribute("src")
            imgburger.removeAttribute("src")
            imgburger.setAttribute("src",src)
            view.classList.add("active")
        })
        viewClose.addEventListener("click", ()=>{
            view.classList.remove("active")
        })
    })
}