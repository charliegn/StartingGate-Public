
Meteor.methods({

  getRootURL : function() {
		return Meteor.settings.env.ROOT_URL;
	},/*-- /getRootURL --*/

});