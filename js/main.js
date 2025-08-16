const viewport = document.getElementById("carousel-viewport");
      const track = document.getElementById("carousel-track");
      const prevBtn = document.getElementById("prevBtn");
      const nextBtn = document.getElementById("nextBtn");

      let index = 0;
      let step = 0;
      let maxIndex = 0;
      let visible = 1;
      const total = track.children.length;

      function measure() {
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        const cardWidth = track.children[0].getBoundingClientRect().width;
        visible = Math.floor((viewport.clientWidth + gap) / (cardWidth + gap));
        step = cardWidth + gap;
        maxIndex = Math.max(0, total - visible);
        applyTransform();
      }

      function applyTransform() {
        track.style.transform = `translateX(-${index * step}px)`;
      }

      function next() {
        if (index < maxIndex) index++;
        else index = 0;
        applyTransform();
      }

      function prev() {
        if (index > 0) index--;
        else index = maxIndex;
        applyTransform();
      }

      nextBtn.addEventListener("click", next);
      prevBtn.addEventListener("click", prev);
      window.addEventListener("resize", measure);
      window.addEventListener("load", measure);




      const menuButton = document.getElementById("mobile-menu-button");
      const menu = document.getElementById("mobile-menu");

      menuButton.addEventListener("click", () => {
        menu.classList.toggle("hidden");
      });


      const tabBar = document.getElementById('tabs');
    const underline = document.getElementById('active-underline');
    const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
    const panels = Array.from(document.querySelectorAll('.tab-panel'));

    function setActiveTab(btn) {
      // set active state
      tabButtons.forEach(b => b.dataset.active = "false");
      btn.dataset.active = "true";

      // show proper panel
      const targetSel = btn.getAttribute('data-target');
      panels.forEach(p => p.classList.add('hidden'));
      if (targetSel) document.querySelector(targetSel).classList.remove('hidden');

      // move underline
      const parentRect = tabBar.getBoundingClientRect();
      const rect = btn.getBoundingClientRect();
      const left = rect.left - parentRect.left + tabBar.scrollLeft;

      underline.style.left = left + 'px';
      underline.style.width = rect.width + 'px';
    }

    // init positions after page load
    function initUnderline() {
      const active = tabButtons.find(b => b.dataset.active === "true") || tabButtons[0];
      setActiveTab(active);
    }

    // click handlers
    tabButtons.forEach(b => {
      b.addEventListener('click', () => setActiveTab(b));
    });

    // keep underline aligned on resize/scroll
    window.addEventListener('resize', initUnderline);
    tabBar.addEventListener('scroll', initUnderline);

    // kick things off
    window.requestAnimationFrame(initUnderline);