FlowRouter.route('/kiosk', {
  name: 'kiosk',
  action: function() {
	  SG.rDict.set('viewTitleHeading', 'Lesson Board');
	  Session.set('viewName', 'kiosk');
    BlazeLayout.render('mstr_Layout', {
      main: 'view_Kiosk',
      modals: 'mdl_StartingGate_Modals',
    });
  }
});









