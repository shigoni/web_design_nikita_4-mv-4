const casesData = {
  1: ['assets/img/case1-1.jpg', 'assets/img/case1-2.jpg', 'assets/img/case1-3.jpg'],
  2: ['assets/img/case2-1.jpg', 'assets/img/case2-2.jpg', 'assets/img/case2-3.jpg'],
  3: ['assets/img/case3-1.jpg', 'assets/img/case3-2.jpg', 'assets/img/case3-3.jpg'],
  4: ['assets/img/case4-1.jpg', 'assets/img/case4-2.jpg', 'assets/img/case4-3.jpg']
};

function closeCaseModal() {
  $('#caseModal').removeClass('is-open');
  if ($('#caseSlider').hasClass('slick-initialized')) {
    $('#caseSlider').slick('unslick');
  }
  $('#caseSlider').empty();
}

$('.case-card').click(function () {
  const id = $(this).attr('data-case');
  const images = casesData[id];

  $('#caseSlider').empty();
  for (let i = 0; i < images.length; i++) {
    $('#caseSlider').append('<div class="case-slide"><img src="' + images[i] + '" alt=""></div>');
  }

  $('#caseModal').addClass('is-open');

  $('#caseSlider').slick({
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: false,
    pauseOnFocus: false
  });
});

$('#closeCaseModal').click(closeCaseModal);

$('#caseModal').click(function (e) {
  if (e.target === this) {
    closeCaseModal();
  }
});
