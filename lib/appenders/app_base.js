"use strict";

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2022-12-13
*/

exports = module.exports = class app_base {
	constructor(appenders_obj) {
		var t = this
		t.appenders_obj = appenders_obj
		t.aname = ''
		t.config = {}
	}

	ping() {
		return;
	}
}

