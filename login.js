// Floating label effect
$('#form').find('input, textarea').on('keyup blur focus', function (e) {
  var $this = $(this),
      label = $this.prev('label');

  if (e.type === 'keyup') {
    if ($this.val() === '') {
      label.removeClass('active highlight');
    } else {
      label.addClass('active highlight');
    }
  } else if (e.type === 'blur') {
    if ($this.val() === '') {
      label.removeClass('active highlight');
    } else {
      label.removeClass('highlight');
    }
  } else if (e.type === 'focus') {
    if ($this.val() === '') {
      label.removeClass('highlight');
    } else if ($this.val() !== '') {
      label.addClass('highlight');
    }
  }
});

// Tab switch
$('.tab a').on('click', function (e) {
  e.preventDefault();
  $(this).parent().addClass('active');
  $(this).parent().siblings().removeClass('active');
  target = $(this).attr('href');
  $('.tab-content > div').not(target).hide();
  $(target).fadeIn(800);
});

// Login redirect
document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault(); 
  // ✅ You can add validation here
  window.location.href = "hpage.html"; // redirect page
});

document.getElementById("signupForm").addEventListener("submit", function(e){
  e.preventDefault(); 
  // ✅ You can add validation here
  window.location.href = "hpage.html"; // redirect page
});
