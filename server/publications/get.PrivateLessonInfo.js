Meteor.publish('getPrivateLessonInfo', function (opts) {
	if (!this.userId) {
		console.log("PUBLICATION ACCESS DENIED: getPrivateLessonInfo");
		return this.ready();
	}
	myConsole("PUB:getPrivateLessonInfo – opts", opts, 1);

	var _toReturn = []
	  , _privLessonData = _.has(opts, 'lessonId') ? PrivateLessons.find({_id: opts.lessonId}) : null
	  // , _scheduledInstr = _.has(opts, 'currDate') ? InstructorsSchedule.find({scheduleDate: opts.currDate}) : null
	;

	  if ( _privLessonData ) { _toReturn.push( _privLessonData ); }
	  // if ( _scheduledInstr ) { _toReturn.push( _scheduledInstr ); }


	  // myConsole("_privLessonData", _privLessonData.fetch(), 1);
	  // myConsole("_scheduledInstr", _scheduledInstr.fetch(), 1);

	return _toReturn;

});