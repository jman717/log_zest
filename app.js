"use strict"

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

//const write = require('write')

class Log_Messages {
    constructor(parent) {
        var t = this, fname = `Log_Messages.constructor`
        try {
            t.appenders_obj = parent
            t.appenders_array = null
            t.add_fname = false
            t.add_timestamp = false
            t.async_run_objects = false
            t.log = t.log.bind(t)
            t.set_up = t.set_up.bind(t)
        } catch (e) {
            console.log(`${fname} error: ${e.message}`)
        }
    }

    set_up(params = { main: {} }) {
        var t = this, fname = `Log_Messages.set_up`
        try {
            if (typeof params.main.include_fname != undefined)
                if (params.main.include_fname)
                    t.add_fname = true
            if (typeof params.main.include_timestamp != undefined)
                t.add_timestamp = params.main.include_timestamp
            if (typeof params.main.async_run_objects != undefined)
                t.async_run_objects = params.main.async_run_objects
        } catch (e) {
            console.log(`${fname} error: ${e.message}`)
        }
    }

    async log(obj = {}) {
        var t = this, fname = `Log_Messages.log`, log_set, x_obj
        try {
            log_set = await new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (t.appenders_array === null)
                        t.appenders_array = t.appenders_obj.get_appenders_array()
                    t.appenders_array.forEach(function (an_appender) {
                        try {
                            //console.log(`${fname} ${JSON.stringify(obj)}`)   jrm debug
                            x_obj = t.modify_messages(obj)
                            if (x_obj != null)
                                an_appender.handle_messages(x_obj)
                            resolve("Log Data successful!")
                        } catch (e) {
                            console.log(`${fname} error: ${e.message}`)
                            reject(e.message)
                            //throw (e)
                        }
                    })

                }, 50)
            })
            console.log(log_set);
        } catch (e) {
            console.log(`${fname} error: ${e.message}`)
        }
    }

    modify_messages(obj = {}) {
        var t = this, fname = `Log_Messages.modify_messages`, x_obj, msg_obj
        try {
            x_obj = obj.slice()
            x_obj.forEach((msg_obj) => {
                console.log(`${fname} jrm debug msg(${typeof msg_obj.msg}) count (${x_obj.length})`)
                if (typeof msg_obj.msg != `string` && x_obj.length == 1) {
                    console.log(`${fname} jrm debug should be here`)
                    return null
                }
                try {
                    // if (t.add_timestamp || t.add_fname)   jrm debug work here
                    //     msg_obj.msg = `:goober doober ${msg_obj.msg}`
                    if (t.add_fname) {
                        if (typeof msg_obj.fname != 'undefined')
                            msg_obj.msg = `${msg_obj.fname} ${msg_obj.msg}`
                    }
                    if (t.add_timestamp) {
                        const now = new Date();
                        msg_obj.msg = `${now.toLocaleTimeString()} ${msg_obj.msg}`
                    }
                } catch (e) {
                    console.log(`${fname} error: ${e.message}`)
                    throw (e)
                }
            })
            return x_obj
        } catch (e) {
            console.log(`${fname} error: ${e.message}`)
            throw (e)
        }
    }
}

class Log_Appenders {
    constructor(parent) {
        var t = this, fname = `Log_Appenders.constructor`
        try {
            t.parent = parent
            t.resolve = null
            t.reject = null
            t.promise = null
            t.zest = new Log_Messages(t)
            t.appenders_array = []
            t.appenders_dir = './lib/appenders/'
            t.run_dups = []
            t.name = ``
            t.include = []
            t.set = t.set.bind(t)
            t.get_message_obj = t.get_message_obj.bind(t)
            t.get_appenders_array = t.get_appenders_array.bind(t)
            t.main_init = t.main_init.bind(t)
            t.run_objects = t.run_objects.bind(t)
            return t
        } catch (e) {
            console.log(`${fname} error: ${e.message}`)
            throw (e)
        }
    }

    get_appenders_array() {
        return this.appenders_array
    }

    get_message_obj() {
        return this.zest
    }

    add(str) {
        var t = this, fname = `Log_Appenders.add`
        try {
            t.zest.push(str)
            return t
        } catch (e) {
            console.log(`${fname} error: ${e.message}`)
            throw (e)
        }
    }

    get_message_obj() {
        return this.zest
    }

    main_init(params = { main: {} }) {
        var t = this, fname = `Log_Appenders.main_init`
        t.zest.set_up(params)
        try {
            t.promise = new Promise((resolve, reject) => {
                t.resolve = resolve
                t.reject = reject
            }).then((success) => {
                t.zest.log([{ msg: `success main msg`, type: 'info', fname: fname }])
            }).catch((error) => {
                t.zest.log([{ msg: `error main msg`, type: 'error', fname: fname }])
            }).finally(() => {
                t.zest.log([{ msg: 'finally main complete', type: 'info', fname: fname }])
            })
            return t
        } catch (e) {
            t.zest.log({ msg: `${e.message}`, type: 'error', fname: fname })
        }
    }

