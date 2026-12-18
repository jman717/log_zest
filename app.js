"use strict"

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

// var colors = require('colors')

// const colorize = (...args) => ({
//     black: `\x1b[30m${args.join(" ")}\x1b[0m`,
//     red: `\x1b[31m${args.join(" ")}\x1b[0m`,
//     green: `\x1b[32m${args.join(" ")}\x1b[0m`,
//     yellow: `\x1b[33m${args.join(" ")}\x1b[0m`,
//     blue: `\x1b[34m${args.join(" ")}\x1b[0m`,
//     magenta: `\x1b[35m${args.join(" ")}\x1b[0m`,
//     cyan: `\x1b[36m${args.join(" ")}\x1b[0m`,
//     white: `\x1b[37m${args.join(" ")}\x1b[0m`,
//     bgBlack: `\x1b[40m${args.join(" ")}\x1b[0m`,
//     bgRed: `\x1b[41m${args.join(" ")}\x1b[0m`,
//     bgGreen: `\x1b[42m${args.join(" ")}\x1b[0m`,
//     bgYellow: `\x1b[43m${args.join(" ")}\x1b[0m`,
//     bgBlue: `\x1b[44m${args.join(" ")}\x1b[0m`,
//     bgMagenta: `\x1b[45m${args.join(" ")}\x1b[0m`,
//     bgCyan: `\x1b[46m${args.join(" ")}\x1b[0m`,
//     bgWhite: `\x1b[47m${args.join(" ")}\x1b[0m`
// })

// var z_log = (function () {
// 	console.log(`jrm debug 999.01`)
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
// 			console.error.apply(console, args);
// 		}
// 	}
// }())

// z_log.error = function () {
// 	var args = Array.prototype.slice.call(arguments);
// 	//console.log(colorize(msg_obj.msg).red)

// 	//console.log(`jrm debug args ${typeof args}`)
//     console.log(colorize(`jrm debug 2323.00`).red)
// 	//console.error.apply(console, args);
// }

// var name = "Alex";
// var arr = [1, 2, 3];
// var obj = { a: 1, b: 2, c: 3 };
// var hello = function (msg) { alert(msg); };
// z_log("Name: ", name);
// //z_log("Window Debug: ", window);
// z_log.error("Some error happened");
// z_log.warn("Ahh... Warning", arr, obj);
// z_log("more parameters: ", arr, obj, hello);

// const originalLog = console.log;
// const z_log = console.log;
// const z_log.error = console.error;
// console.log = function(...args) {
//   // Example: send logs to a server
//   //fetch('/log', { method: 'POST', body: JSON.stringify(args) });
//   originalLog.apply(console, args); // optional: still log to console
// }
// console.error = function(...args) {
//   // Example: send logs to a server
//   //fetch('/log', { method: 'POST', body: JSON.stringify(args) });
//   originalLog.error.apply(console, args); // optional: still log to console
// }


// const originalConsoleLog = console.log;
// console.log = function (...args) {
//     //console.log('This will be saved to app.log!');
//     originalConsoleLog.apply(console, `jrm debug 111.09`)
//     originalConsoleLog.apply(console, args); // optional: still log to console
// };
// console.log('jrm debug This will be saved!');

// class tst_log {
//     constructor() {
//         var t = this
//         t.log = t.log.bind(t)
//     }

//     log(str) {
//         var t = this
//         try {
//             console.log(`jrm debug 9876 ${str}`)
//         } catch (e) {
//             console.log(`jrm debug 1212.10`)
//         }
//     }
// }

// var xxx = new tst_log()
// global.z_log = xxx

// const originalLog = console.log
// const originalLog_error = console.error
// const z_log = function (...args) {
//     //console.log(args)
//     originalLog.apply(console, args)
//     // Example: send logs to a server
//     //fetch('/log', { method: 'POST', body: JSON.stringify(args) });
//     //   originalLog.apply(console, args); // optional: still log to console
// }
// z_log.error = function (...args) {
//     //console.log(args)
//     originalLog_error.apply(console, args)
//     // Example: send logs to a server
//     //fetch('/log', { method: 'POST', body: JSON.stringify(args) });
//     //   originalLog.apply(console, args); // optional: still log to console
// }

class Log_Messages {
    constructor(parent) {
        var t = this
        t.appenders_obj = parent
        t.appenders_array = null
        // t.get = t.get.bind(t)
        t.log = t.log.bind(t)
    }

