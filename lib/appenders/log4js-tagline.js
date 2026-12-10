"use strict";

/*
* @author Jim Manton: jrman@risebroadband.net
* @since 2026-12-08
*/

var app_base = require('./app_base.js')

exports = module.exports = class log4js_tagline extends app_base{
	constructor(parent) {
		super(parent)
        console.log(`jrm debug 4`)
		var t = this
		t.aname = 'log4js-taglines'
		return t
	}	
}