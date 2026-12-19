"use strict";

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

var colors = require('colors')

var app_base = require('./app_base.js')

exports = module.exports = class cons extends app_base {
	constructor() {
		super()
		var t = this
		t.appenders_obj = null
		t.zest = null
		t.aname = 'console'
		t.handle_messages = t.handle_messages.bind(t)
		return t
	}

	handle_messages(messages = {}) {
		var t = this, fname = `console.handle_message`
		messages.forEach(function (msg_obj) {
			try {
				t.spec_colors(msg_obj)
			} catch (e) {
				console.log(`${fname} error: ${e.message}`)
				throw (e)
			}
		})
	}
}