
const imgs = document.querySelectorAll('.interactive-img');

imgs.forEach(img => {
  img.addEventListener('mousemove', e => {
    const rect = img.getBoundingClientRect();
    const x = e.clientX - rect.left; 
    const y = e.clientY - rect.top;  
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;


    const rotateX = ((y - centerY) / centerY) * 8;  
    const rotateY = ((x - centerX) / centerX) * 8;  

    img.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });

  img.addEventListener('mouseleave', () => {
    img.style.transform = 'rotateX(0) rotateY(0) scale(1)';
  });
});
