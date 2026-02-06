
Meteor.methods({


	'/app/instructors/upsertInstructorInfo': function (_data) {
  		if ( !Meteor.user().role === 'admin_sys' ) {
				throw new Meteor.Error("Unauthorized", "The "+ Meteor.user().username +" does not have rights to perform updating lesson status.");
	  	}
			
			check(_data, Object);
			
			myConsole("SAVING: Now running '/app/instructors/upsertInstructorInfo' _data", _data, 1);

			const {
				firstName,
				lastName,
			} = _data;
			const _instrKey = { firstName: firstName.trim(), lastName: lastName.trim() };
			const _instrExists = Instructors.findOne(_instrKey);
			const schedule = (_instrExists && _instrExists.schedule) || {};
			const _instrObj = {
				..._data,
				schedule,
			};

			/*
				CONSIDER REFACTORING Line#19: When checking for '_instrExists' do a find all instead to identify duplicates
					- Cancel the opteration indicating there are duplicates
					- *Surface the duplicates in the UI for User to choose which instructor to edit
					- Automatically try to reconsile duplicates during this process
			*/

			myConsole('INSERTING: Instructor Info:', _instrObj);
			return Instructors.upsert(_instrKey, {$set: _instrObj});

	},/*-- /app/privatelesson/saveInstructorsData --*/


	'/app/instructors/saveInstructorsData' : function(_data, _startDate, _savingMethod) {
  		if ( !Meteor.user().role === 'admin_sys' ) {
				throw new Meteor.Error("Unauthorized", "The "+ Meteor.user().username +" does not have rights to perform updating lesson status.");
	  	}
			
			check(_data, Array);
			check(_startDate, String);

			myConsole("CLEARED: Now running '/app/instructors/saveInstructorsData' _data", _data, 1);
			myConsole("_startDate", _startDate, 1);

			var _instrExists = null
			  , _dbSelector = {}
			  , _dbModifier = {}
			  , _totalProcessed = 0
			  , _numInserted = 0
			  , _numUpdated = 0
			;


			_.each(_data, function(a) {

				_totalProcessed++;

				// "Clean" startTime
				a.startTime = a.startTime.length === 4 ? '0'+a.startTime : a.startTime;

				// Standardize Discipline
				switch(a.discipline) {
					case 'B':
					case 'SB':
								a.discipline = 'SB';
						break;
					case 'S':
					case 'SKI':
					case 'PVT-RACE':
								a.discipline = 'SKI';
						break;
					case 'D':
					case 'Desk':
					case 'desk':
								a.discipline = 'D';
						break;
					default:
								a.discipline = 'D';

				};
 

				let _instrObj = {};
				const _instrKey = { firstName: a.firstName.trim(), lastName: a.lastName.trim() };
				const _instrExists = Instructors.findOne(_instrKey);


				if ( _instrExists ) {
					console.log("UPDATING: Found existing Instructor : ", _instrExists);
					// FUTURE REFACTOR:
					// 	Should loop through each KEY of _instrExists and see if incoming data has a matching key with an updated value
					// 	If so, then assign the new value to the obj, if not, then leave the current value


					_.extend(_instrObj, {
						employeeId	: a.employeeId 	|| _instrExists.employeeId
					  , status		: a.status 		|| _instrExists.status
					  , startDate	: a.startDate 	|| _instrExists.startDate
					  , endDate		: a.endDate 	|| _instrExists.endDate
					  , schedule 	: _instrExists.schedule
					});
					


					//Check if the saved start time is before the currently saved start time. IF it is then update it if not leave it.
					let _updateStartTimeEpoch = moment(a.startTime, 'HH:mm').valueOf()
					let _currSavedStartTimeEpoch = _instrExists.schedule[_startDate] === 'OFF' || !_instrExists.schedule[_startDate] ? moment('23:59:59', 'HH:mm:ss').valueOf() : moment(_instrExists.schedule[_startDate], 'HH:mm').valueOf()
					let _allInstrLessonsOnThisDate = PrivateLessons.find({ 
						lessonDate: _startDate, 
						lessonStatus: {$ne: "CANCELLED"},
						'instructor.firstName': _instrKey.firstName, 
						'instructor.lastName': _instrKey.lastName 
					}).fetch();
					let _allThisDateStartTimes = _allInstrLessonsOnThisDate.map((lesson)=>( moment(lesson.startTime, 'HH:mm').valueOf() ));


// myConsole("a.startTime", a.startTime, 1);
// myConsole("_updateStartTimeEpoch", _updateStartTimeEpoch, 1);
// myConsole("_instrExists.schedule[_startDate]", _instrExists.schedule[_startDate], 1);
// myConsole("_currSavedStartTimeEpoch", _currSavedStartTimeEpoch, 1);
// myConsole("_updateStartTimeEpoch < _currSavedStartTimeEpoch", _updateStartTimeEpoch < _currSavedStartTimeEpoch, 1);
// myConsole("_allInstrLessonsOnThisDate", _allInstrLessonsOnThisDate, 1);
// myConsole("_allThisDateStartTimes", _allThisDateStartTimes, 1);

					function sortEpoch(a, b) {
						return a - b;
					}

					// _instrObj.schedule[_startDate] = _updateStartTimeEpoch < _currSavedStartTimeEpoch ? a.startTime : _instrExists.schedule[_startDate];
					_instrObj.schedule[_startDate] = moment(_allThisDateStartTimes.sort(sortEpoch)[0]).format('HH:mm');


					var _wasUpdated = Instructors.update({_id: _instrExists._id}, {$set: _.omit(_instrExists, '_id')});

					if ( _wasUpdated ) {
						_numUpdated++;
					}

				} else if ( a.firstName && a.firstName !== '' ) {
					console.log("INSERT: No Instructor Found.");

					_.extend(_instrObj, {
						employeeId	: a.employeeId 	|| null, // '0639240'
						status		: a.status 		|| 'ACTIVE', // 'ACTIVE', 'INACTIVE'
						startDate	: a.startDate 	|| null, // UTC(8)
						endDate		: a.endDate 	|| null, // UTC(8)
						discipline	: a.discipline 	|| 'D', // 'SKI', 'SB', 'D'
						firstName	: a.firstName.trim() 	|| null, // 'Johnny'
						lastName	: a.lastName.trim() 	|| null, // 'Appleseed'
						// fullName	: a.firstName.trim()+' '+a.lastName.trim() || null, // 'Johnny Appleseed'
						schedule 	: {}
					});
					
					_instrObj.fullName = _instrObj.firstName ? _instrObj.firstName+' '+_instrObj.lastName : null;

					_instrObj.schedule[_startDate] = a.startTime;

					var _wasInserted = Instructors.insert(_instrObj);

					if ( _wasInserted ) {
						_numInserted++;
					}

				}

	myConsole("_instrObj", _instrObj, 1);


			});/*-- /_.each(_data) --*/


	// myConsole("_data", _data, 1);
	myConsole("_startDate", _startDate, 0);


			// return Instructors.upsert(_info);


			return {
				numInserted: _numInserted
			  , numUpdated: _numUpdated
			  , totalProcessed: _totalProcessed
			}
	  		


	},/*-- /app/privatelesson/saveInstructorsData --*/


	'/app/instructors/removeStartTime' : function(_instrName, _lessonDate) {
		return Instructors.update({ fullName: _instrName }, { $unset: { [`schedule.${_lessonDate}`]: 1 } });
	},/*-- /app/instructors/removeStartTime --*/

	'/app/instructors/getCurrentScheduleCSV' : function(_lessonDate, _userId, _delimitor) {
		// Needed to pass userId into method because is gets call by the server via 
		// Picker and the server doesn't have access to the current user information.

		if ( Meteor.users.findOne({_id: _userId}).role !== 'admin_sys' ) {
			throw new Meteor.Error("Unauthorized", "The "+ Meteor.user().username +" does not have rights to perform Instructor Lesson Schedule.");
  		}

		check(_lessonDate, String);

		myConsole("_lessonDate", _lessonDate, 1);

		const dlmtr = _delimitor === 'comma' ? ',' : '\t';
		const scheduledPrivates = PrivateLessons.find({ lessonDate: _lessonDate, lessonStatus: { $ne: 'CANCELLED' } }, { sort: { startTime: 1 } }).fetch();
		const scheduledInstrs = Instructors.find({status: 'ACTIVE'}).fetch().filter((instr) => {
			return instr.schedule[_lessonDate] && instr.schedule[_lessonDate] !== 'OFF';
		});

		let csvAllScheduledInstr = '';
		// let csvScheduleHeaders = `\r\n${dlmtr}"ski"${dlmtr}${dlmtr}"board"${dlmtr}"Time"${dlmtr}"Ski Privates"${dlmtr}"Instructor"\r\n`;
		let csvScheduleHeaders = `"Time"${dlmtr}"Ski Privates"${dlmtr}"Instructor"${dlmtr}"Discipline"\r\n`;
		let csvInstrStartTimes = '';
		let csvInstrPrivates = '';

		/*
			1. Build out the scheduled instructors for Private Lessons
			2. Build out the scheduled instructors and their start times
		*/

		scheduledPrivates.forEach((p) => {
			const isReq = p.instructor.requested ? ' [REQ]' : '';
			const instrName = p.instructor.fullName === '' ? 'UNASSIGNED' : p.instructor.fullName;
			// csvInstrPrivates += '"'+moment(p.startTime, 'HH:mm').format('h:mm')+'"'+dlmtr+'"'+p.student.fullName+'"'+dlmtr+'"'+instrName+isReq+'"\r\n';
			csvInstrPrivates += `"${moment(p.startTime, 'HH:mm').format('h:mm')}"${dlmtr}"${p.student.fullName}"${dlmtr}"${instrName}${isReq}"${dlmtr}"${p.discipline}"\r\n`;
		});

		myConsole("csvInstrPrivates", csvInstrPrivates, 1);


		return `${csvScheduleHeaders}${csvInstrStartTimes}${csvInstrPrivates}`;

	},/*-- /app/instructors/getTodaysSchedule --*/

});



