// Login 
FlowRouter.route('/login', {
  name: 'login',
  action: function() {
    BlazeLayout.render('mstr_Layout', {
      main     : 'view_Login',
      modals   : 'mdl_StartingGate_Modals'
    });
  }
});