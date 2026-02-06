

Session.set('currDisplayDate', moment().format('MM/DD/YYYY'));



Template.view_Lesson_Board.onCreated(function () {

	var _self = this;

	SG.lessonClock.enabled = false;
	SG.lessonClock.scrollDelaySet = true;
	
	// Use _self.subscribe with the data context reactively
	_self.autorun(function () {
		
		_self.subscribe("getLessonBoardData", Session.get('currDisplayDate'));
		
	});		
	
	
	// console.log('onCREATED: view_Lesson_Board');
});/*-- /onCREATED --*/




Template.view_Lesson_Board.onDestroyed(function () {
	
	SG.lessonClock.enabled = true;
	SG.lessonClock.scrollDelaySet = false;

// console.log('onDESTROYED: view_Lesson_Board');
});/*-- /onDESTROYED --*/

 


Template.view_Lesson_Board.onRendered(function() {

	var _self = this;

	_self.autorun(function () {
		// console.log('AUTORUN: Update Datepicker.', Session.get('currDisplayDate'));

		const _currMomentDisplayDate = moment(Date.parse(Session.get('currDisplayDate')));

		const lessonDateDefaultObj = JSON.parse(JSON.stringify(SG.baseDatePickerConfig));		
		$('#txtLessonDate').datetimepicker(_.extend(lessonDateDefaultObj, {
			format: 'dddd, MMMM D, YYYY'
			, defaultDate: _currMomentDisplayDate
			, viewMode: 'days'
			, showTodayButton: true
			, widgetPositioning: { vertical: 'bottom', horizontal: 'right' }

			// , debug: true

		})).on('dp.change', function(e) {

					Session.set('currDisplayDate',moment(e.date).format('MM/DD/YYYY'));

			// myConsole("DATE CHANGED:", Session.get('currDisplayDate'), 0);	

			$('#txtLessonDate').blur();

			}).val(_currMomentDisplayDate.format('dddd, MMMM D, YYYY'));

	});

	// AUTO-SCROLLING Lesson Board functionality
	_self.autorun(function() {
	// console.log('AUTORUN: Lesson Board scrolling.');

		var _setStartingOffset = 0
		  , _foundNextStartTime = false
		  , _currView = Session.get('viewName')
		  , _currDate = Session.get('currDisplayDate')
		  , _lessonClock = Session.get('LessonClock')
		;

		$('.conLessonCard').each(function(index) {
			var _thisLesson = $(this)
				, _lessonDate = _thisLesson.attr('data-lesson-date')
			  , _lessonTime = _thisLesson.attr('data-start-time')
			  , _thisLessonEpoch = moment(_lessonDate+' '+_lessonTime, 'MM/DD/YYYY HH:mm').valueOf()
			  , _currEpoch = new Date().valueOf()
			;

// myConsole("_lessonDate", _lessonDate, 0);
// myConsole("_thisLessonEpoch", _thisLessonEpoch, 0);
// myConsole("_currEpoch", _currEpoch, 0);
// myConsole("_thisLessonEpoch < _currEpoch", _thisLessonEpoch < _currEpoch, 0);

			if ( _thisLessonEpoch < _currEpoch
				&& !_thisLesson.hasClass('NOTCONFIRMED')
				&& !_thisLesson.hasClass('START')
				&& !_thisLesson.hasClass('HASNOTSTARTED') 
			) {

				SG.setHasNotStartStatus( _thisLesson.attr('id') );

			}


			// Auto-scroll to next lesson start time if scroll delay isn't set and there's still another lesson slot
			if ( !SG.lessonClock.scrollDelaySet ) {
				
				if ( !_foundNextStartTime && _thisLessonEpoch > _currEpoch ) {

					_foundNextStartTime = !_foundNextStartTime;
					_setStartingOffset = _thisLesson.parents('.timeSlot').offset().top - $('.timeSlot').first().offset().top;

				}
				
				$('#conPrivateTimes').animate({ scrollTop: _setStartingOffset });
			}


		});




	});/*-- /_self.autorun --*/



// console.log('onRENDERED: view_Lesson_Board');
});/*-- /onRENDERED --*/




