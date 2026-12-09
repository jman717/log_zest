"use strict"

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

var colors = require('colors'),
    StatsD = require('node-dogstatsd').StatsD,
    setup_owner,
    owner,
    parent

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

class Log_Zest {
    constructor(params) {
        var t = this, z
        try {
            owner = t
            parent = t
            t.appenders = []
            t.appenders_dir = './lib/appenders/'
            params.appenders.forEach(function (app) {
                try {
                    var a = t.appenders_dir + app + '.js'
                    //console.log(`jrm debug 2 ${app} ${a}`)
                    console.log(`jrm debug 2 ${app} ${colorize(a).green}`)
                    //console.log(`jrm debug 4 log_zest appender file loading=${a.ping()}`)
                    z = new(require(a))
                    z.ping()
                    t.appenders.push(z)

                    //t.appenders[0].ping()
                } catch (e) {
                    e.message = "log_zest app.js appender error: " + e.message
                    console.log(e.message)
                    throw (e)
                }
            })
        } catch (e) {
            e.message = "log_zest app.js init error: " + e.message
            throw (e)
        }
    }

    appender(name) {
        var t = owner
        try {
            var a = t.appenders_dir + name + '.js'
            console.log('log_zest appender file loading=' + a.green)
            return require(a)
        } catch (e) {
            e.message = "log_zest app.js appender error: " + e.message
            console.log(e.message)
            throw (e)
        }
    }
}

exports = module.exports = function (params) {
    return new Log_Zest(params)
}

console.log(`jrm debug 1`)
