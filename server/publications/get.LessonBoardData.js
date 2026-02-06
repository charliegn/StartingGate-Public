Meteor.publish('getLessonBoardData', function (_date) {
	if (!this.userId) {
		console.log("PUBLICATION ACCESS DENIED: getLessonBoardData");
		return this.ready();
	}

// myConsole("_date", _date, 0);

	const _lessonData = PrivateLessons.find({lessonDate: _date}, {sort: {startTime: 1}});
	const _instructosData = Instructors.find({status: 'ACTIVE'}, {sort: {lastName: 1}}, {employeeId: 0, startDate: 0});
	const _timeSlotData = LessonTimeSlots.find({lessonDate: _date});


// myConsole("_lessonData", _lessonData.fetch(), 1);
// myConsole("_instructosData", _instructosData.fetch(), 1);
// myConsole("_timeSlotData", LessonTimeSlots.find({lessonDate: _date}).fetch(), 1);

	return [
		_lessonData,
		_instructosData,
		_timeSlotData,
	];


});