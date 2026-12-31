"use strict";

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

var app_base = require('./app_base.js')

var rollers = require('streamroller');

const { XMLParser, XMLBuilder, XMLValidator } = require("fast-xml-parser")

exports = module.exports = class xml extends app_base {
	constructor() {
		super()
		var t = this
		t.aname = 'xml'
		t.name = ``
		t.organize_by = ``
		t.organize_proc = function () { }
		//t.build_obj = {}
		t.info_obj = { msg: [] }
		t.error_obj = { msg: [] }
		t.debug_obj = { msg: [] }
		t.warn_obj = { msg: [] }
		t.trace_obj = { msg: [] }
		t.fatal_obj = { msg: [] }
		t.datetime_obj = { dt: [] }
		t.file_stream = null
		t.format = true
		t.handle_messages = t.handle_messages.bind(t)
		t.init = t.init.bind(t)
		t.before_exit_processing = t.before_exit_processing.bind(t)
		return t
	}

	init() {
		var t = this, fname = `xml.init`, new_obj
		try {
			switch (t.organize_by) {
				case `type`: t.organize_proc = t.by_type
					break
				case `datetime`: t.organize_proc = t.by_datetime
					break
				default:
					throw new Error(`organize_proc type (${t.organize_by}) is not defined`)
			}
			//t.organize_proc = t.by_type

		} catch (e) {
			console.log(`${fname} error: ${e.message}`)
			//throw (e)
		}
	}

	before_exit_processing() {
		var t = this, fname = `xml.before_exit_processing`, jObj, builder, xmlContent, options
		try {
			options = {
				processEntities: false,
				format: t.format,
				ignoreAttributes: false
			}

			switch (t.organize_by.toLowerCase()) {
				case `type`:
					jObj = { by_type: { errors: t.error_obj } }
					jObj.by_type.info = t.info_obj
					jObj.by_type.debug = t.debug_obj
					jObj.by_type.warn = t.warn_obj
					jObj.by_type.trace = t.trace_obj
					jObj.by_type.fatal = t.fatal_obj

					options.cdataPropName = `by_type`
					break
				case `datetime`:
					jObj = { by_datetime: t.datetime_obj }
					options.cdataPropName = `by_datetime`
					break
				default:
					throw new Error(`organize_proc type (${t.organize_by}) is not defined`)
			}
			builder = new XMLBuilder(options)
			xmlContent = builder.build(jObj);

			t.file_stream = new rollers.RollingFileStream(t.name)
			t.file_stream.write(xmlContent)
			t.file_stream.end()

		} catch (e) {
			console.log(`${fname} error: ${e.message}`)
			throw (e)
		}
	}

	handle_messages(msg_obj = {}) {
		var t = this, fname = `xml.handle_message`, new_obj
		new_obj = t.organize_proc(msg_obj)
		try {

		} catch (e) {
			console.log(`${fname} error: ${e.message}`)
			throw (e)
		}
	}

	by_datetime(msg_obj = {}) {
		var t = this, fname = `xml.by_type`, so
		try {
			t.datetime_obj.dt.push(msg_obj)
		} catch (e) {
			console.log(`${fname} error: ${e.message}`)
			throw (e)
		}
	}

	by_type(msg_obj = {}) {
		var t = this, fname = `xml.by_type`, so, msg_copy = JSON.parse(JSON.stringify(msg_obj))
		try {
			so = msg_copy.type.toLowerCase()
			delete msg_copy.color
			delete msg_copy.type
			if (t.add_fname != true)
				delete msg_copy.fname
			switch (so) {
				case `error`: t.error_obj.msg.push(msg_copy)
					break
				case `info`: t.info_obj.msg.push(msg_copy)
					break
				case `debug`: t.debug_obj.msg.push(msg_copy)
					break
				case `warn`: t.warn_obj.msg.push(msg_copy)
					break
				case `trace`: t.trace_obj.msg.push(msg_copy)
					break
				case `fatal`: t.fatal_obj.msg.push(msg_copy)
					break
				default:
					throw new Error(`message error type (${so}) is not handled`)
			}
		} catch (e) {
			console.log(`${fname} error: ${e.message}`)
			throw (e)
		}
	}
}