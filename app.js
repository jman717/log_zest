"use strict"

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

class Log_Messages {
    constructor() {
        var t = this
        try {
            t.messages_array = []
        } catch (e) {
            e.message = "log_zest Log_Messages constructor error: " + e.message
            throw (e)
        }
    }

    add(str) {
        var t = this
        t.messages_array.push(str)
        return t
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
        } catch (e) {
            e.message = "log_zest Log_Messages constructor error: " + e.message
            throw (e)
        }
    }

    add(str) {
        var t = this
        t.messages_obj.push(str)
        return t
    }

    push_messages() {
        var t = this
        try {
            t.appenders_array.forEach(function (app) {
                try {
                    app.handle_messages()
                } catch (e) {
                    e.message = "log_zest app.js push_messages error: " + e.message
                    console.log(e.message)
                    throw (e)
                }
            })
            return t
        } catch (e) {
            e.message = "log_zest Log_Appenders push_messages error: " + e.message
            console.log(e.message)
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
                //console.log(`jrm debug 2 ${app} ${colorize(a).green}`)
                z = new (require(a))
                z.messages_obj(t.messages_obj)
                z.ping()
                t.appenders_array.push(z)
            } catch (e) {
                e.message = "log_zest app.js set_appenders error: " + e.message
                z.messages_obj.add(e.message)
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
            t.setup = t.setup.bind(t)
            t.messages_obj = t.appenders.get_message_obj()
            t.messages_obj.add(`jrm debug 1000`)
            t.setup(params)
        } catch (e) {
            e.message = "log_zest app.js init error: " + e.message
            throw (e)
        }
    }

    setup(params) {
        var t = this
        try {
            t.appenders.set(params)
            t.appenders.push_messages()
            return t
        } catch (e) {
            console.log('log_zest app.js setup error: ' + e.message)
        }
    }
}

exports = module.exports = function (params) {
    return new Log_Zest(params)
}
