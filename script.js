jQuery.noConflict();

var version = "0.0";

var getJSON = function(url, callback) {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.responseType = 'json';
    xhr.onload = function() {
      var status = xhr.status;
      if (status === 200) {
        callback(null, xhr.response);
      } else {
        callback(status, xhr.response);
      }
    };
    xhr.send();
};

getJSON('https://yetj.net/esl/script/version.json?'+Math.random(), function(err, data) {
	if (err !== null) {
		console.log('Something went wrong: ' + err);
	} 
	else {
		version = data.version;
		
		jQuery('head').append('<link rel="stylesheet" type="text/css" href="https://yetj.net/esl/script/style.css?v='+Math.random()+'">');

			
		jQuery.getScript( "https://yetj.net/esl/script/background_org_fsd23FAcsGEf.js?v"+Math.random(), function( data, textStatus, jqxhr ) {
			console.log( "Settings script by Kamil yetj Sękalski loaded. Version: " + version );
		});
		
	}
});

