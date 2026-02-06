Meteor.startup(function() {
	var bodyParser = Npm.require( 'body-parser' );

	Picker.middleware( bodyParser.json() );
	Picker.middleware( bodyParser.urlencoded({ extended: false }) );
});