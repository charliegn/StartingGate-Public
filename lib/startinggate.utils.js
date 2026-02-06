
if ('undefined' === typeof SG.utils) {
	SG.utils = {};
}

_.extend(SG.utils, {

	capitalize : function(string) { 
		return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase(); 			
	},

	capName : function(fullName) { 
				
		const _splitNames = fullName.split(' ');
		let _cleansedName = [];

		_.each(_splitNames, function(name) {

			// Check for Hyphenated Names
			const _names = name.split('-');

			if ( _names.length > 1 ) {
				let _unpackHyphen = [];

				_.each(_names, function(bName) {
					_unpackHyphen.push( SG.utils.capitalize(bName) );
				});

				_cleansedName.push(_unpackHyphen.join('-'))

			} else {
				_cleansedName.push( SG.utils.capitalize(name) )
			}


		});

		return _cleansedName.join(' ');
	},

	splitName : function(fullName) { 				
		const _splitNames = fullName.split(' ');

		return {
			firstName: SG.utils.capitalize(_splitNames.shift()),
			lastName: SG.utils.capName(_splitNames.join(' ')),
		}
	},

	datetimeToEpoch: function(_date, _time) {
		return moment(_date+' '+_time, "M/D/YYYY HH:mm").valueOf();
 	},

	timeToEpoch: function(_time) {
 		const _timeIn24hr = moment(_time, "h:mm a").format('HH:MM')
		return moment(_time, "HH:MM").valueOf();
 	},

	timeTo12hr: function(_time) {
		return _time === 'OFF' ? 'OFF' : moment(_time, "hh:mm").format('h:mm a');
 	},

	timeTo24hr: function(_time) {
		return _time === 'OFF' ? 'OFF' : moment(_time, "hh:mma").format('HH:mm');
 	},

	timeIs12hrFormat: function(_time) {
		const is12HourFormat = new RegExp(/([ap])m?/gi);

		// const timeTo24HourFormat = is12HourFormat.test(_time) ? SG.utils.timeTo24hr(_time) : _time;
		// return _time === 'OFF' ? 'OFF' : timeTo24HourFormat;

		return is12HourFormat.test(_time);
 	},

	disciplineDisplayName: function(discipline) {
		let displayName = '';

		switch (discipline) {
			case 'SKI':
				displayName = 'Skiing';
				break;
			case 'SB':
				displayName = 'Snowboarding';
				break;
			case 'PVT-RACE': 
				displayName = 'Race-SL';
				break;
		
			case 'PVT-RACE-2': 
				displayName = 'Race-GS';
				break;
		
			default:
				break;
		}
		
		return displayName;
 	},

	parseDate: function(_dateTime) {
 		/*--  _dateTime format expected is: 11/29/2015 7:00:00 PM  --*/
myConsole("_dateTime", _dateTime, 1);
 		const _splitDateTime = _dateTime.split(' ');
 		const _joinTime = [_splitDateTime[1], _splitDateTime[2]].join(' ');
 		const _toReturn = {
			date: moment(_splitDateTime[0], ['MM/D/YYYY', 'M/D/YYYY', 'MM/DD/YYYY', 'M/DD/YYYY']).format('MM/DD/YYYY'),
			time: moment(_joinTime, 'h:mm:ss A').format('HH:mm')
		};

myConsole("SG.utils.parseDate: _toReturn", _toReturn, 1);

 		return _toReturn;
 	},
});
