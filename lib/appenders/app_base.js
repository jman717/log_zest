"use strict";

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2022-12-13
*/

exports = module.exports = class app_base {
	constructor(parent) {
		var t = this
		t.parent = parent
		t.message_obj = null
		t.aname = ''
		t.config = {}
	}

	ping() {
		return;
	}

	messages_obj(obj) {
		var t = this
		t.message_obj = obj
		return t
	}
}

