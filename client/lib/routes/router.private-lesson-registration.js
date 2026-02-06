FlowRouter.route('/private-lesson-registration', {
  name: 'private-lesson-registration',
  action: function() {
    SG.rDict.set('viewTitleHeading', 'Private Lesson Registration');
    Session.set('viewName', 'private-lesson-registration');
    BlazeLayout.render('mstr_Layout', {
        main     : 'view_Private_Lesson_Registration',
        modals   : 'mdl_StartingGate_Modals'
    });
  }
});