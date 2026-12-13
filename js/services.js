const buttons = document.querySelectorAll('.filter-btn');
const columns = document.querySelectorAll('.service-col');

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener('click', function () {
    const filter = this.getAttribute('data-filter');

    for (let j = 0; j < buttons.length; j++) {
      buttons[j].classList.remove('active');
    }
    this.classList.add('active');

    for (let k = 0; k < columns.length; k++) {
      const cat = columns[k].getAttribute('data-category');
      if (filter === 'all') {
        columns[k].style.display = 'block';
        columns[k].classList.remove('col-lg-12');
        columns[k].classList.add('col-lg-6');
      } else if (cat === filter) {
        columns[k].style.display = 'block';
        columns[k].classList.remove('col-lg-6');
        columns[k].classList.add('col-lg-12');
      } else {
        columns[k].style.display = 'none';
      }
    }
  });
}
