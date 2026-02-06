Template.action_Upload_Instr_Schedule.onRendered(function() {


	
	// BUILD UP BS-POPOVER //////////////////////////////////////////////////////////////////////////////////////////
	//    NOTICE: onRENDERED IS GETTING TRIGGERED TWICE? THIS THEN BINDS TWO (2) CLICK EVENTS TO THE UPLOAD BUTTON.
	// 	   THIS DOUBLE RENDER WILL NEED RESOLVING BEFORE POPUP UX IS IMPLEMENTED. 
	//     ALSO, YOU'LL NEED TO CLOSE THE POPUP DYNAMICALLY SOME HOW TOO.
	/////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/*
	$('#btnUploadInstrSchedule').popover({
			html: true
			, template: '<div class="popover popoverUploadInstr" role="tooltip"><div class="arrow"></div><h3 class="popover-title"></h3><div class="popover-content"></div></div>'
			, title: "Upload Instructor's Schedule"
			, content: '<div class="input-group"><input type="file" class="form-control" id="instrFileUpload" size="500" multiple /><span class="input-group-btn"><button id="btnUploadInstr" class="btn btn-primary btn-file"><i class="fa fa-upload"></i>Upload</button></span></div><!-- /input-group -->'
			, placement: 'auto top'
		})
		.on('shown.bs.popover', function() {

			$('#btnUploadInstr').on('click', function() {
		  	console.log("CLICKED: #btnUploadInstr");


			  	// var _file = tmpl.find('#instrFileUpload').files[0];

			  	// !_file ? $('#instrFileUpload').click() : SG.parseData('saveInstrScheduleData', _file, SG.insertData);
	  	
			});

		});
*/



console.log('onRENDERED: action_Upload_Instr_Schedule');
});



Template.action_Upload_Instr_Schedule.events({

	'click #btnUploadInstr': function(e, tmpl) {
	  	console.log("CLICKED: #btnUploadInstr");

	  	Session.set('currDisplayDate', moment( $('#txtLessonDate').val() ).format('MM/DD/YYYY'));

	  	var _file = tmpl.find('#instrFileUpload').files[0];

	  	!_file ? $('#instrFileUpload').click() : SG.parseData(_file, SG.insertInstrData);
	
		$('#instrFileUpload').val('')

	}

});