Meteor.startup(function(){

    // Create new Users
    if (!Meteor.users.find().count() ) {
        Accounts.createUser({
            username: "skischool"
            , email: "skischool@buckhill.com"
            , password: "Buck.2015!"
        });
        Accounts.createUser({
            username: "instructor"
            , email: "instructor@buckhill.com"
            , password: "Teach.123!"
        });
        Accounts.createUser({
            username: "kiosk"
            , email: "kiosk@buckhill.com"
            , password: "Lessons.321!"
        });
    }
 


});/*--/startup--*/









