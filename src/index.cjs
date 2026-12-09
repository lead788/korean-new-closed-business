'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchNewBusinesses: { path: "/rest/biz_search_fresh", method: "POST" },
	searchClosedBusinesses: { path: "/rest/biz_search_closed", method: "POST" },
};

/** 신설 사업자·법인 검색 */
function searchNewBusinesses(input, options) {
	return request(OPS.searchNewBusinesses, input, options);
}

/** 휴·폐업 변동 사업자 검색 */
function searchClosedBusinesses(input, options) {
	return request(OPS.searchClosedBusinesses, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchNewBusinesses: bind(searchNewBusinesses),
		searchClosedBusinesses: bind(searchClosedBusinesses),
	};
}

module.exports = searchNewBusinesses;
module.exports.default = searchNewBusinesses;
Object.assign(module.exports, { searchNewBusinesses, searchClosedBusinesses, createClient, ApickError });
