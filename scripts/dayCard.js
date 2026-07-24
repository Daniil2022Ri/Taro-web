function toggleSpoiler() {
  const spoiler = document.getElementById('cardSpoiler');
  const cardImage = document.getElementById('cardImage');
  const cardImageLink = document.querySelector('.link-to-card');
  const spoilerIcon = document.getElementById('spoilerIcon');
  

  spoiler.classList.toggle('open');
  

  if (spoiler.classList.contains('open')) {
    spoilerIcon.style.transform = 'rotate(180deg)';
    
   
    const randomNum = Math.floor(Math.random() * 36) + 1;
    
    const randomImagePath = `/img/day_card/Card_${randomNum}.jpg`;
    
   
    cardImage.style.opacity = '0';
    

    setTimeout(() => {
      cardImage.src = randomImagePath;
      cardImageLink.href = randomImagePath; 
      cardImage.style.opacity = '1';
    }, 150);
    
  } else {
    spoilerIcon.style.transform = 'rotate(0deg)';
  }
}