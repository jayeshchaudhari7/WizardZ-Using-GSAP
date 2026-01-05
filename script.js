function page1Animation() {
    let tl = gsap.timeline()

tl.from("nav h1,nav h4 ,.right button",{
    y:-30,
    duration:0.7,
    delay:1,
    opacity:0,
    stagger:0.15,
})

tl.from(".center-part1 h1", {
    x:-500,
    opacity:0,
    duration:0.5
})
tl.from(".center-part1 p", {
    x:-100,
    opacity:0,
    duration:0.4
})

tl.from(".center-part1 button", {
    opacity:0,
    duration:0.4
})

tl.from(".center-part2 img", {
    opacity:0,
    duration:0.4
},"-=0.3")


tl.from(".section1-bottom img", {
    opacity:0,
    duration:0.4,
    y:30,
    stagger:0.15,
})

}
page1Animation()


let tl2 =gsap.timeline({ 
    scrollTrigger:{
        trigger:".section2",
        scroller:"body",
        start:"top 50%",
        end:"top 0%",
        scrub:2
    }
})
tl2.from(".services",{
    y:30,
    duration:0.5,
    opacity:0,
    
})
let tl3 = gsap.timeline({
  scrollTrigger: {
    trigger: ".container",
    scroller: "body",
    start: "top 70%",
    end: "top 20%",
    scrub: 2
  }
});

// LEFT column cards
tl3.from(".container > div:nth-child(odd)", {
  x: -100,
  opacity: 0,
  duration: 0.6,
  stagger: 0.2
}, "cards");

// RIGHT column cards
tl3.from(".container > div:nth-child(even)", {
  x: 100,
  opacity: 0,
  duration: 0.6,
  stagger: 0.2
}, "cards");


let tl4 = gsap.timeline({
  scrollTrigger: {
    trigger: ".section3-container",
    scroller: "body",
    start: "top 70%",
    end: "top 30%",
    scrub: 2
  }
});

tl4.from(".section3-container-left h2", {
  x: -100,
  opacity: 0,
  duration: 0.5
});

tl4.from(".section3-container-left p", {
  x: -80,
  opacity: 0,
  duration: 0.5
});

tl4.from(".section3-container-left button", {
  opacity: 0,
  duration: 0.4
});

tl4.from(".section3-container-right img", {
  x: 100,
  opacity: 0,
  duration: 0.5
}, "-=0.6");

let tl5 = gsap.timeline({
  scrollTrigger: {
    trigger: ".case-study",
    scroller: "body",
    start: "top 80%",
    end: "top 50%",
    scrub: 2
  }
});

tl5.from(".case-study h2", {
  y: 30,
  opacity: 0,
  duration: 0.4
});

tl5.from(".case-study p", {
  y: 30,
  opacity: 0,
  duration: 0.4
});

let tl6 = gsap.timeline({
  scrollTrigger: {
    trigger: ".testimonal-container",
    scroller: "body",
    start: "top 70%",
    end: "top 40%",
    scrub: 2
  }
});

tl6.from(".testimonal", {
  y: 40,
  opacity: 0,
  duration: 0.5,
  stagger: 0.3
});

tl6.from(".divider", {
  scaleY: 0,
  opacity: 0,
  transformOrigin: "top",
  duration: 0.4,
  stagger: 0.3
}, "-=0.8");
