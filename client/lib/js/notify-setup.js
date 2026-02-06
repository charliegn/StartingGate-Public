notify = null;

notifySetup = function(title, reason, type) {
  const typeObj = type === 'error' ? {
    icon: 'warning',
    style: 'danger'
  } : {
    icon: 'check',
    style: 'success'
  };

  return $.notify({
    // options
    icon: `fa fa-${typeObj.icon} pull-left`,
    title: title,
    message: reason,
  }, {
    // settings
    type: typeObj.style,
    allow_dismiss: true,
    template: '<div data-notify="container" class="col-xs-22 col-sm-5 alert alert-{0}" role="alert">' +
      '<button type="button" aria-hidden="true" class="close" data-notify="dismiss">×</button>' +
      '<h4 data-notify="title"><span data-notify="icon"></span>{1}</h4> ' +
      '<span data-notify="message">{2}</span>' +
      '<div class="progress" data-notify="progressbar">' +
      '<div class="progress-bar progress-bar-{0}" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="width: 0%;"></div>' +
      '</div>' +
      '<a href="{3}" target="{4}" data-notify="url"></a>' +
      '</div>'
  });
}
