// const lenis = new Lenis();
// function raf(time) {
//   lenis.raf(time);
//   requestAnimationFrame(raf);
// }
// requestAnimationFrame(raf);
var tl = gsap.timeline();
tl.from("nav h1, nav h4, nav button", {
  y: -40,
  opacity: 0,
  duration: 0.7,
  stagger: 0.15,
  delay: 0.5,
});
tl.from(".center-part1 h1", {
  x: -300,
  opacity: 0,
  duration: 0.5,
});
tl.from(".center-part1 p", {
  x: -200,
  opacity: 0,
  duration: 0.8,
});
tl.from(".center-part1 button", {
  opacity: 0,
  duration: 0.4,
});

//ScrollTriggers...
let tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".section2",
    scroller: "body",
    start: "top 100%",
    end: "40% 10%",
    scrub: 0.5,
  },
});
tl2.to(".center-part2 img", {
  y: 650,
  scale: 0.5,
  duration: 0.8,
  x: -10,
  rotate: 220,
});
tl2.from(".buttom1section img", {
  y: 40,
  duration: 0.2,
  stagger: 0.2,
  opacity: 0,
});

tl2.from(".services", {
  y: 40,
  opacity: 0,
  duration: 0.5,
});
tl2.from(
  ".elm.line1.left",
  {
    x: -200,
    opacity: 0,
    duration: 0.5,
  },
  "line1"
);
tl2.from(
  ".elm.black.line1.right",
  {
    x: 300,
    opacity: 0,
    duration: 0.5,
  },
  "line1"
);

tl2.from(
  ".elm.black.line2.left",
  {
    x: -200,
    opacity: 0,
    duration: 0.5,
  },
  "line2"
);
tl2.from(
  ".elm.line2.right",
  {
    x: 300,
    opacity: 0,
    duration: 0.5,
  },
  "line2"
);

let tl3 = gsap.timeline({
  scrollTrigger: {
    trigger: ".section3",
    scroller: "body",
    start: "0% 10%",
    end: "50% 90%",
    scrub: 2,
  },
});

tl3.from(".section-part1 h3", {
  y: -40,
  duration: 0.7,
  opacity: 0,
});
tl3.from(".section-part1 p", {
  y: -40,
  duration: 0.9,
  opacity: 0,
});
tl3.from(".section-part1 button", {
  y: -40,
  duration: 1.5,
  opacity: 0,
});
tl3.from(
  ".section-part2 img",
  {
    x: 800,
    duration: 2,
    opacity: 0,
  },
  "-=1"
);
tl3.from(".case-study p", {
  x: 1000,
  duration: 0.5,
});
tl3.from(".case-study h3", {
  x: -500,
  duration: 0.5,
});

let tl4 = gsap.timeline({
  scrollTrigger: {
    trigger: ".lstsection",
    scroller: "body",
    start: "0% 70%",
    end: "50% 90%",
    scrub: 2,
  },
});
tl4.from(".lstsection", {
  scale: 1.2,
  duration: 2,
  y: 100,
  opacity: 0,
  // rotate: "170deg",
});
tl4.from(".lst3", {
  x: -200,
  duration: 2,
  opacity: 0,
});

tl4.from(".lst2", {
  x: -200,
  duration: 2,
  opacity: 0,
});

tl4.from(".lst1", {
  x: -200,
  duration: 2,
  opacity: 0,
});
