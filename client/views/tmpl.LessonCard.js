var notify = null;

Template.tmpl_Lesson_Card.onRendered(function() {

  const _self = Template.instance();

  Session.set('showSGModal', 'mdl_LessonBoard_AdtlInfo');

  _self.$('.dropdown').on('hidden.bs.dropdown', function(e) {
    $(e.currentTarget).find('a, button').removeAttr('style');
  });

  Tracker.autorun(function() {
    // Below variable is so Tracker.autorun will fire and re-render all .makeChosen dropdowns properly
    var routeName = FlowRouter.getRouteName();
  
    $('.makeChosen').chosen({ 
      disable_search_threshold: 10,
      no_results_text: "Oops, Instructor cannot be found..."
    });
  });


  const _searchResultLessonId = Session.get('searchResultLessonId');
  const _searchResultLessonCard = $(`#${_self.data._id}`);

  if (_self.data._id === _searchResultLessonId) {
		_searchResultLessonCard.addClass('highlight');
		// _getLessonSlotOffset = _searchResultLessonCard.parents('.timeSlot').offset().top - $('.timeSlot').first().offset().top;
    // const _getLessonSlotOffset = _searchResultLessonCard.offset().top - 100;
    // console.log('SG.utils.timeTo12hr(_self.data.startTime)', SG.utils.timeTo12hr(_self.data.startTime));
		// const _getLessonSlotOffset = $('.startTime').contents().filter(function () {
    //   return this.data === SG.utils.timeTo12hr(_self.data.startTime) 
    // }).parents('.timeSlot').offset().top

		// $('#conPrivateTimes').animate({ scrollTop: _getLessonSlotOffset }, function () {
		// 	// Session.set('searchResultLessonId', null);
		// });

	}

// console.log('onRENDERED: tmpl_Lesson_Card');
});/*-- /onRENDERED --*/




Template.tmpl_Lesson_Card.events({
  'change .makeChosen': function(e, tmpl) {
    const newInstrVal = e.currentTarget.value.split(':');
    const newInstrInfo = {
      fullName: `${newInstrVal[0]} ${newInstrVal[1]}`,
      firstName: newInstrVal[0],
      lastName: newInstrVal[1],
      requested: false,
    };

    Meteor.call('/app/privatelesson/updateInstructor', tmpl.data, newInstrInfo, newInstrVal[2], function(err, res) {
      if ( !err ) {
        console.log("SUCCESS: Instructor Info updated", res);
        $(`#${e.target.id}`).parents('div[id^=conInstrChosen]').remove()
        if (notify) { notify.close(); };

      } else if (err && err.error === 'lesson-conflict') {
        
        $('.makeChosen').val('');
        $('.makeChosen').trigger("chosen:updated");


        notify = $.notify({
          // options
          icon: 'fa fa-warning pull-left',
          title: 'Scheduling Conflict',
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
  'click .editLessonInfo' : function(e) {
    Session.set('editLesson', $(e.currentTarget).data('lessonId'));
  },
  'click .duplicateLesson' : function(e) {
    Session.set('duplicateLesson', $(e.currentTarget).data('lessonId'));
  },
  'click .changeStatus' : function(e) {
		const _thisLessonID = $(e.currentTarget).data('lessonId');
    const _newlessonStatus = $(e.currentTarget).data('lessonStatus');   

    //Get current Lesson Card Status (this is a stupid line of code)
    const _currStatus = $(e.currentTarget).parents('.conLessonCard').attr('class').replace('conLessonCard ', '');

    const _updatelessonStatus = _newlessonStatus === _currStatus ? 'NOTCHECKEDIN' : _newlessonStatus

		Meteor.call('/app/privatelesson/updateStatus', _thisLessonID, _updatelessonStatus, function(err, res) {
			if ( !err ) {
				console.log('Lesson Status Updated');
			}
		});
  },
  'click .btnConfirmInstructor' : function(e) {
    e.stopPropagation();
    const _thisLessonID = $(e.currentTarget).data('lessonId');
    const _newlessonStatus = $(e.currentTarget).data('lessonStatus');

    Meteor.call('/app/privatelesson/updateStatus', _thisLessonID, _newlessonStatus, function(err, res) {
      if ( !err ) {
        console.log('Lesson Status Updated');
      }
    });
  },
  'click .cancelLesson' : function(e) {
		e.stopPropagation();
    $(e.currentTarget).animate({left: '-200px'}, 500);
    $(e.currentTarget).parents('.lessonOpts').addClass('confirmingCancel').find('button').animate({right: '7px'}, 500);
    // $(e.currentTarget).parent().addClass('confirmingCancel').find('button').animate({right: '5px'}, 500);
  },
  'click .lessonOpts' : function(e) {
    $(e.currentTarget).find('.cancelConfirmItem a').animate({left: '0px'}, 500);
    $(e.currentTarget).find('.cancelConfirmItem button').animate({right: '-200px'}, 500, function() {
      $(e.currentTarget).removeClass('confirmingCancel');
    });
  },
  'click .showAdtlInfo' : function(e) {
    Session.set('showLessonInfo', $(e.currentTarget).data('lessonId') );
    $('#mdlStartingGate').modal('show')
      .on('hidden.bs.modal', function() {
        delete Session.keys['showLessonInfo'];
    })
  }
});/*-- /EVENTS --*/









Template.tmpl_Lesson_Card.helpers({
  isKiosk: function(discipline) {
    return Session.get('viewName') === 'kiosk';
  },
  instructorUnconfirmed: function() {
    return this.lessonStatus === 'NOTCONFIRMED';
  },
  allActiveInstructors: function(discipline) {
    const _discipline = discipline === 'PVT-RACE' ? 'SKI' : discipline;
    // return Instructors.find({status: {$ne: 'TERMINATED'}, discipline: _discipline}).fetch();
    return Instructors.find({status: {$ne: 'TERMINATED'}}).fetch();
  },
  showDiscipline: function(discipline) {
		var _displayName = ''

		switch(discipline) {
			case 'SKI':
				_displayName = 'Skiing';
				break;
      case 'SB':
        _displayName = 'Snowboarding';
        break;
			case 'PVT-RACE':
				_displayName = 'Racing';
				break;
			default:
				_displayName = '&nbsp;';
		}

		return _displayName;
	},
  numOfAdtlPeople : function(){
    return this.additionalPeople.length;
  },
  lessonHasNote : function(){
    return this.notes !== '';
  }
});/*-- /HELPERS --*/

















