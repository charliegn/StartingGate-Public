if ('undefined' === typeof SG.constants) {
	SG.constants = {};
}

_.extend(SG.constants, {

	lessonStartTimeDefaults: { start: '09:00', end: '19:00' },
	lessonTimeSlotDefaults: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00']

});