    log(obj) {
        var t = this
        try {
            if (t.appenders_array === null)
                t.appenders_array = t.appenders_obj.get_appenders_array()
            t.appenders_array.forEach(function (an_appender) {
                try {
                    an_appender.handle_messages(obj)
                } catch (e) {
                    e.message = `log_zest Log_Messages log error: ${e.message}`
                    console.log(e.message)
                    //throw (e)
                }
            })
            return t
        } catch (e) {
            e.message = `log_zest Log_Messages log error: ${e.message}`
            throw (e)
        }
    }

    add(obj) {
        var t = this
        try {
            console.log(`jrm debug 77.01 ${obj}`)
            // t.messages_array.push(obj)

            return t
        } catch (e) {
            e.message = `log_zest Log_Messages add error: ${e.message}`
            throw (e)
        }
    }

    // get() {
    //     return this.messages_array
    // }
}

class Log_Appenders {
    constructor(parent) {
        var t = this
        try {
            t.parent = parent
            t.resolve = null
            t.reject = null
            t.promise = null

            t.zest = new Log_Messages(t)
            t.appenders_array = []
            t.appenders_dir = './lib/appenders/'
            t.set = t.set.bind(t)
            t.get_message_obj = t.get_message_obj.bind(t)
            t.get_appenders_array = t.get_appenders_array.bind(t)
            t.main_init = t.main_init.bind(t)
            return t
        } catch (e) {
            e.message = `log_zest Log_Messages constructor error: ${e.message}`
            throw (e)
        }
    }

    get_appenders_array() {
        return this.appenders_array
    }

    get_message_obj() {
        return this.zest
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
            t.zest.push(str)
            return t
        } catch (e) {
            e.message = `log_zest Log_Messages add error: ${e.message}`
            throw (e)
        }
    }

    // push_messages() {
    //     var t = this
    //     try {
    //         //console.log(`jrm debug 777.01`)
    //         // t.appenders_array.forEach(function (app) {
    //         //     try {
    //         //         console.log(`jrm debug 777.02`)
    //         //         app.handle_messages()
    //         //     } catch (e) {
    //         //         throw (e.message)
    //         //     }
    //         // })
    //         return t
    //     } catch (e) {
    //         e.message = `log_zest Log_Appenders push_messages error: ${e.message}`
    //         throw (e)
    //     }
    // }

    get_message_obj() {
        return this.zest
    }

    main_init(params = { main: {} }) {
        var t = this, fname = `Log_Appenders.app_base.init`
        try {
            t.promise = new Promise((resolve, reject) => {
                t.resolve = resolve
                t.reject = reject
            })
            console.log(`jrm debug 4343.01`)
            return t
        } catch (e) {
            //z.log({ msg: `${fname} error: (${e.message})`.error, type: 'error' })
            // e.message = `QueueObj app.js constructor error: ${e.message}`.error
            console.log(`jrm debug 4343 ${e.message}`)
        }
    }

    set(params = { main: {}, appenders: [] }) {
        var t = this, z, cnt = 0
        try {
            console.log(`jrm debug 234  ${typeof t.main_init} ${typeof t.set}`)
            t.main_init(params)
            console.log(`jrm debug 234.01 ${typeof t.main_init} ${typeof t.set}`)
            params.appenders.forEach(function (obj) {
                try {
                    var a = `${t.appenders_dir}${obj.app}.js`
                    console.log(`jrm debug set ${a}`)
                    z = new (require(a))
                    z.set_appenders_obj(t)
                    t.appenders_array.push(z)
                    z.ping()
                    cnt++
                } catch (e) {
                    e.message = `log_zest app.js set error: ${e.message}`
                    //console.log(e.message)
                    throw e
                }
            })
            if (cnt === 0) throw new Error(`Must have at least one appender to run.`)
        } catch (e) {
            e.message = `log_zest app.js set error 2: ${e.message}`
            console.log(e.message)
        }
    }
}

class Log_Zest {
    constructor(params = { main: {}, appenders: [] }) {
        var t = this
        try {
            console.log('jrm debug 111.08');
            t.appenders = new Log_Appenders(t)
            t.zest = t.appenders.zest
            t.setup = t.setup.bind(t)
            t.setup(params)
        } catch (e) {
            e.message = `log_zest app.js init error: ${e.message}`
            console.log(e.message)
            //z_log(e)
            //throw (e)
        }
    }

    setup(params = { main: {}, appenders: [] }) {
        var t = this
        try {
            console.log(`jrm debug 2345 setup`)
            t.appenders.set(params)
            return t
        } catch (e) {
            //console.log(`jrm debug e001 = ${e.message}`)
            z_log.error(`jrm debug e = ${e.message}`)
            //t.zest.add({ msg: `log_zest app.js setup error: ${e.message}`, type: `error` })
        }
    }
}

exports = module.exports = function (params) {
    return new Log_Zest(params)
}
