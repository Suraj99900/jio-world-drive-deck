document.addEventListener('DOMContentLoaded', () => {
  // 1. Console Initialization & Authorization
  const loaderBar = document.getElementById('loader-bar');
  const launchBtn = document.getElementById('launch-btn');
  const entryConsole = document.getElementById('entry-console');
  
  if (loaderBar) {
    // Initializing system
    setTimeout(() => {
      loaderBar.style.width = '100%';
      setTimeout(() => {
        launchBtn.style.display = 'block';
        launchBtn.style.animation = 'fadeIn 0.5s ease forwards';
      }, 2500);
    }, 500);
  }

  launchBtn?.addEventListener('click', () => {
    // Cinematic Exit
    entryConsole.style.transition = 'transform 1.5s cubic-bezier(0.19, 1, 0.22, 1), opacity 1s ease';
    entryConsole.style.transform = 'translateY(-100%) scale(0.9)';
    entryConsole.style.opacity = '0';
    
    setTimeout(() => {
      entryConsole.style.display = 'none';
      // Trigger first level intro
      document.querySelector('#hero .reveal')?.classList.add('active');
    }, 1500);
  });

  // 2. Dashboard Navigation Tracking
  const navItems = document.querySelectorAll('.console-nav-item');
  const sections = document.querySelectorAll('section');

  const updateActiveState = (id) => {
    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${id}`) {
        item.classList.add('active');
      }
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        entry.target.classList.add('active');
        entry.target.querySelector('.reveal')?.classList.add('active');
        updateActiveState(id);
      }
    });
  }, { threshold: 0.55 });

  sections.forEach(section => observer.observe(section));

  // 3. Navigation Interactions
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = item.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 4. Download Action Simulation
  const downloadBtn = document.getElementById('download-btn');
  downloadBtn?.addEventListener('click', () => {
    downloadBtn.textContent = 'PREPARING PITCH...';
    setTimeout(() => {
      downloadBtn.textContent = 'PITCH READY';
      setTimeout(() => {
        downloadBtn.textContent = 'DOWNLOAD FULL PITCH';
        alert('Downloading Jio World Drive Sales Deck (PDF)...');
      }, 2000);
    }, 1500);
  });

  // 5. Parallax Interaction on Grid Tiles
  document.querySelectorAll('.grid-tile').forEach(tile => {
    tile.addEventListener('mousemove', (e) => {
      const img = tile.querySelector('img');
      if (!img) return;
      const { left, top, width, height } = tile.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      img.style.transform = `scale(1.15) translate(${x * 30}px, ${y * 30}px)`;
    });

    tile.addEventListener('mouseleave', () => {
      const img = tile.querySelector('img');
      if (img) img.style.transform = `scale(1) translate(0, 0)`;
    });
  });
});

// Utility: CSS Animation
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);
