"use strict";

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

var colors = require('colors')

const colorize = (...args) => ({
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

var app_base = require('./app_base.js')

exports = module.exports = class cons extends app_base{
	constructor() {
		super()
		var t = this
		t.appenders_obj = null
		t.aname = 'consolejs'
		return t
	}	

	handle_messages() {
		console.log(`jrm debug 333`)
		var t = this, m = t.appenders_obj.messages_obj
        m.add(`jrm debug 3`)

		m.get().forEach(function (msg) {
			try {
				console.log(`jrm debug 200 ${colorize(msg).green}`)
			} catch (e) {
				e.message = "log_zest app.js set_appenders error: " + e.message
				console.log(e.message)
				throw (e)
			}
		})

	}
}