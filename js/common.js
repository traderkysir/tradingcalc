// TradingCalc — common.js

document.addEventListener('DOMContentLoaded', function () {
  // Search filtering
  var searchInput = document.getElementById('toolSearch');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      var q = this.value.toLowerCase().trim();
      document.querySelectorAll('.tool-card').forEach(function (card) {
        card.style.display = q === '' || card.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
      document.querySelectorAll('.section').forEach(function (sec) {
        var visible = Array.from(sec.querySelectorAll('.tool-card')).some(c => c.style.display !== 'none');
        sec.style.display = visible ? '' : 'none';
      });
    });
  }
});

// Format currency
function fmtCurrency(val, symbol) {
  symbol = symbol || '$';
  var abs = Math.abs(val);
  var str;
  if (abs >= 1e6) str = (abs / 1e6).toFixed(2) + 'M';
  else if (abs >= 1e3) str = abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  else str = abs.toFixed(2);
  return (val < 0 ? '-' : '') + symbol + str;
}

// Format percentage
function fmtPct(val, dec) {
  dec = dec !== undefined ? dec : 2;
  return (Math.round(val * Math.pow(10, dec)) / Math.pow(10, dec)).toFixed(dec) + '%';
}

// Round helper
function round(val, dec) {
  return Math.round(val * Math.pow(10, dec)) / Math.pow(10, dec);
}

// Get number from input
function getNum(id) {
  var el = document.getElementById(id);
  if (!el) return NaN;
  var v = parseFloat(el.value);
  return isNaN(v) ? NaN : v;
}

// Get select value
function getSel(id) {
  var el = document.getElementById(id);
  return el ? el.value : '';
}

// Show result box
function showResult(boxId) {
  var box = document.getElementById(boxId);
  if (box) {
    box.classList.add('show');
    setTimeout(function () {
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  }
}

// Set result value with positive/negative class
function setVal(id, val, prefix, suffix, decimals) {
  var el = document.getElementById(id);
  if (!el) return;
  decimals = decimals !== undefined ? decimals : 2;
  prefix = prefix || '';
  suffix = suffix || '';
  var num = parseFloat(val);
  el.textContent = prefix + Math.abs(num).toFixed(decimals) + suffix;
  el.classList.remove('pos', 'neg', 'positive', 'negative');
  if (num > 0) el.classList.add('pos');
  else if (num < 0) el.classList.add('neg');
}
