(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.StarTrail = root.StarTrail || {};
    root.StarTrail.levels = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // 12 个手工关卡：节点坐标 0-100，边 [a,b]。
  // 全部满足：连通、奇点 0 或 2、边数 >= 3。
  var LEVELS = [
    {
      id: 1, name: '小三角', tip: '从任意一颗星开始，回到起点。',
      nodes: [[50, 20], [20, 78], [80, 78]],
      edges: [[0, 1], [1, 2], [2, 0]]
    },
    {
      id: 2, name: '方舟', tip: '四条边，一笔走完。',
      nodes: [[28, 22], [72, 22], [72, 78], [28, 78]],
      edges: [[0, 1], [1, 2], [2, 3], [3, 0]]
    },
    {
      id: 3, name: '小屋', tip: '从亮着金圈的星开始。',
      nodes: [[28, 55], [72, 55], [72, 82], [28, 82], [50, 22]],
      edges: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4]]
    },
    {
      id: 4, name: '蝴蝶', tip: '两个三角形共用一个顶点。',
      nodes: [[50, 50], [25, 25], [25, 75], [75, 25], [75, 75]],
      edges: [[0, 1], [1, 2], [2, 0], [0, 3], [3, 4], [4, 0]]
    },
    {
      id: 5, name: '星芒', tip: '五角星里有交叉线，先看再走。',
      nodes: [[50, 12], [86, 38], [72, 82], [28, 82], [14, 38]],
      edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [2, 4], [4, 1], [1, 3], [3, 0]]
    },
    {
      id: 6, name: '梯子', tip: '从中间那颗奇点星开始。',
      nodes: [[25, 30], [50, 30], [75, 30], [25, 70], [50, 70], [75, 70]],
      edges: [[0, 1], [1, 2], [3, 4], [4, 5], [0, 3], [1, 4], [2, 5]]
    },
    {
      id: 7, name: '双三角', tip: '两座岛之间只有一座桥。',
      nodes: [[20, 25], [40, 25], [30, 45], [60, 55], [80, 55], [70, 75]],
      edges: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [2, 3]]
    },
    {
      id: 8, name: '钻石', tip: '钻石下面还有一颗尾巴星。',
      nodes: [[50, 18], [78, 45], [50, 72], [22, 45], [50, 92]],
      edges: [[0, 1], [1, 2], [2, 3], [3, 0], [2, 4]]
    },
    {
      id: 9, name: '六芒', tip: '外圈六边形，里面还有一个小三角。',
      nodes: [[50, 12], [83, 31], [83, 69], [50, 88], [17, 69], [17, 31]],
      edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 2], [2, 4], [4, 0]]
    },
    {
      id: 10, name: '三径', tip: '三条路都通向同一颗星。',
      nodes: [[20, 50], [80, 50], [35, 25], [65, 25], [35, 50], [35, 75], [65, 75]],
      edges: [[0, 2], [2, 3], [3, 1], [0, 4], [4, 1], [0, 5], [5, 6], [6, 1]]
    },
    {
      id: 11, name: '风筝', tip: '尾巴有两节，别漏掉。',
      nodes: [[50, 15], [78, 40], [50, 65], [22, 40], [50, 88], [50, 76]],
      edges: [[0, 1], [1, 2], [2, 3], [3, 0], [2, 5], [5, 4]]
    },
    {
      id: 12, name: '大三角', tip: '每条边中间多了一颗星。',
      nodes: [[50, 15], [85, 80], [15, 80], [67.5, 47.5], [50, 80], [32.5, 47.5]],
      edges: [[0, 3], [3, 1], [1, 4], [4, 2], [2, 5], [5, 0]]
    }
  ];

  function edgeKey(a, b) {
    return a < b ? a + '-' + b : b + '-' + a;
  }

  function degrees(level) {
    var d = level.nodes.map(function () { return 0; });
    level.edges.forEach(function (e) { d[e[0]]++; d[e[1]]++; });
    return d;
  }

  function oddNodes(level) {
    var d = degrees(level);
    var out = [];
    d.forEach(function (v, i) { if (v % 2 === 1) out.push(i); });
    return out;
  }

  function isConnected(level) {
    if (!level.nodes.length) return false;
    var adj = level.nodes.map(function () { return []; });
    level.edges.forEach(function (e) { adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); });
    var seen = {};
    var stack = [0];
    seen[0] = true;
    var count = 0;
    while (stack.length) {
      var v = stack.pop();
      count++;
      adj[v].forEach(function (w) {
        if (!seen[w]) { seen[w] = true; stack.push(w); }
      });
    }
    return count === level.nodes.length;
  }

  function validateLevel(level) {
    var errors = [];
    if (!level || !level.nodes || !level.edges) return ['缺少节点/边'];
    if (level.nodes.length < 3) errors.push('节点少于 3');
    if (level.edges.length < 3) errors.push('边少于 3');
    var seen = {};
    level.edges.forEach(function (e) {
      if (e[0] === e[1]) errors.push('自环 ' + e.join('-'));
      if (e[0] < 0 || e[1] < 0 || e[0] >= level.nodes.length || e[1] >= level.nodes.length) {
        errors.push('端点越界 ' + e.join('-'));
      }
      var k = edgeKey(e[0], e[1]);
      if (seen[k]) errors.push('重复边 ' + k);
      seen[k] = true;
    });
    if (!isConnected(level)) errors.push('不连通');
    var odd = oddNodes(level);
    if (odd.length !== 0 && odd.length !== 2) errors.push('奇点数=' + odd.length + '（必须 0 或 2）');
    return errors;
  }

  return {
    LEVELS: LEVELS,
    edgeKey: edgeKey,
    degrees: degrees,
    oddNodes: oddNodes,
    isConnected: isConnected,
    validateLevel: validateLevel
  };
});
