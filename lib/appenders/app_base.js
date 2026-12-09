"use strict";

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2022-12-13
*/

exports = module.exports = class app_base {
	constructor(parent) {
		var t = this
		t.parent = parent
		t.aname = ''
		t.config = {}
	}

	ping() {
		console.log(`jrm debug 100 ping`)
		return;
	}

}

