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