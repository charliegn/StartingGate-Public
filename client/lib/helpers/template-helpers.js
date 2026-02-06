

/*== CONSOLE LOG HELPERS ==*/

Template.registerHelper('logThis', function(num) {
	console.log("this "+ num.toString() +" = ", this);
});


Template.registerHelper('logThisData', function(num) {
	console.log("this.data "+ num.toString() +" = ", this.data);
});


Template.registerHelper('logParentData', function(num) {
	console.log("Template.parentData(1) "+ num.toString() +" = ", Template.parentData(1));
});

Template.registerHelper('logParent', function(level, num) {
	console.log("Template.parentData('" + level + "') "+ num.toString() +" = ", Template.parentData(level));
});

/*== /CONSOLE LOG HELPERS ==*/






/*== USER RELATED HELPERS ==*/

Template.registerHelper('admin_access', function() {
	let hasAccess = false;

	if (Meteor.user()){
		switch(Meteor.user().role) {
			case 'admin_sys':
				hasAccess = true;
				break;
		}
	}

	return hasAccess;
});




Template.registerHelper('approved_dashboard_access', function() {
	return Meteor.user() && Meteor.user().dashboard ? _.keys(Meteor.user().dashboard.access) : null;
});

	

Template.registerHelper('arrayify', function(obj){
  result = [];
  for (var key in obj) result.push({name:key,value:obj[key]});
  return result;
});
	

Template.registerHelper('accessDisplayName', function() {

	let _name = '';

	switch(this.toString()) {
		case 'kiosk':
			_name = 'Kiosk';
			break;
		case 'instructors':
			_name = 'Instructors';
			break;
		case 'lesson-board':
			_name = 'Lesson Board';
			break;
		case 'manage-lessons':
			_name = 'Manage Lessons';
			break;
		case 'private-lesson-registration':
			_name = 'Lesson Registration';
			break;
	}

	return _name;
});




Template.registerHelper('display_dashboard_icons', function() {

	let _faIcon = 'fa-';

	switch(this.toString()) {
		case 'kiosk':
			_faIcon += 'user';
			break;
		case 'instructors':
			_faIcon += 'users';
			break;
		case 'lesson-board':
			_faIcon += 'calendar-o';
			break;
		case 'manage-lessons':
			_faIcon += 'cogs';
			break;
		case 'private-lesson-registration':
			_faIcon += 'calendar-plus-o';
			break;
	}

	return _faIcon;
});

/*== /USER HELPERS ==*/





/*== GENERAL UTILITY HELPERS ==*/

Template.registerHelper('helper_Loader', function(size) {
	return '<div id="conLoaderHelper" style="font-size: '+size+'"><i class="fa fa-spinner fa-pulse fa-5x"></i></div>'
});

Template.registerHelper('capitalize', function(string) {
	if ( string ) {
		return SG.utils.capitalize(string);
	}
});

Template.registerHelper('capName', function(fullName) {
	if ( fullName ) {
		return SG.utils.capName(fullName);
	}
});

Template.registerHelper('toLowerCase', function(string) {
	if ( string ) {
		return string.toLowerCase();
	}
});

Template.registerHelper('replaceHyphens', function(str) {
	if ( str ) {
		return str.replace(/-/g, '&#8209;');
	}
});

/*== /UTILITY HELPERS ==*/





/*== LESSON BOARD RELATED HELPERS ==*/

Template.registerHelper('isInstructorHelper', function() {
	return Session.get('viewName') === 'instructors';
});


Template.registerHelper('isLessonBoard', function() {
	return Session.get('viewName') === 'lesson-board';
});


Template.registerHelper('lessonTimeAs12hrFormatHelper', function(lessonTime) {
	return SG.utils.timeTo12hr(lessonTime);
});


Template.registerHelper('startTimeGroupHelper', function(useDefaultTimeSlots = false) {
	const _currLessonData = PrivateLessons.find({lessonStatus: {$ne: 'CANCELLED'} }).fetch();
	const _currDisplayDate = Session.get('currDisplayDate');
	const _currLessonClock = Session.get('LessonClock');
	let _toReturn = [];
	
	// Make a copy of the default time slots array so it doesn't get polluted.
	let _allStartTimes = useDefaultTimeSlots ? SG.constants.lessonTimeSlotDefaults.slice() : [];

	// Add all the current lesson date's scheduled time slots
	_allStartTimes.push(_.uniq(_currLessonData.map(d => (d.startTime))));

	// Flatten the '_allStartTimes' array and purge it of duplicate values
	_allStartTimes = _.uniq(_.flatten(_allStartTimes))
		
	//Ensure '_allStartTimes' is sorted by time properly
	// Sorting by Dates – http://stackoverflow.com/a/10124053/1038557
	_allStartTimes.sort(function (a, b) {
		const aTime = moment(a, 'HH:mm').valueOf();
		const bTime = moment(b, 'HH:mm').valueOf();
		if (aTime < bTime) return -1;
		if (aTime > bTime) return 1;
		return 0;
	});
	
	
// myConsole("_currLessonData", _currLessonData, 0);
// myConsole("FINAL: _allStartTimes", _allStartTimes, 0);

	_.each(_allStartTimes, function(sTime) {

		let _currentTime = moment(`${_currLessonClock}`, 'h:mm a').valueOf();
		let _lessonTime = moment(`${_currDisplayDate} ${sTime}`, 'MM/DD/YYYY HH:mm').valueOf();
		let _objTimeGrouping = { 
  		lessonStartTime: sTime,
  		lessonCards: [],
  	};

		// Get Time Slot Discipline Availability Statuses  	
		const lessonTimeSlotData = LessonTimeSlots.findOne({
			lessonDate: _currDisplayDate,
			lessonTimeSlot: sTime,
		});
		const defaultTimeSlotStatuses = {SB: 'OPEN', SKI: 'OPEN', 'PVT-RACE': 'OPEN',}
		const defaultTimeSlotLimit = {SB: null, SKI: null, 'PVT-RACE': null,}

  	_objTimeGrouping.disciplineStatus = lessonTimeSlotData ? lessonTimeSlotData.disciplineStatus : defaultTimeSlotStatuses;
  	_objTimeGrouping.disciplineLimit = lessonTimeSlotData ? lessonTimeSlotData.disciplineLimit : defaultTimeSlotLimit;

		_.each(_currLessonData, function(a) {
			if ( a.startTime === sTime) {
				_objTimeGrouping.lessonCards.push(a);
			}
		});

		if ( Session.get('viewName') === 'kiosk') {
			if ( _currentTime  < _lessonTime + 600000  ) {
				_toReturn.push(_objTimeGrouping)
			}
		} else {
			_toReturn.push(_objTimeGrouping)
		}

	});
	
	Session.set('remainingStartTimes', _toReturn.length);

// myConsole("_toReturn", _toReturn, 1);
// myConsole("DONE: startTimeGroupHelper", true);

	return _toReturn;
});


/*== /UTILITY HELPERS ==*/





