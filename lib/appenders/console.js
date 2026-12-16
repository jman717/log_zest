"use strict";

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

//var colorize = require('colorize')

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

// var s
// const originalLog = console.log

// const originalLog_error = console.error
// const z_log = function (...args) {
// 	var cconsole = colorize.console;
// 	cconsole.log('#underline[A world of #red[#bold[you really]]]!')
// 	var myStr = colorize.ansify('This word is #green[green].')
// 	// Source - https://stackoverflow.com/q/74774581
// 	// Posted by stackers, modified by community. See post 'Timeline' for change history
// 	// Retrieved 2026-12-13, License - CC BY-SA 4.0
// 	console.log(`jrm debug 7676.01 ${z_log.log(`goober doober 4`)}`)

// 	console.log('\x1b[32m', { a: 1, b: 2, c: 3 }, '\x1b[0m');


// 	console.log(`jrm debug 555 ${myStr}`)
// 	//console.log(args)
// 	//colorize(args).red
// 	s = JSON.stringify(args)
// 	console.log(`jrm debug 6767 ${colorize(JSON.stringify(args)).red}`)
// 	console.log(colorize(args[0]).green);
// 	console.log("%cjrm debug 8888", "color:#FF0000;font-weight:bold;")
// 	// Source - https://stackoverflow.com/q/9332979
// 	// Posted by Blacksad, modified by community. See post 'Timeline' for change history
// 	// Retrieved 2026-12-13, License - CC BY-SA 3.0

// 	console.log("%chello world", '#FF0000')
// 	console.log("%cLog Message", "color: orange")



// 	originalLog.apply(console, colorize(s).red)
// 	// Example: send logs to a server
// 	//fetch('/log', { method: 'POST', body: JSON.stringify(args) });
// 	//   originalLog.apply(console, args); // optional: still log to console
// }
// z_log.error = function (...args) {
// 	//console.log(args)
// 	originalLog_error.apply(console, args)
// 	// Example: send logs to a server
// 	//fetch('/log', { method: 'POST', body: JSON.stringify(args) });
// 	//   originalLog.apply(console, args); // optional: still log to console
// }

var app_base = require('./app_base.js')

exports = module.exports = class cons extends app_base {
	constructor() {
		super()
		var t = this
		t.appenders_obj = null
		t.messages_obj = null
		t.aname = 'console'
		t.handle_messages = t.handle_messages.bind(t)
		//z_log(`jrm debug 3333`)
		// console.log(`jrm debug 9999 ${JSON stringify()}`)
		// const originalConsoleLog = console.log;
		// console.log = function (...args) {
		// 	originalConsoleLog.apply(console, args); // optional: still log to console
		// }

		// Source - https://stackoverflow.com/a/25867340
		// Posted by Idham Perdameian, modified by community. See post 'Timeline' for change history
		// Retrieved 2026-12-12, License - CC BY-SA 3.0
		return t
	}

	spec_colors(obj) {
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
						throw new Error (`color (${obj.color}) is not defined`)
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
					case `info`: console.log(colorize(obj.msg).info)
						break
					default:
						throw new Error (`color type (${obj.type.toLowerCase()}) is not defined`)
				}
			}
		} catch (e) {
			e.message = "log_zest app.js spec_colors error: " + e.message
			console.log(e.message)
			throw (e)
		}
	}

	handle_messages(messages) {
		var t = this
		messages.forEach(function (msg_obj) {
			try {
				t.spec_colors(msg_obj)
			} catch (e) {
				e.message = "log_zest app.js set_appenders error: " + e.message
				console.log(e.message)
				throw (e)
			}
		})
	}
}