
/* 
 ================================================
 PVII Breadcrumb Builder scripts
 Copyright (c) 2019 Project Seven Development
 www.projectseven.com
 Version: 1.0.6 -build 05
 ================================================
 
 */
var p7BCB = {
	ctl: [],
	once: false,
	clk: false,
	prf: 'none',
	mrk: []
};
function P7_BCBbb(){
}

function P7_BCBaddLoad(){
	if (window.addEventListener) {
		document.addEventListener("DOMContentLoaded", P7_BCBinit, false);
		window.addEventListener("load", P7_BCBinit, false);
		window.addEventListener("unload", P7_BCBbb, false);
	} else if (window.attachEvent) {
		window.attachEvent("onload", P7_BCBinit);
		window.attachEvent("onunload", P7_BCBbb);
	}
}

P7_BCBaddLoad();
function P7_BCBinit(){
	var i, x, j, jj, k, z, pt, r1, tB, tD, cT, aU, ul, wH, cl, tN, ba, bli, mt, cm, mA, tA, tU, tL, a, im, tx, m, tg, nd, nu;
	if (p7BCB.once) {
		return;
	}
	p7BCB.once = true;
	p7BCB.prf = P7_BCBgetCSSPre();
	cT = P7_BCBgetByAttribute('data-bcb', 'p7BCB');
	for (j = 0; j < cT.length; j++) {
		mt = [];
		cm = false;
		p7BCB.ctl.push(cT[j]);
		tB = cT[j];
		tB.bcbOpt = tB.getAttribute('data-bcb').split(',');
		P7_BCBremClass(tB, 'bcb-noscript');
		tB.bcbOpt[1] = tB.bcbOpt[1].replace(/'/g, '');
		tD = document.getElementById(tB.bcbOpt[1]);
		if (!tD) {
			continue;
		}
		if (tD.nodeName != 'UL') {
			ul = tD.getElementsByTagName('UL');
			if (ul && ul[0]) {
				tD = ul[0];
			} else {
				continue;
			}
		}
		tB.bcbMenu = tD;
		for (z = 0; z < p7BCB.mrk.length; z++) {
			if (p7BCB.mrk[z][0] && p7BCB.mrk[z][0] == tB.id) {
				mt = p7BCB.mrk[z];
				cm = true;
				break;
			}
		}
		wH = window.location.href;
		if (tB.bcbOpt[3] != 1) {
			wH = wH.replace(window.location.search, '');
		}
		if (tB.bcbOpt[4] != 1) {
			wH = wH.replace(window.location.hash, '');
		}
		wH = wH.replace(/#$/, '');
		tA = tD.getElementsByTagName('A');
		if (!tA) {
			continue;
		}
		r1 = /index\.[\S]*/i;
		k = -1;
		jj = -1;
		for (i = 0; i < tA.length; i++) {
			aU = tA[i].href.replace(r1, '');
			if (tA[i].href == wH || aU == wH) {
				k = i;
				jj = i;
			}
			if (tA[i].parentNode.ammMoreLink) {
				break;
			}
			if (cm && mt[1] == tA[i].textContent) {
				k = i;
				break;
			}
		}
		k = (k > jj) ? k : jj;
		if (k > -1) {
			mA = tA[k];
			tB.bcbMenuMatch = tA[k];
		} else {
			mA = null;
			tB.bcbMenuMatch = false;
		}
		tU = tB.getElementsByTagName('UL');
		tA = tU[0].getElementsByTagName('A');
		if (tA && tA.length && tA.length > 0) {
			for (i = 0; i < tA.length; i++) {
				cl = tA[i].getAttribute('class');
				if (cl && cl.indexOf('bcb-placeholder') > -1) {
					tU[0].removeChild(tA[i].parentNode);
				}
			}
		} else {
			continue;
		}
		tL = [];
		tN = mA;
		while (tN) {
			if (tN.nodeName == 'LI') {
				tL.push(tN);
			}
			if (tN == tD || tN.nodeName == 'BODY') {
				break;
			}
			tN = tN.parentNode;
		}
		for (i = tL.length - 1; i >= 0; i--) {
			a = tL[i].getElementsByTagName('A');
			if (a && a[0]) {
				ba = document.createElement('a');
				bli = document.createElement('li');
				im = a[0].getElementsByTagName('IMG');
				if (im && im[0]) {
					tx = document.createTextNode(im[0].getAttribute('alt'));
				} else {
					tx = document.createTextNode(a[0].textContent);
				}
				if (!tx || tx === '') {
					tx = 'Page ' + (i + 1);
				}
				m = false;
				nu = (tB.bcbOpt[6] == 1) ? true : false;
				if (a[0].href != wH && a[0].href != wH + '#') {
					if (a[0].href.toLowerCase().indexOf('javascript:') == -1) {
						m = true;
					}
				}
				if (m || nu) {
					ba.setAttribute('href', a[0].href);
					ba.setAttribute('aria-hidden', 'true');
					if (!m) {
						ba.onclick = function(){
							return false;
						};
					}
					ba.appendChild(tx);
					bli.appendChild(ba);
				} else {
					bli.appendChild(tx);
				}
				tU[0].appendChild(bli);
			}
		}
		pt = tB.bcbOpt[5];
		if (!tB.bcbMenuMatch || tB.bcbMenuMatch.href != wH) {
			if (pt > 0) {
				if (pt == 1) {
					tg = document.getElementsByTagName('A');
				} else if (pt == 2) {
					tg = document.getElementsByTagName('H1');
				} else if (pt == 3) {
					tg = document.getElementsByTagName('H2');
				} else if (pt == 4) {
					tg = document.getElementsByTagName('H3');
				} else if (pt == 5) {
					tg = document.getElementsByTagName('P');
				} else if (pt == 6) {
					tg = document.getElementsByTagName('TITLE');
				}
				if (tg && tg[0]) {
					nd = tg[0];
				}
				if (nd && nd.textContent && nd.textContent !== '') {
					tx = document.createTextNode(nd.textContent);
				} else {
					tx = document.createTextNode('Page');
				}
				bli = document.createElement('li');
				bli.appendChild(tx);
				tU[0].appendChild(bli);
			}
		}
	}
}

function P7_BCBmark(dv, tx){
	p7BCB.mrk.push(arguments);
}

function P7_BCBgetByAttribute(att, cls){
	var i, nL = [], aT, rS = [], cl, el;
	if (document.querySelectorAll) {
		nL = document.querySelectorAll('*[' + att + ']');
	} else {
		if (typeof(document.getElementsByClassName) != 'function') {
			aT = document.getElementsByTagName('*');
			for (i = 0; i < aT.length; i++) {
				cl = aT[i].className;
				if (cl && cl.indexOf(cls) > -1) {
					rS[rS.length] = aT[i];
				}
			}
		} else {
			rS = document.getElementsByClassName(cls);
		}
		for (i = 0; i < rS.length; i++) {
			if (rS[i].getAttribute(att)) {
				nL[nL.length] = rS[i];
			}
		}
	}
	return nL;
}

function P7_BCBremClass(ob, cl){
	if (ob) {
		var cc, nc;
		cc = ob.className;
		cl = cl.replace('-', '\-');
		var re = new RegExp('\\b' + cl + '\\b');
		if (re.test(cc)) {
			nc = cc.replace(re, '');
			nc = nc.replace(/\s+/g, ' ');
			nc = nc.replace(/\s$/, '');
			nc = nc.replace(/^\s/, '');
			if (nc === '' || nc === ' ') {
				ob.removeAttribute('class');
			} else {
				ob.className = nc;
			}
		}
	}
}

function P7_BCBgetCSSPre(){
	var i, dV, pre = ['animationDuration', 'WebkitAnimationDuration'];
	var c = 'none', cssPre = ['', '-webkit-'];
	dV = document.createElement('div');
	for (i = 0; i < pre.length; i++) {
		if (dV.style[pre[i]] !== undefined) {
			c = cssPre[i];
			break;
		}
	}
	return c;
}
