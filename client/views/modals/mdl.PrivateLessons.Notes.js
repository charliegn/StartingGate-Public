


Template.mdl_PrivateLessons_Notes.onRendered(function() {
	
	$('#btnNotesClose').click(function() {
		myConsole("CLICK: #btnNotesClose", true, 0);
		$('#mdlStartingGate').modal('hide');
		$('#taNotes').val('');

	});

console.log('onRENDERED: mdl_PrivateLessons_Notes');
});


Template.mdl_PrivateLessons_Notes.events({

});/*-- /EVENTS --*/
