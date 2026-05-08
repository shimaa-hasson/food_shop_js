const cartBtn = document.querySelector('.cart')
const cart = document.querySelector('aside')
const closeIcon = document.querySelector('.close')

cartBtn.onclick = function(){
    cart.style.transform = 'translateX(0)'
}
closeIcon.onclick = function(){
    cart.style.transform = 'translateX(100%)'
}

//-----------------------------------------------------------------

const topProSlide = new Splide('.splide', {
      type: 'loop',
      autoplay: false,
      interval: 3000,
      pauseOnHover: true,
      arrows: false,
      pagination: false,
      perPage: 3,
      perMove: 1,
      breakpoints:{
        1024:{
          perPage : 3,
        },
        968:{
          perPage : 2,
        },
        680:{
          perPage : 1,
        }
      }
    }).mount();

document.querySelector('.left').addEventListener('click', function () {
  topProSlide.go('<'); 
});

document.querySelector('.right').addEventListener('click', function () {
  topProSlide.go('>');
});




const listBtn = document.querySelector(".list")
const navLink = document.querySelector("nav .nav_bottom ul")

listBtn.onclick = function(){
  navLink.classList.toggle("active")
  console.log(navLink);
  
}




