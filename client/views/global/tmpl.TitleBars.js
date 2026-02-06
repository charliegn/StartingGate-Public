


Template.ctrl_Title_Bar.onRendered(function() {});/*-- /onRENDERED --*/




Template.ctrl_Title_Bar.events({
  'click #imgLogoMain' : function(e) {
    if ( window.location.pathname !== '/' ) {
      var _contentWrap = $('#content-wrap');

      SG.toggleSidebar(_contentWrap);

      $('#ctrlNavPanel').find('a').click(function() {
          _contentWrap.animate({'left': 0}).removeClass('navOpen');
      });
    }
  },
  'click #btnRefreshPage' : function(e) {
    window.location.reload();
  },
});




Template.ctrl_Title_Bar.helpers({
  currentView: function () {
    return SG.rDict.get('viewName');
  },
  viewTitle : function() {
    return SG.rDict.get('viewTitleHeading');
  },
  titlebarActionButton: function () {
    return SG.rDict.get('titleAction');
  },
  lessonClock: function () {
    return Session.get('LessonClock');
  },
  viewNeedsRefreshing: function() {
    const currTime = Session.get('LessonClock'); /*-- Added so this check is preformed every minute --*/
    const notKioskView = Session.get('viewName') !== 'kiosk' && Meteor.user() && (Meteor.user().role === 'admin_sys' || Meteor.user().role === 'power_user');
    return notKioskView && Session.get('currDisplayDate') !== moment().format('MM/DD/YYYY');
  },  
});







