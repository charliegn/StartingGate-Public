
let notify = null;

Template.view_Instructors.onCreated(function () {

});/*-- /onCREATED --*/

Template.view_Instructors.onRendered(function() {
	const _self = this;

	// const emplDatesDefaultObj = JSON.parse(JSON.stringify(SG.baseDatePickerConfig));
  // $('#txtStartDate, #txtEndDate').datetimepicker(_.extend(emplDatesDefaultObj, {
  //   format: 'MMMM D, YYYY',
  //   viewMode: 'days',
  //   showTodayButton: true,
  //   widgetPositioning: {
  //     vertical: 'bottom',
  //     horizontal: 'right'
  //   }
  //   // , debug: true
  // })).on('dp.change', function (e) {
  //   $(e.currentTarget.id).blur();
  // });

	$('.makeChosen').chosen({
	  disable_search_threshold: 10,
	  no_results_text: "Oops, Instructor cannot be found..."
	});


	_self.subscribe("getInstructorInfo", 'ALL', function () {
	  Tracker.afterFlush(function () {

	    // IF editing lesson data and data exists selected the selected instructor in dropdown
	    if (_self.orgLessonData) {
	      $('#ddReqInstr')
	        .find('option[value="' + _self.orgLessonData.instructor.firstName + ':' + _self.orgLessonData.instructor.lastName + '"]')
	        .attr('selected', 'selected');
	    }

	    $('.makeChosen').trigger("chosen:updated");

	  });
	});

  console.log('onRENDERED: view_Instructors');
});/*-- /RENDERED --*/



Template.view_Instructors.onDestroyed(function () {

  // delete Session.keys['editLesson'];
  // delete Session.keys['duplicateLesson'];
  // delete Session.keys['adtlPersons'];
  // delete Session.keys['currDiscipline'];

  console.log('onDESTORYED: view_Instructors');
}); /*-- /onDESTORYED --*/



