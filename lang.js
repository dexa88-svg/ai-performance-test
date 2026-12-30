(function () {
  var pick = function pickLang(stored, deviceLangs, available) {
	if (available.includes(stored)) return stored;
	for (const l of deviceLangs || []) {
		const base = String(l).toLowerCase().split("-")[0];
		const id = base === "uk" ? "ua" : base;
		if (available.includes(id)) return id;
	}
	return available[0];
};
  if (/bot|crawl|spider|slurp/i.test(navigator.userAgent)) return;
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var l = pick(saved, navigator.languages || [navigator.language], ["en","nl","ru","ua"]);
  if (l !== 'en') location.replace('/ai-performance-test/' + l + location.pathname.slice(20) + location.search + location.hash);
})();
