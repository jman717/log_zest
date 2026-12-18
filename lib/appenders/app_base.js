"use strict";

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2022-12-13
*/

exports = module.exports = class app_base {
	constructor() {
		var t = this
		t.appenders_obj = null
		t.zest = null
		// t.set_appenders_obj = t.set_appenders_obj.get_message_obj()	jrm debug
		t.aname = ''
		t.config = {}
	}

	init() {
		var t = this, fname = `app)base.init`
		try {
			console.log(`jrm debug 333.01`)
			t.promise = new Promise((resolve, reject) => {
				t.resolve = resolve
				t.reject = reject
			})
			return t
		} catch (e) {
			//z.log({ msg: `${fname} error: (${e.message})`.error, type: 'error' })   jrm debug work here
			// e.message = `QueueObj app.js constructor error: ${e.message}`.error
			console.log(e.message)
		}
	}

	set_appenders_obj(obj) {
		var t = this
		try {
			t.appenders_obj = obj
			t.zest = t.appenders_obj.get_message_obj()
		} catch (e) {
			console.log(e.message)
		}
	}

	ping() {
		var t = this
		try {
			t.zest.log([{ msg: `app_base ping ${t.aname}`, type: "info", color: `bgMagenta` }])
			return t
		} catch (e) {
			console.log(e.message)
		}
	}
}

