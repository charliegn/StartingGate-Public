// Startup 
FlowRouter.route("/", {
  name: "startup",
  action: function() {
	  SG.rDict.set('titleAction', 'action_Login');
	  SG.rDict.set('viewTitleHeading', 'Starting Gate – Dashboard');
	  Session.set('viewName', FlowRouter.getRouteName());
	  BlazeLayout.render('mstr_Layout', {
  	  main: 'view_startup',
    	modals: 'mdl_StartingGate_Modals',
	  });
  }
});