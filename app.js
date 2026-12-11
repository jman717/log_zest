"use strict"

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

class Log_Messages {
    constructor() {
        var t = this
        console.log(`jrm debug 555.02`)
        t.get = t.get.bind(t)
        t.add = t.add.bind(t)

        try {
            t.messages_array = []
        } catch (e) {
            e.message = "log_zest Log_Messages constructor error: " + e.message
            throw (e)
        }
    }

    add(str) {
        var t = this
        console.log(`jrm debug 555`)
        try {
            t.messages_array.push(str)
            return t
        } catch (e) {
            e.message = "log_zest Log_Messages add error: " + e.message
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
            e.message = "log_zest Log_Messages constructor error: " + e.message
            throw (e)
        }
    }

    setup() {
        var t = this
        try {
            console.log(`jrm debug 555.01`)
        } catch (e) {
            e.message = "log_zest Log_Messages setup error: " + e.message
            throw (e)
        }
    }

    add(str) {
        var t = this
        try {
            console.log(`jrm debug 666.01`)
            t.messages_obj.push(str)
            return t
        } catch (e) {
            e.message = "log_zest Log_Messages add error: " + e.message
            throw (e)
        }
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
        console.log(`jrm debug 666.02`)

        return this.messages_obj
    }

    set(params) {
        var t = this, z
        params.appenders.forEach(function (app) {
            try {
                var a = t.appenders_dir + app + '.js'
                console.log(`jrm debug 2 ${app}`)

                z = new (require(a))
                z.appenders_obj = t
                // z.messages_obj(t)
                // z.ping()
                t.appenders_array.push(z)
            } catch (e) {
                e.message = "log_zest app.js set_appenders error: " + e.message
                console.log(`jrm debug 666.03`)

                t.messages_obj.add(e.message)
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
            console.log(`jrm debug 666.02`)

            t.messages_obj = t.appenders.messages_obj
            t.setup = t.setup.bind(t)
            //t.init = t.init.bind()
            t.init()
            t.setup(params)
        } catch (e) {
            e.message = "log_zest app.js init error: " + e.message
            throw (e)
        }
    }

    init() {
        var t = this
        try {
            console.log(`jrm debug 666.04`)

            //t.messages_obj = t.appenders.messages_obj
            return t
        } catch (e) {
            console.log('log_zest app.js init error: ' + e.message)
        }
    }

    setup(params) {
        var t = this
        try {
            //t.init()
            console.log(`jrm debug add ${typeof t.messages_obj}`)
            t.messages_obj.add(`jrm debug 1000`)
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
