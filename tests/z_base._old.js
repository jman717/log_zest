"use strict"

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-06-26
*/

//var z_tst = require("../app.js")   jrm debug

module.exports = class z_base {
  constructor() {
    var t = this
    t.resolve = null
    t.reject = null
    t.promise = null
    t.init = t.init.bind(t)
    t.process = t.process.bind(t)
    t.log = t.log.bind(t)
    t.callback = t.callback.bind(t)
  }

  init() {
    var t = this, fname = `QueueObj.init`
    try {
      t.promise = new Promise((resolve, reject) => {
        t.resolve = resolve
        t.reject = reject
        //t.log = t.log     jrm debug work here
        // const success = false;     jrm debug

        // if (success) {
        //   resolve({ msg: "Operation completed", callback: t.callback });
        // } else {
        //   reject({ msg: "Operation failed", callback: t.callback });
        // }
      })
      return t
    } catch (e) {
      z.log({ msg: `${fname} error: (${e.message})`.error, type: 'error' })
      // e.message = `QueueObj app.js constructor error: ${e.message}`.error
      // console.log(e.message)
    }
  }

  callback() {
    console.log(`jrm debug 112.00 callback`)
  }

  process(props = {}) {
    let t = this, fname = `z_base.process`, xlog

    if (typeof props.name == 'undefined') {
      console.log(`jrm debug 444.00`)
      t.reject('z_base no props.name')
    }
    if (typeof props.process_objects == 'undefined')
      t.reject(`props.process_objects not defined`)

    xlog = { appender: "console" }

    if (typeof props.xlog != "undefined" && typeof props.xlog.appender != "undefined")
      xlog = props.xlog

    try {
      // t.log_queue = new log_queue({
      //     parent: t,
      //     relative_path: "../base_queue/appenders/log/",
      //     exclude_logMsg: props.exclude_logMsg,
      //     resolve: t.resolve,
      //     reject: t.reject
      // }).init(xlog)
      // t.base_queue = new base_queue({
      //     parent: t,
      //     relative_path: "./appenders/",
      //     logMsg: t.logMsg,
      //     tagline: props.tagline,
      //     resolve: t.resolve_2q,
      //     reject: t.reject_2q
      // }).load(props).process()
      return t.promise
    } catch (e) {
      console.log(`${fname} error: (${e.message})`)
    }
  }

  log(props = { msg: '', stack: '', type: '' }) {
    let t = this, fname = "z_base.log"
    try {
      console.log(`jrm debug 333.01 msg: ${props.msg} ${props.type}`)
    } catch (e) {
      e.message = `${fname} error: ${e.message})`
      console.log(`jrm debug 7889 error: ${e.message}`)
      //t.reject(e.message)     jrm debug
    }
  }
}


