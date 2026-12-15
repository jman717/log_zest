"use strict";

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2022-12-13
*/

exports = module.exports = class app_base {
	constructor() {
		var t = this
		t.appenders_obj = null
		t.messages_obj = null
		// t.set_appenders_obj = t.set_appenders_obj.get_message_obj()	jrm debug
		t.aname = ''
		t.config = {}
	}

	set_appenders_obj(obj) {
		var t = this
		try {
			t.appenders_obj = obj
			t.messages_obj = t.appenders_obj.get_message_obj()
		} catch (e) {
			console.log(`jrm debug 225.1 error: ${e.message}`)
		}
	}

	ping() {
		var t = this
		try {
			console.log(`jrm debug 222.00`)
			t.messages_obj.log([{ msg: `app_base ping`, type: `info` }])
			console.log(`jrm debug 222.01`)
			return t
		} catch (e) {
			console.log(`jrm debug 222.1 error: ${e.message}`)
		}
	}
}

