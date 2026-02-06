

Meteor.startup(function() {

	Accounts.ui.config({ passwordSignupFields: 'EMAIL_ONLY' });
	

 	/*** INIT LESSON BOARD CLOCK ***/
 	(function runClock() {

 		const _timeFormat = SG.lessonClock.hideSec ? 'h:mm a' : 'h:mm:ss a';
 		const _time = moment().subtract(SG.lessonClock.offset, 'hours').format(_timeFormat);
 		const _timeout = SG.lessonClock.timeout * 1000;

 		Session.set('LessonClock', _time );
	    setTimeout(runClock, _timeout);

 	})();
}); /*-- /Meteor.startup --*/
