"use strict";

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

var app_base = require('./app_base.js')

var rollers = require('streamroller');

exports = module.exports = class file extends app_base {
	constructor() {
		super()
		var t = this, fname = `file.constructor`
		try {
			t.aname = 'file'
			t.previous_message = ``
			t.name = ``
			t.include = []
			t.messages_cache = []
			t.file_stream = null
			t.include_types = []
			t.handle_messages = t.handle_messages.bind(t)
			t.init = t.init.bind(t)
			t.process_cache = t.process_cache.bind(t)
			return t
		} catch (e) {
			t.zest.log([{ msg: `${e.message}`, type: "error", fname: fname }])
			throw (e)
		}
	}

	init() {
		var t = this, fname = `file.init`, s
		try {
			//t.zest.log([{ msg: `super goober`, type: "info", color: `bgMagenta`, fname: fname }])
		} catch (e) {
			t.zest.log([{ msg: `${e.message}`, type: "error", fname: fname }])
			throw (e)
		}
	}

	handle_messages(msg_obj = {}) {
		var t = this, fname = `file.handle_messages`, ok_to_log = false
		try {
			t.include_types.forEach((inct) => {
				if (inct.toLowerCase() == 'all')
					ok_to_log = true
				if (inct.toLowerCase() == msg_obj.type.toLowerCase())
					ok_to_log = true
			})
			if (ok_to_log) {
				t.messages_cache.push(msg_obj.msg)
				t.process_cache()
			}
		} catch (e) {
			console.log(`${fname} error: ${e.message}`)   //keep this to console so we don't get in an endless loop
		}
	}

	async process_cache() {
		var t = this, fname = `file.process_cache`, str, str_cache
		try {
			str_cache = await new Promise((resolve, reject) => {
				setTimeout(() => {
					try {
						if (t.appenders_array === null)
							t.appenders_array = t.appenders_obj.get_appenders_array()
						str = t.messages_cache.shift()
						if (typeof str != `string`)
							throw new Error(`str is undefined`)
						t.file_stream = new rollers.RollingFileStream(t.name)
						t.file_stream.write(`${str} \n`)
						t.file_stream.end()
						resolve("process cache successful!")
					} catch (e) {
						reject(e.message)
					}
				}, 50)
			})
		} catch (e) {
			console.log(`${fname} error: ${e.message}`)   //keep this to console so we don't get in an endless loop
			//throw (e)
		}
	}
}