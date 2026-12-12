// مواعيد ري النباتات — حساب الموعد القادم
function nextDue(lastISO, everyDays) {
  var last = new Date(lastISO);
  if (isNaN(last) || !(everyDays > 0)) return null;
  var d = new Date(last.getTime());
  d.setDate(d.getDate() + Number(everyDays));
  return d;
}
function daysLeft(lastISO, everyDays, now) {
  var due = nextDue(lastISO, everyDays);
  if (!due) return null;
  var today = new Date(now || Date.now());
  var a = Date.UTC(due.getFullYear(), due.getMonth(), due.getDate());
  var b = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((a - b) / 86400000);
}
function status(lastISO, everyDays, now) {
  var n = daysLeft(lastISO, everyDays, now);
  if (n === null) return { key: 'na', label: '—' };
  if (n < 0) return { key: 'late', label: 'متأخر ' + Math.abs(n) + ' يوم' };
  if (n === 0) return { key: 'today', label: 'اسقِ اليوم' };
  if (n === 1) return { key: 'soon', label: 'بكرة' };
  return { key: 'ok', label: 'بعد ' + n + ' يوم' };
}
if (typeof module !== 'undefined') module.exports = { nextDue: nextDue, daysLeft: daysLeft, status: status };
