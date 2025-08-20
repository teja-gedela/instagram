/******************Add the story ******************/
const image_profile = [
    ['https://photoswishs.com/wp-content/uploads/cute-cartoon-dp-doraemon-3.jpg','Doremon'],
    ['https://photoswishs.com/wp-content/uploads/cute-doraemon-dp-boy-2.jpg','Doremon'],
    ['https://photoswishs.com/wp-content/uploads/cute-doraemon-dp-boy-2.jpg','Doremon'],
    ['https://photoswishs.com/wp-content/uploads/cute-doraemon-dp-boy-2.jpg','SAI'],
    ['https://photoswishs.com/wp-content/uploads/cute-doraemon-dp-boy-2.jpg','PRIYA'],
    ['https://photoswishs.com/wp-content/uploads/cute-doraemon-dp-boy-2.jpg','Doremon'],
    ['https://photoswishs.com/wp-content/uploads/cute-doraemon-dp-boy-2.jpg','Doremon'],
    ['https://photoswishs.com/wp-content/uploads/cute-doraemon-dp-boy-2.jpg','Doremon'],
    ['https://photoswishs.com/wp-content/uploads/cute-doraemon-dp-boy-2.jpg','Doremon'],
    ['https://photoswishs.com/wp-content/uploads/cute-doraemon-dp-boy-2.jpg','Doremon'],
    ['https://photoswishs.com/wp-content/uploads/cute-doraemon-dp-boy-2.jpg','Doremon'],
    ['https://photoswishs.com/wp-content/uploads/cute-doraemon-dp-boy-2.jpg','Doremon'],
    ['https://photoswishs.com/wp-content/uploads/cute-doraemon-dp-boy-2.jpg','Doremon'],
    ['https://photoswishs.com/wp-content/uploads/cute-doraemon-dp-boy-2.jpg','Doremon'],
    ['https://photoswishs.com/wp-content/uploads/cute-doraemon-dp-boy-2.jpg','Doremon'],
]
const story_container = document.querySelector('.owl-carousel.items');
if(story_container){
    for (var i = 0; i < image_profile.length; i++) {
        const parentDiv = document.createElement('div');
        parentDiv.classList.add("item_s");
        parentDiv.innerHTML = `
            <img src="${image_profile[i][0]}">
            <p>${image_profile[i][1]}</p>
            `;
        story_container.appendChild(parentDiv);
    }
}


$(document).ready(function(){
    $(".owl-carousel").owlCarousel();
});

$('.owl-carousel').owlCarousel({
    loop:true,
    margin:5,
    responsiveClass:true,
    responsive:{
        0:{
            items:5,
            nav:true
        },
        500:{
            items:7,
            nav:false
        }
    }
})