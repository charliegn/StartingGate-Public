


Template.mdl_LessonBoard_AdtlInfo.onCreated(function () {


// console.log('onCREATED: mdl_LessonBoard_AdtlInfo');
});/*-- /onCREATED --*/




Template.mdl_LessonBoard_AdtlInfo.onRendered(function() {
	

// console.log('onRENDERED: mdl_LessonBoard_AdtlInfo');
});


Template.mdl_LessonBoard_AdtlInfo.events({});





Template.mdl_LessonBoard_AdtlInfo.helpers({
	currLessonId: function() {
		return PrivateLessons.findOne({_id: Session.get('showLessonInfo')});
	}
});
















