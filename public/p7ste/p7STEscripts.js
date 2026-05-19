
/* 
 ================================================
 PVII Scroll To Element scripts
 Copyright (c) 2014-2019 Project Seven Development
 www.projectseven.com
 Version: 1.1.2 -build 12
 ================================================
 
 */
var p7STE = {
	ctl: [],
	defAnim: 1,
	defDuration: 1000,
	status: false,
	once: false,
	body: null,
	prf: 'none',
	trsnd: '',
	showOutline: false,
	animDelay: (1000 / 60)
};
function P7_STEbb(){
}

function P7_STEaddLoad(){
	var ie = P7_STEgetIEver();
	if (!document.getElementById || (ie > 4 && ie < 6)) {
		return;
	}
	if (window.addEventListener) {
		document.addEventListener("DOMContentLoaded", P7_STEinit, false);
		window.addEventListener("load", P7_STEinit, false);
		window.addEventListener("unload", P7_STEbb, false);
	} else if (window.attachEvent) {
		window.attachEvent("onload", P7_STEinit);
		window.attachEvent("onunload", P7_STEbb);
	}
}

P7_STEaddLoad();
function P7_STEinit(){
	var i, tA;
	if (p7STE.once) {
		return;
	}
	p7STE.once = true;
	p7STE.body = P7_STEgetScrollBody();
	tA = P7_STEgetElementsByClassName('p7STE-scroll-to-element');
	if (tA && tA.length) {
		for (i = 0; i < tA.length; i++) {
			tA[i].onclick = function(){
				return P7_STEscrollToElement(this);
			};
		}
	}
}

function P7_STEscrollToElement(a){
	var st, el, t, tf, h, tb;
	h = a.hash;
	if (!h || h === '') {
		return false;
	} else {
		h = h.replace('#', '');
	}
	el = document.getElementById(h);
	if (!el) {
		return false;
	}
	if (p7STE.body.p7AnimRunning) {
		p7STE.body.p7AnimRunning = false;
		clearInterval(p7STE.body.p7STEanim);
	}
	if (typeof(p7STT) === 'object') {
		if (p7STT.body && p7STT.body.p7AnimRunning) {
			p7STT.body.p7AnimRunning = false;
			clearInterval(p7STT.body.p7STTanim);
		}
	}
	st = P7_STEgetScrollAmt();
	t = st + el.getBoundingClientRect().top;
	tf = parseInt(a.getAttribute('data-top-offset'), 10);
	if (tf && tf !== '') {
		t -= tf;
	}
	if (P7_STEgetStyle(a, 'maxHeight', 'max-height') !== '700777px') {
		tf = a.getAttribute('data-top-offset-id');
		if (tf && tf !== '') {
			tb = document.getElementById(tf);
			if (tb) {
				t -= tb.offsetHeight;
			}
		}
	}
	if (p7STE.defAnim === 1) {
		P7_STEscrollAnim(p7STE.body, st, t, p7STE.defDuration, 'quad', function(){
			P7_STEfocus(el);
		});
	} else {
		document.body.scrollTop = t;
		document.documentElement.scrollTop = t;
		P7_STEfocus(el);
		if (typeof(P7_STTrsz) === 'function') {
			P7_STTrsz();
		}
	}
	return false;
}

function P7_STEfocus(el){
	var td = el.tabIndex;
	if (td < 0) {
		el.setAttribute('tabindex', '-1');
		if (!p7STE.showOutline) {
			el.style.outline = 'none';
		}
	}
	el.focus();
}

function P7_STEgetTime(st){
	var d = new Date();
	return d.getTime() - st;
}

function P7_STEanim(tp, t, b, c, d){
	if (tp === 'quad') {
		if ((t /= d / 2) < 1) {
			return c / 2 * t * t + b;
		} else {
			return -c / 2 * ((--t) * (t - 2) - 1) + b;
		}
	} else {
		return (c * (t / d)) + b;
	}
}

function P7_STEscrollAnim(ob, fv, tv, dur, typ, cb){
	if (ob.p7AnimRunning) {
		ob.p7AnimRunning = false;
		clearInterval(ob.p7STEanim);
	}
	typ = (!typ) ? 'quad' : typ;
	ob.p7animType = typ;
	ob.p7animStartVal = fv;
	ob.p7animCurrentVal = ob.p7animStartVal;
	ob.p7animFinishVal = tv;
	ob.p7animStartTime = P7_STEgetTime(0);
	ob.p7animDuration = dur;
	if (!ob.p7AnimRunning) {
		ob.p7AnimRunning = true;
		ob.p7STEanim = setInterval(function(){
			P7_STEscrollAnimator(ob, cb);
		}, p7STE.animDelay);
	}
}

function P7_STEscrollAnimator(el, cb){
	var et, nv, m = false;
	et = P7_STEgetTime(el.p7animStartTime);
	if (et >= el.p7animDuration) {
		et = el.p7animDuration;
		m = true;
	}
	if (el.p7animCurrentVal !== el.p7animFinishVal) {
		nv = P7_STEanim(el.p7animType, et, el.p7animStartVal, el.p7animFinishVal - el.p7animStartVal, el.p7animDuration);
		el.p7animCurrentVal = nv;
		document.body.scrollTop = nv;
		document.documentElement.scrollTop = nv;
	}
	if (m) {
		el.p7AnimRunning = false;
		clearInterval(el.p7STEanim);
		if (typeof(P7_STTrsz) === 'function') {
			P7_STTrsz();
		}
		if (cb && typeof(cb) === "function") {
			cb.call(el);
		}
	}
}

function P7_STEgetElementsByClassName(cls){
	var i, x = 0, aL, aT, rS = [];
	if (typeof(document.getElementsByClassName) !== 'function') {
		aL = document.getElementsByTagName('*');
		for (i = 0; i < aL.length; i++) {
			aT = aL[i].className;
			if (aT && aT === cls) {
				rS[x] = aL[i];
				x++;
			}
		}
	} else {
		rS = document.getElementsByClassName(cls);
	}
	return rS;
}

function P7_STEgetIEver(){
	var j, v = -1, nv;
	nv = navigator.userAgent.toLowerCase();
	j = nv.indexOf("msie");
	if (j > -1) {
		v = parseFloat(nv.substring(j + 4, j + 8));
		if (document.documentMode) {
			v = document.documentMode;
		}
	}
	return v;
}

function P7_STEgetStyle(el, s1, s2){
	var s = '';
	if (el.currentStyle) {
		s = el.currentStyle[s1];
	} else {
		s = document.defaultView.getComputedStyle(el, "").getPropertyValue(s2);
	}
	return s;
}

function P7_STEgetScrollAmt(){
	return document.documentElement.scrollTop || document.body.scrollTop || 0;
}

function P7_STEgetScrollBody(){
	var y, el = document.documentElement;
	if (el) {
		y = el.scrollTop;
		el.scrollTop += 1;
		if (el.scrollTop === y) {
			el = document.body;
		} else {
			el.scrollTop -= 1;
		}
	} else {
		el = document.body;
	}
	return el;
}
