Meteor.publish('getKioskBoardData', function (_date) {
	if (!this.userId) {
		console.log("PUBLICATION ACCESS DENIED: getKioskBoardData");
		return this.ready();
	}

	return PrivateLessons.find(
			  {lessonDate: _date}
			, {
				  lessonDate: 1
				, startTime: 1
				, lessonStatus: 1
				, student: 1
				, discipline: 1
				, instructor: 1
			  }
		
		).sort({startTime: 1})


});