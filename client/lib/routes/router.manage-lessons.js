FlowRouter.route('/manage-lessons', {
  name: 'manage-lessons',
  action: function() {
		SG.rDict.set('viewTitleHeading', 'Manage Lessons');
    BlazeLayout.render('mstr_Layout', {
      main     : 'view_Manage_Lessons',
      modals   : 'mdl_StartingGate_Modals'
    });
  }
});