    run_objects(params = { main: {} }) {
        var t = this, z, cnt = 0, fname = `Log_Appenders.run_objects`, obj_run
        try {
            if (typeof params.main.process_objects != undefined && params.main.process_objects.length > 0) {
                try {
                    params.main.process_objects.forEach(function (obj) {
                        obj_run = new obj(t)
                        obj_run.process(function (props) {
                            try {
                                if (typeof props.success.msg == `string`) {
                                    t.zest.log([{ msg: `success msg`, type: "info", fname: fname }])
                                    t.resolve(`success msg`)
                                }
                            } catch (e) {
                                try {
                                    if (typeof props.error.msg == `string`) {
                                        t.zest.log([{ msg: `error msg`, type: "error", fname: fname }])
                                        t.reject(`error msg`)
                                    }

                                } catch (e) {
                                    t.zest.log([{ msg: `no response from promise`, type: "error", fname: fname }])
                                    //throw e
                                }
                            }
                        })
                    })
                } catch (e) {
                    t.zest.log([{ msg: `${e.message}`, type: "error", fname: fname }])
                }
            }

        } catch (e) {
            t.zest.log([{ msg: `${e.message}`, type: "error", fname: fname }])
        }
    }

    run_async_objects(params = { main: {} }) {
        var t = this, z, fname = `Log_Appenders.run_async_objects`, a_promise,
            a_resolve, a_reject, first, obj_run
        try {
            if (t.run_dups.length > 0) {
                if (typeof params.main.process_objects != undefined && params.main.process_objects.length > 0) {
                    try {
                        a_promise = new Promise((resolve, reject) => {
                            a_resolve = resolve
                            a_reject = reject
                        }).then((success) => {
                            t.zest.log([{ msg: `${success}`, type: 'info', fname: fname }])
                            t.run_async_objects(params)
                        }).catch((error) => {
                            t.zest.log([{ msg: `${error}`, type: 'error', fname: fname }])
                        }).finally(() => {
                            t.zest.log([{ msg: 'finally async complete', type: 'info', fname: fname }])
                        })
                        first = t.run_dups.shift()
                        obj_run = new first(t)
                        obj_run.process(function (props) {
                            try {
                                if (typeof props.success.msg == `string`) {
                                    t.zest.log([{ msg: `success async msg`, type: "info", fname: fname }])
                                    a_resolve(`success`)
                                }
                            } catch (e) {
                                try {
                                    if (typeof props.error.msg == `string`) {
                                        t.zest.log([{ msg: `error async msg`, type: "error", fname: fname }])
                                        a_reject(`error`)
                                    }

                                } catch (e) {
                                    t.zest.log([{ msg: `no response from promise`, type: "error", fname: fname }])
                                    //throw e
                                }
                            }
                        })
                    } catch (e) {
                        t.zest.log([{ msg: `${e.message}`, type: "error", fname: fname }])
                    }
                }
            } else {
                t.resolve({ success: { msg: `processing all async objects` } })
            }
        } catch (e) {
            t.zest.log([{ msg: `${e.message}`, type: "error", fname: fname }])
        }
    }

    set(params = { main: {}, appenders: [] }) {
        var t = this, cnt = 0, z, fname = `Log_Appenders.set`, s = `include: `
        try {
            t.main_init(params)
            params.appenders.forEach((obj) => {
                try {
                    var a = `${t.appenders_dir}${obj.app}.js`

                    z = new (require(a))
                    z.name = obj.name
                    z.set_appenders_obj(t)
                    t.appenders_array.push(z)
                    z.ping()
                    cnt++
                    if (typeof obj.include != `undefined` && obj.include.length > 0) {
                        z.include = obj.include
                        s += `${JSON.stringify(obj.include)} `
                        console.log(`${fname} jrm debug .01`)
                        t.zest.log([{ msg: `${a} ${obj.name} ${s}`, type: "info", color: `bgBlue`, fname: fname }])
                        console.log(`${fname} jrm debug .02`)
                    } else
                        t.zest.log([{ msg: `${a} ${obj.name}`, type: "info", color: `bgBlue`, fname: fname }])
                } catch (e) {
                    console.log(`${fname} error: ${e.message}`)
                    throw e
                }
            })
            if (cnt === 0) throw new Error(`Must have at least one appender to run.`)

        } catch (e) {
            console.log(`${fname} error2: ${e.message}`)
            throw (e)
        }
    }
}


class Log_Zest {
    constructor(params = { main: {}, appenders: [] }) {
        var t = this, fname = `Log_Zest.constructor`
        try {
            t.appenders = new Log_Appenders(t)
            t.zest = t.appenders.zest
            t.setup = t.setup.bind(t)
            t.setup(params)
        } catch (e) {
            console.log(`${fname} error2: ${e.message}`)
        }
    }

    setup(params = { main: {}, appenders: [] }) {
        var t = this, fname = `Log_Zest.setup`
        try {
            t.appenders.set(params)
            if ((typeof params.main.async_run_objects == undefined) != (params.main.async_run_objects == false)) {
                t.appenders.run_objects(params)
            } else {
                t.appenders.run_dups = params.main.process_objects.slice()
                t.appenders.run_async_objects(params)
            }
            return t
        } catch (e) {
            console.log(`${fname} error2: ${e.message}`)
            throw (e)
        }
    }
}

exports = module.exports = function (params) {
    return new Log_Zest(params)
}
