// Mobile nav toggle
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');
    menuBtn?.addEventListener('click', () => {
      const open = navLinks.style.display === 'flex';
      navLinks.style.display = open ? 'none' : 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.alignItems = 'flex-start';
      navLinks.style.gap = '10px';
    });

    // Scroll animations using IntersectionObserver
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      })
    }, {threshold: 0.2});
    document.querySelectorAll('[data-animate]').forEach(el=>io.observe(el));

    // Year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Testimonials slider
    const testiTrack = document.getElementById('testiTrack');
    const dots = document.querySelectorAll('.dot');
    let current = 0; let timer;
    function goTo(i){
      current = i % 3; if(current < 0) current = 2;
      testiTrack.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d,idx)=>d.classList.toggle('active', idx===current));
    }
    function autoplay(){ timer = setInterval(()=>{ goTo(current+1) }, 4000) }
    dots.forEach(d=> d.addEventListener('click', (e)=>{ clearInterval(timer); goTo(parseInt(e.target.dataset.slide)); autoplay(); }));
    goTo(0); autoplay();

    // Contact form (demo only)
    function handleSubmit(e){
      e.preventDefault();
      const status = document.getElementById('formStatus');
      status.textContent = 'Sending…';
      setTimeout(()=>{
        status.textContent = 'Thanks! Your message has been sent.';
        e.target.reset();
      }, 800);
    }

    // Pause brands animation on hover
    const brandTrack = document.getElementById('brandTrack');
    brandTrack.addEventListener('mouseenter', ()=> brandTrack.style.animationPlayState = 'paused');
    brandTrack.addEventListener('mouseleave', ()=> brandTrack.style.animationPlayState = 'running');