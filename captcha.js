
let svgCaptcha = require('svg-captcha');
let Create     = function(client, name){
	let captcha = svgCaptcha.create({background:'#FFFFFF', noise:0});
	let svg2img = null;
	try {
		svg2img = require('svg2img');
	} catch (e) {}

	client.captcha = captcha.text;
	let data = {};
	data['name'] = name;

	if (svg2img) {
		svg2img(captcha.data, function(error, buffer) {
			if (!error && buffer) {
				data['data'] = 'data:image/png;base64,' + buffer.toString('base64');
			} else {
				data['data'] = 'data:image/svg+xml;base64,' + Buffer.from(captcha.data).toString('base64');
			}
			client.red({captcha: data});
		});
		return;
	}

	data['data'] = 'data:image/svg+xml;base64,' + Buffer.from(captcha.data).toString('base64');
	client.red({captcha: data});
}
module.exports = function(data){
	switch(data){
		case 'signUp':
			Create(this, 'signUp');
			break;

		case 'giftcode':
			Create(this, 'giftcode');
			break;

		case 'forgotpass':
			Create(this, 'forgotpass');
			break;

		case 'transfer':
			Create(this, 'transfer');
			break;

		case 'chargeCard':
			Create(this, 'chargeCard');
			break;

		case 'withdrawXu':
			Create(this, 'withdrawXu');
			break;

		case 'withdrawCard':
			Create(this, 'withdrawCard');
			break;
	}
}
