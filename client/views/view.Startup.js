
Template.view_startup.onCreated(function() {


console.log('onCREATED: view_startup');
});

Template.view_startup.onRendered(function(){

  window.scroll(0,1);

  function fadeInDashboardOptions() {
    let _accessDivs = $('#viewStartup').find('div');

    if ( _accessDivs.length === 4 ) { 
      $('.conActionButton:nth(1)').append($('.btnMainButtons:nth(2)'));
      $('.conActionButton:nth(2)').remove();
      _accessDivs = $('#viewStartup').find('div')    
    }

    $('#viewStartup').addClass('numOfViews-' + _accessDivs.length.toString())    

    let _numDivs = (24 / _accessDivs.length) - 1;

    _numDivs = 7; // Decided to lock columns to '7' for now

    $(_accessDivs).addClass('col-sm-' + _numDivs.toString());

    $('#viewStartup').fadeIn();
  }

  function wait() {
    $('.conActionButton').length > 0 ?
      fadeInDashboardOptions() 
    : 
      setTimeout(() => { wait() }, 100);
  };

  wait();

console.log('onRENDERED: view_startup');
});/*-- /onRENDERED --*/

Template.view_startup.events({

});/*-- /EVENTS --*/

Template.view_startup.helpers({

});/*-- /HELPERS --*/
