// Typing effect for hero editor body
document.addEventListener('DOMContentLoaded', () => {
  const typers = document.querySelectorAll('[data-type]');
  typers.forEach(el => {
    const full = el.getAttribute('data-type');
    el.textContent = '';
    let i = 0;
    const speed = 26;
    function tick(){
      if(i <= full.length){
        el.textContent = full.slice(0, i);
        i++;
        setTimeout(tick, speed);
      }
    }
    setTimeout(tick, 300);
  });

  // simple reveal-on-scroll
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.style.opacity = 1;
        e.target.style.transform = 'translateY(0)';
        io.unobserve(e.target);
      }
    });
  }, {threshold:.12});
  revealEls.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    io.observe(el);
  });
});