Template.view_Lesson_Board.events({
	'blur .txtDisciplineLimit' : function (e, tmpl) {

		const timeSlotLimitOpts = {
			...e.target.dataset,
			lessonDate: Session.get('currDisplayDate'),
			limit: e.target.value !== '' ? Number(e.target.value) : null,
  	};

		Meteor.call('/app/lessonboard/updateDisciplineLimit', timeSlotLimitOpts, (err, res) => {
  		if (err) {
				if (err.error === 'Invalid Limit') {
					const metaData = err.reason.split(',');
					err.prevSavedLimit = metaData[0];
					err.discipline = metaData[1];
					err.chosenLimit = metaData[2];
					err.reason = `The new ${SG.utils.disciplineDisplayName(err.discipline)} limit of ${err.chosenLimit} is less than the number of lessons scheduled. Please remove or increase the limit to match/exceed the number of scheduled lessons.`
				}

  			notify = $.notify({
  				// options
  				icon: 'fa fa-warning pull-left',
  				title: 'Oops...',
					message: err.reason,
					autoHideDelay: 20000,
  			}, {
  				// settings
  				type: "danger",
  				allow_dismiss: true,
  				template: '<div data-notify="container" class="col-xs-22 col-sm-5 alert alert-{0}" role="alert">' +
  					'<button type="button" aria-hidden="true" class="close" data-notify="dismiss">×</button>' +
  					'<h4 data-notify="title"><span data-notify="icon"></span>{1}</h4> ' +
  					'<span data-notify="message">{2}</span>' +
  					'<div class="progress" data-notify="progressbar">' +
  					'<div class="progress-bar progress-bar-{0}" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="width: 0%;"></div>' +
  					'</div>' +
  					'<a href="{3}" target="{4}" data-notify="url"></a>' +
  					'</div>'
				});
				
				e.target.value = err.prevSavedLimit || '';
  		}
		});

	},
  'click .btnDiscipline' : function(e, tmpl) {

  	const timeSlotOpts = {
			...e.target.dataset,
  		lessonDate: Session.get('currDisplayDate'),
  	}
			
  	Meteor.call('/app/lessonboard/updateTimeSlotStatus', timeSlotOpts, function(err, res) {
  		if (err) {
				notify = $.notify({
					// options
					icon: 'fa fa-warning pull-left',
					title: 'Oops...',
					message: err.reason,
				},
				{
					// settings
						type: "danger",
						allow_dismiss: true,
						template: '<div data-notify="container" class="col-xs-22 col-sm-5 alert alert-{0}" role="alert">' +
							'<button type="button" aria-hidden="true" class="close" data-notify="dismiss">×</button>' +
							'<h4 data-notify="title"><span data-notify="icon"></span>{1}</h4> ' +
							'<span data-notify="message">{2}</span>' +
							'<div class="progress" data-notify="progressbar">' +
								'<div class="progress-bar progress-bar-{0}" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="width: 0%;"></div>' +
							'</div>' +
							'<a href="{3}" target="{4}" data-notify="url"></a>' +
						'</div>' 					
				});
  		}
  	});

  },
  'click #btnAddALesson' : function(e) {
  	Session.set('currDisplayDate', moment(Date.parse($('#txtLessonDate').val() )).format('MM/DD/YYYY'));
      FlowRouter.go('private-lesson-registration');
  },
	'click #displnTabs a' : function(e) {
		e.preventDefault();
		$(e.currentTarget).tab('show');
  },
	'scroll #conPrivateTimes' : function() {
		clearTimeout(SG.lessonClock.autoScrollerTimeout);		
		SG.lessonClock.scrollDelaySet = true;

		// Now start a 5 minute timer to deactivate the auto-scrolling
		SG.lessonClock.autoScrollerTimeout = setTimeout(function() {  				
			clearTimeout(SG.lessonClock.autoScrollerTimeout);
			SG.lessonClock.scrollDelaySet = false;

			// console.log('CLEARING: scrollDelaySet', SG.lessonClock.scrollDelaySet);
		}, 300000 );
	},
	'click #exportInstrList': function() {
		myConsole("CLICK: #exportInstrList for", Session.get('currDisplayDate'), 0);

		Meteor.call('getRootURL', function(err, res) {
			if (!err) {

				// Need to restructure the date format so the router doesn't pick it
				// up as sub-directries (e.g., 02/11/2017 vs. 02-11-2017)
				const _formatCurrentDate = moment(Session.get('currDisplayDate'), 'MM/DD/YYYY').format('MM-DD-YYYY');
				window.location.href = `/download/instructor-schedule/${_formatCurrentDate}/${Meteor.userId()}`

			}
		})
	},
  'click #btnManageInstructor': function (e) {
  	FlowRouter.go('instructors-manage');
  },
	'keyup #txtSearchLessons': function(e) {
		switch (e.which) {
			case 27:
				$('#txtSearchLessons').val('').trigger(
					// Trigger the delete key for EasySearch to clear results
					jQuery.Event("keyup", { keyCode: 8 })
				);
				break;
			default:
				break;
		}
	}
});/*-- /EVENTS --*/






