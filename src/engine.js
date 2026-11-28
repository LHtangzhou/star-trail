(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./levels.js'));
  } else {
    root.StarTrail = root.StarTrail || {};
    root.StarTrail.engine = factory(root.StarTrail.levels);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (levels) {
  'use strict';

  var edgeKey = levels.edgeKey;
  var oddNodes = levels.oddNodes;

  function buildAdjacency(level) {
    var adj = level.nodes.map(function () { return []; });
    level.edges.forEach(function (e) {
      var k = edgeKey(e[0], e[1]);
      adj[e[0]].push({ to: e[1], key: k });
      adj[e[1]].push({ to: e[0], key: k });
    });
    return adj;
  }

  // Hierholzer：返回覆盖所有边的节点序列；不合法返回 null。
  function solveLevel(level, start) {
    var odd = oddNodes(level);
    if (start === undefined || start === null) {
      start = odd.length === 2 ? odd[0] : 0;
    }
    if (odd.length === 2 && start !== odd[0] && start !== odd[1]) return null;
    if (odd.length === 0 && (start < 0 || start >= level.nodes.length)) return null;

    var adj = buildAdjacency(level);
    var used = {};
    var stack = [start];
    var path = [];
    while (stack.length) {
      var v = stack[stack.length - 1];
      var next = null;
      for (var i = 0; i < adj[v].length; i++) {
        if (!used[adj[v][i].key]) { next = adj[v][i]; break; }
      }
      if (next) {
        used[next.key] = true;
        stack.push(next.to);
      } else {
        path.push(stack.pop());
      }
    }
    path.reverse();
    if (Object.keys(used).length !== level.edges.length) return null;
    return path;
  }

  function isSolvedPath(level, path) {
    if (!path || path.length !== level.edges.length + 1) return false;
    var seen = {};
    for (var i = 0; i < path.length - 1; i++) {
      var k = edgeKey(path[i], path[i + 1]);
      var exists = level.edges.some(function (e) { return edgeKey(e[0], e[1]) === k; });
      if (!exists || seen[k]) return false;
      seen[k] = true;
    }
    return Object.keys(seen).length === level.edges.length;
  }

  function createGame(level) {
    var adj = buildAdjacency(level);
    var validStarts = (function () {
      var odd = oddNodes(level);
      if (odd.length === 2) return odd.slice();
      return level.nodes.map(function (_, i) { return i; });
    })();

    var used = {};
    var path = [];
    var current = null;
    var mistakes = 0;
    var status = 'idle';

    function reset() {
      used = {};
      path = [];
      current = null;
      mistakes = 0;
      status = 'idle';
    }

    function start(node) {
      if (validStarts.indexOf(node) === -1) return { ok: false, reason: 'invalid-start' };
      used = {};
      path = [node];
      current = node;
      mistakes = 0;
      status = 'playing';
      return { ok: true };
    }

    function stars() {
      if (mistakes === 0) return 3;
      if (mistakes <= 2) return 2;
      return 1;
    }

    function move(node) {
      if (status === 'won') return { ok: false, reason: 'won' };
      if (status === 'idle') return start(node);
      if (node === current) return { ok: false, reason: 'same' };

      var edge = null;
      for (var i = 0; i < adj[current].length; i++) {
        if (adj[current][i].to === node) { edge = adj[current][i]; break; }
      }
      if (!edge) {
        mistakes++;
        return { ok: false, reason: 'not-adjacent' };
      }
      if (used[edge.key]) {
        mistakes++;
        return { ok: false, reason: 'used' };
      }

      used[edge.key] = true;
      path.push(node);
      current = node;
      if (Object.keys(used).length === level.edges.length) {
        status = 'won';
        return { ok: true, won: true, stars: stars() };
      }
      return { ok: true };
    }

    function undo() {
      if (path.length <= 1) return { ok: false, reason: 'nothing' };
      var last = path.pop();
      var prev = path[path.length - 1];
      delete used[edgeKey(prev, last)];
      current = prev;
      status = 'playing';
      return { ok: true };
    }

    function canFinish(from, usedSet, remaining) {
      if (remaining === 0) return true;
      for (var i = 0; i < adj[from].length; i++) {
        var e = adj[from][i];
        if (usedSet[e.key]) continue;
        usedSet[e.key] = true;
        if (canFinish(e.to, usedSet, remaining - 1)) {
          delete usedSet[e.key];
          return true;
        }
        delete usedSet[e.key];
      }
      return false;
    }

    function hint() {
      if (status === 'won') return null;

      if (status === 'idle') {
        for (var s = 0; s < validStarts.length; s++) {
          var p = solveLevel(level, validStarts[s]);
          if (p && p.length > 1) {
            return { a: p[0], b: p[1], key: edgeKey(p[0], p[1]) };
          }
        }
        return null;
      }

      var remaining = level.edges.length - Object.keys(used).length;
      if (remaining <= 0) return null;
      for (var i = 0; i < adj[current].length; i++) {
        var e = adj[current][i];
        if (used[e.key]) continue;
        var trial = {};
        Object.keys(used).forEach(function (k) { trial[k] = true; });
        trial[e.key] = true;
        if (canFinish(e.to, trial, remaining - 1)) {
          return { a: current, b: e.to, key: e.key };
        }
      }
      return null;
    }

    return {
      level: level,
      get current() { return current; },
      get path() { return path.slice(); },
      get mistakes() { return mistakes; },
      get status() { return status; },
      get usedCount() { return Object.keys(used).length; },
      get totalEdges() { return level.edges.length; },
      validStarts: validStarts,
      isUsed: function (a, b) { return !!used[edgeKey(a, b)]; },
      start: start,
      move: move,
      undo: undo,
      reset: reset,
      hint: hint,
      stars: stars,
      canFinish: function (from) {
        var trial = {};
        Object.keys(used).forEach(function (k) { trial[k] = true; });
        return canFinish(from, trial, level.edges.length - Object.keys(used).length);
      }
    };
  }

  return {
    buildAdjacency: buildAdjacency,
    solveLevel: solveLevel,
    isSolvedPath: isSolvedPath,
    createGame: createGame
  };
});
