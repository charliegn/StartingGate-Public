



Accounts.onCreateUser(function(options, user) {
/*--IMPORTANT: 
	When Creating new users, remember to uncomment the 'return user' code at the bottom.
--*/



	if (user.username === 'skischool') {
			console.log("CREATING: sg_admin");
			
			user.dashboard = {
				"hasAccess" : true,
			    "access" : {
			        "kiosk" : "crud",
			        "lesson-board" : "crud",
			        "instructors" : "crud",
			        // "manage-lessons" : "crud",
			        "private-lesson-registration" : "crud"
			    }
			}

			user.role = "admin_sys";
	
	}



	if (user.username === 'kiosk') {
			console.log("CREATING: sg_kiosk");
			
			user.dashboard = {
				"hasAccess" : true,
			    "access" : {
			        "kiosk" : "r"
			    }
			}
			
			user.role = "user";
	
	}



	if (user.username === 'instructor') {
			console.log("CREATING: sg_instructor");
			
			user.dashboard = {
				"hasAccess" : true,
			    "access" : {
			        "kiosk" : "r",
			        "instructors" : "ru"
			    }
			}

			user.role = "power_user";
	
	}



 return user;

});









