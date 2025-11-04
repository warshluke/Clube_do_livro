function revealBoxesOnScroll() {
    const boxes = document.querySelectorAll('.box');
    const triggerBottom = window.innerHeight * 4;
  
    boxes.forEach(box => {
      const boxTop = box.getBoundingClientRect().top;
  
      if (boxTop < triggerBottom) {
        box.classList.add('show');
      }
    });
  }
  
  window.addEventListener('scroll', revealBoxesOnScroll);
  window.addEventListener('load', revealBoxesOnScroll);
  