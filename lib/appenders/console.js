"use strict";

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

var colorize = require('colorize')

// var colors = require('colors')

// const colorize = (...args) => ({
// 	black: `\x1b[30m${args.join(" ")}\x1b[0m`,
// 	red: `\x1b[31m${args.join(" ")}\x1b[0m`,
// 	green: `\x1b[32m${args.join(" ")}\x1b[0m`,
// 	yellow: `\x1b[33m${args.join(" ")}\x1b[0m`,
// 	blue: `\x1b[34m${args.join(" ")}\x1b[0m`,
// 	magenta: `\x1b[35m${args.join(" ")}\x1b[0m`,
// 	cyan: `\x1b[36m${args.join(" ")}\x1b[0m`,
// 	white: `\x1b[37m${args.join(" ")}\x1b[0m`,
// 	bgBlack: `\x1b[40m${args.join(" ")}\x1b[0m`,
// 	bgRed: `\x1b[41m${args.join(" ")}\x1b[0m`,
// 	bgGreen: `\x1b[42m${args.join(" ")}\x1b[0m`,
// 	bgYellow: `\x1b[43m${args.join(" ")}\x1b[0m`,
// 	bgBlue: `\x1b[44m${args.join(" ")}\x1b[0m`,
// 	bgMagenta: `\x1b[45m${args.join(" ")}\x1b[0m`,
// 	bgCyan: `\x1b[46m${args.join(" ")}\x1b[0m`,
// 	bgWhite: `\x1b[47m${args.join(" ")}\x1b[0m`
// })

// z_log.error = function () {
// 	var args = Array.prototype.slice.call(arguments);
// 	//console.log(colorize(msg_obj.msg).red)

// 	//console.log(`jrm debug args ${typeof args}`)

// 	console.error.apply(console, `jrm debug 2232`);
// }
// var z_log = (function () {
// 	console.log(`jrm debug 999.02 `)
// 	return {
// 		log: function () {
// 			var args = Array.prototype.slice.call(arguments);
// 			console.log.apply(console, args);
// 		},
// 		warn: function () {
// 			var args = Array.prototype.slice.call(arguments);
// 			console.warn.apply(console, args);
// 		},
// 		error: function () {
// 			var args = Array.prototype.slice.call(arguments);
// 			//console.log(colorize(msg_obj.msg).red)

// 			//console.log(`jrm debug args ${typeof args}`)

// 			console.error.apply(console, `jrm debug 2232`);
// 		}
// 	}
// }())

// var name = "Alex";
// var arr = [1, 2, 3];
// var obj = { a: 1, b: 2, c: 3 };
// var hello = function (msg) { alert(msg); };
// z_log("Name: ", name);
// //z_log("Window Debug: ", window);
// z_log.error("Some error happened");
// z_log.warn("Ahh... Warning", arr, obj);
// z_log("more parameters: ", arr, obj, hello);

var s
const originalLog = console.log

const originalLog_error = console.error
const z_log = function (...args) {
	var cconsole = colorize.console;
	cconsole.log('#underline[A world of #red[#bold[you really]]]!')
	var myStr = colorize.ansify('This word is #green[green].')
	// Source - https://stackoverflow.com/q/74774581
	// Posted by stackers, modified by community. See post 'Timeline' for change history
	// Retrieved 2026-12-13, License - CC BY-SA 4.0
	console.log(`jrm debug 7676.01 ${z_log.log(`goober doober 4`)}`)

	console.log('\x1b[32m', { a: 1, b: 2, c: 3 }, '\x1b[0m');


	console.log(`jrm debug 555 ${myStr}`)
	//console.log(args)
	//colorize(args).red
	s = JSON.stringify(args)
	console.log(`jrm debug 6767 ${colorize(JSON.stringify(args)).red}`)
	console.log(colorize(args[0]).green);
	console.log("%cjrm debug 8888", "color:#FF0000;font-weight:bold;")
	// Source - https://stackoverflow.com/q/9332979
	// Posted by Blacksad, modified by community. See post 'Timeline' for change history
	// Retrieved 2026-12-13, License - CC BY-SA 3.0

	console.log("%chello world", '#FF0000')
	console.log("%cLog Message", "color: orange")



	originalLog.apply(console, colorize(s).red)
	// Example: send logs to a server
	//fetch('/log', { method: 'POST', body: JSON.stringify(args) });
	//   originalLog.apply(console, args); // optional: still log to console
}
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

	handle_messages(messages) {
		var t = this
		//m.add(`jrm debug 3`)  jrm debug

		console.log(`jrm debug 226.00 handle_messages`)
		messages.forEach(function (msg_obj) {
			try {
				console.log(`jrm debug 3333 ${JSON.stringify(msg_obj)}`)	
				switch (msg_obj.type.toLowerCase()) {
					case "error":
						console.log(colorize(msg_obj.msg).red)
						break
					case "info":
						console.log(colorize(msg_obj.msg).green)
						break
					default:
						console.log(colorize(msg_obj.msg).purple)
				}
			} catch (e) {
				e.message = "log_zest app.js set_appenders error: " + e.message  
				console.log(e.message)
				//t.messages_obj.add({ msg: `console app_base set_appenders error:  ${e.message}`, type: `error` })

				throw (e)
			}
		})
	}
}