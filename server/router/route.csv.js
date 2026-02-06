
Picker.route('/download/instructor-schedule/:lessonDate/:userId', function(params, request, response, next) {

  const validUserId = !!Meteor.users.findOne({_id: params.userId});

  if (validUserId) {

    const _filename = `${moment(params.lessonDate, 'MM-DD-YYYY').format('YYYY-MM-DD')}_Instructors_Schedule.csv`;
    const _headers = {
      'Content-type': 'text/csv',
      'Content-Disposition': "attachment; filename=" + _filename
    };
    const _csvInstructorSchedule = Meteor.call('/app/instructors/getCurrentScheduleCSV', params.lessonDate.replace(/-/g, '/'), params.userId, 'comma');

    myConsole("FILE CSV:", _csvInstructorSchedule, 0);

    response.writeHead(200, _headers);
    response.end(_csvInstructorSchedule);

  } else {

   /*-- NO PKG Assembled -- */
    response.writeHead(303, { Location: '/' } );
    response.end("");    

  }

});
