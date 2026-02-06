

Template.tmpl_instructors_dropdown.onCreated(function () {

	// var self = this;

	// // Use self.subscribe with the data context reactively
	// self.autorun(function () {
	// console.log("AUTORUN: 'getInstructorInfo' subscription");
		
	// 	self.subscribe("getInstructorInfo", 'ACTIVE');



	// });		


console.log('onCREATED: tmpl_instructors_dropdown');
});/*-- /onCREATED --*/




Template.tmpl_instructors_dropdown.onRendered(function() {

var template = this;

  template.subscribe("getInstructorInfo", 'ACTIVE', function () {
    // Wait for the data to load using the callback
    Tracker.afterFlush(function () {
      // Use Tracker.afterFlush to wait for the UI to re-render
      // then use highlight.js to highlight a code snippet
		$('.makeChosen').trigger("chosen:updated");
    });
  });	

console.log('onRENDERED: tmpl_instructors_dropdown');	
});


Template.tmpl_instructors_dropdown.helpers({

	loadInstructors: function() {
		return Instructors.find({}, {$sort: {lastName: 1}}).fetch();
	}

});
