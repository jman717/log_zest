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
            t.in_line_date = false
            t.do_date_once = true
            t.dateStyle = `medium`
            t.timeStyle = `long`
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
            if (typeof params.main.dateStyle != undefined)
                t.dateStyle = params.main.dateStyle
            if (typeof params.main.timeStyle != undefined)
                t.timeStyle = params.main.timeStyle
            if (typeof params.main.in_line_date != undefined)
                t.in_line_date = params.main.in_line_date
        } catch (e) {
            console.log(`${fname} error: ${e.message}`)
        }
    }

    async log(obj = {}) {
        var t = this, fname = `Log_Messages.log`, log_set, x_obj
        try {
            x_obj = t.modify_messages(obj)
            log_set = await new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (t.appenders_array === null)
                        t.appenders_array = t.appenders_obj.get_appenders_array()
                    t.appenders_array.slice().reverse().forEach((an_appender) => {
                        try {
                            if (x_obj != null)
                                an_appender.handle_messages(x_obj)
                        } catch (e) {
                            console.log(`${fname} error: ${e.message}`)
                            reject(e.message)
                        }
                    })
                    resolve("Log Data successful!")
                }, 50)
            }).then((success) => {
                // do nothing
            }).catch((error) => {
                // do nothing
            }).finally(() => {
                // do nothing
            })
        } catch (e) {
            console.log(`${fname} error: ${e.message}`)
        }
    }

    modify_messages(obj = {}) {
        var t = this, fname = `Log_Messages.modify_messages`, date, formatted, put_colon = true
        try {
            if (typeof obj.msg != `string`) {
                return null
            }
            try {
                //obj.msg = `[${obj.type}] : ${obj.msg}`
                //obj.msg = `[${obj.type}] ${obj.msg}`
                if (t.add_fname || t.add_timestamp) {
                    if (t.add_fname) {
                        if (typeof obj.fname != 'undefined')
                            obj.msg = `[${obj.type}] [${obj.fname}] : ${obj.msg}`
                    } else
                        obj.msg = `[${obj.type}] : ${obj.msg}`
                    if (t.add_timestamp) {
                        if (t.in_line_date || t.do_date_once) {
                            t.do_date_once = false
                            date = new Date()
                            formatted = new Intl.DateTimeFormat(undefined, {
                                dateStyle: t.dateStyle,
                                timeStyle: t.timeStyle,
                            }).format(date)
                        } else {
                            date = new Date()
                            formatted = new Intl.DateTimeFormat(undefined, {
                                timeStyle: t.timeStyle,
                            }).format(date)
                        }

                        obj.msg = `[${formatted}] ${obj.msg}`
                    }
                    //obj.msg = `[${obj.type}] : ${obj.msg}`
                } else {
                    obj.msg = `[${obj.type}] : ${obj.msg}`
                }
            } catch (e) {
                console.log(`${fname} error: ${e.message}`)
                throw (e)
            }
            // })
            return obj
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
            t.zest = new Log_Messages(t)
            t.appenders_array = []
            t.appenders_count = 0
            t.appenders_dir = './lib/appenders/'
            t.run_dups = []
            t.get_once = true
            t.name = ``
            t.include = []
            t.set = t.set.bind(t)
            t.guide_promise = t.guide_promise.bind(t)
            t.get_message_obj = t.get_message_obj.bind(t)
            t.get_appenders_array = t.get_appenders_array.bind(t)
            t.main_init = t.main_init.bind(t)
            t.run_objects = t.run_objects.bind(t)
            t.run_async_objects = t.run_async_objects.bind(t)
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
            return t
        } catch (e) {
            t.zest.log({ msg: `${e.message}`, type: 'error', fname: fname })
        }
    }

    guide_promise(params = { main: {}, appenders: [] }) {
        var t = this, fname = `Log_Appenders.guide_promise`, ret
        t.zest.set_up(params)
        try {
            if (t.appenders_count == params.appenders.length) {
                return t
            }
            if ((typeof params.main.async_run_objects == undefined) != (params.main.async_run_objects == false)) {
                t.run_objects(params)
            } else {
                t.run_async_objects(params)
            }
            return t
        } catch (e) {
            t.zest.log({ msg: `${e.message}`, type: 'error', fname: fname })
        }
    }

    async run_objects(params = { main: {} }) {
        var t = this, z, cnt = 1, fname = `Log_Appenders.run_objects`, obj_run
        try {
            await new Promise((resolve, reject) => {
                setTimeout(() => {
                    try {
                        if (typeof params.main.process_objects != undefined && params.main.process_objects.length > 0) {
                            try {
                                params.main.process_objects.forEach((obj) => {
                                    if (t.appenders_count == cnt) {
                                        t.appenders_count++
                                        obj_run = new obj(t)
                                        resolve(`${fname} success msg go ahead and process the next proc.`)
                                        obj_run.process((props) => {
                                            try {
                                                if (typeof props.success.msg == `string`) {
                                                    t.zest.log({ msg: `promise success`, type: "info", fname: fname })
                                                    resolve(`${fname} promise success`)
                                                }
                                            } catch (e) {
                                                try {
                                                    if (typeof props.error.msg == `string`) {
                                                        t.zest.log({ msg: `promise reject`, type: "error", fname: fname })
                                                        reject(`${fname} promise reject`)
                                                    }

                                                } catch (e) {
                                                    t.zest.log({ msg: `no response from promise`, type: "error", fname: fname })
                                                    //throw e
                                                }
                                            }
                                        })
                                    }
                                    cnt++
                                    if (cnt > params.main.process_objects.length)
                                        resolve(`${fname} promise done`)
                                })
                            } catch (e) {
                                t.zest.log({ msg: `${e.message}`, type: "error", fname: fname })
                            }
                        }
                    } catch (e) {
                        e.message = `${fname} error: ${e.message}`
                        reject(e.message)
                    }
                }, 50)
            }).then((success) => {
                //console.log(`${fname} jrm debug 101 success = ${success}`)
                // //t.run_objects(params)
                // //return `success`
            }).catch((error) => {
                // console.log(`${fname} jrm debug 102 error = ${error}`)
            }).finally(() => {
                // console.log(`${fname} end of promise ${t.appenders_count}`)
                if (t.appenders_count < params.main.process_objects.length)
                    t.guide_promise(params)
                else {
                    setTimeout(() => {       // give it a couple of seconds for all the messages to clear
                        t.before_exit_processing()
                    }, 2000)
                }
            })
        } catch (e) {
            console.log(`${fname} error: ${e.message}`)   //keep this to console so we don't get in an endless loop
            throw (e)
        }
    }


    async run_async_objects(params = { main: {} }) {
        var t = this, z, cnt = 0, fname = `Log_Appenders.run_async_objects`, obj_run, first
        try {
            if (t.get_once) {
                t.get_once = false
                t.run_dups = params.main.process_objects.slice()
            }

            await new Promise((resolve, reject) => {
                setTimeout(() => {
                    try {
                        if (t.run_dups.length > 0) {
                            first = t.run_dups.shift()
                            obj_run = new first(t)
                            obj_run.process((props) => {
                                try {

                                    if (typeof props.success.msg == `string`) {
                                        t.zest.log({ msg: `promise success`, type: "info", fname: fname })
                                        resolve(`${fname} promise success`)
                                    }
                                } catch (e) {
                                    try {
                                        if (typeof props.error.msg == `string`) {
                                            t.zest.log({ msg: `promise reject`, type: "error", fname: fname })
                                            reject(`${fname} promise reject`)
                                        }

                                    } catch (e) {
                                        t.zest.log({ msg: `no response from promise`, type: "error", fname: fname })
                                        //throw e
                                    }
                                }
                            })
                        }
                    } catch (e) {
                        e.message = `${fname} error: ${e.message}`
                        reject(e.message)
                    }
                }, 50)
            }).then((success) => {
                // console.log(`${fname} jrm debug 101 success = ${success}`)
                // //t.run_objects(params)
                // //return `success`
            }).catch((error) => {
                // console.log(`${fname} jrm debug 102 error = ${error}`)
            }).finally(() => {
                // console.log(`${fname} end of promise ${t.appenders_count}`)

                if (t.run_dups.length > 0)
                    t.guide_promise(params)
                else {
                    setTimeout(() => {       // give it a couple of seconds for all the messages to clear
                        t.before_exit_processing()
                    }, 2000)
                }
            })
        } catch (e) {
            console.log(`${fname} error: ${e.message}`)   //keep this to console so we don't get in an endless loop
            //throw (e)
        }
    }

    before_exit_processing(params) {
        var t = this, fname = `Log_Appenders.before_exit_processing`
        t.appenders_array.forEach((obj) => {
            try {
                if (typeof obj.before_exit_processing == `function`)
                    obj.before_exit_processing()
            } catch (e) {
                console.log(`${fname} error: ${e.message}`)
                throw e
            }
        })

        //this can be overwritten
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
                    if (typeof obj.include_types == `object`)
                        z.include_types = obj.include_types
                    if (typeof obj.organize_by == `string`) 
                        z.organize_by = obj.organize_by
                    if (typeof obj.format == `boolean`) 
                        z.format = obj.format
                    
                    z.set_appenders_obj(t)
                    t.appenders_array.push(z)
                    z.ping()
                    cnt++
                    if (typeof obj.include_types != `undefined` && obj.include_types.length > 0) {
                        z.include_types = obj.include_types
                        s += `${JSON.stringify(obj.include_types)} `
                        t.zest.log({ msg: `${a} ${obj.name} ${s}`, type: "info", color: `bgBlue`, fname: fname })
                    } else
                        t.zest.log({ msg: `${a} ${obj.name}`, type: "info", color: `bgBlue`, fname: fname })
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
            if (params.appenders.length > 0) {
                t.appenders.set(params)
                t.appenders.appenders_count = 1
                t.appenders.guide_promise(params)
            } else
                throw new Error(`No appenders to process.`)
            return t
        } catch (e) {
            console.log(`${fname} error: ${e.message}`)
            throw (e)
        }
    }
}

exports = module.exports = function (params) {
    return new Log_Zest(params)
}
