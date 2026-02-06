PrivateLessons	= new Meteor.Collection('private_lessons');
Instructors 		= new Meteor.Collection('instructors');
LessonTimeSlots = new Meteor.Collection('lesson_time_slots');


PrivateLessonIndex = new EasySearch.Index({
  collection: PrivateLessons,
  fields: ['student.fullName'], 
  engine: new EasySearch.MongoDB(),
  defaultSearchOptions: { limit: 25 },
});
