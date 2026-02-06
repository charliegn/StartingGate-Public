/*--START Flow Router functions for Global Configs & Routes--*/

var loadGA = function (page) {
//     if (window.ga) {
//         window.ga('send', 'pageview', window.location.pathname);
//     } else {
//         setTimeout(function () {
//             window.ga && window.ga('send', 'pageview', window.location.pathname);
//         }, 300);
//     }
};

FlowRouter.notFound = {
  action: function() {
    BlazeLayout.render('mstr_Layout', {
      main     : 'view_Utility_Not_Found',
      modals   : 'template-destroy',
    });
  }
}