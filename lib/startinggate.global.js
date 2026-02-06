

  	
	/*** CREATE A REACTIVE DICTIONARY ***/
SG.rDict = new ReactiveDict();


/*** EXTEND STARTINGGATE'S GLOBAL NAMESPACE VARIABLE ***/
_.extend(SG, {

	capitalize : function(string) { 
		return string.charAt(0).toUpperCase() + string.slice(1); 			
	}

  , sortAlphaAssending : function(_arr) {

		_arr.sort(function(a, b) {
			if (a.name > b.name) return 1;
			if (a.name > b.name) return 1;
			if (b.name < a.name) return -1;
			return 0
		});

		return _arr;
	}

  , replaceHyphens : function(str) {

		return $.html( str.replace(/-/g, '&#8209;') );
	}

  , toggleSidebar : function(wrapperElem) {

	    if ( wrapperElem.hasClass('navOpen') ){
	        wrapperElem.animate({'left': 0}).removeClass('navOpen');
	    } else {
	        wrapperElem.animate({'left': 250}).addClass('navOpen');
	    }

	}

  , closeWindow : function(){
		// IF the window was opened from a calling app then close window 
		// ELSE close any and all modals and trigger a browser refresh to the home page so all sessions are cleared.
		window.opener ? window.close() : $('.modal').modal('hide'), window.location.pathname = '/';
	}

  , keyboard : {
	  	enter : function(elem) {
	      $(window).keypress(function (e) {
	          if (e.which == 13) {/*Enter key pressed*/
	              $(elem).click();/*Trigger search button click event*/
	          }
	      });
	  	}
	  
	  , esc : function(elem) {
	      $(window).keypress(function (e) {
	          if (e.which == 27) {/*Esc key pressed*/
	              $(elem).click();/*Trigger search button click event*/
	          }
	      });                    
	  	}
	}


	, baseDatePickerConfig: {
			icons: {
			            time: 'fa fa-clock-o'
			            , date: 'fa fa-calendar'
			            , up: 'fa fa-arrow-up'
			            , down: 'fa fa-arrow-down'
			            , previous: 'fa fa-arrow-left'
			            , next: 'fa fa-arrow-right'
			            , today: 'fa fa-crosshairs fa-lg'
			            , clear: 'fa fa-trash-o'
			        }		
		}

  , lessonClock : {

  		offset 	: 0
  	  , timeout : 1
  	  , hideSec : true
  	  , enabled : true
  	  , scrollDelaySet: false
  	  , autoScrollerTimeout : null

    }


  , setHasNotStartStatus: function(_thisLessonID) {

  		myConsole("HAS NOT STARTED:", _thisLessonID, 0);

		Meteor.call('/app/privatelesson/updateStatus', _thisLessonID, 'HASNOTSTARTED', function(err, res) {
			if ( !err ) {
				console.log('Lesson Status Updated');
			}
		});

  	}


});/*-- /extend.SG --*/




























