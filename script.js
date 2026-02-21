document.addEventListener('DOMContentLoaded', function(){
    let bg = document.getElementById("bg") ;
    let moon = document.getElementById("moon");
    let mountain = document.getElementById("mountain");
    let text = document.getElementById("text");
    let music = document.getElementById("ParaSaBuwan");

    window.addEventListener('scroll', function(){
        let value = this.window.scrollY;
        bg.style.top = value * 0.5 + 'px';
        moon.style.left = -value * 0.5 + 'px';
        mountain.style.top = -value * 0.15 + 'px';
        text.style.bottom = -value * 1 + 'px';
    })

    moon.addEventListener('click', function(){
        if(music.paused){
            music.muted = false;
            music.play();
        } else {
            music.pause()
        }
    })
})
