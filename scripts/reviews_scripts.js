function generateReviewsGrid() {
  const grid = document.getElementById('reviewsGrid');
  let html = '';
  
  for (let i = 1; i <= 36; i++) {
    html += `
      <div class="service-card fade-in">
        <span class="service-icon">⚛</span>
        <a href="/img/reviews/${i}.jpg" data-fancybox data-caption="Отзыв ${i}">
          <img src="/img/reviews/${i}.jpg" alt="Отзыв ${i}" class="tarot-card-img">
        </a>
        <span class="service-icon">⚛</span>
      </div>
    `;
  }
  
  grid.innerHTML = html;
  

  document.querySelectorAll('#reviewsGrid .fade-in').forEach(el => {
    observer.observe(el);
  });
}


function showRandomReview() {
  const randomNum = Math.floor(Math.random() * 36) + 1;
  const reviewImage = document.getElementById('reviewImage');
  const reviewLink = document.getElementById('reviewLink');
  
  reviewImage.style.opacity = '0';
  
  setTimeout(() => {
    reviewImage.src = `/img/reviews/${randomNum}.jpg`;
    reviewLink.href = `/img/reviews/${randomNum}.jpg`;
    reviewImage.alt = `Отзыв ${randomNum}`;
    reviewImage.style.opacity = '1';
  }, 150);
}


function toggleReviewSpoiler() {
  const spoiler = document.getElementById('reviewSpoilerContent');
  spoiler.classList.toggle('open');
}


function toggleReviewsPanel() {
  const panel = document.getElementById('reviewsPanel');
  const btn = document.getElementById('reviewsToggleBtn');
  const toggle = document.getElementById('reviewsToggle');
  
  panel.classList.toggle('is-open');
  toggle.classList.toggle('is-open');
  
  if (panel.classList.contains('is-open')) {
    btn.textContent = '✕ Закрыть отзывы';
    
    setTimeout(() => {
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
  } else {
    btn.textContent = '✨ Смотреть все отзывы';
  }
}


document.addEventListener('DOMContentLoaded', () => {
  generateReviewsGrid();
  showRandomReview();
});