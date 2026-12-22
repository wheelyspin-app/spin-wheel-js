/**
 * spin-wheel.js
 * A tiny, dependency-free spinning wheel for the browser (HTML canvas).
 * Fair picks with crypto.getRandomValues, optional weights, smooth easing.
 *
 * Full-featured version with 170+ wheels and 59 templates: https://wheelyspin.com/
 * MIT License
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SpinWheel = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DEFAULT_COLORS = ['#ef4444', '#f59e0b', '#fbbf24', '#22c55e', '#14b8a6', '#3b82f6', '#8b5cf6', '#ec4899'];

  // Uniform random number in [0, 1) from the Web Crypto API
  function secureRandom() {
    var u = new Uint32Array(1);
    (typeof crypto !== 'undefined' ? crypto : require('crypto').webcrypto).getRandomValues(u);
    return u[0] / 4294967296;
  }

  // Pick an index using optional weights (all 1 by default)
  function pickIndex(weights) {
    var total = 0, i;
    for (i = 0; i < weights.length; i++) total += weights[i];
    var r = secureRandom() * total;
    for (i = 0; i < weights.length; i++) {
      if (r < weights[i]) return i;
      r -= weights[i];
    }
    return weights.length - 1;
  }

  function SpinWheel(canvas, options) {
    options = options || {};
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.colors = options.colors || DEFAULT_COLORS;
    this.duration = options.duration || 4000;
    this.angle = 0; // radians; the pointer sits at angle 0 (right side)
    this.spinning = false;
    this.setItems(options.items || ['Yes', 'No']);
  }

  SpinWheel.prototype.setItems = function (items) {
    // items: ['A', 'B'] or [{ label: 'A', weight: 2 }, ...]
    this.items = items.map(function (it) {
      return typeof it === 'string' ? { label: it, weight: 1 } : { label: it.label, weight: it.weight || 1 };
    });
    this.draw();
  };

  // Slices are sized by weight so the visible wheel matches the real odds
  SpinWheel.prototype._slices = function () {
    var total = 0, start = 0, out = [];
    this.items.forEach(function (it) { total += it.weight; });
    for (var i = 0; i < this.items.length; i++) {
      var size = (this.items[i].weight / total) * Math.PI * 2;
      out.push({ start: start, end: start + size });
      start += size;
    }
    return out;
  };

  SpinWheel.prototype.draw = function () {
    var ctx = this.ctx, w = this.canvas.width, c = w / 2, r = c - 8, self = this;
    ctx.clearRect(0, 0, w, w);
    this._slices().forEach(function (s, i) {
      ctx.beginPath();
      ctx.moveTo(c, c);
      ctx.arc(c, c, r, self.angle + s.start, self.angle + s.end);
      ctx.closePath();
      ctx.fillStyle = self.colors[i % self.colors.length];
      ctx.fill();
      ctx.save();
      ctx.translate(c, c);
      ctx.rotate(self.angle + (s.start + s.end) / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#111';
      ctx.font = 'bold ' + Math.max(12, Math.round(w / 22)) + 'px system-ui, sans-serif';
      ctx.fillText(self.items[i].label, r - 14, 6);
      ctx.restore();
    });
  };

  // Spin and resolve with the winning label. The winner is chosen first,
  // then the wheel animates to land on it, so the result is always fair.
  SpinWheel.prototype.spin = function () {
    var self = this;
    if (this.spinning) return Promise.reject(new Error('Already spinning'));
    this.spinning = true;
    var idx = pickIndex(this.items.map(function (it) { return it.weight; }));
    var s = this._slices()[idx];
    var landAt = s.start + (s.end - s.start) * (0.15 + 0.7 * secureRandom());
    var turns = 5 + Math.floor(secureRandom() * 3);
    var from = this.angle, full = Math.PI * 2;
    // Smallest angle past `turns` full rotations that puts landAt under the pointer
    var target = -landAt + full * Math.ceil((from + full * turns + landAt) / full);
    var t0 = null, dur = this.duration;
    return new Promise(function (resolve) {
      function frame(now) {
        if (t0 === null) t0 = now;
        var p = Math.min(1, (now - t0) / dur);
        var eased = 1 - Math.pow(1 - p, 4); // ease-out quart
        self.angle = from + (target - from) * eased;
        self.draw();
        if (p < 1) return requestAnimationFrame(frame);
        self.spinning = false;
        resolve(self.items[idx].label);
      }
      requestAnimationFrame(frame);
    });
  };

  SpinWheel.pickIndex = pickIndex;
  return SpinWheel;
});
