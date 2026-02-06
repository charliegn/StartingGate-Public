
let notify = null;


function gatherAdtlPersons() {

	let _persons = [];

	$('.conPersonInfo').each(function() {
		if ( $(this).find('.adtlPersonFirstName').val() !== '' && $('#conFirstAdtlPersonInfo').find('.adtlPersonLastName').val() !== '' ) {
	
			let _thisPersonInfo = {
				firstName: $(this).find('.adtlPersonFirstName').val(),
				lastName: $(this).find('.adtlPersonLastName').val(),
				age: $(this).find('.adtlPersonAge').val(),
			};

			_persons.unshift(_thisPersonInfo);

		}
	});

	return _persons.reverse();
}

function sortLessonDates(arrDates) {
	return arrDates
		.sort((a, b) => moment.utc(a).diff(moment.utc(b)))
		.map(d => moment(d).format('MM/DD/YYYY'));
}

Template.view_Private_Lesson_Registration.onCreated(function () {

	Session.set('showSGModal', 'mdl_PrivateLessons_Notes');

	this.orgLessonData = PrivateLessons.findOne({_id: Session.get('editLesson') || Session.get('duplicateLesson')});

console.log('onCREATED: view_Private_Lesson_Registration');
});/*-- /onCREATED --*/




Template.view_Private_Lesson_Registration.onRendered(function() {

	const _self = this;
	
	// 	const dobDefaultObj = JSON.parse(JSON.stringify(SG.baseDatePickerConfig));
	// $('#txtDOB').datetimepicker(_.extend(dobDefaultObj, {
	// 	format: 'L',
	// 	viewMode: 'years',
	// }));

	$('#conLessonDate')
		.datepicker({
	    multidate: Session.get('editLesson') ? false : true,
	    todayHighlight: true,
		})
		.on('changeDate', function(e) {
			let arrSelectedDates = [];
			
			sortLessonDates(e.dates).forEach((d) => {
				arrSelectedDates.push(`<li>${d}</li>`);
			});

			$('#conCurrentSelectedDates').html(arrSelectedDates);

		});

	const startTimeDefaultObj = JSON.parse(JSON.stringify(SG.baseDatePickerConfig));
	$('#txtStartTime').datetimepicker(_.extend(startTimeDefaultObj, {
		format: 'LT',
		stepping: 60,
		disabledHours: [0, 1, 2, 3, 4, 5, 6, 7, 8, 21, 22, 23, 24]
	}))
	.on('dp.change', function(e) {
    Session.set('currStartTime', moment(e.date).format('hh:mm'));
	});

	const durationDefaultObj = JSON.parse(JSON.stringify(SG.baseDatePickerConfig));
	$('#txtDuration').datetimepicker(_.extend(durationDefaultObj, {
		format: 'HH:mm',
		stepping: 60,
		enabledHours: [1],
	}));


	// IF user is Editing Lesson Information populate the form accordingly
	if ( Session.get('editLesson') !== undefined || Session.get('duplicateLesson') !== undefined ) {
		
		if (Session.get('editLesson') !== undefined) {
			$('#txtLessonStatus').val(_self.orgLessonData.lessonStatus);
			$('#conLessonDate').datepicker('update', _self.orgLessonData.lessonDate);
			$('#conCurrentSelectedDates').html(`<li>${_self.orgLessonData.lessonDate}</li>`);
		}
		
		$('#txtStartTime').val(moment(_self.orgLessonData.startTime, 'HH:mm').format('h:mm A'));
		$('#txtDuration').val(_self.orgLessonData.duration);

		$('#txtFirstName').val(_self.orgLessonData.student.firstName);
		$('#txtLastName').val(_self.orgLessonData.student.lastName);
		$('#txtDOB').val(_self.orgLessonData.student.dob);

		$('#txtFirstNameParent').val(_self.orgLessonData.parent.firstName);
		$('#txtLastNameParent').val(_self.orgLessonData.parent.lastName);

		$('#txtPhoneNumber').val(_self.orgLessonData.phoneNumber);
		$('#txtSpecialNeeds').val(_self.orgLessonData.specialNeeds);


		$('input[name="discipline"][value="'+ _self.orgLessonData.discipline +'"]').attr('checked', 'checked').parent().addClass('active');

		
		$('#ddType').find('option[value="'+ _self.orgLessonData.lessonType +'"]').attr('selected', 'selected');
		$('#ddAbilityLevel').find('option[value="'+ _self.orgLessonData.abilityLevel +'"]').attr('selected', 'selected');
		// $('#ddReqInstr').find('option[value="'+ _self.orgLessonData.instructor.firstName +':'+ _self.orgLessonData.instructor.lastName +'"]').attr('selected', 'selected');

		
		if ( _self.orgLessonData.instructor.requested ) { $('#chkInstrReq').attr('checked', 'checked'); }

		
		$('#taNotes')
			.val(_self.orgLessonData.notes)
			.parents('body')
				.find('#notes')
					.addClass(function() { return _self.orgLessonData.notes !== '' ? 'hasNotes' : null; })
		;

		Session.set('adtlPersons', _self.orgLessonData.additionalPeople);

	}


	$('.makeChosen').chosen({ 
		disable_search_threshold: 10,
		no_results_text: "Oops, Instructor cannot be found..."
	});


	_self.subscribe("getInstructorInfo", 'ACTIVE', function () {
		Tracker.afterFlush(function () {
			
			// IF editing lesson data and data exists selected the selected instructor in dropdown
			if ( _self.orgLessonData ) {
				$('#ddReqInstr')
					.find('option[value="'+ _self.orgLessonData.instructor.firstName +':'+ _self.orgLessonData.instructor.lastName +'"]')
					.attr('selected', 'selected');
			}

			$('.makeChosen').trigger("chosen:updated");

		});
	});	

	

console.log('onRENDERED: view_Private_Lesson_Registration');
});/*-- /RENDERED --*/






