/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

var z_log_main = require("../app.js")    // for downloaded destinations this require would be replaced with = require("log_zest")

var tst1 = class test1 {
  constructor(props = {}) {
    let t = this, fname = "xml.test1.constructor"
    try {
      t.zest_log = props.zest.log
      t.id = 1 //props.id

      t.process = t.process.bind(t)
    } catch (e) {
      console.log(`${fname} error: ${e.message}`)
    }
  }

  process(callback) {
    let t = this, fname = "xml.test1.process"
    t.zest_log({ msg: `This object (${fname}) is id (${t.id}). Some debug message goes here.`, type: "debug", fname: fname })
    t.zest_log({ msg: `This object (${fname}) is id (${t.id}). Do stuff here`, type: "info", fname: fname })
    //callback({ success: { msg: `${fname} processing` } })
    setTimeout(() => {
      callback({ success: { msg: `${fname} processing` } })
    }, 4000)
  }
}

var tst2 = class test2 {
  constructor(props) {
    let t = this, fname = "xml.test2.constructor"
    t.zest_log = props.zest.log
    t.id = 2

    t.process = t.process.bind(t)
  }

  process(callback) {
    let t = this, fname = "xml.test2.process"
    t.zest_log({ msg: `This object (${fname}) is id (${t.id}). An error his been thrown here.`, type: "error", fname: fname })
    //callback({ error: { msg: `${fname} processing` } })
    setTimeout(() => {
      callback({ success: { msg: `${fname} processing` } })
      //callback({ error: { msg: `${fname} processing` } })
    }, 2000)
  }
}

var tst3 = class test3 {
  constructor(props) {
    let t = this, fname = "xml.test3.constructor"
    t.zest_log = props.zest.log
    t.id = 3

    t.process = t.process.bind(t)
  }

  process(callback) {
    let t = this, fname = "xml.test3.process"
    //t.zest_log({ msg: `This object (${fname}) is id (${t.id}). An error his been thrown here.`, type: "error", fname: fname })
    //callback({ error: { msg: `processing all test2` } })
    setTimeout(() => {
      callback({ error: { msg: `${fname} processing` } })
      //callback({ error: { msg: `processing all test2` } })
    }, 2000)
  }
}

var tst4 = class test4 {
  constructor(props) {
    let t = this, fname = "xml.test4.constructor"
    t.zest_log = props.zest.log
    t.id = 4

    t.process = t.process.bind(t)
  }

  process(callback) {
    let t = this, fname = "xml.test4.process"
    t.zest_log({ msg: `This object (${fname}) is id (${t.id}). An error his been thrown here.`, type: "error", fname: fname })
    //callback({ error: { msg: `${fname} processing` } })
    setTimeout(() => {
      //callback({ success: { msg: `${fname} processing`}})
      callback({ error: { msg: `${fname} processing` } })
    }, 2000)
  }
}

var z_log = new z_log_main({
  main: {
    include_fname: true,
    include_timestamp: true,
    async_run_objects: true,
    in_line_date: false,
    dateStyle: `medium`,                //"full", "long", "medium", "short"
    timeStyle: `long`,                  //"full", "long", "medium", "short"
    process_objects: [tst1, tst2, tst3, tst4]
  },
  appenders: [
    { app: `console`, name: `console.log`},
    { app: 'file', name: 'zest.log', include_types: [`all`] },
    { app: 'xml', name: 'zest_datetime.xml', organize_by: 'datetime', format: true}
  ]
})
