/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

var z_log_main = require("../app.js") // for downloaded destinations this require would be replaced with = require("log_zest")

var my_app = class x_obj {
  constructor(props = {}, callback = {}) {
    let t = this, fname = "my_app.constructor"
    try {
      t.zest_log = props.zest.log
      t.callback = callback
      t.id = 2 //props.id
      t.a_function = t.a_function.bind(t)
      t.zest_log({ msg: `This object (${fname}) is id (${t.id}). Some debug message goes here.`, type: "debug", fname: fname })
    } catch (e) {
      console.log(`${fname} error: ${e.message}`)
    }
  }

  a_function() {
    let t = this, fname = "my_app.a_function"
    try {
      t.zest_log({ msg: `This object (${fname}) is id (${t.id}). do some processing here.`, type: "debug", fname: fname })
      t.callback({ success: { msg: `${fname} done with processing` } })
    } catch (e) {
      console.log(`${fname} error: ${e.message}`)
    }
  }
}

var tst1 = class test1 {
  constructor(props = {}) {
    let t = this, fname = "process.test1.constructor"
    try {
      t.zest_log = props.zest.log
      t.props = props
      t.id = 1 //props.id
      t.process = t.process.bind(t)
    } catch (e) {
      console.log(`${fname} error: ${e.message}`)
    }
  }

  process(callback) {
    let t = this, fname = "process.test1.process", run_this
    try {
      t.zest_log({ msg: `This object (${fname}) is id (${t.id}). Some debug message goes here.`, type: "debug", fname: fname })
      t.zest_log({ msg: `This object (${fname}) is id (${t.id}). Do stuff here`, type: "info", fname: fname })
      run_this = new my_app (t.props, callback)
      run_this.a_function()
      //callback({ success: { msg: `${fname} processing` } })
      // setTimeout(() => {
      //   callback({ success: { msg: `${fname} processing` } })
      // }, 4000)
    } catch (e) {
      console.log(`${fname} error: ${e.message}`)
    }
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
    process_objects: [tst1]
  },
  appenders: [
    { app: `console`, name: `console.log` },
    { app: 'file', name: 'zest.log', include_types: [`all`] },
    { app: 'xml', name: 'zest_type.xml', organize_by: 'type', format: true}
  ]
})
