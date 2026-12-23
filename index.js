
//================YEARS OF EXPIRIENCE COUNT==========
var noOfYears = document.querySelector('.counter');

if(noOfYears){
//Variable for year value
var initialNumber = 0;
var target = 10;
var speed = 100;

function increaseYears(){
    initialNumber++;
    if(initialNumber === target){
        clearInterval(timeIncrease);
    }

    noOfYears.innerText= initialNumber;
}

var observer = new IntersectionObserver(function(entries) {
    if (entries[0].isIntersecting) {

        // Start counter when visible
       timeIncrease = setInterval(increaseYears, speed);

        // Stop observing after it starts
        observer.unobserve(noOfYears);
    }
});

// Start observing
observer.observe(noOfYears);

}


//=====================SERVICE HOVER SECTION=================

let services = document.querySelector('.service-list');
let serviceImg = document.querySelector('.imgB img');
let serviceName = document.querySelectorAll('.service-name');

if(services){
serviceName.forEach((service) =>{
    service.addEventListener('mouseenter', function(){
        service.style.transition = '0.5s all';
        service.style.color = "#7B5A1A";
        service.parentElement.querySelector('img').src = "./images/arrow-right.png";

        if(service.classList.contains('s-one')){
             serviceImg.src = "./images/blue-living-room.webp";
             serviceImg.classList.add('animate-img');
        }
        if(service.classList.contains('s-two')){
            serviceImg.src = "./images/consultation.jpeg";
            serviceImg.classList.add('animate-img');
        }
        if(service.classList.contains('s-three')){
            serviceImg.src = "./images/space.jfif";
            serviceImg.classList.add('animate-img');
        }
        if(service.classList.contains('s-four')){
            serviceImg.src = "./images/renovation.jpeg";
            serviceImg.classList.add('animate-img');
        }
        if(service.classList.contains('s-five')){
            serviceImg.src = "./images/styling.jfif";
            serviceImg.classList.add('animate-img');
        }
})
    service.addEventListener('mouseleave', function(){
        service.style.color = "#3a3a3a";
        service.parentElement.querySelector('img').src = "./images/arrow-top-right.png";
        serviceImg.classList.remove('animate-img');
    })
    
});

services.addEventListener('mouseleave', function(){
    serviceImg.src = "./images/blue-living-room.webp";
});

};


//=====================PROJECTS IMAGE DISPLAY===============

let projects = document.querySelectorAll('.projectB');

projects.forEach((project)=>{
    if(project){
        let activeImg = project.querySelector('.active-img');
        let projectImages = project.querySelectorAll('.imgClick');
        let popupImg = document.querySelector('.pop-upImg');
        let mainImg = document.querySelector('.main-img');
        let closeImg = document.querySelector('.close-img');

        //make popup image appear when active image is clicked
        activeImg.addEventListener("click", ()=>{
            if(window.innerWidth <= 768){
            mainImg.src = activeImg.src;
            popupImg.style.display = 'flex';
            }
        });

        //close popup image
        closeImg.addEventListener('click', ()=>{
            if(window.innerWidth <= 768){
             popupImg.style.display = 'none';
            }
        });

        projectImages.forEach((image) =>{

        image.addEventListener('click', function(){
        activeImg.classList.remove('animateProjImg');

        //Force a browser reflow so it resets the animation state
        void activeImg.offsetWidth;
        activeImg.src = image.src;
        activeImg.classList.add('animateProjImg');
        
    });

});
    };
});


//==============MOBILE NAV SECTION ANIMATION==========

let showBtn = document.querySelector('.show');
let hideBtn = document.querySelector('.hide');
let navMenu = document.querySelector('.nav-links');

function showMenu(){
    navMenu.classList.add('active');
}

function hideMenu(){
    navMenu.classList.remove('active');
}

showBtn.addEventListener('click', showMenu);

hideBtn.addEventListener('click', hideMenu);

document.addEventListener('click', function(e){
    if(!navMenu.contains(e.target) && !showBtn.contains(e.target)){
        hideMenu();
    }
});

window.addEventListener('pageshow', function() {
    navMenu.classList.remove('active');
});


//==============INTERSECTION OBSERVER ANIMATION===========

if('.reveal'){
let sectionsAnimated = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            entry.target.classList.add('animate');

            observer.unobserve(entry.target);
        }
    })
},{
    threshold: 0.3
});

sectionsAnimated.forEach((section)=>{
    observer.observe(section);
});

}