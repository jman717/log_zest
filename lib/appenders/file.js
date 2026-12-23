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
			console.log(`${fname} jrm debug .00`)
			t.zest.log([{ msg: `super goober`, type: "info", color: `bgMagenta`, fname: fname }])
		} catch (e) {
			t.zest.log([{ msg: `${e.message}`, type: "error", fname: fname }])
			throw (e)
		}
	}

	handle_messages(messages = []) {
		var t = this, fname = `file.handle_messages`, s
		try {
			messages.forEach((msg_obj) => {
				console.log(`${fname} jrm debug msg_obj.msg !!!${msg_obj.msg}!!!`)
				t.messages_cache.push(msg_obj.msg)
			})
			console.log(`${fname} jrm debug count ${t.messages_cache.length}`)
			t.process_cache()
		} catch (e) {
			console.log(`${fname} error: ${e.message}`)   //keep this to console so we don't get in an endless loop
			//throw (e)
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
						console.log(`${fname} jrm debug 2424 str: ${str}`)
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

	// handle_messages(messages = []) {
	// 	var t = this, fname = `file.handle_messages`, s
	// 	try {
	// 		messages.forEach(function (msg_obj) {
	// 			try {
	// 				//t.spec_colors(msg_obj)
	// 				console.log(`jrm debug ${fname} ${t.name} ${JSON.stringify(t.include)}`)
	// 				t.file_stream = new rollers.RollingFileStream(t.name);    //jrm debug

	// 				//t.file_stream.write(t.spec_colors(msg_obj) + "\n");
	// 				s = `${msg_obj.msg} \n`
	// 				t.file_stream.write(s);
	// 				t.file_stream.end();

	// 			} catch (e) {
	// 				console.log(`${fname} error: ${e.message}`)
	// 				throw (e)
	// 			}
	// 		})
	// 	} catch (e) {
	// 		console.log(`${fname} error: ${e.message}`)
	// 		throw (e)
	// 	}
	// }

	// spec_colors(obj) {
	// 	var t = this, fname = `console.spec_colors`
	// 	try {
	// 		if (typeof obj.color === `string`) {
	// 			switch (obj.color.toLowerCase()) {
	// 				case `yellow`: return t.colorize(obj.msg).yellow
	// 				case `blue`: return t.colorize(obj.msg).blue
	// 				case `bgred`: return t.colorize(obj.msg).bgRed
	// 				case `bgcyan`: return t.colorize(obj.msg).bgCyan
	// 				case `red`: return t.colorize(obj.msg).red
	// 				case `black`: return t.colorize(obj.msg).black
	// 				case `green`: return t.colorize(obj.msg).green
	// 				case `magenta`: return t.colorize(obj.msg).magenta
	// 				case `cyan`: return t.colorize(obj.msg).cyan
	// 				case `bgblack`: return t.colorize(obj.msg).bgBlack
	// 				case `bggreen`: return t.colorize(obj.msg).bgGreen
	// 				case `bgyellow`: return t.colorize(obj.msg).bgYellow
	// 				case `bgblue`: return t.colorize(obj.msg).bgBlue
	// 				case `bgmagenta`: return t.colorize(obj.msg).bgMagenta
	// 				case `bgcyan`: return t.colorize(obj.msg).bgCyan
	// 				case `bgwhite`: return t.colorize(obj.msg).bgWhite
	// 				default:
	// 					throw new Error(`color (${obj.color}) is not defined`)
	// 			}
	// 		} else {
	// 			switch (obj.type.toLowerCase()) {
	// 				case `warn`: return t.colorize(obj.msg).yellow
	// 				case `debug`: return t.colorize(obj.msg).blue
	// 				case `error`: return t.colorize(obj.msg).bgRed
	// 				case `trace`: return t.colorize(obj.msg).bgCyan
	// 				case `fatal`: return t.colorize(obj.msg).bgRed
	// 				case `error`: return t.colorize(obj.msg).red
	// 				case `info`: return t.colorize(obj.msg).green

	// 				default:
	// 					throw new Error(`color type(${ obj.type.toLowerCase() }) is not defined`)
	// 			}
	// 		}
	// 	} catch (e) {
	// 		console.log(`${ fname } error: ${ e.message } `)
	// 		throw (e)
	// 	}
	// }
}