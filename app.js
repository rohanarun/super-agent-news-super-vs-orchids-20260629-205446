(function(){
  if(!window.gsap) return;
  gsap.from('.hero h1',{opacity:0,y:30,duration:0.8,ease:'power2.out'});
  gsap.from('.hero-sub',{opacity:0,y:20,duration:0.8,delay:0.1});
})();