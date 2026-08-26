const links=document.querySelectorAll(".navbar a");
links.forEach(function(link)  {
    link.addEventListener("click",function(e){
        e.preventDefault();
        const section=document.querySelector(this.getAttribute("href"));
        section.scrollIntoview({
            behaviour:smooth
        });
    });

});

const menu = document.getElementById("menu");
const navbar = document.querySelector(".navbar");

menu.addEventListener("click", function() {

    navbar.classList.toggle("active");

});