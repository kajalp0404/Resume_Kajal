$(function () {
  // Mobile menu
  $('#menu').on('click', function () {
    $('nav').toggleClass('open');
    $(this).attr('aria-expanded', $('nav').hasClass('open'));
  });
  // Show or hide resume sections
  $('.toggle').on('click', function () {
    const open = $(this).attr('aria-expanded') === 'true';
    $(this).attr('aria-expanded', !open);
    $(this).closest('section').find('.content').slideToggle();
  });
  // Contact form validation
  $('#form').on('submit', function (e) {
    e.preventDefault();
    const name = $('#name').val().trim();
    const email = $('#email').val().trim();
    const message = $('#message').val().trim();
    if (!name || !message) return $('#status').text('Please enter your name and message.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return $('#status').text('Please enter a valid email address.');
    $('#status').text('Press Send in your email app to deliver the message.');
    window.location.href = 'mailto:kajalp0404@gmail.com?subject=' +
      encodeURIComponent('Website message from ' + name) +
      '&body=' + encodeURIComponent(message + '\n\nReply to: ' + email);
  });
});
