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
		t.aname = ''
		t.config = {}
		t.ping = t.ping.bind(t)
		t.init = t.init.bind(t)
		t.set_appenders_obj = t.set_appenders_obj.bind(t)
		t.colorize = (...args) => ({
			black: `\x1b[30m${args.join(" ")}\x1b[0m`,
			red: `\x1b[31m${args.join(" ")}\x1b[0m`,
			green: `\x1b[32m${args.join(" ")}\x1b[0m`,
			yellow: `\x1b[33m${args.join(" ")}\x1b[0m`,
			blue: `\x1b[34m${args.join(" ")}\x1b[0m`,
			magenta: `\x1b[35m${args.join(" ")}\x1b[0m`,
			cyan: `\x1b[36m${args.join(" ")}\x1b[0m`,
			white: `\x1b[37m${args.join(" ")}\x1b[0m`,
			bgBlack: `\x1b[40m${args.join(" ")}\x1b[0m`,
			bgRed: `\x1b[41m${args.join(" ")}\x1b[0m`,
			bgGreen: `\x1b[42m${args.join(" ")}\x1b[0m`,
			bgYellow: `\x1b[43m${args.join(" ")}\x1b[0m`,
			bgBlue: `\x1b[44m${args.join(" ")}\x1b[0m`,
			bgMagenta: `\x1b[45m${args.join(" ")}\x1b[0m`,
			bgCyan: `\x1b[46m${args.join(" ")}\x1b[0m`,
			bgWhite: `\x1b[47m${args.join(" ")}\x1b[0m`
		})
	}

	init() {
		var t = this, fname = `app)base.init`
		try {
			// t.promise = new Promise((resolve, reject) => {   jrm debug
			// 	t.resolve = resolve
			// 	t.reject = reject
			// })
			// return t
		} catch (e) {
			t.zest.log([{ msg: `${e.message}`, type: "error", fname: fname }])
		}
	}

	set_appenders_obj(obj = {}) {
		var t = this
		try {
			t.appenders_obj = obj
			t.zest = t.appenders_obj.get_message_obj()
			t.init()
		} catch (e) {
			t.zest.log([{ msg: `${e.message}`, type: "error", fname: fname }])
		}
	}

	ping() {
		var t = this, fname = `app_base.ping`
		try {
			t.zest.log([{ msg: `${t.aname} ping`, type: "info", color: `bgMagenta`, fname: fname }])
			//return t
		} catch (e) {
			e.message = `${fname} error: ${e.message}`
			t.zest.log([{ msg: `${e.message}`, type: "error", fname: fname }])
			//throw (e)
		}
	}
}

