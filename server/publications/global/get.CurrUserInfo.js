Meteor.publish('getCurrUserInfo', function (userID) {
	if (!this.userId) {
		console.log("PUBLICATION ACCESS DENIED: getCurrUserInfo");
		return this.ready();
	}

	if (this.userId) {

		SG_Server.currUserID = this.userId;
		const userInfo = Meteor.users.find( 
			{ _id: this.userId }, 
			{services: 0}
		);

// myConsole("userInfo", userInfo.fetch(), 1);

		return userInfo;
	} else {
		SG_Server.currUserID = false;		
		this.ready();
	}


});