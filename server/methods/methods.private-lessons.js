import { AddLessonTimeSlot } from './methods.lesson-board';

function checkForSchedulingConflicts(_duration, _lessonDates, _startTime, _lessonId, _instrFullName) {
	// Validate that new lesson does not pose a scheduling conflict
	let _hasConflict = {err: false};
	
myConsole("_lessonDates", _lessonDates, 1);

	_lessonDates.forEach((lDate) => {
		if (!_hasConflict.err) {
			let _newLessonDuration = moment.duration(_duration, 'HH:mm').asMilliseconds();
			let _newLessonStartEpoch = moment(lDate + _startTime, 'MM/DD/YYYY HH:mm').valueOf();
			let _newLessonEndEpoch = _newLessonStartEpoch + _newLessonDuration;
			let _instructorsScheduledLessons = PrivateLessons.find({lessonDate: lDate, 'instructor.fullName': _instrFullName, lessonStatus: {$ne: 'CANCELLED'}}).fetch();

		myConsole("_instructorsScheduledLessons", _instructorsScheduledLessons, 1);

			if ( _instructorsScheduledLessons ) {

				_hasConflict.err = !!_.find(_instructorsScheduledLessons, function(lesson) {
					// Make sure that you're evaluating the new lesson agaist itself.
					if (_lessonId !== lesson._id) {

						let _currLessonStartEpoch = moment(lesson.lessonDate + lesson.startTime, 'MM/DD/YYYY HH:mm').valueOf();
						let _currLessonEndEpoch = _currLessonStartEpoch + _newLessonDuration;
						let _lessonStartOverlap	= _newLessonStartEpoch >= _currLessonStartEpoch && _newLessonStartEpoch < _currLessonEndEpoch;
						let _lessonEndOverlap		= _newLessonEndEpoch 		> _currLessonStartEpoch && _newLessonEndEpoch  <= _currLessonEndEpoch;

						return _lessonStartOverlap || _lessonEndOverlap;
					}
				});

			}

			if (_hasConflict.err) { _hasConflict.date = lDate; }

	myConsole("_hasConflict", _hasConflict, 1);
		}
	});

	return _hasConflict;
}

function lessonConflictError(hasConflictObj) {
	throw new Meteor.Error("lesson-conflict", `There is a scheduling conflict with the selected instructor on <strong>${hasConflictObj.date}</strong>. <br /><br />Please select a different instructor or lesson time.`);
}

