
Template.ctrl_Nav_Panel.events({
	'click #btnLogout': function(){

    var _contentWrap = $('#content-wrap');

		Meteor.logout();
		SG.toggleSidebar(_contentWrap);        
		_contentWrap.animate({'left': 0}).removeClass('navOpen');

	}
});
