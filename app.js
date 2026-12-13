"use strict"

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

//var zest_log = console.log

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

var zest_log = (function () {
	console.log(`jrm debug 999.01`)
	return {
		log: function () {
			var args = Array.prototype.slice.call(arguments);
			console.log.apply(console, args);
		},
		warn: function () {
			var args = Array.prototype.slice.call(arguments);
			console.warn.apply(console, args);
		},
		error: function () {
			var args = Array.prototype.slice.call(arguments);
			console.error.apply(console, args);
		}
	}
}())

zest_log.error = function () {
	var args = Array.prototype.slice.call(arguments);
	//console.log(colorize(msg_obj.msg).red)

	//console.log(`jrm debug args ${typeof args}`)
    console.log(colorize(`jrm debug 2323.00`).red)
	//console.error.apply(console, args);
}


var name = "Alex";
var arr = [1, 2, 3];
var obj = { a: 1, b: 2, c: 3 };
var hello = function (msg) { alert(msg); };
zest_log.log("Name: ", name);
//zest_log.log("Window Debug: ", window);
zest_log.error("Some error happened");
zest_log.warn("Ahh... Warning", arr, obj);
zest_log.log("more parameters: ", arr, obj, hello);


class Log_Messages {
    constructor() {
        var t = this
        t.get = t.get.bind(t)
        t.add = t.add.bind(t)

        try {
            t.messages_array = []
        } catch (e) {
            e.message = `log_zest Log_Messages constructor error: ${e.message}`
            throw (e)
        }
    }

    add(str) {
        var t = this
        try {
            t.messages_array.push(str)

            return t
        } catch (e) {
            e.message = `log_zest Log_Messages add error: ${e.message}`
            throw (e)
        }
    }

    get() {
        return this.messages_array
    }
}

class Log_Appenders {
    constructor() {
        var t = this
        try {
            t.messages_obj = new Log_Messages()
            t.appenders_array = []
            t.appenders_dir = './lib/appenders/'
            t.setup = t.setup.bind()
            return t
        } catch (e) {
            e.message = `log_zest Log_Messages constructor error: ${e.message}`
            throw (e)
        }
    }

    setup() {
        var t = this
        try {
            console.log(`jrm debug 555.01`)
        } catch (e) {
            e.message = `log_zest Log_Messages setup error: ${e.message}`
            throw (e)
        }
    }

    add(str) {
        var t = this
        try {
            t.messages_obj.push(str)
            return t
        } catch (e) {
            e.message = `log_zest Log_Messages add error: ${e.message}`
            throw (e)
        }
    }

    push_messages() {
        var t = this
        try {
            console.log(`jrm debug 777.01`)
            t.appenders_array.forEach(function (app) {
                try {
                    console.log(`jrm debug 777.02`)
                    app.handle_messages()
                } catch (e) {
                    throw (e.message)
                }
            })
            return t
        } catch (e) {
            e.message = `log_zest Log_Appenders push_messages error: ${e.message}`
            throw (e)
        }
    }

    get_message_obj() {
        return this.messages_obj
    }

    set(params) {
        var t = this, z
        params.appenders.forEach(function (app) {
            try {
                var a = t.appenders_dir + app + '.js'
                z = new (require(a))
                z.appenders_obj = t
                // z.messages_obj(t)   jrm debug
                z.ping()
                if (app.toLowerCase() === `console`) cnt++
                t.appenders_array.push(z)
            } catch (e) {
                e.message = `log_zest app.js set_appenders error: ${e.message}`
                zest_log.error(`jrm debug e100 = ${e.message}`)
                throw (e)
            }
        })
    }
}

class Log_Zest {
    constructor(params) {
        var t = this
        try {
            t.appenders = new Log_Appenders()
            t.messages_obj = t.appenders.messages_obj
            t.setup = t.setup.bind(t)
            t.setup(params)
        } catch (e) {
            e.message = `log_zest app.js init error: ${e.message}`
            throw (e)
        }
    }

    setup(params) {
        var t = this
        try {
            zest_log.log(`jrm debug 444.01`)
            t.messages_obj.add({ msg: `jrm debug add ${typeof t.messages_obj}`, type: `error` })
            t.messages_obj.add({ msg: `jrm debug 1000`, type: `info` })
            zest_log.log(`jrm debug 444.02`)
            t.appenders.set(params)
            zest_log.log(`jrm debug 444.03`)
            t.appenders.push_messages()
            zest_log.log(`jrm debug 444.04`)
            return t
        } catch (e) {
            //console.log(`jrm debug e001 = ${e.message}`)
            zest_log.error(`jrm debug e = ${e.message}`)
            //t.messages_obj.add({ msg: `log_zest app.js setup error: ${e.message}`, type: `error` })
        }
    }
}

exports = module.exports = function (params) {
    return new Log_Zest(params)
}
