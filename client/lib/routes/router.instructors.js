FlowRouter.route('/instructors', {
  name: 'instructors',
  action: function() {
	SG.rDict.set('viewTitleHeading', 'Instructors - Schedule Board');
	Session.set('viewName', 'instructors');
    BlazeLayout.render('mstr_Layout', {
      main: 'view_Lesson_Board',
      modals: 'mdl_StartingGate_Modals',
    });
  }
});

FlowRouter.route('/instructors-manage', {
  name: 'instructors-manage',
  action: function() {
	SG.rDict.set('viewTitleHeading', 'Instructors – Manage');
	Session.set('viewName', 'instructors-manage');
    BlazeLayout.render('mstr_Layout', {
      main: 'view_Instructors',
      modals: 'mdl_StartingGate_Modals',
    });
  }
});