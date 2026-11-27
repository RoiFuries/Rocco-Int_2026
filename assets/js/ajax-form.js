// Contact form -> Web3Forms (https://web3forms.com)
$(function () {
	var form = $('#contact-form');
	var formMessages = $('.ajax-response');

	form.on('submit', function (e) {
		e.preventDefault();

		var button = form.find('button[type="submit"]');
		button.prop('disabled', true);

		$.ajax({
			type: 'POST',
			url: form.attr('action'),
			data: form.serialize(),
			dataType: 'json'
		})
		.done(function (res) {
			if (res && res.success) {
				formMessages.removeClass('error').addClass('success')
					.text('Thank you! Your message has been sent.');
				form.find('input[type="text"], input[type="email"], textarea').val('');
			} else {
				formMessages.removeClass('success').addClass('error')
					.text((res && res.message) || 'Oops! Your message could not be sent.');
			}
		})
		.fail(function () {
			formMessages.removeClass('success').addClass('error')
				.text('Oops! An error occurred and your message could not be sent.');
		})
		.always(function () {
			button.prop('disabled', false);
		});
	});
});
