

myConsole = function(msg, value, jsonString) {

		if (jsonString){

	    console.log('=========================================================');
	    console.log('   ');
	    console.log('   ');
	    console.log(msg.toString() + " = ", JSON.stringify(value, null, 2) );
	    console.log('   ');
	    console.log('   ');
	    console.log('=========================================================');

		} else {
    		console.log(msg.toString() + " = ", value );
	  }

};