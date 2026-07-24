document.addEventListener('DOMContentLoaded', () => {

  const raskladiToggle = document.getElementById('raskladiToggle');
  const raskladiPanel  = document.getElementById('raskladiPanel');
  const raskladiSearch = document.getElementById('orderSearch');
  const raskladiBtns   = document.querySelectorAll('.filter-btn[data-category]');
  const raskladiCards  = document.querySelectorAll('#servicesGrid .service-card');

  let raskladiCategory = 'all';
  let raskladiQuery    = '';

 
  if (raskladiToggle) {
    raskladiToggle.addEventListener('click', () => {
      raskladiToggle.classList.toggle('is-open');
      raskladiPanel.classList.toggle('is-open');
      if (raskladiPanel.classList.contains('is-open') && raskladiSearch) {
        setTimeout(() => raskladiSearch.focus(), 350);
      }
    });
  }

  
  function filterRaskladi() {
    const q = raskladiQuery.toLowerCase().trim();
    raskladiCards.forEach(card => {
      const cat  = card.dataset.category || 'all';
      const name = card.querySelector('.service-name')?.textContent.toLowerCase() || '';
      const desc = card.querySelector('.service-desc')?.textContent.toLowerCase() || '';
      const matchCat   = raskladiCategory === 'all' || cat === raskladiCategory;
      const matchQuery = !q || name.includes(q) || desc.includes(q);
      card.classList.toggle('hidden', !(matchCat && matchQuery));
    });
  }

  if (raskladiSearch) {
    raskladiSearch.addEventListener('input', e => {
      raskladiQuery = e.target.value;
      filterRaskladi();
    });
  }

  raskladiBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.category;
      const isActive = btn.classList.contains('active');
      raskladiBtns.forEach(b => b.classList.remove('active'));
      if (isActive && cat !== 'all') {
        raskladiCategory = 'all';
        document.querySelector('.filter-btn[data-category="all"]').classList.add('active');
      } else {
        raskladiCategory = cat;
        btn.classList.add('active');
      }
      filterRaskladi();
    });
  });


 
  const ritualiToggle = document.getElementById('ritualiToggle');
  const ritualiPanel  = document.getElementById('ritualiPanel');
  const ritualiSearch = document.getElementById('ritualiSearch');
  const ritualiBtns   = document.querySelectorAll('.filter-btn[data-ritual-category]');
  const ritualiCards  = document.querySelectorAll('#ritualiGrid .service-card');

  let ritualiCategory = 'all';
  let ritualiQuery    = '';

  
  if (ritualiToggle) {
    ritualiToggle.addEventListener('click', () => {
      ritualiToggle.classList.toggle('is-open');
      ritualiPanel.classList.toggle('is-open');
      if (ritualiPanel.classList.contains('is-open') && ritualiSearch) {
        setTimeout(() => ritualiSearch.focus(), 350);
      }
    });
  }

 
  function filterRituali() {
    const q = ritualiQuery.toLowerCase().trim();
    ritualiCards.forEach(card => {
      const cat  = card.dataset.ritualCategory || 'all';
      const name = card.querySelector('.service-name')?.textContent.toLowerCase() || '';
      const desc = card.querySelector('.service-desc')?.textContent.toLowerCase() || '';
      const matchCat   = ritualiCategory === 'all' || cat === ritualiCategory;
      const matchQuery = !q || name.includes(q) || desc.includes(q);
      card.classList.toggle('hidden', !(matchCat && matchQuery));
    });
  }

  if (ritualiSearch) {
    ritualiSearch.addEventListener('input', e => {
      ritualiQuery = e.target.value;
      filterRituali();
    });
  }

  ritualiBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.ritualCategory;
      const isActive = btn.classList.contains('active');
      ritualiBtns.forEach(b => b.classList.remove('active'));
      if (isActive && cat !== 'all') {
        ritualiCategory = 'all';
        document.querySelector('.filter-btn[data-ritual-category="all"]').classList.add('active');
      } else {
        ritualiCategory = cat;
        btn.classList.add('active');
      }
      filterRituali();
    });
  });
});