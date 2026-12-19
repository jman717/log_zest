"use strict";

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

var app_base = require('./app_base.js')

exports = module.exports = class log4js_tagline extends app_base{
	constructor(parent) {
		super(parent)
		var t = this
		t.aname = 'log_zest'
		return t
	}	
}