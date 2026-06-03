const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId)

    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            nav.classList.toggle('show-menu')
        })
    }
}
showMenu('nav-toggle','nav-menu')








const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))








const sections = document.querySelectorAll('section[id]')

const scrollActive = () =>{
    const scrollDown = window.scrollY

  sections.forEach(current =>{
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id'),
              sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')
        
        if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
            sectionsClass.classList.add('active-link')
        }else{
            sectionsClass.classList.remove('active-link')
        }                                                    
    })
}
window.addEventListener('scroll', scrollActive)






function scrollHeader(){
    const nav=document.getElementById("header")

    if(this.scrollY >=200) nav.classList.add("scroll-header")
    else nav.classList.remove("scroll-header")
}
window.addEventListener('scroll', scrollHeader)



function scrollTop(){
    const scrollTop=document.getElementById("scroll-top")

    if(this.scrollY >=560) scrollTop.classList.add("scroll-top")
    else scrollTop.classList.remove("scroll-top")
}
window.addEventListener('scroll', scrollTop)









const themeButton=document.getElementById("theme-button")
const darktheme="dark-theme"
const iconTheme="bx-sun"



const selectedTheme=localStorage.getItem("selected-theme")
const selectedIcon=localStorage.getItem("selected-icon")

const getCurrentTheme = ()=> document.body.classList.contains(darktheme) ? "dark":"light";
const getCurrentIcon = ()=> themeButton.classList.contains(iconTheme) ? "bx-moon":"bx-sun";

if(selectedTheme){
    document.body.classList[selectedTheme === "dark" ? "add" : "remove"](darktheme);
    themeButton.classList[selectedIcon === "bx-moon" ? "add" : "remove"](iconTheme)
}



themeButton.addEventListener("click",()=>{
    document.body.classList.toggle(darktheme)
    themeButton.classList.toggle(iconTheme)

    localStorage.setItem("selected-theme",getCurrentTheme())
    localStorage.setItem("selected-icon",getCurrentIcon())
})


const sr = ScrollReveal({
    origin:"top",
    distance:"30px",
    duration:2000,
    reset:true
});

sr.reveal(".home__data,.home__img,.about__data,.about__img,.services__content,.menu__content,.app__data,.app__img,.contact__data,.contact__button,.footer",
    {
     interval:20  
    }
)
