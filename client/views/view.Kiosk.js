
Session.set('currDisplayDate', moment().format('MM/DD/YYYY'));

Scroller = { 

	pause: 10000

  , firstRun: true

  , running: Session.get('enableScroller') 

  , enable: function(bool) {
		Session.set('enableScroller', bool);
	}

  , timeout: null

  , scrollerNeeded: function() {
		console.log('RUNNING: scrollerNeeded()');

			if ( Scroller.running || Scroller.firstRun) {
				
				Scroller.firstRun = false;

				Scroller.timeout = setTimeout(function() {
					clearTimeout(Scroller.timeout);

					var _totalLessonSlotHeight = 0
					  , _conPrivLessonHeight = $('#conPrivateTimes').height()
					;

					$('.timeSlot').each(function() {
						_totalLessonSlotHeight += $(this).height();
					});

					if ( _totalLessonSlotHeight > _conPrivLessonHeight ) {
						console.log('Scroller Needed.');
						Scroller.running = true;
						Scroller.scrollLessons()
					} else {
						console.log('Scroller NOT Needed.');
						Scroller.running = false
					}
					
					Scroller.enable(Scroller.running);

					if ( Scroller.running ) {
						Scroller.scrollerNeeded();
					}

				}, Scroller.pause);
			}

	}

  , scrollLessons: function(action) {

		var _topSlot = $('.timeSlot.kiosk').first(),
		    _whenDone = function() {
		        _topSlot.insertAfter(_topSlot.siblings().last());
		    }
		;

		_topSlot.slideUp(500, _whenDone).fadeIn(500);

	}

  , resetAll: function() {

  		myConsole("Scroller.resetAll", true, 0);

		clearTimeout(Scroller.timeout);
		Scroller.running = false;
		Scroller.enable(false);
		Scroller.firstRun = true;

		// myConsole('Scroller.timeout', Scroller.timeout, 0)
		// myConsole('Scroller.running', Scroller.running, 0)		
		// myConsole('Scroller.firstRun', Scroller.firstRun, 0)

    }

}

Template.view_Kiosk.onCreated(function () {

	var _self = this;

	Scroller.resetAll();

	// Use _self.subscribe with the data context reactively
	_self.autorun(function () {
		_self.subscribe("getLessonBoardData", Session.get('currDisplayDate'));
	});		


console.log("onCREATED: view_Kiosk");
});/*-- /onCREATED --*/

 
Template.view_Kiosk.onDestroyed(function () {

	Scroller.resetAll();

console.log("onDESTROYED: view_Kiosk");
});/*-- /onDESTROYED --*/

 
Template.view_Kiosk.onRendered(function() {

	var _self = this;

	_self.autorun(function() {
		$('#txtLessonDate').val(moment(Session.get('currDisplayDate'), 'MM/DD/YYYY').format('dddd, LL'));
	});

	_self.autorun(function() {
		// Check for new calendar date, IF it's a new date, update 'currDisplayDate' Session Variable.
	
		// First let's toss in the LessonClock session variable so this autorun fire ever minute. ;)
		const currTime = Session.get('LessonClock');
		if (Session.get('currDisplayDate') !== moment().format('MM/DD/YYYY')) {
			Session.set('currDisplayDate', moment().format('MM/DD/YYYY'));
		}

	});


	// AUTO-SCROLLING Lesson Board functionality
	_self.autorun(function() {

		if ( !Scroller.firstRun && Session.get('remainingStartTimes') > 0 ) { 
			Scroller.scrollerNeeded();
		};

	});/*-- /_self.autorun --*/


	// First-run scroller for Lesson Board and wait a few seconds for the DOM to finish rendering.
	var _wait = setTimeout(function() {
		clearTimeout(_wait);
		Scroller.scrollerNeeded();
	}, Scroller.pause)

console.log('onRENDERED: view_Kiosk');
});/*-- /onRENDERED --*/




Template.view_Kiosk.events({


});/*-- /EVENTS --*/






Template.view_Kiosk.helpers({


});/*-- /HELPERS --*/



















