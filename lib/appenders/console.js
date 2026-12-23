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
		t.aname = 'console'
		t.name = ``
		t.handle_messages = t.handle_messages.bind(t)
		t.init = t.init.bind(t)
		return t
	}

	init() {
		//do nothing but keep it in case someing comes up
	}

	handle_messages(messages = {}) {
		var t = this, fname = `console.handle_message`
		messages.forEach(function (msg_obj) {
			try {
				t.spec_colors(msg_obj)
				console.log(`jrm debug ${fname} t.name: ${t.name}`)

			} catch (e) {
				console.log(`${fname} error: ${e.message}`)
				throw (e)
			}
		})
	}

	spec_colors(obj) {
		var t = this, fname = `console.spec_colors`
		try {
			if (typeof obj.color === `string`) {
				switch (obj.color.toLowerCase()) {
					case `yellow`: console.log(t.colorize(obj.msg).yellow)
						break
					case `blue`: console.log(t.colorize(obj.msg).blue)
						break
					case `bgred`: console.log(t.colorize(obj.msg).bgRed)
						break
					case `bgcyan`: console.log(t.colorize(obj.msg).bgCyan)
						break
					case `red`: console.log(t.colorize(obj.msg).red)
						break
					case `black`: console.log(t.colorize(obj.msg).black)
						break
					case `green`: console.log(t.colorize(obj.msg).green)
						break
					case `magenta`: console.log(t.colorize(obj.msg).magenta)
						break
					case `cyan`: console.log(t.colorize(obj.msg).cyan)
						break
					case `bgblack`: console.log(t.colorize(obj.msg).bgBlack)
						break
					case `bggreen`: console.log(t.colorize(obj.msg).bgGreen)
						break
					case `bgyellow`: console.log(t.colorize(obj.msg).bgYellow)
						break
					case `bgblue`: console.log(t.colorize(obj.msg).bgBlue)
						break
					case `bgmagenta`: console.log(t.colorize(obj.msg).bgMagenta)
						break
					case `bgcyan`: console.log(t.colorize(obj.msg).bgCyan)
						break
					case `bgwhite`: console.log(t.colorize(obj.msg).bgWhite)
						break
					default:
						throw new Error(`color (${obj.color}) is not defined`)
				}
			} else {
				switch (obj.type.toLowerCase()) {
					case `warn`: console.log(t.colorize(obj.msg).yellow)
						break
					case `debug`: console.log(t.colorize(obj.msg).blue)
						break
					case `error`: console.log(t.colorize(obj.msg).bgRed)
						break
					case `trace`: console.log(t.colorize(obj.msg).bgCyan)
						break
					case `fatal`: console.log(t.colorize(obj.msg).bgRed)
						break
					case `error`: console.log(t.colorize(obj.msg).red)
						break
					case `info`: console.log(t.colorize(obj.msg).green)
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
}