Template.view_Instructors.events({
	'keypress #txtStartDate, keypress #txtEndDate': function (e) {

	  const _self = e.currentTarget;
	  $(_self).removeClass('invalid');

	  if ($(_self).val().length == 2 || $(_self).val().length == 5) {
	    $(_self).val($(_self).val() + '/');
	  }
	},

	'blur #txtStartDate, blur #txtEndDate': function (e) {
	  const dateVal = e.currentTarget.value;

	  if (dateVal.length > 0) {
	    const isDateFormatValid = IsValidDate(e.target.value);

	    if (notify) {
	      notify.close();
	    }
	    if (!isDateFormatValid) {
	      notify = notifySetup(`${e.currentTarget.name} format invalid`, 'Please format Date as <strong>MM/DD/YYYY</strong> <br /><br />example: 09/29/2006', 'error');
	      $(e.target).addClass('invalid').select();
			}
			
			/* IF End Date has a value */
			if (e.currentTarget.id === 'txtEndDate' && dateVal !== '') {
				/* IF End Date equals Current Date or previous date, automatically set Status to 'Inactive' */
				if (moment(dateVal, 'MM/DD/YYYY').isSameOrBefore(moment())) {
					$('#conStatus label').removeClass('active').siblings('[for="optInactive"]').addClass('active');
				} else {
					$('#conStatus label').removeClass('active').siblings('[for="optActive"]').addClass('active');
				}
			}
	  }
	},

	'click #conStatus > div': function (e) {
	  // console.log("CLICKED: Active Status");

		/* IF Setting Status to Active, End Date cannot be equal to current date of a previous date, reject action and give notify */
		if (moment($('#txtEndDate').val(), 'MM/DD/YYYY').isSameOrBefore(moment())) {
			notify = notifySetup('Status Invalid', 'Status cannot be <strong>active</strong> while End Date is equal to or previous to today', 'error');
			setTimeout(() => {
				$('#optActive').parent().removeClass('active').siblings('[for="optInactive"]').addClass('active');
			}, 0);
		}
	
	},

	'click .openPicker': function (e) {
	  // console.log("CLICKED: .openPicker");

	  const _datePickerId = $(e.currentTarget).parents('.datePicker').find('input').attr('id');

	  $('#' + _datePickerId).focus();

	},

	'keypress #txtPhoneNumber': function (e) {
	  // console.log("KEYPRESS: #txtPhoneNumber");

	  const _self = e.target;

	  if ($(_self).val().length == 3) {
	    $(_self).val('(' + $(_self).val() + ') ');
	  }

	  if ($(_self).val().length == 9) {
	    $(_self).val($(_self).val() + '-');
	  }

	},

	'click #btnCancel': function (e, tmpl) {

	  if (notify) {
	    notify.close();
    }
    
	  FlowRouter.go('instructors');

	},

	'click #btnSave': function (e, tmpl) {
	  // console.log("CLICKED: #btnSave");

	  if (notify) notify.close();

	  // Clear all invalid classes and reevaluate
	  $('.invalid').removeClass('invalid');

	  var _arrInvalidElems = [];

	  $('.required').each(function () {
	    var _this = $(this);
	    if (!FormValidator(_this)) {
	      _arrInvalidElems.push(_this);
	    }
	  });

	  if (_arrInvalidElems.length === 0) {

			const firstName = $('#txtFirstName').val();
			const lastName = $('#txtLastName').val();
	    let _instrFormData = {
				employeeId: $('#txtEmployeeId').val() || null,
				fullName: `${firstName} ${lastName}`,
				firstName,
				lastName,
				phoneNumber: $('#txtPhoneNumber').val() || null,
				startDate: $('#txtStartDate').val() || null,
				endDate: $('#txtEndDate').val() || null,
	      discipline: $('input[name="discipline"]:checked').val(),
	      status: $('input[name="status"]:checked').val(),
	    };

	    console.log('_instrFormData', _instrFormData);

			// Save to Instructors Collection
			Meteor.call('/app/instructors/upsertInstructorInfo', _instrFormData, function (err, res) {
				if (!err) {
					console.log("SUCCESS: Instructor Data saved", res);

					if (notify) notify.close();
					FlowRouter.go('instructors');

				} else {
					notify = notifySetup('Oops...', err.reason, 'error');
				}
			});

	  } else {
	    _.each(_arrInvalidElems, function (a) {
	      if (a.attr('type') === 'radio') {
	        a.parent().addClass('invalid');
	      } else if (a.hasClass('makeChosen')) {
	        a.siblings('#' + a.attr('id') + '_chosen').find('a').addClass('invalid');
	      } else {
	        a.addClass('invalid');
	      }
	    });
	  }


  },
  'change #ddExistingInstr': function (e, tmpl) {
    const _instrValueArr = e.currentTarget.value.split(':');
    const _instrFirstN = _instrValueArr[0];
    const _instrLastN = _instrValueArr[1];		
		const _instrData = Instructors.findOne({firstName: _instrFirstN, lastName: _instrLastN});

		$('#txtEmployeeId').val(_instrData.employeeId || '');

		$('#txtFirstName').val(_instrData.firstName);
		$('#txtLastName').val(_instrData.lastName);

		$('#txtPhoneNumber').val(_instrData.phoneNumber || '');

		$('#txtStartDate').val(_instrData.startDate || '');
		$('#txtEndDate').val(_instrData.endDate || '');
		
		$('input[name="discipline"][value="' + _instrData.discipline + '"]').attr('checked', 'checked').parent().addClass('active');

		$('input[name="status"][value="' + _instrData.status + '"]').attr('checked', 'checked').parent().addClass('active');

	},
});/*-- /EVENTS --*/



Template.view_Instructors.helpers({
	loadInstructors: function () {
	  return Instructors.find().fetch();
	},
}); /*-- /HELPERS --*/



















