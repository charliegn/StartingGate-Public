
var Starting_Gate_Data_Models = {

  Private_Lesson_Data_Model : { 
    "_id" : "omhwYXGWM55BvDAA6",
    "student" : {
      "fullName" : "John Appleseed",  /*- MAPS: 'last_name' -*/
      "firstName": "John",            /*-- || null --*/
      "lastName" : "Appleseed",       /*-- || null --*/
      "dob"      : "2004-11-19"       /*- MAPS: 'birth_date' -*/
    },
    "parent": {
      "fullName" : "Jane Appleseed",  /*-- || null --*/
      "firstName": "Jane",            /*-- || null --*/
      "lastName" : "Appleseed"        /*-- || null --*/
    },
    "phoneNumber"     : "9528765309",                   /*- MAPS: 'Textbox25' -*/
    "specialNeeds"    : "student has dairy alleriges",  /*- MAPS: 'Text_7' -*/
    "additionalPeople": [
      {
        "fullName" : "Bobby Johnson",  /*-- || null --*/
        "firstName": "Bobby",          /*-- || null --*/
        "lastName" : "Johnson",        /*-- || null --*/
        "age"      : 10
      }
    ],
    "discipline"   : "ski",         /*-- || null --*/
    "lessonDate"   : "2015-07-31",  /*- MAPS: 'start_time' .split(' ')[0] -*/
    "lessonType"   : "SKI REQ P",   /*- MAPS: 'Resource1' -*/
    "abilityLevel" : "3",           /*- MAPS: 'Check_bx6' -*/
    "reqInstructor": "Tom Schultz (test)",  /*-- || null --*/
    "startTime"    : "14:30",       /*- MAPS: 'start_time' .split(' ')[1] -*/
    "duration"     : "1.0",         /*-- || null --*/
    "notes"        : 'some note that was added is saved here.',  /*- MAPS: 'descrip' -*/
  },/*-- /Private_Lesson_Data_Model --*/




  CSV_Raw_Data_Result : {

    data:  [
      {
        "start_time": "02/22/15 9:00",
        "resource1": "BB",
        "textbox21": 4,
        "textbox22": 1,
        "last_name": "TRENTON EVES",
        "textbox25": "(651) 808-8053",
        "check_bx13": "",
        "birth_date": "11/24/02",
        "descrip": "Boarder 3-hr 3 time",
        "text_8": 0,
        "text_7": 0,
        "check_bx6": "1+"
      },
      {
        "start_time": "02/22/15 9:00",
        "resource1": "BB",
        "textbox21": 4,
        "textbox22": 2,
        "last_name": "GRACE FISCHER",
        "textbox25": "(612) 961-5230",
        "check_bx13": "Rental Paid",
        "birth_date": "12/13/06",
        "descrip": "Boarder 3-hr 3 time",
        "text_8": 0,
        "text_7": 0,
        "check_bx6": "1+"
      }
    ]

  }, /*-- /CSV_Raw_Data_Result --*/


/*
  +=======================================+
  |FIELD NAME | PURPOSE OF FIELD          |
  |===========+===========================|
  |Start Time | Start Time                |
  |-----------+---------------------------|
  |Resource1  | Lesson time.  Only add    |
  |           |   - 'SKI REQ P'           |
  |           |   - 'SKI P'               |
  |           |   - 'SB REQ P'            |
  |           |   - 'SB P'                | 
  |           |   - 'PVT-RACE'            |
  |           |   - 'PVT-RACE-2'          |
  |-----------+---------------------------|
  |Last_name  | First & Last Name         |
  |-----------+---------------------------|
  |Textbox25  | Phone number              |
  |-----------+---------------------------|
  |Birth_date | DOB                       |
  |-----------+---------------------------|
  |Text_7     | Special Needs             |
  |-----------+---------------------------|
  |Check_bx6  | Ability Level             |
  |-----------+---------------------------|
  |           | Parents Name              |
  +---------------------------------------+
*/



  Instructors_Data_Modal : {
    "employeeId"  : null, // '0639240'
    "status"      : null, // 'ACTIVE', 'INACTIVE'
    "startDate"   : null, // UTC(8)
    "fullName"    : null, // 'Johnny Appleseed'
    "firstName"   : null, // 'Johnny'
    "lastName"    : null, // 'Appleseed'
    "discipline"  : null, // 'SKI', 'SB', 'D'
    "schedule" : {
      '02/22/15': '09:30',
      '02/23/15': '08:00',
    },
   }

}/*-- /Starting_Gate_Data_Models --*/