Template.view_Lesson_Board.helpers({
	searchPrivateLessonsIndex: () => PrivateLessonIndex,
	searchAttributes: function() {
		return {
			id: "txtSearchLessons",
			placeholder: "Search Lessons...",
		};
	},
	adminNotKiosk: function() {
		return Meteor.user() && Meteor.user().role === 'admin_sys' && Session.get('viewName') !== 'kiosk';
	},
  notKiosk: function() {
		return Session.get('viewName') !== 'kiosk' && Meteor.user() && (Meteor.user().role === 'admin_sys' || Meteor.user().role === 'power_user');
	},
	hasInstructors: function(arrInstruInfo) {
		return arrInstruInfo.length > 0;
	},
	getStartTime: function() {
		return SG.utils.timeTo12hr( this.schedule[Session.get('currDisplayDate')] );
  },
  displnTitle: function(title) {

		let _titleName = ''

		switch(title) {
			case 'SKI':
				_titleName = 'Skiing';
				break;
			case 'SB':
				_titleName = 'Snowboarding';
				break;
			case 'D':
				_titleName = 'Desk';
				break;
		}

		return _titleName;
	},
  instrStartTime: function() {

		let _toReturn = [];
		let _currInstrData = Instructors.find({status: {$ne: 'TERMINATED'}}).fetch();
		let _scheduledInstr = [];
		let _allStartTimes = [];
		  
	  _.each(_currInstrData, function(a) {
	  	if ( _.has(a.schedule, Session.get('currDisplayDate')) ) {

	  		_scheduledInstr.push(a);
	  		_allStartTimes.push(a.schedule[Session.get('currDisplayDate')]);

	  	}
	  });

	  // Sort Start Time accending
	  _allStartTimes = _currInstrData && _.sortBy(_.uniq(_allStartTimes), function(sTime) {return sTime;} );

		_.each(_allStartTimes, function(sTime) {

			if ( sTime && sTime !== 'OFF' ) {
				var _splitTime = sTime.split(':')
				  , _objTimeGrouping = { 
				  		  instructorStartTime: moment( {hour: _splitTime[0], minute: _splitTime[1]} ).format('h:mma')
				  		, skiInstrInfo: [] 
				  		, boardInstrInfo: []
				  		, unsignedInstrInfo : []
				  	}
				;

				_.each(_scheduledInstr, function(a) {
					if ( a.schedule[Session.get('currDisplayDate')] === sTime) {
						if ( a.discipline === 'SKI' ) {

							_objTimeGrouping.skiInstrInfo.push(a);

						} else if ( a.discipline === 'SB' ) {

							_objTimeGrouping.boardInstrInfo.push(a);
							
						} else {

							_objTimeGrouping.unsignedInstrInfo.push(a);

						}
					}
				});

				// Add Sorting by last name on each '*instrInfo' array
				_toReturn.push(_objTimeGrouping)

			}
		});			

// myConsole("_toReturn", _toReturn, 1);
		return _toReturn;
	},
  instrDiscipline: function() {

		let _toReturn = [];
		let _currInstrData = Instructors.find().fetch();
		let _scheduledInstr = [];
		let _allDesiplines = [];
		  
	  _.each(_currInstrData, function(a) {
	  	if ( _.has(a.schedule, Session.get('currDisplayDate')) ) {
	  		_scheduledInstr.push(a);
	  		_allDesiplines.push(a.discipline);
	  	}
	  });

	  _allDesiplines = _currInstrData && _.sortBy(_.uniq(_allDesiplines, function(discipline) {return discipline;}) );

// myConsole("_allDesiplines", _allDesiplines, 0);

		_.each(_allDesiplines, function(displn) {

			let _objDisplnGrouping = {
				title : displn,
				instrInfo: [],
			};

			_.each(_scheduledInstr, function(instr) {
				if ( instr.discipline === displn ) {
					_objDisplnGrouping.instrInfo.push(instr);
				} 
			});

			// Sort 'instrInfo' by last name
			_.sortBy(_objDisplnGrouping.instrInfo, function(lastName) {return lastName});

			_toReturn.push(_objDisplnGrouping)

		});

// myConsole("_toReturn", _toReturn, 1);

		return _toReturn;
	},
	disableDisciplineLimit: function (discipline) {
		return this.disciplineStatus[discipline] === 'CLOSED';
	},
});



















