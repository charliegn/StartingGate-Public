if ('undefined' === typeof SG) {
	SG = {};
}


_.extend(SG, {

	parseData : function(file, callback, startDate) {

	  	Papa.parse(file, {
			header: true
			, dynamicTyping: true
			, skipEmptyLines: true
			, complete: function(results) { callback(results.data); }
		});


	}

  , insertLessonData : function(data) {

		// Save to Private Lessons Collection
		Meteor.call('/app/privatelesson/saveLessonData', 'UPLOAD', data, function(err, res) {
			if ( !err ) {
				console.log("SUCCESS: Lesson Data Upload Completed", res);
				FlowRouter.go('lesson-board');
				
			}
		});
	}

  , insertInstrData : function(data) {

myConsole("Session.get('currDisplayDate')", Session.get('currDisplayDate'), 1);

		// Save to Instructors Collection
		Meteor.call('/app/instructors/saveInstructorsData', data, Session.get('currDisplayDate'), function(err, res) {
			if ( !err ) {
				console.log("SUCCESS: Instructor's Schedule Upload Completed", res);

				// delete Session.keys['currDisplayDate'];
				
			}
		});


  }




});