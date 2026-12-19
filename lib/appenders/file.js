"use strict";

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

var app_base = require('./app_base.js')

exports = module.exports = class file extends app_base {
	constructor() {
		super()
		var t = this, fname = `file.constructor`
		try {
			t.appenders_obj = null
			t.aname = 'file'
			t.previous_message = ``
			return t
		} catch (e) {
			console.log(`${fname} error2: ${e.message}`)
			throw (e)
		}

	}

	handle_messages(messages = []) {
		var t = this, fname = `file.handle_messages`
		try {
			messages.forEach(function (msg_obj) {
				try {
					//t.spec_colors(msg_obj)
				} catch (e) {
					console.log(`${fname} error: ${e.message}`)
					throw (e)
				}
			})
		} catch (e) {
			console.log(`${fname} error: ${e.message}`)
			throw (e)
		}
	}
}