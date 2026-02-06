

Template.view_Lesson_Board.onRendered(function () {
});/*-- /onRENDERED --*/




Template.view_Lesson_Board.events({
  'click .goToLessonDate': function (e) {
    $('#txtSearchLessons').val('').trigger(
      // Trigger the delete key for EasySearch to clear results
      jQuery.Event("keyup", { keyCode: 8 })
    );

    Session.set('searchResultLessonId', $(e.currentTarget).data('lessonId'));
    Session.set('currDisplayDate', $(e.currentTarget).data('lessonDate'));
  },
  'click .duplicateLesson': function (e) {
    Session.set('duplicateLesson', $(e.currentTarget).data('lessonId'));
  },
});/*-- /EVENTS --*/




Template.view_Lesson_Board.helpers({
});/*-- /HELPERS --*/