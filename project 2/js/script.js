const menu = document.querySelector('.menu')
const close = document.querySelector('.close')
const hamburger = document.querySelector('.hamburger')

hamburger.addEventListener('click', () =>{
    menu.classList.toggle('active')
})

close.addEventListener('click',()=>{
    menu.classList.remove('active')
})
