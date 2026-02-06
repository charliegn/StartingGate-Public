Meteor.publish('getInstructorInfo', function (_status) {
	if (!this.userId) {
		console.log("PUBLICATION ACCESS DENIED: getInstructorInfo");
		return this.ready();
	}

	var _dbSelector = _status !== 'ALL' ? {status: _status } : {};

	return Instructors.find(_dbSelector, {sort: {lastName: 1}});

});