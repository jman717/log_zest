"use strict";

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2022-12-13
*/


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


exports = module.exports = class app_base {
	constructor() {
		var t = this
		t.appenders_obj = null
		t.zest = null
		t.aname = ''
		t.config = {}
	}

	spec_colors(obj) {
		var t = this, fname = `app_base.spec_colors`
		try {
			if (typeof obj.color === `string`) {
				switch (obj.color.toLowerCase()) {
					case `yellow`: console.log(colorize(obj.msg).yellow)
						break
					case `blue`: console.log(colorize(obj.msg).blue)
						break
					case `bgred`: console.log(colorize(obj.msg).bgRed)
						break
					case `bgcyan`: console.log(colorize(obj.msg).bgCyan)
						break
					case `red`: console.log(colorize(obj.msg).red)
						break
					case `black`: console.log(colorize(obj.msg).black)
						break
					case `green`: console.log(colorize(obj.msg).green)
						break
					case `magenta`: console.log(colorize(obj.msg).magenta)
						break
					case `cyan`: console.log(colorize(obj.msg).cyan)
						break
					case `bgblack`: console.log(colorize(obj.msg).bgBlack)
						break
					case `bggreen`: console.log(colorize(obj.msg).bgGreen)
						break
					case `bgyellow`: console.log(colorize(obj.msg).bgYellow)
						break
					case `bgblue`: console.log(colorize(obj.msg).bgBlue)
						break
					case `bgmagenta`: console.log(colorize(obj.msg).bgMagenta)
						break
					case `bgcyan`: console.log(colorize(obj.msg).bgCyan)
						break
					case `bgwhite`: console.log(colorize(obj.msg).bgWhite)
						break
					default:
						throw new Error(`color (${obj.color}) is not defined`)
				}
			} else {
				switch (obj.type.toLowerCase()) {
					case `warn`: console.log(colorize(obj.msg).yellow)
						break
					case `debug`: console.log(colorize(obj.msg).blue)
						break
					case `error`: console.log(colorize(obj.msg).bgRed)
						break
					case `trace`: console.log(colorize(obj.msg).bgCyan)
						break
					case `fatal`: console.log(colorize(obj.msg).bgRed)
						break
					case `error`: console.log(colorize(obj.msg).red)
						break
					case `info`: console.log(colorize(obj.msg).green)
						break
					default:
						throw new Error(`color type (${obj.type.toLowerCase()}) is not defined`)
				}
			}
		} catch (e) {
			console.log(`${fname} error: ${e.message}`)
			throw (e)
		}
	}

	init() {
		var t = this, fname = `app)base.init`
		try {
			t.promise = new Promise((resolve, reject) => {
				t.resolve = resolve
				t.reject = reject
			})
			return t
		} catch (e) {
			t.zest.log([{ msg: `${e.message}`, type: "error", fname: fname }])
		}
	}

	set_appenders_obj(obj = {}) {
		var t = this
		try {
			t.appenders_obj = obj
			t.zest = t.appenders_obj.get_message_obj()
		} catch (e) {
			t.zest.log([{ msg: `${e.message}`, type: "error", fname: fname }])
		}
	}

	ping() {
		var t = this, fname = `app_base.ping`
		try {
			t.zest.log([{ msg: `${t.aname} ping`, type: "info", fname: fname }])
			return t
		} catch (e) {
			e.message = `${fname} error: ${e.message}`
			t.zest.log([{ msg: `${e.message}`, type: "error", fname: fname }])
			throw (e)
		}
	}
}