Template.view_Private_Lesson_Registration.onDestroyed(function () {

	delete Session.keys['editLesson'];
	delete Session.keys['duplicateLesson'];
	delete Session.keys['adtlPersons'];
	// delete Session.keys['currDiscipline'];

console.log('onDESTORYED: view_Private_Lesson_Registration');
});/*-- /onDESTORYED --*/






Template.view_Private_Lesson_Registration.events({
	'keypress #txtDOB': function(e) {
	 	// console.log("KEYPRESS: #txtDOB");

	  const _self = e.target;
	  $(_self).removeClass('invalid')

  	if ( $(_self).val().length == 2 || $(_self).val().length == 5) {
			$(_self).val($(_self).val() + '/');
		}
	},
	
	'blur #txtDOB': function(e) {
	 	// console.log("BLUR: #txtDOB");
	 	
	 	const dobVal = e.target.value;

	 	if (dobVal.length > 0) {
		 	const isDateFormatValid = IsValidDate(e.target.value);

		 	if (notify) { notify.close(); }
		 	if (!isDateFormatValid) {
		 		notify = notifySetup('Date format invalid', 'Please format Birthday as <strong>MM/DD/YYYY</strong> <br /><br />example: 09/29/2006', 'error');
		  	$(e.target).addClass('invalid').select();
		 	}
		}
	},
	
	'click .openPicker' : function(e) {
  	// console.log("CLICKED: .openPicker");

  	const _datePickerId = $(e.currentTarget).parents('.datePicker').find('input').attr('id');

  	$('#'+_datePickerId).focus();

	},
	
	'keypress #txtPhoneNumber' : function(e) {
  	// console.log("KEYPRESS: #txtPhoneNumber");

  	const _self = e.target;

  	if ($(_self).val().length == 3) {
			$(_self).val('(' + $(_self).val() + ') ');
		}

		if ($(_self).val().length == 9) {
			$(_self).val($(_self).val() + '-');
		}

	},
	
	'focus #txtLastNameParent' : function() {
  	// console.log("FOCUSED: #txtLastNameParent");

  	$('#txtLastNameParent').val( $('#txtLastName').val() )

	},
	
	'click #notes' : function() {
  	// console.log("CLICKED: #notes");

  	$('#mdlStartingGate').modal({show: true, backdrop: 'static'})
  		.on('hidden.bs.modal', function() {
  			
  			var _iconNotes = $('#notes');

  			if ( $('#taNotes').val() !== '' ){
					_iconNotes.addClass('hasNotes');
  			} else {
					_iconNotes.removeClass('hasNotes');
  			}
  		});

	},
	
	'click #btnNotesClose' : function() {
		// myConsole("CLICK: #btnNotesClose", true, 0);
		$('#taNotes').val('');
	},
	
	'click .btnAddPerson': function (e) {
  	// console.log("CLICKED: #btnAddPerson");

		if ( $('#conFirstAdtlPersonInfo').find('.adtlPersonFirstName').val() !== '' && $('#conFirstAdtlPersonInfo').find('.adtlPersonLastName').val() !== '' ){

			Session.set('adtlPersons', gatherAdtlPersons());

			$('#conFirstAdtlPersonInfo').find('.adtlPersonFirstName').val('').focus();
			$('#conFirstAdtlPersonInfo').find('.adtlPersonLastName').val('');
			$('#conFirstAdtlPersonInfo').find('.adtlPersonAge').val('');

		} else {

			var _orgHTML = $(e.currentTarget).html();
				
			$(e.currentTarget).toggleClass('btn-success btn-danger invert').attr('disabled', 'disabled').html('<i class="fa fa-ban"></i> Full Name Required');

			var _wait = setTimeout(function() {
				clearTimeout(_wait);

				$(e.currentTarget).toggleClass('btn-success btn-danger invert').removeAttr('disabled').html(_orgHTML);
				$('#conFirstAdtlPersonInfo').find('.adtlPersonFirstName').focus();

			}, 1500);
		}
	},
	
	'click .btnDeletePerson': function (e) {
		// console.log("CLICKED: .btnDeletePerson", e)

		var _thisFirstName = $(e.currentTarget).parents('.conPersonInfo').find('.adtlPersonFirstName').val()
		 ,  _thisLastName = $(e.currentTarget).parents('.conPersonInfo').find('.adtlPersonLastName').val();

		var _freshList = _.reject(Session.get('adtlPersons'), function(a) {
			return a.firstName === _thisFirstName && a.lastName === _thisLastName ;
		});

		// console.log("_freshList = ", _freshList);

		Session.set('adtlPersons', _freshList);

	},
	
	'click #btnUploadPOD' : function(e, tmpl) {
		// console.log("CLICKED: #btnAddPerson");

		var _file = tmpl.find('#podFileUpload').files[0];

		// FUTURE: Put a callback in the SG.parseData method for error handling and success handling to 
		// 		   show/hide saving modal, clearing input value, and Routing back to Lesson Board when successful

		!_file ? $('#podFileUpload').click() : SG.parseData(_file, SG.insertLessonData);

		$('#podFileUpload').val('');
	  
	},
	
	'click #btnCancelEditingLesson' : function(e, tmpl) {

		if (notify) { notify.close(); };
		FlowRouter.go('lesson-board');

  },
	
	'click #btnSaveLesson' : function(e, tmpl) {
	  	// console.log("CLICKED: #btnSaveLesson");

	  	if (notify) { notify.close(); }

	  	// Clear all invalid classes and reevaluate
	  	$('.invalid').removeClass('invalid');

	  	var _arrInvalidElems = [];

	  	$('.required').each(function() {

	  		var _this = $(this);
	  		
	  		if ( !FormValidator(_this) ) {
	  			_arrInvalidElems.push(_this);
	  		}

	  	});

	  	if ($('#conLessonDate').datepicker('getDates').length === 0) {
	  		_arrInvalidElems.push($('#conLessonDate'));
	  	}

	  	if ( _arrInvalidElems.length === 0 ) {

	  		const _instrRequested = $('#chkInstrReq').is(':checked');
	  		let _lessonStatus = $('#txtLessonStatus').val();

/*
		- With all new lessons that have the requested instructor checked, the status MUST be 'NOTCONFIRMED'
		- Also, with the import, anything that has been flagged as requested, needs to be assigned the 'NOTCONFIRMED' status
		- If a lesson is 'NOTCHECKEDIN' and later has a request for an instructor, then the 'NOTCONFIRMED' status needs to be assigned
		- What happens if an instructor is called and cannot take the request? How to capture that?
				-- You would have to uncheck the requested box on the lesson form and save in which the status would be updated to 'NOTCHECKEDIN'
*/	  		

				if (!Session.get('editLesson')) {
					switch(_lessonStatus) {
						case 'NEW':
						case 'NOTCONFIRMED':
						case 'NOTCHECKEDIN':
						case 'HASNOTSTARTED':
						// case 'CHECKEDIN':
						// case 'START':
							_lessonStatus = _instrRequested ? 'NOTCONFIRMED' : 'NOTCHECKEDIN';
							break;
					}
				};
	  		
		  	let _reqInstr = $('#ddReqInstr option:selected');
				let _lessonData = {
					lessonStatus : _lessonStatus,
					student : {
						fullName	: [$('#txtFirstName').val(), $('#txtLastName').val()].join(' '),
						firstName	: $('#txtFirstName').val(),
						lastName 	: $('#txtLastName').val(),
						dob   	: $('#txtDOB').val(),
					},
					parent : {
						fullName	: [$('#txtFirstNameParent').val(), $('#txtLastNameParent').val()].join(' '),
						firstName	: $('#txtFirstNameParent').val(),
						lastName	: $('#txtLastNameParent').val(),
					},
					phoneNumber 	: $('#txtPhoneNumber').val(),
					specialNeeds	: $('#txtSpecialNeeds').val(),
					additionalPeople	: [],
					discipline		: $('input[name="discipline"]:checked').val(),
					lessonDate		: sortLessonDates($('#conLessonDate').datepicker('getDates')),
					lessonType		: $('#ddType option:selected').val(),
					abilityLevel		: $('#ddAbilityLevel option:selected').val(),
					instructor : {
						instrId			: _reqInstr.data('instrId'),
						fullName 		: _reqInstr.val().replace(':', ' '),
						firstName 	: _reqInstr.val().split(':')[0],
						lastName 		: _reqInstr.val().split(':')[1],
						requested		: $('#chkInstrReq').is(':checked'),
					},
					startTime			: moment($('#txtStartTime').val(), "h:mm A").format("HH:mm"),
					duration			: $('#txtDuration').val(),
					notes				: $('#taNotes').val(),
				};

			$('.conPersonInfo').each(function() {

				if ( $(this).find('.adtlPersonFirstName').val() !== '' ) {
					_lessonData.additionalPeople.push(
						{
				  		firstName : $(this).find('.adtlPersonFirstName').val(),
				  		lastName : $(this).find('.adtlPersonLastName').val(),
				  		age  : $(this).find('.adtlPersonAge').val(),
					  }
					);
				}

			});


			if ( Session.get('editLesson') !== undefined ) {

				let adtlEditLessonInfo = { lessonId: Session.get('editLesson') };

				if ( Template.instance().orgLessonData.instructor.fullName !== _lessonData.instructor.fullName ) {
					adtlEditLessonInfo.orgInstrFullName = Template.instance().orgLessonData.instructor.fullName;
				}

				_.extend(_lessonData, adtlEditLessonInfo);

			};


			console.log('_lessonData', _lessonData);

			const verifyTimeSlotOpts = {
				lessonDate: _lessonData.lessonDate,    // 12/28/2016
				lessonTimeSlot: _lessonData.startTime, // 13:30
				discipline: _lessonData.discipline,    // SKI
			}


			editingSameLessonDateTime = Session.get('editLesson') && 
																	Template.instance().orgLessonData.lessonDate === _lessonData.lessonDate[0] && 
																	Template.instance().orgLessonData.startTime === _lessonData.startTime;


			Meteor.call('/app/lessonboard/checkTimeSlotAvailability', verifyTimeSlotOpts, function(err, res) {
				err = editingSameLessonDateTime ? false : err;
				
				if (!err) {
					console.log("SUCCESS: getTimeSlotStatus", res);
					if (notify) { notify.close(); }

					// Save to Private Lessons Collection
					Meteor.call('/app/privatelesson/saveLessonData', 'FORM', [_lessonData], function(err, res) {
						if (!err) {
							console.log("SUCCESS: Lesson Data saved", res);

							if (notify) { notify.close(); }

							Session.set('currDisplayDate', _lessonData.lessonDate[0]);
							FlowRouter.go('lesson-board');
							delete Session.keys['editLesson'];

						} else if (err && err.error === 'lesson-conflict') {
							notify = notifySetup('Scheduling Conflict', err.reason, 'error');
						} else {
							notify = notifySetup('Oops...', err.reason, 'error');							
						}
					});

				} else if (err && err.error === 'lesson-time-closed') {
						notify = notifySetup('Scheduling Conflict', err.reason, 'error');						
				} else {
						notify = notifySetup('Oops...', err.reason, 'error');											
				}
			});


		} else {



			_.each(_arrInvalidElems, function(a) {

				if ( a.attr('type') === 'radio' ) {
					a.parent().addClass('invalid');
				} else if (a.hasClass('makeChosen')) {
					a.siblings('#'+ a.attr('id') +'_chosen').find('a').addClass('invalid');
				} else {
					a.addClass('invalid');
				}

			});

		}


	},

});/*-- /EVENTS --*/






Template.view_Private_Lesson_Registration.helpers({
	isEditingLesson: function() {
		return Session.get('editLesson') !== undefined;
	},
	isDuplicatingLesson: function() {
		return Session.get('duplicateLesson') !== undefined;
	},
  additionalPeople: function() {
  		return Session.get('adtlPersons');
  },
	loadInstructors: function() {
		return Instructors.find().fetch();
	},
});





