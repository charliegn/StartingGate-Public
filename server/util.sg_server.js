Meteor.startup(function() {


	SG_Server 		= {};
	SG_Server.var 	= SG_Server.var || {};
	SG_Server.api 	= SG_Server.api || {};
	SG_Server.fn 	= SG_Server.fn 	|| {};


	_.extend(SG_Server.fn, {

 		capitalize : function(string) { 
			return string.charAt(0).toUpperCase() + string.slice(1);      
		}/*-- /capitalize --*/


	});/*-- /extend SG_Server.fn --*/


});/*-- /startup --*/