Meteor.methods({
	'/app/privatelesson/saveLessonData' : function(_method, _data) {
  		if ( Meteor.user().role !== 'admin_sys' ) {
	  		throw new Meteor.Error("Unauthorized", "The "+ Meteor.user().username +" does not have rights to perform updating lesson status.");
	  	}


			check(_method, String);

// myConsole("_data", _data, 1);

	 		var _numLessonsSaved = 0
	 		  , _numLessonsRejected = 0
	 		  , _numPreviouslyUploaded = 0
	 		  , _isForm = _method === 'FORM'
	 		  , _index = 0
	 		  , _consoleMsg = function (_index) {
	 		  		return _isForm ? "DATA" : "DATA Row: "+_index.toString(); 		  	
	 		    }
	 		  , _arrLessonTypes = [ 
					'SKI REQ P'
					, 'SKI P'
					, 'SB REQ P'
					, 'SB P'
					, 'PVT-RACE'
					, 'PVT-RACE-2'
				]
	 		; 

	 		console.log("")
	 		console.log("")
	 		console.log("")
	 		console.log("")
	 		console.log("//////////////////////////////////////////////////////////////////////////////////")
	 		console.log("//////////////////////////////////////////////////////////////////////////////////")
	 		console.log("SAVING LESSON DATA: ", new Date() );
	 		console.log("Method: ", _method );

	  		_.each(_data, function(data) {

	  			_index++

	  			// Clean CSV data. Remove any extra spaces '.trim()' and string up what needs to be strung '.toString()'.
	  			if ( !_isForm ) {
		  			data.start_time = data.start_time.toString().trim();
						data.resource1  = data.resource1.toString().trim(); // Lesson Type
						// data.textbox21  = data.textbox21.toString().trim(); // Not in Use: typeof Number
						// data.textbox22  = data.textbox22.toString().trim(); // Not in Use: typeof Number
						data.last_name  = data.last_name.toString().trim();
						data.textbox25  = data.textbox25.toString().trim();
						data.check_bx13 = data.check_bx13.toString().trim();
						data.birth_date = data.birth_date.toString().trim();
						data.descrip    = data.descrip.toString().trim();
						data.text_8     = data.text_8.toString().trim();
						data.text_7     = data.text_7.toString().trim();
						data.check_bx6  = data.check_bx6.toString().trim();
						// need to create a one item array called 'lesssonDate' when it's coming from the upload so the 'lessonDate' loop works properly
						data.lessonDate = [data.start_time.substr(0,8)]
					}


	  			if ( _isForm || (data.last_name && _.contains(_arrLessonTypes, data.resource1)) )  {
	console.log(_consoleMsg(_index));
	console.log('CLEARED: MEETS DATA Requirements');
	myConsole(_consoleMsg(_index)+" raw", data, 1);


						if ( !_isForm ) { // IS CSV Upload. IS NOT Form
							//Standardize data.lessonType
							var _lessonType
						  	, lessonDateTime = SG.utils.parseDate(data.start_time)
							
							switch(data.resource1.split(' ')[0]) {
								case 'PVT-RACE': 
										_lessonType = 'Race-SL';
									break;
								case 'PVT-RACE-2': 
										_lessonType = 'Race-GS';
									break;
								default:
										_lessonType = 'General'
							};
						} else { // IS Form. IS NOT CSV Upload

							// If an Instructor has been selected, validate there's no scheduling conflict
							if ( data.instructor.fullName !== '' ) { 
								const _hasConflict = checkForSchedulingConflicts(
									data.duration, 
									data.lessonDate, 
									data.startTime, 
									data.lessonId, 
									data.instructor.fullName
								);

								if ( _hasConflict.err ) {
									// throw new Meteor.Error("lesson-conflict", "The instructor requested for this lesson has a scheduling conflict.");
									lessonConflictError(_hasConflict);
								}
							}

						}

						data.lessonDate.forEach((currLessonDate) => {

							const _isRequested = !_isForm && data.resource1.split(' ')[1] === 'REQ';
							const _csvPkg = {
								source			: _method
								, lessonStatus 	: _isForm ? data.lessonStatus 	: (_isRequested ? 'NOTCONFIRMED' : 'NOTCHECKEDIN')
								, student : {
										fullName 			: _isForm ? data.student.fullName 	: SG.utils.capName(data.last_name)
										, firstName 	: _isForm ? data.student.firstName : SG.utils.splitName(data.last_name).firstName
										, lastName 		: _isForm ? data.student.lastName 	: SG.utils.splitName(data.last_name).lastName
										, dob 				: _isForm ? data.student.dob 			: data.birth_date
									}
								, parent : {
										fullName 			: _isForm ? data.parent.fullName		: null
										, firstName 	: _isForm ? data.parent.firstName	: null
										, lastName 		: _isForm ? data.parent.lastName		: null
									}
								, phoneNumber 		: _isForm ? data.phoneNumber					: data.textbox25 
								, specialNeeds 		: _isForm ? data.specialNeeds				: data.text_7 ? data.text_7.toString().trim() : null
								, additionalPeople 	: _isForm ? data.additionalPeople	: [] 
								, discipline 		: _isForm ? data.discipline			: data.resource1.split(' ')[0] 
								, lessonDate 		: _isForm ? currLessonDate			: lessonDateTime.date
								, lessonType		: _isForm ? data.lessonType			: _lessonType
								, abilityLevel 	: _isForm ? data.abilityLevel		: data.check_bx6 ? data.check_bx6.toString().trim() : null
								, instructor : {
										fullName 			: _isForm ? data.instructor.fullName 	: null
										, firstName 	: _isForm ? data.instructor.firstName 	: null
										, lastName 		: _isForm ? data.instructor.lastName 	: null
										, requested		: _isForm ? data.instructor.requested	: _isRequested
									}
								, startTime	: _isForm ? data.startTime	: lessonDateTime.time
								, duration 	: _isForm ? data.duration	: "01:00" 
								, notes 		: _isForm ? data.notes			: data.descrip ? data.descrip.toString().trim() : null
							};


			myConsole(_consoleMsg(_index)+" _csvPkg", _csvPkg, 1);


							var _numInserted, _alreadyUploaded, _selector = {_id: data.lessonId};

							// Now check to see if this is an upload, IF Yes, then check to see if the doc already exists
							if (!_isForm) {
								
								_alreadyUploaded = PrivateLessons.findOne({'student.fullName': _csvPkg.student.fullName, lessonDate: _csvPkg.lessonDate, startTime: _csvPkg.startTime});

							}

							if ( data.lessonId /*|| _needsUpdating*/) {
								// From Form
								console.log("UPDATING: Lesson ID: " + data.lessonId);
								myConsole("_selector", _selector, 1);
								myConsole("_csvPkg", _csvPkg, 1);

					  		 	_numInserted = PrivateLessons.update(_selector, {$set: _csvPkg});

							} else if ( !_alreadyUploaded ) {
								console.log("INSERTING New Lesson");
									_numInserted = PrivateLessons.insert(_csvPkg);
									 
								// START WORKING WITH THE TIME SLOT LIMITS IF INSERT IS FROM THE CSV UPLOAD
								if (_numInserted) {
									// Get what you need from the new lesson
									const {
										discipline,
										startTime,
										lessonDate
									} = _csvPkg;
									const lessonTimeSlot = startTime;

									let lessonTimeSlotData = LessonTimeSlots.findOne({
										lessonDate: lessonDate,
										lessonTimeSlot: SG.utils.timeTo24hr(lessonTimeSlot),
									});
									
									// IF there is not Lesson Time Slot Data, add it.
									if (!lessonTimeSlotData) {
										const newLessonSlotID = AddLessonTimeSlot({ lessonTimeSlot, lessonDate });
										lessonTimeSlotData = LessonTimeSlots.findOne({ _id: newLessonSlotID });
									}

									/* ====== START HERE =================================================================== */
									//  Consider checking the lesson limit value before inserting the lesson.  Need to cover //
									//  the scenario of when the CSV upload adds a lesson but is still within the threshold  //
									//  and only programmatically increase the lesson limit with the limit has been met and  //
									//  now needs to be increased.  Maybe set a flag of 'hasMetLimit' higher up in the code  //
									//  to reference it later when it comes time to increase the limit or not.               //
									/* =================================================================================== */

									const lessonTimeSlotStatus = lessonTimeSlotData.disciplineStatus[discipline]; // "OPEN" || "CLOSED"
									const lessonTimeSlotLimit = lessonTimeSlotData.disciplineLimit[discipline];   // null || <number>
									const currLessonCount = PrivateLessons.find({ discipline, startTime, lessonDate }).count();
									const shouldCloseTimeSlot = (lessonTimeSlotLimit !== null) && (currLessonCount >= lessonTimeSlotLimit);
									const shouldIncreaseLimit = (lessonTimeSlotLimit !== null || lessonTimeSlotStatus === 'CLOSED') && (currLessonCount > lessonTimeSlotLimit);
									const opts = { discipline, lessonTimeSlot, lessonDate }
									
									// Check to see if the time slot should now be closed after adding this current lesson
									if (shouldCloseTimeSlot) {
										
										/* =================================================================================== */
										// In the scenario where this is a CSV import and the time slot limit has been met or  //
										// exceeded,then and only then should the lesson status be programmatically closed.		 //
										/* =================================================================================== */
										// Default status to 'OPEN' to ensure that the status update will result in a 'CLOSED' even if the slot is already closed
										/* Required for 'opts': { discipline, [lessonTimeSlot | startTime], lessonDate, currentStatus } */
										Meteor.call('/app/lessonboard/updateTimeSlotStatus', { ...opts, currentStatus: 'OPEN' }, (err, res) => {
											if (err) {
												throw new Meteor.Error('Failed to update', `Failed to update the discipline availability status ${JSON.stringify(err)}`);
											}
										});
									}
										
									if (shouldIncreaseLimit) {
										/* ================================================================================== */
										// In the scenario where this is a CSV import and the time slot limit has exceeded,   //
										// then and only then should the lesson limit be programmatically increased.					//
										/* ================================================================================== */
										/* Required for 'opts': { discipline, [lessonTimeSlot | startTime], lessonDate, limit } */
										Meteor.call('/app/lessonboard/updateDisciplineLimit', { ...opts, limit: currLessonCount }, (err, res) => {
											if (err) {
												throw new Meteor.Error('Failed to update', `Failed to update the discipline limit ${JSON.stringify(err)}`);
											}
										});
									}
								}
				  		} else {
				  			// Doc already existed, do nothing.
				  			_numPreviouslyUploaded++
				  		}


			myConsole("_numInserted", _numInserted, 0);


					  		if ( _numInserted ) { 
					  			
					  			_numLessonsSaved++;

					  			var _instrData = {
										instrId : _csvPkg.instructor.instrId,
										firstName : _csvPkg.instructor.firstName,
										lastName 	: _csvPkg.instructor.lastName,
										discipline 	: _csvPkg.discipline,
										startTime : _csvPkg.startTime,
						  		};

						  		/* NOTE: Setup Instructor to carry its _id along with saving info, but have not finished
						  			 implementing so Full Name (among other) properties are still being leveraged as the key */


			myConsole("_instrData", _instrData, 1);


					  			var _schedulesUpdated = Meteor.call('/app/instructors/saveInstructorsData', [_instrData], _csvPkg.lessonDate,'FORM', function(err, res) {
					  				if ( !err ) { console.log('SUCCESS: Instructor schedule data saved'); };
					  			});

					  			// Check if original instructor has been changed and if so then update that original instructor's schedule to remove the lesson from their start time
					  			if ( undefined !== data.orgInstrFullName ) {
					  				var _updateOrgInstrStartTime = Meteor.call('/app/instructors/removeStartTime', data.orgInstrFullName, _csvPkg.lessonDate, function(err, res) {
					  					if ( !err ) { console.log("SUCCESS: Orginial Instructor's Start Time updated"); };
					  				});
					  			}

					  		};

	  			});

				} else {

					_numLessonsRejected++

					console.log(_consoleMsg(_index));
	  				console.log('REJECTED: DOES NOT MEET DATA Requirements');
	  				console.log('Lesson Type = ', data.resource1);
	  				console.log('=========================================================');
				}
	  			
	  	});

	 		console.log("LESSON SAVING COMPLETE ", new Date());
	 		console.log("////////////////////////////////////////////////////////////////////////////////////////")
	 		console.log("////////////////////////////////////////////////////////////////////////////////////////")


	 		return { 
	 			lessonsSaved		 : _numLessonsSaved
	 			, lessonsRejected 	 : _numLessonsRejected
	 			, lessonPrevUploaded : _numPreviouslyUploaded
	 		}

	}/*-- /app/privatelesson/saveLessonData --*/


  , '/app/privatelesson/updateStatus' : function(lessonId, lessonStatus) {
  		if ( Meteor.user().role !== 'admin_sys' && Meteor.user().role !== 'power_user' ) {
	  		throw new Meteor.Error("Unauthorized", "The "+ Meteor.user().username +" does not have rights to perform updating lesson status.");
	  	}
	  	
	  	myConsole("UPDATING to "+lessonStatus+": "+ new Date() +" Lesson ID", lessonId, 1);

  		return PrivateLessons.update({_id: lessonId}, {$set: {lessonStatus: lessonStatus}});

  	}/*-- /app/privatelesson/updateStatus --*/



  , '/app/privatelesson/updateInstructor' : function(lessonData, newInstrInfo, instrId ) {
  		if ( Meteor.user().role !== 'admin_sys' && Meteor.user().role !== 'power_user' ) {
	  		throw new Meteor.Error("Unauthorized", "The "+ Meteor.user().username +" does not have rights to perform updating lesson status.");
	  	}

myConsole("lessonData", lessonData, 1);
myConsole("instrId", instrId, 1);	  	
myConsole("newInstrInfo", newInstrInfo, 1);	  	

			if ( typeof lessonData.lessonDate === 'string' ) {
				lessonData.lessonDate = new Array(lessonData.lessonDate)
			}
			
			var updateRes = {};
			const _hasConflict = checkForSchedulingConflicts(
				lessonData.duration, 
				lessonData.lessonDate, 
				lessonData.startTime, 
				lessonData.lessonId, 
				newInstrInfo.fullName
			);
			
			if ( !_hasConflict.err ) {
				
				var instrScheduleData = Instructors.findOne({_id: instrId}).schedule;
myConsole("1:instrScheduleData", instrScheduleData, 1);

				instrScheduleData[lessonData.lessonDate] = lessonData.startTime;

myConsole("2:instrScheduleData", instrScheduleData, 1);

				updateRes.Instructor = Instructors.update({_id: instrId}, {$set: {schedule: instrScheduleData}});
				updateRes.PrivateLesson = PrivateLessons.update({_id: lessonData._id}, {$set: {instructor: newInstrInfo}});

			} else {
				lessonConflictError(_hasConflict);
			}

myConsole("updateRes", updateRes, 1);
			return updateRes;
  	}/*-- /app/privatelesson/updateInstructor --*/

});




