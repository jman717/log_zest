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
  }

  init() {
    var t = this, fname = `QueueObj.init`
    try {
      t.promise = new Promise((resolve, reject) => {
        t.resolve = resolve
        t.reject = reject
        console.log(`jrm debug 55 make everything console and override`)
        //t.log = t.log     jrm debug work here
        const success = true;

        if (success) {
          resolve({ msg: "Operation completed", log: t.log });
        } else {
          reject({ msg: "Operation failed", log: t.log });
        }
      })
      return t
    } catch (e) {
      z.log({ msg: `${fname} error: (${e.message})`.error, type: 'error' })
      // e.message = `QueueObj app.js constructor error: ${e.message}`.error
      // console.log(e.message)
    }
  }

  process(props = {}) {
    let t = this, fname = `app.process`, xlog

    if (typeof props.appender == 'undefined')
      t.reject('base_queue no props.appender')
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
      console.log(`jrm debug 333.01`)
    } catch (e) {
      e.message = `${fname} error: ${e.message})`
      //t.reject(e.message)     jrm debug
    }
  }
}


