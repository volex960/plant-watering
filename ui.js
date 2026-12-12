(function () {
  var KEY = 'vz_plants_v1';
  var plants = [];
  try { plants = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { plants = []; }
  function $(id) { return document.getElementById(id); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(plants)); } catch (e) {} }
  function today() { var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
  function render() {
    var box = $('list'); box.innerHTML = '';
    plants.sort(function (a, b) { return (daysLeft(a.last, a.every) || 0) - (daysLeft(b.last, b.every) || 0); });
    plants.forEach(function (p, i) {
      var st = status(p.last, p.every);
      var row = document.createElement('div'); row.className = 'pl';
      row.innerHTML = '<div><div class="nm"></div><div class="sub"></div></div>' +
        '<div style="display:flex;gap:6px;align-items:center"><span class="tag ' + st.key + '"></span>' +
        '<button class="mini">سقيت</button><button class="mini">حذف</button></div>';
      row.querySelector('.nm').textContent = p.name;
      row.querySelector('.sub').textContent = 'كل ' + p.every + ' يوم · آخر سقاية ' + p.last;
      row.querySelector('.tag').textContent = st.label;
      var btns = row.querySelectorAll('button');
      btns[0].onclick = function () { plants[i].last = today(); save(); render(); };
      btns[1].onclick = function () { plants.splice(i, 1); save(); render(); };
      box.appendChild(row);
    });
    $('empty').hidden = plants.length > 0;
  }
  $('last').value = today();
  $('add').onclick = function () {
    var n = $('name').value.trim(), e = Number($('every').value), l = $('last').value || today();
    if (!n || !(e > 0)) { $('name').focus(); return; }
    plants.push({ name: n, every: e, last: l });
    $('name').value = ''; save(); render();
  };
  render();
})();
