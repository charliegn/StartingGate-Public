

IsValidDate = function(dateString) {
  // First check for the pattern of "MM/DD/YYYY"
  if(!/^\d{2}\/\d{2}\/\d{4}$/.test(dateString))
      return false;

  // Parse the date parts to integers
  var parts = dateString.split("/");
  var day = parseInt(parts[1], 10);
  var month = parseInt(parts[0], 10);
  var year = parseInt(parts[2], 10);

  // Check the ranges of month and year
  if(year < 1000 || year > 3000 || month == 0 || month > 12)
      return false;

  var monthLength = [ 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31 ];

  // Adjust for leap years
  if(year % 400 == 0 || (year % 100 != 0 && year % 4 == 0))
      monthLength[1] = 29;

  // Check the range of the day
  return day > 0 && day <= monthLength[month - 1];
};

hasNumber = function(myString) {
	return /\d/.test(myString);
}





FormValidator = function(_elem) {

	var _isValid = true;

	// Check if _elem is #txtStartTime, if so then check that its value doesn't match the data-default value else return false 

	switch(_elem.attr('type')) {
		case 'text':
		case 'tel':
				if ( _elem.attr('id') === 'txtStartTime' ) {
					
					_isValid = _elem.val() !== _elem.attr('data-default');

					// var _convTime = moment(_elem.val(), 'h:mm A').format('HH:mm')
					// 	, _openTime = moment(SG.constants.lessonStartTimeDefaults.start, "HH:mm")
					// 	, _closingTime = moment(SG.constants.lessonStartTimeDefaults.end, "HH:mm")

					// _isValid = ( moment(_convTime).isSame(_openTime) || moment(_convTime).isAfter(_openTime) ) && ( moment(_convTime).isSame(_closingTime) || moment(_convTime).isBefore(_closingTime) )

				} else if ( _elem.attr('id') === 'txtPhoneNumber' ) {
					
					_isValid = _elem.val() !== '' && $('#txtPhoneNumber').val().length === 14;

				} else if ( _elem.attr('id') === 'txtDOB' ) {
					
					_isValid = _elem.val() !== '' && IsValidDate($('#txtDOB').val());

				} else if ( _elem.attr('class').indexOf('text-only') > -1 ) {

					_isValid = _elem.val() !== '' && !hasNumber(_elem.val());
					!_isValid && notifySetup(`${_elem.attr('name')} format invalid`, 'Numbers are not allowed', 'error');

				} else {

					_isValid = _elem.val() !== '';

				}
			break;
		case 'radio':
				_isValid = $('input[name='+ _elem.attr('name') +']:checked').length > 0;
			break;
		default:
			// Treat as dropdown

			_isValid = _elem.val() !== '';
	}




	return _isValid;

};
