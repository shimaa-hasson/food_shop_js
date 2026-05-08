const cartBtn = document.querySelector('.cart')
const cart = document.querySelector('aside')
const closeIcon = document.querySelector('.close')

cartBtn.onclick = function(){
    cart.style.transform = 'translateX(0)'
}
closeIcon.onclick = function(){
    cart.style.transform = 'translateX(100%)'
}

const container = document.querySelector('.pro-container')

const cartData = JSON.parse(localStorage.getItem('cartData')) || []

const cartItems = document.querySelector(".cart-items")

const cartCount = document.querySelector(".cart-count")

const total = document.querySelector(".totalprice")

const empty = document.querySelector(".empty")

const deletAlert = document.querySelector(".delete-alert")

const yesBtn = document.querySelector(".yes")

const noBtn = document.querySelector(".no")


let products = [
  {
    "id": 1,
    "img":'assests/images/coffee.jpg',
    "title": "coffe time",
    "price": 60,
    "amount": 1,
  },
  {
    "id": 2,
    "img":'assests/images/icone.png',
    "title": "fresh vagies",
    "price": 30,
    "amount": 1,
  },
  {
    "id": 3,
    "img":'assests/images/yogurt.png',
    "title": "yogurt",
    "price": 35,
    "amount": 1,
  },
  {
    "id": 4,
    "img":'assests/images/plate-1.png',
    "title": "summer salad",
    "price": 40,
    "amount": 1,
  },
  {
    "id": 5,
    "img":'assests/images/plate-2.png',
    "title": "Cottage dish",
    "price": 45,
    "amount": 1,
  },
  {
    "id": 6,
    "img":'assests/images/plate-3.png',
    "title": "Greek salad",
    "price": 50,
    "amount": 1,
  },
  {
    "id": 7,
    "img":'assests/images/salad-table.jpg',
    "title": "paradise dish",
    "price": 55,
    "amount": 1,
  },
  {
    "id": 8,
    "img":'assests/images/food-table.jpg',
    "title": "Dinner time",
    "price": 70,
    "amount": 1,
  },
  {
    "id": 9,
    "img":'assests/images/jars.jpg',
    "title": "After dinner",
    "price": 100,
    "amount": 1,
  },
  {
    "id": 10,
    "img":'assests/images/cupcake.png',
    "title": "Cup cake",
    "price": 110,
    "amount": 1,
  },
]

products.forEach((pro ,index)=>{
  container.innerHTML +=`
      <div class="box">
          <div class="pro-img">
              <img src="${pro.img}" alt="">
          </div>
          <div class="add-alert">
            <p>This product is added to your cart</p>
          </div>
          <div class="actually-add">
            <p>The Product is already in your cart</p>
          </div>
          <div class="pro-data">
            <b>${pro.title}</b>
            <strong>$${pro.price}</strong>
          </div>
          <button class="add" onclick="addToCart(${index},this)">add to cart</button>
        </div>
  `
})

function displayCart(){

  if(cartData.length == 0 ){
    empty.style.display = "flex"
  }
  else{
    empty.style.display = "none"
    total.style.color = "#048204"
  }

  cartCount.innerHTML = cartData.length
  let items = ''
  let totalPrice = 0

  cartData.forEach((val,index)=>{
    items += `
    <div class="items">
      <div>
        <img src="${val.img}" alt="">
      </div>
      <span>${val.title}</span>
      <b>${(val.price * val.amount)}</b>
      <div class="counter">
        <button onclick="handleAmount(${index},'plus')">+</button>
        <strong>${val.amount}</strong>
        <button onclick="handleAmount(${index},'minus')"> - </button>
      </div>
      <div class="remove-item" onclick="deleteFromCart(${index})">
        <i class="fa-solid fa-trash"></i>
      </div>
    </div>
    `
    totalPrice += val.price * val.amount
  })
  cartItems.innerHTML = items
  total.innerHTML = "$" +totalPrice

  localStorage.setItem('cartData',JSON.stringify(cartData))
}

displayCart()


const btnAdd = document.querySelector(".add")

function addToCart(index , btnAdd){

  let box=btnAdd.parentElement

  const addAlert = box.querySelector(".add-alert")
  const alreadyAdd = box.querySelector(".actually-add")

  if(cartData < 1){
    cartData.push(products[index])
    addAlert.classList.add("show")
    setTimeout(()=>{
      addAlert.classList.remove("show")
      },1000)
  }
  else{
    let find = cartData.find((val) => products[index].id == val.id)
    if(!find){
      cartData.push(products[index])
      addAlert.classList.add("show")
      setTimeout(()=>{
        addAlert.classList.remove("show")
        },500)
    }
    else{
      alreadyAdd.classList.add("shown")
      setTimeout(()=>{
      alreadyAdd.classList.remove("shown")
      },500)
    }

  }
  displayCart()
}

function deleteFromCart(index){
  deletAlert.style.display="flex"

  yesBtn.onclick = function(){ 
    cartData.splice(index , 1)
    deletAlert.style.display="none"
    displayCart()
  }
   
  noBtn.onclick = function(){
    deletAlert.style.display="none"
  }
}

function handleAmount(index , action){
  
  if(action == 'plus'){
    ++cartData[index].amount
  }
  else{
    if(cartData[index].amount > 1){
      --cartData[index].amount
    }
  }
  displayCart()
}



const listBtn = document.querySelector(".list")
const navLink = document.querySelector("nav .nav_bottom ul")

listBtn.onclick = function(){
  navLink.classList.toggle("active")
  console.log(navLink);
  
}


