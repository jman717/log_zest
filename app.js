"use strict"

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2017-10-01
* Main processing app
*/

var colors = require('colors'),
    StatsD = require('node-dogstatsd').StatsD,
    setup_owner,
    owner,
    parent

class Log_Zest {
    constructor() {
        var t = this
        try {
            owner = t
            parent = t
        } catch (e) {
            e.message = "log_zest app.js init error: " + e.message
            throw (e)
        }
    }

    appender(name) {
        var t = owner
        try {
            var a = t.appenders_dir + name + '.js'
            console.log('tagline appender file loading=' + a.green)
            return require(a)
        } catch (e) {
            e.message = "log4js-tagline app.js appender error: " + e.message
            console.log(e.message)
            throw (e)
        }
    }
}

exports = module.exports = function () {
    console.log(`jrm debug 2`)

    return new Log_Zest()
}

console.log(`jrm debug 1`)
