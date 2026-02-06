// /*--START Flow Router Trigger functions--*/


function allRouteEntry(context){
  SG.rDict.set('viewTitleHeading', 'Welcome to Starting Gate');
  SG.rDict.set('titleAction', 'template-destroy');
}

function mustBeLoggedIn(context) {
  Tracker.autorun(function() {
    !Meteor.loggingIn() && !Meteor.userId() ? FlowRouter.go("login") : FlowRouter.go(context.path);
  });
}

FlowRouter.triggers.enter([allRouteEntry]);
FlowRouter.triggers.enter([mustBeLoggedIn], { except: ['login', 'sign-out'] });



