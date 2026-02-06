


Meteor.methods({

	currUserID : function(_userId){

		myConsole("RUN: currUserID", _userId, 1);

		SG_Server.currUserID = Meteor.users.findOne({_id: _userId})._id;

	}/*-- /getCurrentUser --*/

});
