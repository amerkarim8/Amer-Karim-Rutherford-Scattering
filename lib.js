/* Amer Karim - Rutherford Scattering
 * The distance of closest approach of an alpha particle to a nucleus, the
 * kinetic energy it needs, and what that says about the size of the nucleus.
 * Arabic messages, no DOM.
 */
(function (root, factory) {
  if (typeof module === 'object' && module && module.exports) {
    module.exports = factory();
  } else {
    root.Rutherford = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var E = 1.602176634e-19;
  var EPS0 = 8.8541878128e-12;
  var K = 1 / (4 * Math.PI * EPS0);
  var MEV = 1e6 * E;

  var TARGETS = [
    { key: 'gold', label: 'ذهب', z: 79 },
    { key: 'silver', label: 'فضة', z: 47 },
    { key: 'copper', label: 'نحاس', z: 29 },
    { key: 'aluminium', label: 'ألومنيوم', z: 13 }
  ];

  function num(value, name) {
    var n = typeof value === 'string' ? Number(value) : value;
    if (typeof n !== 'number' || !isFinite(n)) {
      throw new TypeError(name + ' لازم يكون رقم');
    }
    return n;
  }

  function positive(value, name) {
    var n = num(value, name);
    if (n <= 0) {
      throw new Error(name + ' لازم يكون أكبر من صفر');
    }
    return n;
  }

  function target(key) {
    var found = TARGETS.filter(function (t) { return t.key === key; })[0];
    if (!found) {
      throw new Error('عنصر غير معروف "' + key + '"');
    }
    return found;
  }

  // The alpha carries two elementary charges, the nucleus Z of them.
  function closestApproach(energyMev, targetZ) {
    var energy = positive(energyMev, 'الطاقة الحركية') * MEV;
    var z = positive(targetZ, 'العدد الذري');
    var d = K * 2 * z * E * E / energy;
    return {
      energyMev: energyMev,
      energyJ: energy,
      targetZ: z,
      distanceM: d,
      distanceFm: d * 1e15
    };
  }

  function energyForDistance(distanceFm, targetZ) {
    var d = positive(distanceFm, 'المسافة') * 1e-15;
    var z = positive(targetZ, 'العدد الذري');
    var energy = K * 2 * z * E * E / d;
    return {
      distanceFm: distanceFm,
      targetZ: z,
      energyJ: energy,
      energyMev: energy / MEV
    };
  }

  function alphaSpeed(energyMev) {
    var energy = positive(energyMev, 'الطاقة الحركية') * MEV;
    var mass = 6.6446573357e-27;
    var v = Math.sqrt(2 * energy / mass);
    return {
      speed: v,
      fractionOfC: v / 299792458
    };
  }

  function compare(energyMev) {
    var energy = energyMev === undefined ? 5 : energyMev;
    return TARGETS.map(function (t) {
      var row = closestApproach(energy, t.z);
      return {
        key: t.key,
        label: t.label,
        z: t.z,
        distanceFm: row.distanceFm
      };
    });
  }

  return {
    constants: { k: K, elementaryCharge: E, mev: MEV },
    targetList: TARGETS,
    target: target,
    closestApproach: closestApproach,
    energyForDistance: energyForDistance,
    alphaSpeed: alphaSpeed,
    compare: compare
  };
});
