
// Lesson Board
FlowRouter.route('/lesson-board', {
  name: 'lesson-board',
  action: function() {
    SG.rDict.set('viewTitleHeading', 'Lesson Board – Manage Lessons');
    Session.set('viewName', 'lesson-board');
    BlazeLayout.render('mstr_Layout', {
        main     : 'view_Lesson_Board',
        modals   : 'mdl_StartingGate_Modals'
    });
  }
});







