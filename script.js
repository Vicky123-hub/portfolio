
    const roles = ["B.Tech CS Student", "DSA Enthusiast", "Java Developer", "Python & Data Tinkerer"];
    const roleEl = document.getElementById('roleText');
    let ri = 0, ci = 0, deleting = false;
    function typeLoop() {
      const current = roles[ri];
      roleEl.textContent = deleting ? current.slice(0, ci--) : current.slice(0, ci++);
      if (!deleting && ci === current.length + 1) { deleting = true; setTimeout(typeLoop, 1200); return; }
      if (deleting && ci < 0) { deleting = false; ri = (ri + 1) % roles.length; ci = 0; }
      setTimeout(typeLoop, deleting ? 35 : 70);
    }
    typeLoop();


    const procs = document.querySelectorAll('.proc');
    const procObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const bar = e.target.querySelector('.meter i');
          const pctEl = e.target.querySelector('.pct');
          const target = parseInt(e.target.dataset.pct);
          bar.style.width = target + '%';
          let cur = 0;
          const t = setInterval(() => {
            cur += 2;
            if (cur >= target) { cur = target; clearInterval(t); }
            pctEl.textContent = cur + '%';
          }, 20);
          procObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    procs.forEach(p => procObserver.observe(p));


    const filterBtns = document.querySelectorAll('#filterRow button');
    const cards = document.querySelectorAll('.proj-card');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.filter;
        cards.forEach(c => {
          const tags = c.dataset.tags.split(' ');
          c.classList.toggle('hidden', f !== 'all' && !tags.includes(f));
        });
      });
    });


    const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

if(form){
form.addEventListener('submit',function(e){
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const msg = document.getElementById('msg').value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !emailOk || msg.length < 5) {
        formMsg.textContent = 'error: check fields — valid name, email, and a longer message are required.';
        formMsg.className = 'form-msg err';
        return;
      }
      formMsg.textContent = '> message queued. (connect this form to Formspree/EmailJS/your backend to actually send it.)';
      formMsg.className = 'form-msg ok';
      form.reset();
    });}