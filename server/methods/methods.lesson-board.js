

export function AddLessonTimeSlot(opts) {
	myConsole("INSERT: AddLessonTimeSlot opts", opts, 1);

	const lessonTimeFormatted = SG.utils.timeTo24hr(opts.lessonTimeSlot);

	// Insert new document with discipline statuses defaulted to 'OPEN'
	return LessonTimeSlots.insert({
		lessonDate: opts.lessonDate,
		lessonTimeSlot: lessonTimeFormatted,
		lessonTimeSlotEpoch: moment(`${opts.lessonDate} ${lessonTimeFormatted}`, 'MM/DD/YYYY HH:mm').valueOf().toString(),
		disciplineStatus: {
			'SB': 'OPEN',
			'SKI': 'OPEN',
			'PVT-RACE': 'OPEN',
		},
		disciplineLimit: {
			'SB': null,
			'SKI': null,
			'PVT-RACE': null,
		},
	});
}

Meteor.methods({

	'/app/lessonboard/updateDisciplineLimit': function(opts) {
		/* opts = { discipline, [lessonTimeSlot | startTime], lessonDate, limit } */

		if ( Meteor.user().role !== 'admin_sys' ) {
  		throw new Meteor.Error('Unauthorized', `The ${Meteor.user().username} does not have rights to perform updating discipline availability status.`);
		}
		
		myConsole('opts', opts);

		const {
			discipline,
			lessonTimeSlot,
			lessonDate,
			limit,
		} = opts;

		const newLimit = limit > -1 ? limit : null;
		const currLessonCount = PrivateLessons.find({ discipline, startTime: lessonTimeSlot, lessonDate }).count();
		const lessonTimeSlotData = LessonTimeSlots.findOne({
			lessonDate,
			lessonTimeSlot: SG.utils.timeTo24hr(lessonTimeSlot),
		});
		const lessonTimeSlotId = lessonTimeSlotData ? lessonTimeSlotData._id : AddLessonTimeSlot(opts);
		const setDisciplineKey = `disciplineLimit.${discipline}`

		if ((newLimit !== null) && (newLimit < currLessonCount)) {
			throw new Meteor.Error('Invalid Limit', `${lessonTimeSlotData.disciplineLimit[discipline]},${discipline},${limit}`);
		}

		const timeLimitUpdated = LessonTimeSlots.update(
			{ _id: lessonTimeSlotId },
			{
				$set: { [setDisciplineKey]: newLimit }
			}
		);

		return timeLimitUpdated;

	},

	'/app/lessonboard/updateTimeSlotStatus': function(opts) {
		/* opts = { discipline, [lessonTimeSlot | startTime], lessonDate, currentStatus } */

		if ( Meteor.user().role !== 'admin_sys' ) {
  		throw new Meteor.Error("Unauthorized", "The "+ Meteor.user().username +" does not have rights to perform updating discipline availability status.");
  	}

		// if ( opts.lessonTimeSlotEpoch < new Date().valueOf() ) { 
		// 	throw new Meteor.Error("time-slot-in-past", "You cannot change the past Discipline Availabilities.");
		// }		

		const newStatus = opts.currentStatus === 'OPEN' ? 'CLOSED' : 'OPEN';
		const lessonTimeSlotData = LessonTimeSlots.findOne({ 
			lessonDate: opts.lessonDate,
			lessonTimeSlot: SG.utils.timeTo24hr(opts.lessonTimeSlot),
		});
		const lessonTimeSlotId = lessonTimeSlotData ? lessonTimeSlotData._id : AddLessonTimeSlot(opts);
		const setDisciplineKey = `disciplineStatus.${opts.discipline}`
		const timeSlotUpdated = LessonTimeSlots.update(
			{ _id: lessonTimeSlotId },
			{
				$set: { [setDisciplineKey]: newStatus }
			}
		);

		return timeSlotUpdated;
	},

	'/app/lessonboard/checkTimeSlotAvailability': function(opts) {
		if ( Meteor.user().role !== 'admin_sys' ) {
  		throw new Meteor.Error("Unauthorized", "The "+ Meteor.user().username +" does not have rights to get discipline availability status.");
  	}

  	_.each(opts.lessonDate, function(date) {
			
			const throwErrorMsg = () => {
				const lessonTimeSlotTo12hr = SG.utils.timeTo12hr(opts.lessonTimeSlot);
				throw new Meteor.Error("lesson-time-closed", `The <strong>${lessonTimeSlotTo12hr}</strong> lesson time on <strong>${date}</strong> is currently <strong>FULL</strong> for the selected discipline. <br /><br />Please choose a different start time or lesson date.`);
			};

			// Setup and check for conflicting time slot
			const _thisOpts = {
				lessonDate: date,
				lessonTimeSlot: SG.utils.timeTo24hr(opts.lessonTimeSlot),
  		}

			let lessonTimeSlotData = LessonTimeSlots.findOne({ 
				lessonDate: _thisOpts.lessonDate,
				lessonTimeSlot: _thisOpts.lessonTimeSlot,
			});
			
			// This checks to see if something was returned from above 'lessonTimeSlotData' and
			// if not it will insert a default time slot record.
			const lessonTimeSlotId = lessonTimeSlotData ? lessonTimeSlotData._id : AddLessonTimeSlot(_thisOpts);
			
			lessonTimeSlotData = LessonTimeSlots.findOne({ _id: lessonTimeSlotId });
			
			if (lessonTimeSlotData.disciplineStatus[opts.discipline] !== 'OPEN') {
				myConsole("THROW: Lesson Slot ClOSED");
				throwErrorMsg();
			}



			// Setup and check for scheduling lesson limit.
			const numOfScheduledLessons = PrivateLessons.find({
				lessonDate: _thisOpts.lessonDate,
				startTime: _thisOpts.lessonTimeSlot,
				discipline: opts.discipline
			}).count();

			const currDisciplineLimit = lessonTimeSlotData.disciplineLimit[opts.discipline];
			// Add one (+1) to the current lesson count to account for new lesson getting saved
			if (currDisciplineLimit !== null && ((numOfScheduledLessons + 1) > lessonTimeSlotData.disciplineLimit[opts.discipline])) {
				myConsole("THROW: Lesson Slot Limit Reached");
				throwErrorMsg();
			}

  		
  	});

	},
});