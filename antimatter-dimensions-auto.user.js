// ==UserScript==
// @name         Antimatter Dimensions 開荒自動化 (首次現實前)
// @namespace    https://ivark.github.io/AntimatterDimensions/
// @version      2.26.0
// @description  依攻略自動執行全流程 (10 AM → 首次現實 → 第 2~30 次現實 → 自動機協作+自動匯入Ninja/符文過濾器/古文字/黑洞 → Cel-1~Cel-6 全自動化 → Cel-7 佩勒 66 組研究樹 → 終局)
// @author       x11335252
// @homepageURL  https://github.com/x11335252/antimatter-dimensions-tw-userscripts
// @downloadURL  https://raw.githubusercontent.com/x11335252/antimatter-dimensions-tw-userscripts/main/antimatter-dimensions-auto.user.js
// @updateURL    https://raw.githubusercontent.com/x11335252/antimatter-dimensions-tw-userscripts/main/antimatter-dimensions-auto.user.js
// @match        https://ivark.github.io/AntimatterDimensions/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  "use strict";

  const EC_PLAN = [{"label":"EC1×1","type":"EC","ecId":1,"comp":1,"tt":130,"tree":"11,22,32,42,51,61,72,82,92,102,111,121,131,141,151,161,171|1"},{"label":"EC2×1","type":"EC","ecId":2,"comp":1,"tt":135,"tree":"11,22,32,42,51,61,73,83,93,103,111,121,131,141,151,161,171|2"},{"label":"EC1×2","type":"EC","ecId":1,"comp":2,"tt":140,"tree":"11,21,22,32,42,51,61,72,82,92,102,111,121,131,141,151,161,162,171|1"},{"label":"EC3×1","type":"EC","ecId":3,"comp":1,"tt":140,"tree":"11,22,32,42,51,61,71,81,91,101,111,122,132,142,151,161,162,171|3"},{"label":"EC4×1","type":"EC","ecId":4,"comp":1,"tt":142,"tree":"11,22,32,33,42,51,61,73,83,93,103,111,123,133,143|4"},{"label":"EC5×1","type":"EC","ecId":5,"comp":1,"tt":147,"tree":"11,21,22,32,42,51|5"},{"label":"EC1×3","type":"EC","ecId":1,"comp":3,"tt":147,"tree":"11,21,22,32,33,42,51,61,62,72,82,92,102,111,121,131,141,151,161,162,171|1"},{"label":"EC3×2","type":"EC","ecId":3,"comp":2,"tt":155,"tree":"11,21,22,31,32,33,41,42,51,61,62,71,81,91,101,111,121,131,141,151,161,162,171|3"},{"label":"EC2×2","type":"EC","ecId":2,"comp":2,"tt":157,"tree":"11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,121,131,141,151,161,162,171|2"},{"label":"EC6×1","type":"EC","ecId":6,"comp":1,"tt":160,"tree":"11,22,32,33,42,51,61,62,72,82,92,102,111,121,131,141|6"},{"label":"EC1×4","type":"EC","ecId":1,"comp":4,"tt":163,"tree":"11,21,22,31,32,33,41,42,51,61,62,72,82,92,102,111,121,131,141,151,161,162,171|1"},{"label":"EC3×3","type":"EC","ecId":3,"comp":3,"tt":163,"tree":"11,21,22,31,32,33,41,42,51,61,62,72,82,92,102,111,121,131,141,151,161,162,171|3"},{"label":"EC7×1","type":"EC","ecId":7,"comp":1,"tt":166,"tree":"11,21,22,32,42,51,61,62,71,81,91,101,111|7"},{"label":"EC4×2","type":"EC","ecId":4,"comp":2,"tt":170,"tree":"11,22,32,42,51,61,73,83,93,103,111,123,133,143,151,162,171|4"},{"label":"EC4×3","type":"EC","ecId":4,"comp":3,"tt":175,"tree":"11,22,32,33,42,51,61,62,73,83,93,103,111,123,133,143,151,162,171|4"},{"label":"EC6×2","type":"EC","ecId":6,"comp":2,"tt":176,"tree":"11,21,22,32,42,51,61,62,72,82,92,102,111,121,131,141,151,162|6"},{"label":"EC1×5","type":"EC","ecId":1,"comp":5,"tt":176,"tree":"11,21,22,31,32,33,41,42,51,61,62,72,82,92,102,111,121,131,141,151,161,162,171|1"},{"label":"EC5×2","type":"EC","ecId":5,"comp":2,"tt":182,"tree":"11,22,32,42,51,61,72,82,92,102,111|5"},{"label":"EC2×3","type":"EC","ecId":2,"comp":3,"tt":182,"tree":"11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,121,131,141,151,161,162,171|2"},{"label":"EC3×4","type":"EC","ecId":3,"comp":4,"tt":182,"tree":"11,21,22,31,32,33,41,42,51,61,62,72,82,92,102,111,121,131,141,151,161,162,171|3"},{"label":"EC7×2","type":"EC","ecId":7,"comp":2,"tt":193,"tree":"11,21,22,31,32,33,41,42,51,61,62,71,81,91,101,111,121,131,141|7"},{"label":"EC5×3","type":"EC","ecId":5,"comp":3,"tt":200,"tree":"11,22,32,42,51,61,72,82,92,102,111,121,131,141|5"},{"label":"EC8×1","type":"EC","ecId":8,"comp":1,"tt":200,"tree":"11,22,32,42,51,61,73,83,93,103,111,123,133,143,151,162|8"},{"label":"EC3×5","type":"EC","ecId":3,"comp":5,"tt":200,"tree":"11,21,22,31,32,33,41,42,51,61,62,72,82,92,102,111,121,131,141,151,161,162,171|3"},{"label":"EC6×3","type":"EC","ecId":6,"comp":3,"tt":200,"tree":"11,21,22,32,33,42,51,61,62,72,82,92,102,111,121,131,141,151,161,162,171|6"},{"label":"EC2×4","type":"EC","ecId":2,"comp":4,"tt":200,"tree":"11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,121,131,141,151,161,162,171|2"},{"label":"EC5×4","type":"EC","ecId":5,"comp":4,"tt":215,"tree":"11,21,22,32,42,51,61,62,72,82,92,102,111,121,131,141,151|5"},{"label":"EC7×3","type":"EC","ecId":7,"comp":3,"tt":215,"tree":"11,21,22,31,32,33,41,42,51,61,62,71,81,91,101,111,121,131,141,151,161,162|7"},{"label":"EC2×5","type":"EC","ecId":2,"comp":5,"tt":240,"tree":"11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,121,131,141,151,161,162,171|2"},{"label":"EC5×5","type":"EC","ecId":5,"comp":5,"tt":245,"tree":"11,21,22,32,33,42,51,61,62,72,82,92,102,111,121,131,141,151,161,162,171|5"},{"label":"EC4×4","type":"EC","ecId":4,"comp":4,"tt":245,"tree":"11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,123,133,143,151,161,162,171|4"},{"label":"EC6×4","type":"EC","ecId":6,"comp":4,"tt":264,"tree":"11,21,22,31,32,33,41,42,51,61,62,72,82,92,102,111,121,131,141,151,161,162,171|6"},{"label":"EC7×4","type":"EC","ecId":7,"comp":4,"tt":264,"tree":"11,21,22,31,32,33,41,42,51,61,62,71,81,91,101,111,121,131,141,151,161,162,171|7"},{"label":"EC8×2","type":"EC","ecId":8,"comp":2,"tt":310,"tree":"11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,123,133,143,151,161,162,171|8"},{"label":"EC6×5","type":"EC","ecId":6,"comp":5,"tt":320,"tree":"11,21,22,31,32,33,41,42,51,61,62,72,82,92,102,111,121,131,141,151,161,162,171|6"},{"label":"EC4×5","type":"EC","ecId":4,"comp":5,"tt":370,"tree":"11,22,32,42,51,61,73,83,93,103,111,123,133,143,151,162,171,181|4"},{"label":"EC8×3","type":"EC","ecId":8,"comp":3,"tt":450,"tree":"11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,123,133,143,151,161,162,171,181|8"},{"label":"EC9×1","type":"EC","ecId":9,"comp":1,"tt":522,"tree":"11,22,32,42,51,61,73,83,93,103,111,121,131,141,151,161,162,171|9"},{"label":"EC9×2","type":"EC","ecId":9,"comp":2,"tt":575,"tree":"11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,121,131,141,151,161,162,171|9"},{"label":"EC8×4","type":"EC","ecId":8,"comp":4,"tt":600,"tree":"11,21,22,31,32,33,42,51,61,62,73,83,93,103,111,123,133,143,151,161,162,171,181|8"},{"label":"EC9×3","type":"EC","ecId":9,"comp":3,"tt":660,"tree":"11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,121,131,141,151,161,162,171|9"},{"label":"EC9×4","type":"EC","ecId":9,"comp":4,"tt":760,"tree":"11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,121,131,141,151,161,162,171,181|9"},{"label":"EC8×5","type":"EC","ecId":8,"comp":5,"tt":825,"tree":"11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,123,133,143,151,161,162,171,181|8"},{"label":"EC9×5","type":"EC","ecId":9,"comp":5,"tt":830,"tree":"11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,121,131,141,151,161,162,171,181|9"},{"label":"EC10×1","type":"EC","ecId":10,"comp":1,"tt":858,"tree":"11,21,22,31,32,33,41,42,51,61,62,71,81,91,101,111,121,131,141,151,161,171,181|10"},{"label":"EC7×5","type":"EC","ecId":7,"comp":5,"tt":858,"tree":"11,21,22,31,32,33,41,42,51,61,62,71,81,91,101,111,121,131,141,151,161,162,171,181,193,214|7"},{"label":"EC10×2","type":"EC","ecId":10,"comp":2,"tt":1820,"tree":"11,21,22,31,32,33,41,42,51,61,62,71,81,91,101,111,121,131,141,151,161,171,181,191,193,211,214|10"},{"label":"EC10×3","type":"EC","ecId":10,"comp":3,"tt":2050,"tree":"11,21,22,31,32,33,41,42,51,61,62,71,81,91,101,111,121,131,141,151,161,171,181,192,193,214|10"},{"label":"EC10×4","type":"EC","ecId":10,"comp":4,"tt":2740,"tree":"11,21,22,31,32,33,41,42,51,61,62,71,81,91,101,111,121,131,141,151,161,171,181,191,192,193,211,213,214|10"},{"label":"EC10×5","type":"EC","ecId":10,"comp":5,"tt":4135,"tree":"11,21,22,31,32,33,41,42,51,61,62,71,81,91,101,111,121,131,141,151,161,171,181,191,192,193,211,213,214,222,231|10"},{"label":"EC11×1","type":"EC","ecId":11,"comp":1,"tt":4870,"tree":"11,21,22,31,32,33,41,42,51,61,62,71,81,91,101,111,121,131,141,151,161,162,171,181,191,192,193,211,213,222,225,231,233|11"},{"label":"EC11×2","type":"EC","ecId":11,"comp":2,"tt":4870,"tree":"11,21,22,31,32,33,41,42,51,61,62,71,81,91,101,111,121,131,141,151,161,162,171,181,191,192,193,211,213,222,225,231,233|11"},{"label":"EC11×3","type":"EC","ecId":11,"comp":3,"tt":5950,"tree":"11,21,22,31,32,41,42,51,61,62,71,81,91,101,111,123,133,143,151,161,162,171,181,191,192,193,211,212,213,222,223,225,231,233|11"},{"label":"EC11×4","type":"EC","ecId":11,"comp":4,"tt":5950,"tree":"11,21,22,31,32,41,42,51,61,62,71,81,91,101,111,123,133,143,151,161,162,171,181,191,192,193,211,212,213,222,223,225,231,233|11"},{"label":"EC11×5","type":"EC","ecId":11,"comp":5,"tt":5950,"tree":"11,21,22,31,32,41,42,51,61,62,71,81,91,101,111,123,133,143,151,161,162,171,181,191,192,193,211,212,213,222,223,225,231,233|11"},{"label":"EC12×1","type":"EC","ecId":12,"comp":1,"tt":9800,"tree":"11,21,22,31,32,41,42,51,61,62,73,83,93,103,111,122,132,142,151,161,162,171,181,191,193,211,212,213,214,222,224,226,227,232,234|12"},{"label":"EC12×2","type":"EC","ecId":12,"comp":2,"tt":9800,"tree":"11,21,22,31,32,41,42,51,61,62,73,83,93,103,111,122,132,142,151,161,162,171,181,191,193,211,212,213,214,222,224,226,227,232,234|12"},{"label":"EC12×3","type":"EC","ecId":12,"comp":3,"tt":10750,"tree":"11,21,22,31,32,41,42,51,61,62,73,83,93,103,111,122,132,142,151,161,162,171,181,191,193,211,212,213,214,222,224,226,227,232,234|12"},{"label":"EC12×4","type":"EC","ecId":12,"comp":4,"tt":11200,"tree":"11,21,22,31,32,41,42,51,61,62,73,83,93,103,111,122,132,142,151,161,162,171,181,191,193,211,212,213,214,222,224,226,227,232,234|12"},{"label":"EC12×5","type":"EC","ecId":12,"comp":5,"tt":12350,"tree":"11,21,22,31,32,41,42,51,61,62,73,83,93,103,111,122,132,142,151,161,162,171,181,191,193,211,212,213,214,222,224,226,227,232,234|12"}];
  const CEL7_EC_PLAN = [{"label":"EC3×1 🔴","type":"EC","ecId":3,"comp":1,"tt":143,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171|3"},{"label":"EC2×1","type":"EC","ecId":2,"comp":1,"tt":145,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171|2"},{"label":"EC1×1","type":"EC","ecId":1,"comp":1,"tt":145,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171|1"},{"label":"EC6×1","type":"EC","ecId":6,"comp":1,"tt":147,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,121,131|6"},{"label":"EC3×2","type":"EC","ecId":3,"comp":2,"tt":150,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171|3"},{"label":"EC2×2","type":"EC","ecId":2,"comp":2,"tt":150,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171|2"},{"label":"EC5×1","type":"EC","ecId":5,"comp":1,"tt":154,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71|5"},{"label":"EC4×1","type":"EC","ecId":4,"comp":1,"tt":158,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161|4"},{"label":"EC6×2 🔴","type":"EC","ecId":6,"comp":2,"tt":181,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,121,131,141,151,161,171|6"},{"label":"EC1×2","type":"EC","ecId":1,"comp":2,"tt":181,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171|1"},{"label":"EC3×3","type":"EC","ecId":3,"comp":3,"tt":181,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171|3"},{"label":"EC2×3","type":"EC","ecId":2,"comp":3,"tt":181,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171|2"},{"label":"EC4×2","type":"EC","ecId":4,"comp":2,"tt":181,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,171|4"},{"label":"EC5×2","type":"EC","ecId":5,"comp":2,"tt":181,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111|5"},{"label":"EC7×1 🔴","type":"EC","ecId":7,"comp":1,"tt":181,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133|7"},{"label":"EC2×4","type":"EC","ecId":2,"comp":4,"tt":191,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171|2"},{"label":"EC3×4","type":"EC","ecId":3,"comp":4,"tt":191,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171|3"},{"label":"EC1×3","type":"EC","ecId":1,"comp":3,"tt":191,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171|1"},{"label":"EC5×3","type":"EC","ecId":5,"comp":3,"tt":192,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133|5"},{"label":"EC6×3","type":"EC","ecId":6,"comp":3,"tt":192,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,121,131,141,151,161,162,171|6"},{"label":"EC4×3","type":"EC","ecId":4,"comp":3,"tt":192,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171|4"},{"label":"EC3×5","type":"EC","ecId":3,"comp":5,"tt":192,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171|3"},{"label":"EC2×5","type":"EC","ecId":2,"comp":5,"tt":206,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171|2"},{"label":"EC8×1 🔴","type":"EC","ecId":8,"comp":1,"tt":218,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,171|8"},{"label":"EC5×4 🔴","type":"EC","ecId":5,"comp":4,"tt":226,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,171|5"},{"label":"EC1×4 🔴","type":"EC","ecId":1,"comp":4,"tt":226,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171|1"},{"label":"EC6×4","type":"EC","ecId":6,"comp":4,"tt":226,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,121,131,141,151,161,162,171|6"},{"label":"EC7×2","type":"EC","ecId":7,"comp":2,"tt":230,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162|7"},{"label":"EC4×4","type":"EC","ecId":4,"comp":4,"tt":250,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171|4"},{"label":"EC5×5","type":"EC","ecId":5,"comp":5,"tt":250,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171|5"},{"label":"EC1×5","type":"EC","ecId":1,"comp":5,"tt":250,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171|1"},{"label":"EC6×5","type":"EC","ecId":6,"comp":5,"tt":250,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,121,131,141,151,161,162,171|6"},{"label":"EC7×3","type":"EC","ecId":7,"comp":3,"tt":250,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162|7"},{"label":"EC8×2","type":"EC","ecId":8,"comp":2,"tt":310,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171|8"},{"label":"EC8×3","type":"EC","ecId":8,"comp":3,"tt":310,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171|8"},{"label":"EC4×5","type":"EC","ecId":4,"comp":5,"tt":366,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,171,181|4"},{"label":"EC8×4 🔴","type":"EC","ecId":8,"comp":4,"tt":390,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171|8"},{"label":"EC8×5 🔴","type":"EC","ecId":8,"comp":5,"tt":460,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171,181|8"},{"label":"EC9×1 🔴","type":"EC","ecId":9,"comp":1,"tt":511,"glyph":"time","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,171|9"},{"label":"EC9×2","type":"EC","ecId":9,"comp":2,"tt":530,"glyph":"time","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171|9"},{"label":"EC7×4 🔴","type":"EC","ecId":7,"comp":4,"tt":530,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171,181|7"},{"label":"EC9×3","type":"EC","ecId":9,"comp":3,"tt":580,"glyph":"time","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171|9"},{"label":"EC7×5","type":"EC","ecId":7,"comp":5,"tt":580,"glyph":"infinity","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171,181|7"},{"label":"EC9×4","type":"EC","ecId":9,"comp":4,"tt":750,"glyph":"time","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171,181|9"},{"label":"EC9×5","type":"EC","ecId":9,"comp":5,"tt":750,"glyph":"time","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171,181|9"},{"label":"EC10×1","type":"EC","ecId":10,"comp":1,"tt":860,"glyph":"power","tree":"11,21,22,31,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171,181|10"},{"label":"*TT Push*","type":"PUSH","ecId":0,"comp":0,"tt":830,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171,181,191,211,212|0"},{"label":"EC10×2","type":"EC","ecId":10,"comp":2,"tt":1290,"glyph":"power","tree":"11,21,22,31,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171,181,193,214|10"},{"label":"*TT Push*","type":"PUSH","ecId":0,"comp":0,"tt":1400,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171,181,191,211,212,193,214|0"},{"label":"*TT Push*","type":"PUSH","ecId":0,"comp":0,"tt":1730,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171,181,191,211,222|0"},{"label":"EC10×3","type":"EC","ecId":10,"comp":3,"tt":1800,"glyph":"power","tree":"11,21,22,31,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171,181,193,214|10"},{"label":"EC10×4","type":"EC","ecId":10,"comp":4,"tt":1800,"glyph":"power","tree":"11,21,22,31,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171,181,193,214|10"},{"label":"EC10×5","type":"EC","ecId":10,"comp":5,"tt":2000,"glyph":"power","tree":"11,21,22,31,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171,181,191,193,211,212,214|10"},{"label":"*TT Push*","type":"PUSH","ecId":0,"comp":0,"tt":2800,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171,181,191,211,222,231,212,193,214|0"},{"label":"*TT Push*","type":"PUSH","ecId":0,"comp":0,"tt":5100,"glyph":"infinity","tree":"11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171,181,191,211,212,222,224,232,193,214,228,234|0"},{"label":"*TT Push*","type":"PUSH","ecId":0,"comp":0,"tt":7860,"glyph":"infinity","tree":"11,21,22,32,42,51,61,72,82,92,102,111,123,133,143,151,161,162,171,181,191,211,212,222,224,232,192,201,193,214,228,234,213,226,73,83,93,103|0"},{"label":"EC11×1","type":"EC","ecId":11,"comp":1,"tt":11000,"glyph":"power","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171,181,191,192,193,201,211,212,213,214,222,223,226,228,232,234,73,83,93,103|11"},{"label":"EC12×1","type":"EC","ecId":12,"comp":1,"tt":11000,"glyph":"replication","tree":"11,21,22,32,42,51,61,72,82,92,102,111,123,133,143,151,161,162,171,181,191,192,193,201,211,212,213,214,222,224,225,228,232,234,73,83,93,103|12"},{"label":"EC11×2","type":"EC","ecId":11,"comp":2,"tt":12000,"glyph":"power","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171,181,191,192,193,201,211,212,213,214,222,223,226,228,232,234,73,83,93,103|11"},{"label":"EC11×3","type":"EC","ecId":11,"comp":3,"tt":12000,"glyph":"power","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171,181,191,192,193,201,211,212,213,214,222,223,226,228,232,234,73,83,93,103|11"},{"label":"EC12×2","type":"EC","ecId":12,"comp":2,"tt":12000,"glyph":"replication","tree":"11,21,22,32,42,51,61,72,82,92,102,111,123,133,143,151,161,162,171,181,191,192,193,201,211,212,213,214,222,224,225,228,232,234,73,83,93,103|12"},{"label":"EC11×4","type":"EC","ecId":11,"comp":4,"tt":12700,"glyph":"power","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171,181,191,192,193,201,211,212,213,214,222,223,226,228,232,234,73,83,93,103|11"},{"label":"EC11×5","type":"EC","ecId":11,"comp":5,"tt":12700,"glyph":"power","tree":"11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,162,171,181,191,192,193,201,211,212,213,214,222,223,226,228,232,234,73,83,93,103|11"},{"label":"EC12×3","type":"EC","ecId":12,"comp":3,"tt":12700,"glyph":"replication","tree":"11,21,22,32,42,51,61,72,82,92,102,111,123,133,143,151,161,162,171,181,191,192,193,201,211,212,213,214,222,224,225,228,232,234,73,83,93,103|12"},{"label":"EC12×4","type":"EC","ecId":12,"comp":4,"tt":12700,"glyph":"replication","tree":"11,21,22,32,42,51,61,72,82,92,102,111,123,133,143,151,161,162,171,181,191,192,193,201,211,212,213,214,222,224,225,228,232,234,73,83,93,103|12"},{"label":"EC12×5","type":"EC","ecId":12,"comp":5,"tt":14700,"glyph":"replication","tree":"11,21,22,32,42,51,61,72,82,92,102,111,123,133,143,151,161,162,171,181,191,192,193,201,211,212,213,214,222,224,225,228,232,234,73,83,93,103|12"}];
  const ACH_NORMAL_NAMES = {"101":"八仙過海","102":"這一程長得像永恆。","103":"又一個不存在的成就","104":"那不算永恆","105":"無限時間","106":"蜂群","107":"你真的需要指南嗎？","108":"我們負擔得起 9","111":"喲老兄，聽說你喜歡無限…","112":"不想再來了","113":"長久的關係","114":"你是一個錯誤","115":"我希望我有 7 次永恆","116":"我真的需要無限嗎","117":"維度提升現在上架了！","118":"戰力超過 9000","11":"千里之行，始於足下","121":"你的無限點數可以達到無限嗎？","122":"你已經死了。","123":"再 5 次永恆後有更新","124":"永恆是新的無限","125":"就像後面的盛宴","126":"流行音樂","127":"但是我想要另一個重置層次…","128":"我該做什麼才能擺脫你","12":"100 個反物質很多了","131":"不道德的消費","132":"獨特的雪花","133":"反正我從不喜歡這無限的玩意","134":"什麼時候才夠？","135":"比馬鈴薯^286078 還快","136":"我已經告訴了你，時間是相對的","137":"你現在知道怎麼膨脹了！","138":"這樣做，我才能擺脫你。","13":"戰慄時空 3 確定發布了","141":"回歸現實","142":"這是怎麼運作的？","143":"唷老兄，聽說你喜歡換皮……","144":"這是個星際效應梗嗎？","145":"本末倒置","146":"生活技能","147":"現實大師","148":"皇家同花順","14":"惡靈四力：維度篇","151":"反正你真的 8 需要它","152":"你們還有更多的古文字嗎？","153":"更像是「反正不需要物質」","154":"I am speed","155":"成就 #15983","156":"大學輟學","157":"效果拔群！","158":"痾痾，你現在是，在洞裡面？","15":"5 維度的反物質拳擊","161":"「這裡不是你應該來的」","162":"重裝遊戲並重新加入伺服器","163":"其實，超簡單！幾乎沒有不方便！","164":"無限乘二","165":"完美平衡","166":"不錯不錯。","167":"斷層先生？抱歉，你不在名單上","168":"哇，我們已經過半了","16":"我們負擔不起 9","171":"諸神之悅","172":"《現實大奇航》","173":"再一個不存在的成就","174":"這東西你不是有兩個了嗎？","175":"第一位反歷史學家","176":"媽媽已經數到 3 了","177":"這一刻長得像天神","178":"世界毀滅者","17":"這跟運氣無關","181":"反物質維度．永恆","182":"再來一次","183":"似曾相……轟","184":"三振出局！","185":"四廿又七年前","186":"病態的沉迷","187":"膨脹時間的人","188":"結束了。","18":"差 90 度就是無限","21":"永無止境！","22":"假新聞！","23":"第九維度是一個謊言","24":"反物質啟示錄","25":"加足馬力","26":"你翻越了高牆","27":"雙倍星系","28":"白費力氣…","31":"我忘了削弱它","32":"眾神狂喜","33":"好多無限啊","34":"反正你也不需要它","35":"再睡啊！","36":"幽閉恐懼症","37":"真快！","38":"無神論者","41":"不需要 DLC","42":"快如閃電","43":"維度顛倒過來了…","44":"30 秒內完成","45":"比一顆馬鈴薯還快","46":"多重維度","47":"你才是挑戰者","48":"百戰百勝","51":"極限突破","52":"自動化時代","53":"絕對不值得","54":"還要更快！","55":"永遠也沒多久","56":"屍橫遍野","57":"眾神之禮","58":"一切都很好。","61":"強而有力","62":"哦，嘿…你還在這嗎？","63":"新的開始。","64":"100萬很多","65":"小菜一碟","66":"比一顆馬鈴薯的平方還快","67":"挑戰性無限大","68":"你這樣做只是為了成就，對吧？","71":"錯誤 909：找不到維度","72":"裝不下這些無限","73":"這個成就不存在","74":"不失去任何一秒","75":"新的維度？！","76":"一天一維度","77":"不死之身","78":"轉瞬之間","81":"遊戲設計是我的愛好","82":"反．無挑戰","83":"你可以達到 50 個星系？！","84":"我這裡還有一點","85":"你所有的無限點數都歸我們","86":"老兄你甚至會扭曲時間？","87":"200 萬次無限","88":"又是一個無限梗","91":"極速","92":"絕不停下！","93":"最大過載","94":"4.3333 分鐘的無限","95":"這安全嗎？","96":"時間是相對的","97":"像在樂高上跳來跳去一樣","98":"離無限 0 度"};
  const ACH_SECRET_NAMES = {"11":"第一個總是免費的。","12":"第二個沒那麼免費。","13":"尊重要有代價。","14":"我也是。","15":"做一個翻滾！","16":"你享受痛苦嗎？","17":"搖勻的，不要攪勻的。","18":"你感覺幸運嗎？真的嗎小子？","21":"快去現實生活中研究吧。","22":"深度油炸","23":"專業風景師。","24":"真新聞。","25":"噓…這是個秘密。","26":"你是個失敗者。","27":"這遊戲不叫物質維度吧？","28":"好極了。","31":"你需要下載更多記憶體。","32":"少於或等於 %1$s。","33":"一個明智的金融決策。","34":"你知道這些是如何運作的，對吧？","35":"我們該告訴他有購買最大量嗎…","36":"在你離開的時候…什麼事情都沒有發生。","37":"你遵從了指示。","38":"物理學的理論學位。","41":"拍謝，我們這邊不招新人","42":"你這俗辣","43":"死亡合唱","44":"這下爽了沒？","45":"漏洞封殺","46":"未雨綢繆","47":"ALT+","48":"靠北工程師 2.0"};
  const NINJA_AUTOMATOR_BUNDLE = {"constants":{"TREE_MIN":"11,22,32,42,51,61,time,111,active,151,161,171,162,21,62,33,31,41","TREE_MAIN":"11-62,time,111,active,151-191,212,211,193,214,213,192,201,infinity,224,232,222,228,234,225,antimatter","TREE_DIL":"11-62,time,111,active,151-201,antimatter,211-214,222,223,225,228,232,233,infinity","SE7EN":"0","MATTER":"0","YOUNG":"0","TRIAD":"302,301,303,304","TREE_IDL_T":"11-62,time,111,idle,151-181,192,201,infinity,191,212,224,232,211,193,213,225,222,233,214,228"},"scripts":[{"name":"Ninja PreECR","content":"// Ninja Pre ECR v3.1\n// Progression Script 1: Automator Unlock to 29~30 Realities\n\n// Next Progression Script: Ninja GlyphSac\n// Utility Scripts to use: None\n\n// Thanks to kajfik for initial script\n\n// RECOMMENDATIONS:\n// Perks: DILR + ACHNR\n// Manually use BH in Dilation Era\n// Glyphs: Time with EPx + 3xANY\n\n// HOW TO:\n// If no TTS: Press \"Buy max\" on studies page, hold enter\n// If no DU1 to REAL: Buy Dilation upgrades, buy TDs, buy Reality study\n// If no ACHNR first Eternity will need to be manual, use R and ? to hold R for RGs\n// If no DILR change first EC11 block to >= 5 at line 343 + 345\n\n// ADJUSTMENTS:\n// If you have a hard time farming TT, manually pause and resume script during TT farming\n\n//\n\nauto eternity off\nauto infinity 1e30 x highest\nstudies nowait purchase TREE_MIN\nuntil total tt >= 162 {\n  studies nowait purchase TREE_MIN\n  wait pending ep > ep\n  pause 7s\n  eternity respec\n}\neternity respec\n\nif ec1 completions < 2 {\n  notify \"STARTING EARLY TT AND ECS\"\n  auto infinity 1e20 x highest\n  auto eternity 14s\n\n  until ec2 completions >= 2 {\n    auto eternity off\n    studies purchase 11-62,time,111,active,151-171|2!\n    auto eternity on\n    wait pending completions >= 2\n    eternity nowait\n  }\n\n  until ec3 completions >= 3 {\n    studies purchase 11-62,time,111,active,151-171\n    auto eternity off\n    unlock ec3\n    eternity respec\n    studies purchase 11-62,infinity,111,active,151-171|3!\n    auto eternity on\n    wait pending completions >= 3\n    eternity nowait\n  }\n\n  until ec1 completions >= 2 {\n    auto eternity 0ep\n    studies purchase 11-62,infinity,111,active,151-171|1!\n    auto eternity 14s\n    wait pending completions >= 2\n    eternity nowait\n  }\n}\n\nuntil total tt >= 192 {\n  auto eternity off\n  studies purchase 11-62,time,111,active,151-171\n  wait pending ep > ep\n  pause 10s\n  eternity respec\n}\n\nif ec7 completions < 3 {\n  notify \"STARTING MID TT AND ECS UNTIL TS181\"\n  auto eternity 14s\n  auto infinity 1e30 x highest\n\n  until ec5 completions >= 2 {\n    auto eternity off\n    studies purchase 11-33,42,51,61,infinity,111|5!\n    auto eternity on\n    wait pending completions >= 2\n    eternity nowait\n  }\n\n  until ec4 completions >= 2 {\n    auto infinity 5s\n    auto eternity off\n    studies purchase 11-62,time,111,idle,151-171|4!\n    auto eternity on\n    auto infinity 2s\n    wait pending completions >= 2\n    eternity nowait\n    auto infinity 1e30 x highest\n  }\n\n  if total tt < 207 {\n    studies purchase 11-62,time,111,active,151-171\n    auto eternity off\n    until total tt >= 207 {\n      wait pending ep > ep\n      pause 7s\n      eternity\n    }\n    eternity respec\n  }\n\n  until ec6 completions >= 2 {\n    auto eternity off\n    studies purchase 11-62,infinity,111,active,151-171|6!\n    auto eternity on\n    wait pending completions >= 2\n    eternity nowait\n  }\n\n  until ec1 completions >= 5 {\n    auto eternity 0ep\n    studies purchase 11-62,infinity,111,active,151-171|1!\n    auto eternity 14s\n    wait pending completions >= 5\n    eternity nowait\n  }\n\n  until ec3 completions >= 5 {\n    studies purchase 11-62,time,111,active,151-171\n    auto eternity off\n    unlock ec3\n    eternity respec\n    studies purchase 11-62,infinity,111,active,151-171|3!\n    auto eternity on\n    wait pending completions >= 5\n    eternity nowait\n  }\n\n  if total tt < 252 {\n    studies purchase 11-62,time,111,active,151-171\n    auto eternity off\n    until total tt >= 252 {\n      wait pending ep > ep\n      pause 8s\n      eternity\n    }\n    eternity respec\n  }\n\n  until ec5 completions >= 5 {\n    auto eternity off\n    studies purchase 11-62,infinity,111,active,151-171|5!\n    auto eternity on\n    wait pending completions >= 5\n    eternity nowait\n  }\n\n  until ec2 completions >= 5 {\n    auto eternity off\n    studies purchase 11-62,time,111,active,151-171|2!\n    auto eternity on\n    wait pending completions >= 5\n    eternity nowait\n  }\n\n  until ec8 completions >= 1 {\n    auto eternity off\n    studies purchase 11-62,time,111,idle,151-171|8!\n    wait pending completions >= 1\n    eternity\n  }\n\n  until ec6 completions >= 4 {\n    auto eternity off\n    studies purchase 11-62,infinity,111,active,151-171|6!\n    auto eternity on\n    wait pending completions >= 4\n    eternity nowait\n  }\n\n  until ec7 completions >= 3 {\n    studies purchase 11-62,time,111,active,151-171\n    auto eternity off\n    unlock ec7\n    eternity respec\n    studies purchase 11-62,antimatter,111,active,151-171|7!\n    auto eternity on\n    wait pending completions >= 3\n    eternity nowait\n  }\n}\n\nif total tt < 350 {\n  studies purchase 11-62,time,111,active,151-171\n  auto eternity off\n  until total tt >= 322 {\n    wait pending ep > ep\n    pause 6s\n    eternity\n  }\n  studies purchase 181\n  auto infinity off\n  auto eternity 14s\n  wait total tt >= 350\n  eternity respec\n}\nauto infinity off\n\nif ec9 completions < 5 {\n  notify \"TS181 BOUGHT\"\n\n  until ec8 completions >= 2 {\n    auto infinity on\n    auto eternity off\n    studies purchase 11-62,time,111,idle,151-171|8!\n    auto eternity on\n    wait pending completions >= 2\n    eternity nowait\n    auto infinity off\n  }\n\n  until ec6 completions >= 5 {\n    auto infinity on\n    auto eternity off\n    studies purchase 11-62,infinity,111,active,151-171|6!\n    auto eternity on\n    wait pending completions >= 5\n    eternity nowait\n    auto infinity off\n  }\n\n  if total tt < 392 {\n    studies purchase 11-62,time,111,active,151-181\n    auto eternity on\n    wait total tt >= 392\n    eternity respec\n  }\n\n  until ec4 completions >= 5 {\n    auto infinity 5s\n    studies purchase 11-62,time,111,idle,151-181|4!\n    auto infinity off\n    auto eternity on\n    wait pending completions >= 5\n    eternity nowait\n  }\n\n  studies purchase 11-62,time,111,active,151-181\n  auto eternity on\n  wait total tt >= 567\n  pause 3s\n  eternity respec\n\n  until ec9 completions >= 2 {\n    auto infinity 1e30 x highest\n    auto eternity off\n    studies purchase 11-62,time,111,active,151-171|9!\n    auto eternity on\n    wait pending completions >= 2\n    eternity nowait\n    auto infinity off\n  }\n\n  until ec8 completions >= 3 {\n    studies purchase 11-62,time,111,idle,151-181|8!\n    wait pending completions >= 3\n    eternity nowait\n  }\n\n  studies purchase 11-62,time,111,active,151-181\n  wait total tt >= 800\n  pause 3s\n  eternity respec\n\n  until ec9 completions >= 5 {\n    auto eternity off\n    studies purchase 11-62,time,111,active,151-181|9!\n    auto eternity on\n    wait pending completions >= 5\n    eternity nowait\n  }\n\n  until ec8 completions >= 5 {\n    studies purchase 11-62,time,111,idle,151-181|8!\n    wait pending completions >= 5\n    eternity nowait\n  }\n}\n\nif total tt < 885 {\n  studies purchase 11-62,time,111,active,151-181\n  auto eternity on\n  wait total tt >= 885\n  eternity respec\n}\n\nauto eternity 17s\n\nif ec10 completions < 1 {\n  studies purchase 11-62,antimatter,111,active,151-181|10!\n  auto infinity 5s\n  wait pending completions >= 1\n  eternity nowait\n  notify \"LOWER STUDIES AVAILABLE\"\n  auto infinity off\n}\n\nuntil ec7 completions >= 5 {\n  studies purchase 11-62,antimatter,111,active,151-181,193,214|7!\n  wait pending completions >= 5\n  eternity nowait\n}\n\nif total tt < 3925 {\n  while total tt < 2692 {\n    studies nowait purchase TREE_MAIN\n  }\n\n  eternity nowait respec\n  while total tt < 3925 {\n    studies purchase TREE_MIN\n    studies nowait purchase 181,191,212,223,232,211,222,193,214,213\n    studies respec\n  }\n\n  eternity nowait\n  studies nowait purchase TREE_MAIN\n  eternity respec\n}\n\nif total tt < 5950 {\n  while total tt < 5950 {\n    studies purchase TREE_MIN\n    studies nowait purchase 181-192,201,infinity,212,224,232,211,222,193,214,213,228,234,226\n    studies respec\n  }\n\n  eternity nowait\n  studies nowait purchase TREE_MAIN\n  eternity respec\n}\n\nuntil ec11 completions >= 2 {\n  studies purchase 11-62,antimatter,111,active,151-193,211-213,222,223,225,231,233|11!\n  wait pending completions >= 2\n  eternity nowait\n}\n\nif total tt < 8600 {\n  while total tt < 8600 {\n    studies purchase TREE_MIN\n    studies nowait purchase 181-192,201,infinity,212,224,232,211,222,193,214,213,228,234,226\n    studies respec\n  }\n\n  eternity nowait\n  studies nowait purchase TREE_MAIN\n  eternity respec\n}\n\nuntil ec10 completions >= 5 {\n  studies purchase 11-62,antimatter,111,active,151-214,222,223,225,228,232,234|10!\n  auto infinity 5s\n  wait pending completions >= 5\n  eternity nowait\n  auto infinity off\n}\n\nuntil ec12 completions >= 5 {\n  studies purchase 11-62,time,111,passive,151-191,193,211-214,222,224,226,227,232,234|12!\n  studies nowait purchase 192,201,infinity\n  wait pending completions >= 5\n  eternity nowait\n}\n\nif tp < 1 {\n  studies nowait purchase TREE_MAIN\n  wait total tt >=  12858\n  eternity respec\n  studies nowait purchase TREE_DIL\n  unlock dilation\n  notify \"BUY DILATION UPGRADES & TIME DIMS\"\n  start dilation\n  pause 1s\n  eternity respec\n}\n\nauto eternity 12s\nstudies nowait purchase TREE_MAIN\nuntil pending ep > 1e2000 {\n  studies nowait purchase TREE_MAIN\n}\neternity respec\n\nuntil ec11 completions >= 5 {\n  studies purchase 11-62,antimatter,111,active,151-193,211-213,222,223,225,231,233|11!\n  wait pending completions >= 5\n  eternity nowait\n}\n\nauto infinity off\nauto eternity off\n\nnotify \"PREPARE FOR BH & REALITY\"\nwhile 1 > 0 {\n  if dt < 1e80 {\n    eternity nowait respec\n    studies purchase TREE_DIL\n    start dilation\n    pause 1s\n    eternity respec\n  }\n  if pending ep > ep {\n    eternity\n  }\n\n  studies nowait purchase TREE_MAIN\n  pause 10s\n}"},{"name":"Ninja GlyphSac","content":"// Ninja GlyphSac v3.1\n// Progression Script 2: Glyph Sacrifice until e9RM\n\n// Next Progression Script: Ninja e9 to e60\n// Utility Scripts to use: None\n// Spoilers at end of script: Yes\n\n// Thanks to kajfik for initial script\n\n// Ninja GlyphSac v3.1\n\n// RECOMMENDATIONS:\n// Perks: DILR + ECB + ACT + ACHNR + TP4\n// Manually use BH in Dilation Era\n// Change pause or auto eternity times if needed\n\n// HOW TO:\n// If no DU1 to REAL: Buy Dilation upgrades, buy TDs, buy Reality study\n\n// ADJUSTMENTS:\n// Auto Reality/Glyph should be used in autobuyer page (Need Effortless Existence Reality Upgrade and REAL perk)\n// Adjust TREE_MAIN between TS225 or TS226 as needed (GlyphSac starts with TS225)\n\n//\n\nauto eternity 12s\nauto infinity 1e30 x highest\nstudies nowait purchase TREE_MIN\nuntil total tt >= 162 {\n  studies nowait purchase TREE_MIN\n}\nauto eternity off\neternity respec\n\nif ec1 completions < 3 {\n  notify \"STARTING EARLY TT AND ECS\"\n\n  until ec2 completions >= 2 {\n    studies purchase 11-62,time,111,active,151-171|2!\n    wait pending completions >= 2\n    eternity\n  }\n\n  until ec3 completions >= 3 {\n    studies purchase 11-62,infinity,111,active,151-171|3!\n    wait pending completions >= 3\n    eternity\n  }\n\n  until ec1 completions >= 3 {\n    studies purchase 11-62,infinity,111,active,151-171|1!\n    wait pending completions >= 3\n    eternity\n  }\n}\n\nif total tt < 192 {\n  auto eternity 12s\n  studies purchase 11-62,time,111,active,151-171\n  wait total tt >= 192\n  auto eternity off\n  eternity respec\n}\n\nif ec7 completions < 3 {\n  notify \"STARTING MID TT AND ECS UNTIL TS181\"\n\n  until ec5 completions >= 2 {\n    studies purchase 11-33,42,51,61,infinity,111|5!\n    wait pending completions >= 2\n    eternity\n  }\n\n  until ec4 completions >= 2 {\n    auto infinity 2s\n    studies purchase 11-62,time,111,idle,151-171|4!\n    wait pending completions >= 2\n    eternity\n    auto infinity 1e30 x highest\n  }\n\n  if total tt < 207 {\n    studies purchase 11-62,time,111,active,151-171\n    auto eternity on\n    wait total tt >= 207\n    auto eternity off\n    eternity respec\n  }\n\n  until ec6 completions >= 2 {\n    studies purchase 11-62,infinity,111,active,151-171|6!\n    wait pending completions >= 2\n    eternity\n  }\n\n  until ec1 completions >= 5 {\n    studies purchase 11-62,infinity,111,active,151-171|1!\n    wait pending completions >= 5\n    eternity\n  }\n\n  until ec3 completions >= 5 {\n    studies purchase 11-62,infinity,111,active,151-171|3!\n    wait pending completions >= 5\n    eternity\n  }\n\n  if total tt < 252 {\n    studies purchase 11-62,time,111,active,151-171\n    auto eternity on\n    wait total tt >= 252\n    auto eternity off\n    eternity respec\n  }\n\n  until ec5 completions >= 5 {\n    studies purchase 11-62,infinity,111,active,151-171|5!\n    wait pending completions >= 5\n    eternity\n  }\n\n  until ec2 completions >= 5 {\n    studies purchase 11-62,time,111,active,151-171|2!\n    wait pending completions >= 5\n    eternity\n  }\n\n  until ec8 completions >= 1 {\n    studies purchase 11-62,time,111,idle,151-171|8!\n    wait pending completions >= 1\n    eternity\n  }\n\n  until ec6 completions >= 4 {\n    studies purchase 11-62,infinity,111,active,151-171|6!\n    wait pending completions >= 4\n    eternity\n  }\n\n  until ec7 completions >= 3 {\n    studies purchase 11-62,antimatter,111,active,151-171|7!\n    wait pending completions >= 3\n    eternity\n  }\n}\n\nif total tt < 350 {\n  studies purchase 11-62,time,111,active,151-171\n  auto eternity 12s\n  wait total tt >= 322\n  studies purchase 181\n  auto infinity off\n  auto eternity 9s\n  wait total tt >= 350\n  auto eternity off\n  eternity respec\n}\nauto infinity off\n\nif ec9 completions < 5 {\n  notify \"TS181 BOUGHT\"\n  auto eternity off\n\n  until ec8 completions >= 2 {\n    auto infinity on\n    studies purchase 11-62,time,111,idle,151-171|8!\n    wait pending completions >= 2\n    eternity\n    auto infinity off\n  }\n\n  until ec6 completions >= 5 {\n    auto infinity on\n    studies purchase 11-62,infinity,111,active,151-171|6!\n    wait pending completions >= 5\n    eternity\n    auto infinity off\n  }\n\n  if total tt < 392 {\n    studies purchase 11-62,time,111,active,151-181\n    auto eternity on\n    wait total tt >= 392\n    auto eternity off\n    eternity respec\n  }\n\n  until ec4 completions >= 5 {\n    studies purchase 11-62,time,111,idle,151-181|4!\n    wait pending completions >= 5\n    eternity\n  }\n\n  studies purchase 11-62,time,111,active,151-181\n  auto eternity on\n  wait total tt >= 567\n  pause 2s\n  auto eternity off\n  eternity respec\n\n  until ec9 completions >= 2 {\n    auto infinity 1e30 x highest\n    studies purchase 11-62,time,111,active,151-171|9!\n    wait pending completions >= 2\n    eternity\n    auto infinity off\n  }\n\n  until ec8 completions >= 3 {\n    studies purchase 11-62,time,111,idle,151-181|8!\n    wait pending completions >= 3\n    eternity\n  }\n\n  studies purchase 11-62,time,111,active,151-181\n  auto eternity on\n  wait total tt >= 800\n  pause 2s\n  auto eternity off\n  eternity respec\n\n  until ec9 completions >= 5 {\n    studies purchase 11-62,time,111,active,151-181|9!\n    wait pending completions >= 5\n    eternity\n  }\n\n  until ec8 completions >= 5 {\n    studies purchase 11-62,time,111,idle,151-181|8!\n    wait pending completions >= 5\n    eternity\n  }\n}\n\nif total tt < 885 {\n  studies purchase 11-62,time,111,active,151-181\n  auto eternity on\n  wait total tt >= 885\n  eternity respec\n}\n\nauto eternity off\n\nif ec10 completions < 1 {\n  studies purchase 11-62,antimatter,111,active,151-181|10!\n  auto infinity 5s\n  wait pending completions >= 1\n  eternity\n  notify \"LOWER STUDIES AVAILABLE\"\n  auto infinity off\n}\n\nuntil ec7 completions >= 5 {\n  studies purchase 11-62,antimatter,111,active,151-181,193,214|7!\n  wait pending completions >= 5\n  eternity\n}\n\nif total tt < 3925 {\n  auto eternity 12s\n  while total tt < 2692 {\n    studies nowait purchase TREE_MAIN\n  }\n\n  eternity nowait respec\n  while total tt < 3925 {\n    studies purchase TREE_MIN\n    studies nowait purchase 181,191,212,223,232,211,222,193,214,213\n    studies respec\n  }\n\n  auto eternity off\n  studies nowait purchase TREE_MAIN\n  eternity respec\n}\n\nif total tt < 5950 {\n  auto eternity 12s\n  while total tt < 5950 {\n    studies purchase TREE_MIN\n    studies nowait purchase 181-192,201,infinity,212,224,232,211,222,193,214,213,228,234,225\n    studies respec\n  }\n\n  auto eternity off\n  studies nowait purchase TREE_MAIN\n  eternity respec\n}\n\nuntil ec11 completions >= 2 {\n  studies purchase 11-62,antimatter,111,active,151-193,211-213,222,223,225,231,233|11!\n  wait pending completions >= 2\n  eternity\n}\n\nif total tt < 8600 {\n  auto eternity 12s\n  while total tt < 8600 {\n    studies purchase TREE_MIN\n    studies nowait purchase 181-192,201,infinity,212,224,232,211,222,193,214,213,228,234,225\n    studies respec\n  }\n\n  auto eternity off\n  studies nowait purchase TREE_MAIN\n  eternity respec\n}\n\nuntil ec10 completions >= 5 {\n  studies purchase 11-62,antimatter,111,active,151-214,222,223,225,228,232,234|10!\n  auto infinity 5s\n  wait pending completions >= 5\n  eternity\n  auto infinity off\n}\n\nuntil ec12 completions >= 5 {\n  studies purchase 11-62,time,111,passive,151-191,193,211-214,222,224,226,227,232,234|12!\n  studies nowait purchase 192,201,infinity\n  wait pending completions >= 5\n  eternity\n}\n\nif tp < 1 {\n  auto eternity 10s\n  studies nowait purchase TREE_MAIN\n  wait total tt >=  12858\n  eternity respec\n  studies nowait purchase TREE_DIL\n  unlock dilation\n  notify \"BUY DILATION UPGRADES & TIME DIMS\"\n  start dilation\n  pause 1s\n  eternity respec\n}\n\nauto eternity 8s\nstudies purchase TREE_MAIN\nwait pending ep > 1e2000\nauto eternity off\neternity respec\n\nuntil ec11 completions >= 5 {\n  studies purchase 11-62,antimatter,111,active,151-193,211-213,222,223,225,231,233|11!\n  wait pending completions >= 5\n  eternity\n}\nnotify \"PREPARE FOR BH & REALITY\"\n\nwhile 1 > 0 {\n  if dt < 1e80 {\n    eternity nowait respec\n    studies purchase TREE_DIL\n    start dilation\n    pause 1s\n    eternity respec\n  }\n\n  if pending ep > ep {\n    eternity\n  }\n\n  studies purchase TREE_MAIN\n  pause 12s\n}\n\n\n\n\n\n\n\n// SPOILERS BELOW\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n// Glyph Sets\n\n// At Glyph Sac:\n// T + RRD / RDD / DDD / PRD / PDD\n\n// After all Reality Upgrades:\n// Glyph Level Farm = DRRRR / DDRRR\n// RM Farm          = RIIPP / RIIIP"},{"name":"Ninja e9 to e60","content":"// Ninja e9 to e60 v3\n// Progression Script 3: 60%+ active BH2, e9RM to e60RM\n\n// Next Progression script: Cel4 or Cel5+\n// Utility Scripts to use: RealFast , Cel1 , PPFast , Gliffy\n// Spoilers at end of script: Yes\n\n// ADJUSTMENTS:\n// Set BH to \"Auto-pause: Do not pause\"\n\n// RECOMMENDATIONS:\n// Adjust constants and pause/eternity timers as you progress through the game if needed\n// At e9RM if BH1 is inactive swap back to Glyph Sac until BH1 is active\n\n//\n\nauto eternity 4s\nauto infinity 1e75 x highest\neternity respec\nstudies purchase 11-62,time,111,idle,151-181\nauto infinity off\nwait total tt > 885\nauto eternity off\neternity respec\n\nif ec10 completions < 5 {\n  studies purchase 11-62,antimatter,111,idle,151-181|10!\n  auto infinity 5s\n  wait pending completions >= 5\n  eternity\n  auto infinity off\n}\n\nif total tt < 7142 {\n  auto eternity 3s\n  studies purchase 11-62,time,111,idle,151-214,infinity\n  studies purchase 224,232,222,228,234\n  wait total tt > 7142\n  auto eternity off\n  eternity respec\n}\n\nif tp < 1 {\n  studies purchase 11-62,time,111,idle,151-181,193,214,228,234\n  unlock dilation\n  eternity respec\n  studies purchase 11-111,active,151-214,222,223,225,228,232,233\n  start dilation\n  pause 200ms\n  eternity respec\n}\n\nstudies purchase 11-111,active,151-214,222,224,225,228,232,234\nauto eternity 2s\nwait pending ep > 1e4000\nauto eternity off\neternity respec\n\nif total completions < 60 {\n  studies purchase 11-111,active,151-181|1!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-111,active,151-181|2!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-111,active,151-181|3!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-111,idle,151-181|4!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-111,active,151-181|5!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-111,active,151-181|6!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-111,active,151-181|7!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-111,idle,151-181|8!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-111,active,151-181|9!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-111,active,151-193,211-213,222,223,225,231,233|11!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-111,passive,151-214,222,224,225,227,232,234,infinity|12!\n  wait pending completions >= 5\n  eternity\n}\n\nstudies purchase 11-111,active,151-214,222,224,225,228,232,234\npause 2s\neternity respec\n\nstudies purchase 11-111,active,151-214,222,223,225,228,232,233\nstart dilation\npause 400ms\neternity respec\n\nstudies purchase 11-111,active,151-214,222,224,225,228,232,234\nwhile 1 > 0{\n\n  if pending ep > ep {\n    eternity\n  }\n\n  pause 4s\n}\n\n\n\n\n\n\n\n\n// SPOILERS BELOW\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n// e9RM to Cel2 Glyph Setups:\n\n// Glyph Level Farm = DRRRR / DDRRR\n// RM Farm to e18RM = RIIPP / RIIIP\n// Cel1             = TRRR + P/I/R/T\n// RM Farm to e27RM = RRIIP / RRRII\n// Relic Shard Farm = Royal Flush + 3+ Effects each (Unlocked at e21RM)\n// Glyph Weights    = 14 , 31 , 40 , 15 (Unlocked after e21RM)\n// Cel2 Part1       = PPPPP\n// Cel2 Part2+3     = DRRIP\n\n// Cel2 to Cel4(Reality Unlock) Glyph Setups:\n\n// E=Effarig Glyph : 1= RMx, 2= Glyph, 3= Game Speed, 4=Achievement, 5= Buy 10, 6= All Dims, 7= AM^\n\n// Glyph Level Farm = EDRRR / ERRRR\n// RM Farm          = ETRRR | E=1367 / ETRRP | E=1357\n// Cel1             = ETTRR / ETRRP | E=3567 (+Discharge BH)\n// Cel3             = TTTPP (+Discharge BH)\n// Relic Shard Farm = ETRIP | E=3567 Royal Flush + 4+ Effects each\n// BH Charge        = ETTTT | E=3XXX\n// Cel4 Unlock      = DTTRR (+Discharge BH)"},{"name":"Ninja Cel1","content":"// Ninja Cel1 v3\n// Utility Script: Celestial 1 Reality (1st time only)\n\n// Spoilers at end: Yes\n\n// ADJUSTMENTS:\n// Disable auto eternity during TT farm areas is stuck\n// Once you complete Cel1 go back to the e9 to e60 progression script\n\n//\n\nauto eternity 6s\nauto infinity 1e30 x highest\nstudies nowait purchase 11-62,time,111,idle,151-171\neternity respec\n\nstudies purchase 11-62,time,111,idle,151-171\nwait total tt > 175\nauto eternity off\neternity respec\n\nif ec7 completions < 3 {\n\n  studies purchase 11-62,infinity,111,idle,151-171|1!\n  wait pending completions >= 5\n  eternity\n\n  studies purchase 11-62,time,111,idle,151-171|2!\n  wait pending completions >= 5\n  eternity\n\n  studies purchase 11-62,infinity,111,idle,151-171|3!\n  wait pending completions >= 5\n  eternity\n\n  if total tt < 252 {\n    studies purchase 11-62,time,111,idle,151-171\n    auto eternity 6s\n    auto infinity 1e40 x highest\n    wait total tt >= 252\n    auto eternity off\n    eternity respec\n  }\n\n  studies purchase 11-62,infinity,111,idle,151-171|5!\n  wait pending completions >= 5\n  eternity\n\n  studies purchase 11-62,time,111,idle,151-171|8!\n  wait pending completions >= 5\n  eternity\n\n  studies purchase 11-62,antimatter,111,idle,151-171|7!\n  wait pending completions >= 3\n  eternity\n}\n\nif total tt < 408 {\n  studies purchase 11-62,time,111,idle,151-171\n  auto eternity 6s\n  wait total tt >= 322\n  studies purchase 181\n  auto infinity off\n  wait total tt >= 408\n  auto eternity off\n  eternity respec\n}\nauto infinity off\n\nif ec9 completions < 5 {\n\n  studies purchase 11-62,time,111,idle,151-181|4!\n  wait pending completions >= 5\n  eternity\n\n  studies purchase 11-62,infinity,111,active,151-181|6!\n  wait pending completions >= 5\n  eternity\n\n  if total tt < 540 {\n    studies purchase 11-62,time,111,idle,151-181\n    auto eternity 6s\n    wait total tt >= 540\n    eternity respec\n    auto eternity off\n  }\n\n  studies purchase 11-62,time,111,idle,151-171|9!\n  auto infinity 1e50 x highest\n  wait pending completions >= 5\n  eternity\n  auto infinity off\n\n  studies purchase 11-62,antimatter,111,idle,151-181|7!\n  start ec7\n  wait pending completions >= 5\n  eternity\n}\n\nif total tt < 843 {\n  notify \"TT FARM MAY BE LONG, PAUSE AUTO ETERNITY IF NEEDED\"\n  studies purchase 11-62,time,111,idle,151-181\n  auto eternity 12s\n  wait total tt >= 843\n}\n\nauto eternity off\nstudies purchase 11-62,time,111,idle,151-181\neternity respec\n\nuntil ec10 completions >= 5 {\n  studies purchase 11,22,32,42,51,61,antimatter,111,idle,151,161,171,181\n  start ec10\n  wait pending completions >= 5\n  eternity\n}\n\nif total tt < 4520 {\n  studies nowait purchase TREE_IDL_T\n  auto eternity 6s\n  while total tt < 4520 {\n    studies nowait purchase TREE_IDL_T\n    studies respec\n  }\n\n  auto eternity off\n  studies nowait purchase TREE_IDL_T\n  eternity respec\n}\n\nuntil ec11 completions >= 5 {\n  studies purchase 11-62,antimatter,111,idle,151-193,211-213,222,225,231|11!\n  wait pending completions >= 5\n  eternity\n}\n\nif total tt < 7113 {\n  auto eternity 6s\n  while total tt <= 7113 {\n    studies nowait purchase TREE_IDL_T\n    studies respec\n  }\n\n  auto eternity off\n  studies nowait purchase TREE_IDL_T\n  eternity respec\n}\n\nstudies purchase 11,22,32,42,51,61,antimatter,111,idle,151,161,171,181,193,214,228,234\nunlock dilation\neternity respec\n\nuntil ec12 completions >= 5 {\n  studies purchase 11-111,active,151-191,193,211-214,222,224,225,227,232,234|12!\n  wait pending completions >= 5\n  eternity\n}\n\nstudies purchase TREE_DIL\nstart dilation\npause 1s\neternity respec\n\nstudies purchase TREE_MAIN\nauto infinity off\nauto eternity off\npause 2s\n\nnotify \"FINAL PUSHING LOOP, IF YOU GET STUCK YOU NEED BETTER GLYPHS\"\nwhile 1 > 0 {\n  if dt < 1e80 {\n    eternity respec\n    studies purchase TREE_DIL\n    start dilation\n    pause 700ms\n    eternity respec\n  }\n\n  if pending ep > ep {\n    eternity\n  }\n\n  studies purchase TREE_MAIN\n  pause 4s\n}\n\n\n\n\n\n\n\n\n// SPOILERS BELOW\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n// HOW TO:\n// I Recommend RRR + T to start, then experiment with P / I / T / R as your final Glyph during 843 TT farm\n// Glyph level ~400\n\n// Glyphs: TRRR + P/I/R/T\n// R = Replicanti Multi Power + Replicanti Speed + (DT speed is a bonus)\n// T = Time Dim power + Game Speed\n// P = Dim power + Dimboost + Buy 10\n// I = Infinity Dim power + Infinity power conversion"},{"name":"Ninja Cel4","content":"// Ninja Cel4 v3\n// Progression Script 4: Celestial 4 in total\n\n// Next Progression script: Cel5+\n// Utility Scripts to use: Gliffy\n// Spoilers at end of script: Yes\n\n// Thanks to BsonHK for challenge / constant idea\n\n// MANUAL PARTS FOR CHALLENGES:\n// Se7en Deadly Matters : Change Constant SE7EN to 1 if doing challenge\n// Matterception        : Change Constant MATTER to 1 if doing challenge\n// Young Boy            : Change Constant YOUNG to 1 if doing challenge\n// Revert constants to 0 if trying other challenges or not in Cel4 Reality\n\n// ADJUSTMENTS:\n// You can remove the older constants \"TREE_*\"\n\n//\n\nauto eternity 4s\nauto infinity 1e75 x highest\neternity respec\nstudies purchase 11-62,time,111,idle,151-181\nauto infinity off\nwait total tt > 885\nauto eternity off\neternity respec\n\nif total completions < 50 {\n  studies purchase 11-62,infinity,111,active,151-181|1!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-62,time,111,active,151-181|2!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-62,antimatter,111,active,151-181|3!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-62,time,111,idle,151-181|4!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-62,infinity,111,active,151-181|5!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-62,infinity,111,active,151-181|6!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-62,antimatter,111,active,151-181|7!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-62,time,111,idle,151-181|8!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-62,time,111,active,151-181|9!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-62,antimatter,111,active,151-181|10!\n  wait pending completions >= 5\n  eternity\n}\n\nauto eternity 3s\nstudies purchase 11-62,time,111,idle,151-181\n\nwhile total tt < 7142{\n  studies nowait purchase 11-62,time,111,idle,151-191,212,211,193,214,213,192,201,infinity,224,232,222,228,234,226\n  if total space theorems > 9 {\n    studies purchase 121,131\n  }\n  if total space theorems > 19 {\n    studies purchase 122,132\n  }\n}\n\nauto eternity off\neternity respec\n\nif YOUNG > 0 {\n\n  if total completions < 60 {\n    studies purchase 11-62,antimatter,111,active,151-193,211-213,222,223,225,231,233|11!\n    wait pending completions >= 5\n    eternity\n    studies purchase 11-62,time,111,passive,151-214,222,224,225,227,232,234,infinity|12!\n    wait pending completions >= 5\n    eternity\n  }\n\n  while 1 > 0{\n\n    studies purchase 11-62,time,111,idle,121,131,151-214,222,224,225,228,232,234,infinity\n    if total space theorems >= 20 {\n      studies purchase 122,132\n    }\n    studies nowait purchase 226,221,227,233,231,223,142,141\n    pause 4s\n    eternity respec\n\n    studies purchase 11-62,time,111,passive,121,131,151-214,222,224,225,227,232,234,infinity|12!\n    if total space theorems >= 20 {\n      studies purchase 123,133\n    }\n    studies nowait purchase 221,233,226,228,142,141\n    pause 4s\n    eternity\n  }\n}\n\nif tp <1 {\n  studies purchase 11-62,time,111,active,151-181,193,214,228,234\n  unlock dilation\n  eternity respec\n}\n\nif total completions < 60 {\n  studies purchase 11-62,antimatter,111,active,151-193,211-213,222,223,225,231,233|11!\n  wait pending completions >= 5\n  eternity\n  studies purchase 11-62,time,111,passive,151-214,222,224,225,227,232,234,infinity|12!\n  wait pending completions >= 5\n  eternity\n}\n\nstudies purchase 11-111,active,151-214,222,224,225,228,232,234\nif total space theorems >= 10 {\n  eternity respec\n  studies purchase 11-111,idle,121,131,151-214,222,224,225,228,232,234\n}\nif total space theorems >= 20 {\n  studies purchase 122,132\n}\nstudies nowait purchase 226,221,233,227,231,223,142,141\n\neternity\npause 2s\nstart dilation\npause 400ms\neternity\npause 2s\n\nif SE7EN > 0 {\n  eternity respec\n  studies purchase 11-111,active,151-214,222,224,225,228,232,234|7!\n\n  if total space theorems >= 10 {\n    eternity respec\n    studies purchase 11-111,idle,121,131,151-214,222,224,225,228,232,234|7!\n  }\n  if total space theorems >= 20 {\n    studies purchase 122,132\n  }\n\n  studies nowait purchase 226,233,223,142,141\n}\n\nif MATTER > 0 {\n  eternity respec\n  start dilation\n  studies purchase 11-111,idle,151-214,222,223,225,228,232,234|5!\n\n  if total space theorems >= 10 {\n    studies purchase 121,131\n  }\n  if total space theorems >= 20 {\n    studies purchase 122,132\n  }\n\n  studies nowait purchase 226,233,227,142,141\n}\n\nwhile 1 > 0 {\n  pause 4s\n}\n\n\n\n\n\n\n\n\n// SPOILERS BELOW\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n// Effarig Glyphs : 1= RMx, 2= Glyph, 3= Game Speed, 4=Achievement, 5= Buy 10, 6= All Dims, 7= AM^\n\n// Recommended V-Achievement Order + Glyphs:\n// Glyphs L5500+\n\n// Glyph Knight 4  | D R\n// Antistellar 2   | E DDD R  | E=357\n// Se7en D M 1     | E PPPP   | E=357\n// Matterception 3 | E DDD P  | E=357\n\n// RM farming to e67RM+ BH upgrades\n\n// Eternal Sun 1   | E T RRR  | E=357\n// Matterception 4 | E DDD P  | E=357\n// Se7en D M 5     | E PPPP   | E=357\n// Antistellar 3   | E DDD R  | E=357\n// Eternal Sun 2   | E T RRR  | E=357\n// Glyph Knight 5  | R\n// Young Boy 2     | E TTTT   | E=357\n\n// RM farming to e82RM+ BH upgrades (Buy Tesseract)\n\n// Eternal Sun 4   | E T RRR  | E=357\n// Se7en D M 6     | E PPPP   | E=3567\n// Antistellar 4   | E DDD R  | E=3567\n// Young Boy 4     | E TTTT   | E=3567 (May need Discharge for Time Shards)\n\n// Cel1 run for e21 Sac\n// RM farming for e85RM+ BH upgrades + Glyph farm for L6100+\n\n// Matterception 5 | E DDD P  | E=3567\n// Eternal Sun 5   | E T RRR  | E=3567\n// Young Boy 6     | E TTTT   | E=3567 (May need Discharge for Time Shards)\n\n// RM farming after 30 V-Achievements for e92RM+ BH upgrades\n// BH Charge = ETTTT | E=34XX\n// RM Farm   = ETRRR | E=1347\n// RM Farm   = ETRRP | E=1457 (Discharge)\n\n// Antistellar 5   | E DDD R  | E=347 / 34X7\n// Eternal Sun 6   | E T RRR  | E=347 / 34X7\n// Glyph Knight 6  |          | (Discharge)\n// Matterception 6 | E DDD P  | E=3567 (Discharge)\n// Antistellar 6   | E DDD R  | E=347 / 34X7 (Use TS233 + Discharge)"},{"name":"Ninja Cel5+","content":"//Ninja Cel5+ v3.2\n// Progression Script 5: Celestial 5 to the end of the game\n\n// Utility Scripts to use: PPFast\n// Spoilers at end of script: Yes\n\n//\n\nauto eternity off\nauto infinity 1e75 x highest\nstudies purchase 11-62,antimatter,111-181\nauto infinity off\n\nif total completions < 60 {\n  start ec10\n  eternity\n\n  if total tt < 7178 {\n    studies purchase 11-62,antimatter,111-181\n    studies purchase 192,193,213,225,233\n    wait total tt > 7178\n    eternity respec\n  }\n\n  if tp < 1 {\n    studies purchase 11-62,time,111-181,193,214,228,234\n    unlock dilation\n    studies purchase 11-234\n    start dilation\n    pause 100ms\n    eternity\n  }\n\n  if total completions < 60 {\n    studies purchase 11-234|1!\n    eternity\n    studies purchase 11-234|2!\n    eternity\n    studies purchase 11-234|3!\n    eternity\n    studies purchase 11-234|4!\n    eternity\n    studies purchase 11-234|5!\n    eternity\n    studies purchase 11-234|6!\n    eternity\n    studies purchase 11-234|7!\n    eternity\n    studies purchase 11-234|8!\n    eternity\n    studies purchase 11-234|9!\n    eternity\n    studies purchase 11-234|11!\n    eternity\n    studies purchase 11-234|12!\n    eternity\n  }\n}\n\nif tp < 1 {\n  studies purchase 11-62,antimatter,111-181\n  studies purchase 193,214,228,234\n  unlock dilation\n  studies nowait purchase 11-234\n  studies nowait purchase TRIAD\n  start dilation\n  pause 100ms\n  eternity\n}\n\npause 100ms\nstudies nowait purchase 11-234\nstudies nowait purchase TRIAD\npause 1s\n\nstart dilation\npause 400ms\neternity\n\nwhile 1 > 0{\n  pause 4s\n}\n\n\n\n\n\n\n\n\n\n// SPOILERS BELOW\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n// Effarig Glyphs : 1=RMx, 2=Glyph, 3=Game Speed, 4=Achievement, 5= Buy 10, 6= All Dims, 7= AM^\n\n// Glyph Setups Cel5 Start:\n// BH Charge     = ETTTT | E=34XX\n// Glyph Farm    = ERRRR | E=234X\n// RS Farm       = ETRIP | E=3457\n\n\n// RM Setups:\n// Cel5 Early v1 = ETRRR | E=1347\n// Cel5 Early v2 = ETRRP | E=1457 (Discharge)\n// Cel1 Lv8      = ERIPP | As Above\n// Cel1 Lv10     = EIIPP/EIPPP | As Above\n\n\n// Cel1 Setups:\n// Cel1 Lv1-9    = ETRRP | E=3457 / 4567 (Discharge)\n// Cel1 Lv10-15  = ERPPP | E=3457 / 4567 (Discharge)\n// Cel1 Lv16+    = EPPPP\n\n\n// Cel5 Reality Setups (Inside Cel5 Reality):\n// Cel1 Lv1-5    = ERRIP | E=3457 (Discharge)\n// Cel1 Lv6-7    = ERIPP | E=3457 (Discharge)\n// Cel1 Lv8-15   = EIIPP / ERIPP | E=3457 (Discharge)\n// Cel1 Lv16+    = EIIIP | E=3457 (Discharge)\n// Cel2          = ETRIP | E=3457 (Discharge)\n// Cel3          = TTRRR (Discharge)\n// Cel4          = RRIII / RRRII / RRRRI (Discharge)\n\n\n// Cel5 Charged Infinity Setups:\n// Cel5 = 11, 13, 23, 21, 22, 31, 32, 12, 33, 42, 41, 43\n// RM = 43, 41, 11, 13 -> Other\n// Other = 41, 11, 13, 23, 21, 22, 31, 32, 33, 42, 12, 43\n\n\n// HARD V at Cel4 Lv12 do 5 -> Lv18 do 5 -> Lv24 do 5:\n// Requiem for a Glyph = CET -> CCET -> CCCET -> CCCCR -> CCCCC\n// Post-destination    = ETRRP\n// Shutter Glyph       = ERRRR / YERRR\n\n\n\n// AFTER e1000RM setups:\n// BH Charge          = ETTTT -> EXXXX (Cel3 Lv25)\n// Glyph Farm         = ERRRR / YERRR / YEDRR\n// RS Farm            = ETRIP / YETIP\n\n\n// RM Setups:\n// e1000RM            = EIPPP\n// Reality Glyph      = YETTT / YETTP\n// Tesseract 7        = YETIP\n// e77+ Sacrifice     = YEIIP\n// Total Termination  = YEIII\n// Achievement 177    = EIIIP\n\n\n// Cel1 Setups:\n// Reality Glyph      = YETTT / YETTP\n// e72+ Sacrifice     = YEDDD\n// Achievement 177    = YEIIP\n\n\n// Cel6 Reality and DM + DE Buff:\n// Cel6 Reality       = YEDDD / YDDDD\n// 3e3 Singularities  = IIIII\n// 3e9 Singularities  = YDDII\n// 8e22 Singularities = YEDDI\n// 8e33 Singularities = EDDDD\n\n\n// IM Upgrades:\n// Consequences of Illusions  = YETRP\n// Transcience of Information = YETTT\n// Recollection of Intrusion  = YETTT\n// Fabrication of Ideals      = YETTT\n// Dimensional Symmetry       = YDDDD\n// Deterministic Radiation    = EIIIP 11,21,31,41,51,61,72,82\n// Existential Elimination    = YEDDI\n// Total Termination          = CCCCD\n// Planar Purification        = CYER\n// Absolute Annulment         = EIIIP\n// Omnipresent Obliteration   = D"},{"name":"Ninja Cel6","content":"//Ninja Cel5+ v3.2\n// Progression Script 5: Celestial 5 to the end of the game\n\n// Utility Scripts to use: PPFast\n// Spoilers at end of script: Yes\n\n//\n\nauto eternity off\nauto infinity 1e75 x highest\nstudies purchase 11-62,antimatter,111-181\nauto infinity off\n\nif total completions < 60 {\n  start ec10\n  eternity\n\n  if total tt < 7178 {\n    studies purchase 11-62,antimatter,111-181\n    studies purchase 192,193,213,225,233\n    wait total tt > 7178\n    eternity respec\n  }\n\n  if tp < 1 {\n    studies purchase 11-62,time,111-181,193,214,228,234\n    unlock dilation\n    studies purchase 11-234\n    start dilation\n    pause 100ms\n    eternity\n  }\n\n  if total completions < 60 {\n    studies purchase 11-234|1!\n    eternity\n    studies purchase 11-234|2!\n    eternity\n    studies purchase 11-234|3!\n    eternity\n    studies purchase 11-234|4!\n    eternity\n    studies purchase 11-234|5!\n    eternity\n    studies purchase 11-234|6!\n    eternity\n    studies purchase 11-234|7!\n    eternity\n    studies purchase 11-234|8!\n    eternity\n    studies purchase 11-234|9!\n    eternity\n    studies purchase 11-234|11!\n    eternity\n    studies purchase 11-234|12!\n    eternity\n  }\n}\n\nif tp < 1 {\n  studies purchase 11-62,antimatter,111-181\n  studies purchase 193,214,228,234\n  unlock dilation\n  studies nowait purchase 11-234\n  studies nowait purchase TRIAD\n  start dilation\n  pause 100ms\n  eternity\n}\n\npause 100ms\nstudies nowait purchase 11-234\nstudies nowait purchase TRIAD\npause 1s\n\n//start dilation\n//pause 400ms\n//eternity\n\nwhile 1 > 0{\n  pause 4s\n}\n\n\n\n\n\n\n\n\n\n// SPOILERS BELOW\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n// Effarig Glyphs : 1=RMx, 2=Glyph, 3=Game Speed, 4=Achievement, 5= Buy 10, 6= All Dims, 7= AM^\n\n// Glyph Setups Cel5 Start:\n// BH Charge     = ETTTT | E=34XX\n// Glyph Farm    = ERRRR | E=234X\n// RS Farm       = ETRIP | E=3457\n\n\n// RM Setups:\n// Cel5 Early v1 = ETRRR | E=1347\n// Cel5 Early v2 = ETRRP | E=1457 (Discharge)\n// Cel1 Lv8      = ERIPP | As Above\n// Cel1 Lv10     = EIIPP/EIPPP | As Above\n\n\n// Cel1 Setups:\n// Cel1 Lv1-9    = ETRRP | E=3457 / 4567 (Discharge)\n// Cel1 Lv10-15  = ERPPP | E=3457 / 4567 (Discharge)\n// Cel1 Lv16+    = EPPPP\n\n\n// Cel5 Reality Setups (Inside Cel5 Reality):\n// Cel1 Lv1-5    = ERRIP | E=3457 (Discharge)\n// Cel1 Lv6-7    = ERIPP | E=3457 (Discharge)\n// Cel1 Lv8-15   = EIIPP / ERIPP | E=3457 (Discharge)\n// Cel1 Lv16+    = EIIIP | E=3457 (Discharge)\n// Cel2          = ETRIP | E=3457 (Discharge)\n// Cel3          = TTRRR (Discharge)\n// Cel4          = RRIII / RRRII / RRRRI (Discharge)\n\n\n// Cel5 Charged Infinity Setups:\n// Cel5 = 11, 13, 23, 21, 22, 31, 32, 12, 33, 42, 41, 43\n// RM = 43, 41, 11, 13 -> Other\n// Other = 41, 11, 13, 23, 21, 22, 31, 32, 33, 42, 12, 43\n\n\n// HARD V at Cel4 Lv12 do 5 -> Lv18 do 5 -> Lv24 do 5:\n// Requiem for a Glyph = CET -> CCET -> CCCET -> CCCCR -> CCCCC\n// Post-destination    = ETRRP\n// Shutter Glyph       = ERRRR / YERRR\n\n\n\n// AFTER e1000RM setups:\n// BH Charge          = ETTTT -> EXXXX (Cel3 Lv25)\n// Glyph Farm         = ERRRR / YERRR / YEDRR\n// RS Farm            = ETRIP / YETIP\n\n\n// RM Setups:\n// e1000RM            = EIPPP\n// Reality Glyph      = YETTT / YETTP\n// Tesseract 7        = YETIP\n// e77+ Sacrifice     = YEIIP\n// Total Termination  = YEIII\n// Achievement 177    = EIIIP\n\n\n// Cel1 Setups:\n// Reality Glyph      = YETTT / YETTP\n// e72+ Sacrifice     = YEDDD\n// Achievement 177    = YEIIP\n\n\n// Cel6 Reality and DM + DE Buff:\n// Cel6 Reality       = YEDDD / YDDDD\n// 3e3 Singularities  = IIIII\n// 3e9 Singularities  = YDDII\n// 8e22 Singularities = YEDDI\n// 8e33 Singularities = EDDDD\n\n\n// IM Upgrades:\n// Consequences of Illusions  = YETRP\n// Transcience of Information = YETTT\n// Recollection of Intrusion  = YETTT\n// Fabrication of Ideals      = YETTT\n// Dimensional Symmetry       = YDDDD\n// Deterministic Radiation    = EIIIP 11,21,31,41,51,61,72,82\n// Existential Elimination    = YEDDI\n// Total Termination          = CCCCD\n// Planar Purification        = CYER\n// Absolute Annulment         = EIIIP\n// Omnipresent Obliteration   = D"},{"name":"Ninja RealFast","content":"// Ninja RealFast v3\n// Utility Script: Achievement R154 \"I am speed\" and Replicative Rapidity RU at e10RM+\n\n// Thanks to whoever made the EC12 script on the Fandom\n\n// RECOMMENDATIONS:\n// Required Glyphs: PPPPP\n// Recommended Glyph Stats: AD^ + ADx19000+ (Try to get some with Dimboost and Buy10 if you can)\n\n// HOW TO:\n// Equip glyphs, pause BH, restart Reality\n\n// ADJUSTMENTS:\n// If you get stuck before TS181 then you need to infinity or eternity manually until it is bought, if this happens it is best to go farm better glyphs and retry this later\n// Faster Automator and Better Glyphs speed this up a lot\n\n//\n\n// Initial eternity\nstudies nowait purchase 11-62,time,111,active,151-181\nauto eternity off\nauto infinity off\ninfinity\neternity\n\n\n// Buy 181 and do EC10\nstudies nowait purchase 11-62,time,111,active,151-181\nwait pending IP > 1e5500\ninfinity\nstudies purchase 11-62,time,111,active,151-181|10!\neternity\n\n// Buy min tree for EC12\nstudies purchase 11-62,time,111,active,151-181,193,214,228,234|12!\nstudies purchase 191,212,224,232,211,222\npause 2s\neternity\nstudies purchase 11-62,time,111,active,151-191,193,211-214,222,224,228,232,234|12!\nstudies purchase 192,201,infinity\npause 2s\neternity\n\n// Min tree purchase EC12, unlock dilation and buy all TS\nstudies purchase 11-62,time,111,active,151-181,193,214,228,234|12!\nunlock dilation\nstudies purchase 11-62,time,111,active,151-181,193,214,228,234,191,212,224,232,211,222,213,226,192,201,infinity,antimatter\npause 3s\n\n// Start Dilation, eternities out of EC12\nstart dilation\nstudies purchase 11-62,time,infinity,antimatter,111,active,151-214,222,224,225,228,232,234\neternity\n\n// Start EC12\nstudies purchase 11-62,time,infinity,antimatter,111,active,151-214,222,224,225,228,232,234|12!\npause 3s\n\n// Final loops of EC12\nuntil pending ep > 1e4000 {\n  eternity\n  studies purchase 11-62,time,infinity,antimatter,111,active,151-214,222,224,225,228,232,234|12!\n  pause 3s\n}\neternity nowait\nreality"},{"name":"Ninja PPFast","content":"// Ninja PPFast v3\n// Utility Script: Perk Point farming for perk shop or fast reality for Cel5\n\n// RECOMMENDATIONS:\n// e24RM Glyphs: DRRRR\n// D = TT Gen\n// R = Replicanti Power + Speed + (DTx Speed is bonus)\n\n// Cel5 Glyphs: EDTRP -> YEDRP\n\n// HOW TO:\n// Equip glyphs, unpause BH, restart Reality\n\n//\n\nif total completions < 1 {\n  studies purchase 11-62,antimatter,111,idle,151-181|10!\n  eternity\n}\nstudies purchase 11-62,time,111,idle,151-214,infinity,222,224,225,228,232,234\nunlock dilation\nstudies nowait purchase 11-234\nreality"}]};

  // 各 TT 節點的研究樹（攻略 6.3 節）：67~99 TT 走 ID 路，點得出 TS171（100 TT）才換 TD 路
  const EARLY_ETERNITY_TREES = [
    // 67 TT 起走主動路（121、131、141）長推，每次長推前先連續快速永恆把 121 拉到 50 倍（見 isChargingActiveEP）；
    // 67 TT 前還是被動路（122、132、142）的 EP 比較多。100 TT 點得出研究 171 後，時間維度路最快（和攻略一樣）
    { minTT: 100, tree: "11,22,32,42,51,61,73,83,93,103,111,121,131,141,151,161,171,162,21,33,31,41|0" },
    { minTT: 67,  tree: "11,22,32,42,51,61,72,82,92,102,111,121,131,141,151,161,162,21,33|0" },
    { minTT: 54,  tree: "11,22,32,42,51,61,71,81,91,101,111,122,132,142,151,161,162,21,33|0" },
    { minTT: 52,  tree: "11,22,32,42,51,61,72,82,92,102,111|0" },
    { minTT: 45,  tree: "11,22,32,42,51,61,71,81,91,101,111,21,33|0" },
    // 尾端的 21、33 是補位：41～44 TT 還點不出 111，多的 TT 先拿去點（實測短局 21 比 33 快，43 TT 起點得起 21）
    { minTT: 40,  tree: "11,22,32,42,51,61,72,82,92,102,21,33|0" },
    { minTT: 17,  tree: "11,22,32,42,51,61,71,81,91,101,21,33|0" },
    { minTT: 11,  tree: "11,22,32,42,51,61|0" },
    { minTT: 9,   tree: "11,22,32,42,21,33|0" },
    { minTT: 0,   tree: "11,21,22,33|0" }
  ];

  const EP_SHARE_TD = 0.05; // 時間維度單價不超過大目標的幾分之幾才買
  const EP_SHARE_TT = 0.2; // TT 單價不超過大目標的幾分之幾才買
  const TT_PUSH_LIMIT = 0.7; // 長推估計時間不超過「用 EP 買 1 個 TT」的幾倍
  const ETERNITY_FARM_TREE = "11,21,22,31,32,41,42,51,61,72,82,92,102,111,121,131,141,151,161,162,171|0";
  // 膨脹外推 EP 用（攻略 8.6 的 7865 TT 全暗樹）：TS201 要先有 TS192，少了它第二條路徑永遠點不出來；
  // 最後的 71~101 要等 DU8（三條路徑全開）才買得到
  const DILATED_PUSH_TREE = "11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,121,131,141,151,161,162,171,181,191,192,193,201,72,82,92,102,211,212,213,214,222,224,226,228,232,234,71,81,91,101|0";
  // 買到 DU6 以後的膨脹：AD + TD + 主動路，DU8 之後再補第三條路徑
  const DILATION_TREE = "11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,121,131,141,151,161,162,171,181,191,192,193,201,71,81,91,101,211,212,213,214,222,223,225,228,232,233,72,82,92,102|0";
  // 買到 DU6（依 DT 加成反物質維度）以前的膨脹：主動路的 TS141 衰減太快，改走 AD + TD + 放置路
  // 有 DILR 時的最省 TT 解鎖路徑（11..181→191→211→222→231，僅需 2,220 TT + 5,000 TT = 7,220 TT），避免在 7,250~10,400 TT 卡死數十小時
  const DILR_TREE = "11,22,32,42,51,61,73,83,93,103,111,121,131,141,151,161,171,181,191,211,222,231|0";
  // 掛複製子拿 r134 用被動路線：研究 132 讓複製子快 1.5 倍，主動路沒有加成，放置路在 r138 前還會慢 10 倍
  const toPassiveTree = tree => tree.replace("121,131,141", "122,132,142");
  const FIRST_DILATION_TREE = "11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,123,133,143,151,161,162,171,181,191,192,193,201,71,81,91,101,211,212,213,214,222,223,225,228,232,233|0";
  const R116_TREE = "11,21,31,41,51,61,73,83,93,103,111,121,131,141,151,161,171|0";
  const R125_TREE = "11,21,22,31,32,41,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171,181|0";
  const TD_PUSH_BASE = "11,22,32,42,51,61,73,83,93,103,111,121,131,141,151,161,171,162,21,33,31,41,62,181,191,192,201,72,82,92,102,211,212,222,224,232,193,214,213,228,234,226|0";

  // 130 TT 後推 EP 用的研究樹：872 TT 起照試算表，在標準樹後面依序接這些研究。每列的 TT 剛好夠點完整棵樹
  const LATE_FARM_STUDIES = [
    [7865, "191,192,193,201,72,82,92,102,211,212,213,214,222,224,232,228,234,226"],
    [6965, "191,192,193,201,72,82,92,102,211,212,213,214,222,224,232,228,234"],
    [6465, "191,192,193,201,72,82,92,102,211,212,213,214,222,224,232,228"],
    [5565, "191,192,193,201,72,82,92,102,211,212,213,214,222,224,232"],
    [5365, "191,192,193,201,72,82,92,102,211,212,214,222,224,232"],
    [5245, "191,192,193,201,72,82,92,102,211,212,222,224,232"],
    [4945, "191,192,201,72,82,92,102,211,212,222,224,232"],
    [4665, "191,192,193,201,72,82,92,102,211,212,213,214,223,232"],
    [4465, "191,192,193,201,72,82,92,102,211,212,214,223,232"],
    [4345, "191,192,193,201,72,82,92,102,211,212,223,232"],
    [4045, "191,192,201,72,82,92,102,211,212,223,232"],
    [3925, "191,192,201,72,82,92,102,212,223,232"],
    [3712, "191,193,211,212,214,222,224,232"],
    [3542, "191,192,193,211,212,214,223,232"],
    [3012, "191,193,211,212,213,214,223,232"],
    [2692, "191,193,211,212,223,232"],
    [2392, "191,211,212,223,232"],
    [2272, "191,212,223,232"],
    [2142, "193,214,228,234"],
    [1612, "191,193,211,212,213,214"],
    [1412, "191,193,211,212,214"],
    [1292, "191,193,212,214"],
    [992, "191,211,212"],
    [872, "191,212"]
  ];
  function getLateFarmTree() {
    const tt = totalTT();
    const late = EternityChallenge(10).completions > 0 && LATE_FARM_STUDIES.find(row => tt >= row[0]);
    const standard = "11,22,32,42,51,61,73,83,93,103,111,121,131,141,151,161,171,162,21,33,31,41,62,181";
    return late ? `${standard},${late[1]}|0` : `${standard}|0`;
  }

  const STATE = {
    running: false,
    phase: "待機中",
    detail: "點擊「啟動開荒自動」開始",
    nextGoal: "待機中，按啟動後自動偵測",
    logs: [],
    lastLogKey: "",
    autoDisableConfirm: true,
    farmEternityTarget: 20000,
    lastTreeTarget: "",
    ncRegrindLevel: 0,
    ncRegrindActive: false,
    ncRegrindTriedLevel: 0,
    ncRegrindTriedIds: new Set(),
    ncRegrindStartAt: 0,
    ncRegrindPass: 0,
    ncRegrindPassStartWorst: Infinity,
    icRegrindRound: 0,
    icRegrindTries: {},
    icRegrindStartedAt: 0,
    dilationPhase: "PUSH", // "DILATE" or "PUSH"
    dilationPhaseStart: 0,
    bestTPInDilation: new Decimal(0),
    lastCrunchTime: 0,
    ec8Configured: false,
    activeAchTask: "",
    achTaskStartedAt: 0,
    r43Phase: "",
    achCooldownUntil: {},
    autoRealityMinRM: 1,
    realityRate: { rate: 0, at: 0 },
    realityEPWatch: { at: 0, epExp: 0 },
    isAutoAchieveHeld: false,
    automatorWatch: { ep: 0, ecs: 0, at: 0 },
    automatorSkipUntil: 0,
    dilrWaitAt: 0,
    dilrStuckAt: 0,
    lastGlyphEquipAt: 0,
    pelleRiftIdx: 0,
    lastArmageddonAt: 0,
    autoLoadoutEnabled: true,
    activeLoadout: "default",
    lastNamelessPulseAt: 0,
    achTrackerInit: false,
    seenNormalAchs: new Set(),
    seenSecretAchs: new Set(),
    lastGoalKey: "",
    lastGoalPurchases: 0,
    bestGalaxies: 0,
    lastRunGalaxies: 0,
    icWatch: { id: 0, checkedAt: 0, bestAM: 0 },
    icRetryIP: {},
    icSingleTier: 8,
    earlyPushIP: new Decimal(1),
    earlyPushAt: 0,
    dilationWatch: { checkedAt: 0, bestIP: 0 },
    epPushWatch: { at: 0, maxEP: new Decimal(0) },
    bankWatch: { at: 0, maxEP: new Decimal(0), upgrades: 0, isOn: false, isHolding: false },
    dilationMark: { powerKey: "", maxEP: new Decimal(0), dt: new Decimal(0) },
    dilationRetryEP: new Decimal(0),
    ttPush: { samples: [], bestRate: 0, goal: null, failedTT: 0, failedAt: 0 },
    fastEternity: { tt: 0, left: 0 },
    epRate: { rate: 0, at: 0 },
    epRuns: [], // 最近幾輪正式的永恆（秒數與 EP），只給面板估時間用
    lastEPGain: new Decimal(0),
    rgValue: { bought: 0, gainedLog: 0, at: 0, delta: 3 },
    ecWatch: { key: "", checkedAt: 0, bestIP: 0 },
    ecRetryTT: {},
    epReserveAt: 0,
    epReserveFor: "",
    amSamples: [],
    icFreeze: { am: 0, at: 0 },
    lastEternitySig: "",
    lastC2BuyAt: 0,
    ru54RetryAt: 0,
    ru33GiveUpAt: -1,
    ru33Watch: { at: 0, epExp: 0 },
    teresaRetryAt: 0,
    teresaPeak: { am: 0, at: 0 },
    levelFarm: { level: 0, at: 0, count: 0 },
    r154Attempting: false,
    r154RetryAt: 0,
    effarigMode: "",
    ppFarmRetryAt: 0,
    rsFarmRetryAt: 0,
    effarigRetryAt: 0,
    effarigWeightsApplied: false,
    s3PeakIPmin: new Decimal(0),
    s3LastGal: 0,
    s3LastGalAt: 0,
    s3LastDB: 0,
    s3LastDBAt: 0,
    automatorCoop: true,
    coopScriptName: "",
    lastCoopSwitchAt: 0,
    autoGlyphFilter: true,
    waitingForGlyphs: false,
    lastFilterKey: "",
    ttHistory: [],
    eta: { goalKey: "", samples: [], lastSampleAt: 0, smoothedSec: null, text: "計算中…" },
    tickTimer: null
  };

  // ========== 設定保存：重新整理後還原執行狀態與勾選項目 ==========
  const SETTINGS_KEY = "ad_auto_settings";
  const PERSISTED_KEYS = [
    "running", "autoDisableConfirm",
    "autoLoadoutEnabled", "autoGlyphFilter", "automatorCoop"
  ];

  function saveSettings() {
    try {
      const data = {};
      for (const key of PERSISTED_KEYS) data[key] = STATE[key];
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function loadSettings() {
    try {
      const data = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
      for (const key of PERSISTED_KEYS) {
        // 只接受布林值，資料毀損時沿用預設
        if (data && typeof data[key] === "boolean") STATE[key] = data[key];
      }
    } catch (_) {}
  }

  function setRunning(running) {
    STATE.running = running;
    saveSettings();
  }

  // ========== 進度狀態保存：頁面重新載入後接續原本的判斷，不用重來 ==========
  // 跟著遊戲存檔一起存，兩者才對得上。沒存的話，重啟後會重刷普通挑戰、重試剛失敗的挑戰、重進膨脹
  const RESUME_KEY = "ad_auto_resume_v1"; // 欄位格式有改就換編號，舊資料自動作廢
  const RESUME_FIELDS = [
    "ncRegrindLevel", "ncRegrindActive", "ncRegrindTriedLevel", "ncRegrindTriedIds", "ncRegrindStartAt",
    "ncRegrindPass", "ncRegrindPassStartWorst", "icRegrindRound", "icRegrindTries", "icRegrindStartedAt",
    "activeAchTask", "achTaskStartedAt", "r43Phase", "achCooldownUntil",
    "bestGalaxies", "lastRunGalaxies", "lastEternitySig", "icWatch", "icRetryIP", "icSingleTier", "icFreeze",
    "amSamples", "rgValue", "earlyPushIP", "earlyPushAt", "ttPush", "fastEternity", "epRate", "epRuns", "ttHistory", "lastEPGain",
    "ecWatch", "ecRetryTT", "epReserveAt", "epReserveFor",
    "dilationPhase", "dilationPhaseStart", "dilationWatch", "dilationMark", "dilationRetryEP", "epPushWatch", "bankWatch",
    "lastArmageddonAt", "activeLoadout", "realityRate", "realityEPWatch", "isAutoAchieveHeld", "automatorWatch", "automatorSkipUntil", "dilrWaitAt", "dilrStuckAt", "ru54RetryAt", "ru33GiveUpAt", "ru33Watch",
    "teresaRetryAt", "teresaPeak", "levelFarm",
    "r154Attempting", "r154RetryAt", "effarigMode", "ppFarmRetryAt", "rsFarmRetryAt", "effarigRetryAt", "effarigWeightsApplied"
  ];
  // 記「從什麼時候開始」的欄位：停機期間不能算進去，否則一回來就被當成逾時或推不動
  const TIMER_FIELDS = [
    ["ncRegrindStartAt"], ["icRegrindStartedAt"], ["achTaskStartedAt"], ["earlyPushAt"], ["epReserveAt"],
    ["dilationPhaseStart"], ["icWatch", "checkedAt"], ["icFreeze", "at"], ["ecWatch", "checkedAt"],
    ["dilationWatch", "checkedAt"], ["epPushWatch", "at"], ["bankWatch", "at"], ["automatorWatch", "at"], ["teresaPeak", "at"], ["dilrWaitAt"], ["dilrStuckAt"], ["ttPush", "failedAt"]
  ];

  // JSON 存不了 Decimal、Set 與 Infinity，改用帶標記的物件
  function packValue(v) {
    if (v instanceof Decimal) return { $decimal: v.toString() };
    if (v instanceof Set) return { $set: [...v] };
    if (typeof v === "number" && !Number.isFinite(v)) return { $number: String(v) };
    if (Array.isArray(v)) return v.map(packValue);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, packValue(x)]));
    return v;
  }

  function unpackValue(v) {
    if (Array.isArray(v)) return v.map(unpackValue);
    if (!v || typeof v !== "object") return v;
    if ("$decimal" in v) return new Decimal(v.$decimal);
    if ("$set" in v) return new Set(v.$set);
    if ("$number" in v) return Number(v.$number);
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, unpackValue(x)]));
  }

  function packRunState() {
    const data = { trackers: packValue(RATE_TRACKERS) };
    for (const key of RESUME_FIELDS) data[key] = packValue(STATE[key]);
    return data;
  }

  function applyRunState(data) {
    if (!data || typeof data !== "object") return;
    for (const key of RESUME_FIELDS) {
      const value = unpackValue(data[key]);
      // 型別不符（資料毀損或舊版沒有這欄）就沿用預設
      if (value === undefined || value === null || value.constructor !== STATE[key].constructor) continue;
      // 腳本更新後物件可能多了欄位，用預設值補上
      STATE[key] = value.constructor === Object ? { ...unpackValue(initialRunState[key]), ...value } : value;
    }
    for (const [name, tracker] of Object.entries(unpackValue(data.trackers) || {})) {
      if (RATE_TRACKERS[name]) Object.assign(RATE_TRACKERS[name], tracker);
    }
  }

  function getRunMark() {
    const rec = player.records;
    return { created: rec.gameCreatedTime, played: rec.realTimePlayed, realities: player.realities, at: Date.now() };
  }

  // 是不是同一份進度的延續：匯入別的存檔、讀舊備份或重新開局時，遊玩時間會倒退或跳太多，舊狀態就不能用
  function isSameRun(prev, cur) {
    const played = cur.played - prev.played;
    return prev.created === cur.created && cur.realities >= prev.realities &&
      played >= -120000 && played <= cur.at - prev.at + 60000;
  }

  function shiftTimers(ms) {
    for (const [key, sub] of TIMER_FIELDS) {
      const holder = sub ? STATE[key] : STATE;
      const name = sub || key;
      if (holder[name] > 0) holder[name] += ms;
    }
  }

  let runMark = null;
  let initialRunState = null;
  let resumeSavedAt = 0;

  function loadRunState() {
    try {
      const saved = JSON.parse(localStorage.getItem(RESUME_KEY) || "null");
      if (!saved || !saved.mark || !saved.state || !isSameRun(saved.mark, getRunMark())) return;
      applyRunState(saved.state);
      shiftTimers(Date.now() - saved.mark.at);
      // 腳本比遊戲存檔晚一點點才存，回來時本輪秒數可能略小；不校正會被誤判成新的一輪
      const seconds = Time.thisInfinityRealTime.totalSeconds;
      STATE.amSamples = STATE.amSamples.filter(x => x.t <= seconds);
      const eternitySeconds = Time.thisEternityRealTime.totalSeconds;
      STATE.ttPush.samples = STATE.ttPush.samples.filter(x => x.t <= eternitySeconds);
      for (const tracker of Object.values(RATE_TRACKERS)) tracker.lastT = Math.max(0, tracker.lastT - 2);
      logMsg("已接續重新載入前的進度判斷");
    } catch (_) {}
  }

  // 新的一次現實從頭來過，上一次留下的紀錄（門檻、冷卻、最佳成長率）都不適用；RU54、特蕾莎、r154、鹿頸長的重試與刷等級紀錄要跨現實留著
  function resetRunStateForNewReality() {
    const {
      isAutoAchieveHeld, activeLoadout, automatorSkipUntil, ru54RetryAt, teresaRetryAt, levelFarm,
      r154RetryAt, ppFarmRetryAt, rsFarmRetryAt, effarigRetryAt, effarigWeightsApplied, effarigMode
    } = STATE;
    applyRunState(initialRunState);
    Object.assign(STATE, {
      isAutoAchieveHeld, activeLoadout, automatorSkipUntil, ru54RetryAt, teresaRetryAt, levelFarm,
      r154RetryAt, ppFarmRetryAt, rsFarmRetryAt, effarigRetryAt, effarigWeightsApplied,
      effarigMode: effarigMode === "ppFast" ? "ppFast" : ""
    });
  }

  // 每個 tick 呼叫：第一次先還原；換了存檔就清掉舊狀態；睡眠或暫停很久就把計時往後移；遊戲存檔時一起存
  function syncRunState() {
    if (!initialRunState) {
      initialRunState = packRunState();
      loadRunState();
    }
    const cur = getRunMark();
    if (runMark && !isSameRun(runMark, cur)) {
      applyRunState(initialRunState);
      logMsg("偵測到換了存檔，重新判斷進度");
    } else if (runMark && cur.realities > runMark.realities) {
      resetRunStateForNewReality();
    } else if (runMark && cur.at - runMark.at > 90000) {
      shiftTimers(cur.at - runMark.at);
    }
    runMark = cur;
    if (GameStorage.lastSaveTime === resumeSavedAt) return;
    resumeSavedAt = GameStorage.lastSaveTime;
    try {
      localStorage.setItem(RESUME_KEY, JSON.stringify({ mark: cur, state: packRunState() }));
    } catch (_) {}
  }

  // 存檔載入完成、離線進度也跑完（遊戲主迴圈已啟動）才算就緒
  function isGameReady() {
    return typeof window.player !== "undefined" && typeof window.maxAll === "function" &&
      typeof GameIntervals !== "undefined" && GameIntervals.gameLoop.isStarted;
  }

  function logMsg(msg) {
    if (msg === STATE.lastLogKey) return;
    STATE.lastLogKey = msg;
    const now = new Date();
    const ts = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
    const line = `[${ts}] ${msg}`;
    STATE.logs.unshift(line);
    try { console.log("[AD Auto]", line); } catch (_) {}
    if (STATE.logs.length > 50) STATE.logs.length = 50;
  }

  function setPhase(phase, detail) {
    const changed = STATE.phase !== phase;
    STATE.phase = phase;
    STATE.detail = detail;
    if (changed) logMsg(`${phase}: ${detail}`);
  }

  function safeFormat(val) {
    try {
      if (typeof format === "function") return format(val, 2, 1);
      return String(val);
    } catch {
      return String(val);
    }
  }

  function totalTT() {
    // 膨脹古文字會慢慢產生 TT，有小數；取整數才不會每個 tick 都被當成「TT 變多了」
    return Math.floor(Currency.timeTheorems.value.toNumber()) + TimeTheorems.calculateTimeStudiesCost();
  }

  function allECsDone() {
    // 第 2 次現實起不用打滿 60 個，見 isECStepNeeded
    if (player.realities > 0 && !Pelle.isDoomed) return getNextECStep() === null;
    for (let i = 1; i <= 12; i++) {
      if (EternityChallenge(i).completions < 5) return false;
    }
    return true;
  }

  function disableConfirmations() {
    if (!STATE.autoDisableConfirm || !window.player) return;
    const c = player.options.confirmations;
    c.sacrifice = false;
    c.challenges = false;
    c.exitChallenge = false;
    c.eternity = false;
    c.dilation = false;
    c.bigCrunch = false;
    c.replicantiGalaxy = false;
    c.antimatterGalaxy = false;
    c.dimensionBoost = false;
    player.options.animations.bigCrunch = false;
    player.options.animations.eternity = false;
    player.options.animations.dilation = false;
  }

  function unlockSlowAutobuyers() {
    for (const ab of Autobuyer.antimatterDimension.zeroIndexed) {
      if (!ab.isUnlocked && ab.canUnlockSlowVersion) {
        ab.purchase();
      }
    }
    if (!Autobuyer.tickspeed.isUnlocked && Autobuyer.tickspeed.canUnlockSlowVersion) {
      Autobuyer.tickspeed.purchase();
    }
  }

  function configureAllAutobuyersActive(adActive = true, adMode = AUTOBUYER_MODE.BUY_10) {
    player.auto.autobuyersOn = true;
    player.auto.antimatterDims.isActive = adActive;
    for (const ab of Autobuyer.antimatterDimension.zeroIndexed) {
      if (!ab.isUnlocked && ab.canBeBought && Currency.antimatter.gte(ab.antimatterCost)) {
        // Unlocked automatically on NC completion or milestone
      }
      if (ab.isUnlocked) {
        ab.isActive = adActive;
        ab.mode = adMode;
      }
    }
    if (Autobuyer.tickspeed.isUnlocked) {
      Autobuyer.tickspeed.isActive = true;
      Autobuyer.tickspeed.mode = AUTOBUYER_MODE.BUY_MAX;
    }
  }

  function upgradeCheapAutobuyers(maxFraction = 0.05) {
    const budget = Currency.infinityPoints.value.times(maxFraction);
    const list = [
      ...Autobuyer.antimatterDimension.zeroIndexed,
      Autobuyer.tickspeed,
      Autobuyer.dimboost,
      Autobuyer.galaxy,
      Autobuyer.bigCrunch
    ];
    for (const ab of list) {
      if (!ab || !ab.isUnlocked) continue;
      if (!ab.hasMaxedInterval && budget.gte(ab.cost)) {
        ab.upgradeInterval(false);
      }
      if (typeof ab.upgradeBulk === "function" && ab.hasMaxedInterval && ab.canBeUpgraded && !ab.hasMaxedBulk && ab.cost !== undefined && budget.gte(ab.cost)) {
        ab.upgradeBulk();
      }
    }
  }

  function buyDimensionsSmart(reverse = false) {
    if (reverse) {
      for (let t = 8; t >= 1; t--) {
        if (!buyManyDimension(t)) buyOneDimension(t);
      }
      buyMaxTickSpeed();
      return;
    }
    // 「全部買滿」只買得起整組 10 個時才動作，開局會白等；先解鎖還沒有的維度，再買時間速度，
    // 最後由高到低把整組買滿，剩下的錢再單買 1 個
    for (let t = 8; t >= 1; t--) {
      if (AntimatterDimension(t).amount.eq(0)) buyOneDimension(t);
    }
    buyMaxTickSpeed();
    for (let t = 8; t >= 1; t--) {
      buyMaxDimension(t);
      buyOneDimension(t);
    }
  }

  // ========== PHASE 1: Pre-Infinity (10 AM -> 1.8e308 AM) ==========
  function runPreInfinity() {
    setPhase("階段 1：首次無限", `AM ${safeFormat(Currency.antimatter.value)} / 星系 ${player.galaxies} / 提升 ${DimBoost.purchasedBoosts}`);
    if (Player.canCrunch) {
      bigCrunchResetRequest(true);
      return;
    }

    // In pre-infinity, buy Galaxy whenever possible
    if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) {
      requestGalaxyReset(false);
      return;
    }

    // 獻祭達 2 倍就按。r38（不獻祭買星系）留到階段 2 退出 C8 之後再拿，在這裡等它會多花約 1 小時
    if (Sacrifice.canSacrifice) {
      const threshold = Currency.antimatter.exponent >= 295 ? 5 : 2;
      if (Sacrifice.nextBoost.gte(threshold)) {
        sacrificeReset();
      }
    }

    // DimBoost logic matching guide 1.1 - 1.3:
    // At 0 galaxies: stop at 8 DimBoosts to reach 80 AD8 for Galaxy 1
    // At 1 galaxy: stop at 13 DimBoosts to reach 140 AD8 for Galaxy 2
    const boosts = DimBoost.purchasedBoosts;
    const allowBoost =
      (player.galaxies === 0 && boosts < 8) ||
      (player.galaxies === 1 && boosts < 13) ||
      (player.galaxies >= 2);
    if (allowBoost && DimBoost.canBeBought && DimBoost.requirement.isSatisfied) {
      requestDimensionBoost(false);
      return;
    }

    buyDimensionsSmart(false);
  }

  // ========== PHASE 2: First Infinity -> Break Infinity ==========
  function buyInfinityUpgradesInOrder() {
    // Strictly follow guide Ch. 2.1 - 2.2 order:
    // 11 -> 12 -> 21 -> 22 -> 31 -> 32 -> 41 -> 42 -> 13 -> 23 -> 33 -> 14 -> 24 -> 43 -> 34 -> 44
    const iuOrder = [
      InfinityUpgrade.totalTimeMult,       // 11 (1 IP)
      InfinityUpgrade.buy10Mult,           // 12 (1 IP)
      InfinityUpgrade.dim18mult,           // 21 (1 IP)
      InfinityUpgrade.dim27mult,           // 22 (1 IP)
      InfinityUpgrade.dim36mult,           // 31 (1 IP)
      InfinityUpgrade.dim45mult,           // 32 (1 IP)
      InfinityUpgrade.resetBoost,          // 41 (1 IP)
      InfinityUpgrade.galaxyBoost,         // 42 (2 IP)
      InfinityUpgrade.thisInfinityTimeMult,// 13 (3 IP)
      InfinityUpgrade.unspentIPMult,       // 23 (5 IP)
      InfinityUpgrade.dimboostMult,        // 33 (7 IP)
      InfinityUpgrade.skipReset1,          // 14 (20 IP)
      InfinityUpgrade.skipReset2,          // 24 (40 IP)
      InfinityUpgrade.ipGen,               // 43 (10 IP)
      InfinityUpgrade.skipReset3,          // 34 (80 IP)
      InfinityUpgrade.skipResetGalaxy      // 44 (300 IP)
    ];

    // Strict sequential buying: wait for the next unbought upgrade in guide order!
    for (const iu of iuOrder) {
      if (iu.isBought) continue;
      if (iu.canBeBought) {
        iu.purchase();
      } else {
        break;
      }
    }
  }

  function runFirstInfinityToBreak() {
    buyInfinityUpgradesInOrder();
    if (InfinityUpgrade.ipMult.purchaseCount < 4 && InfinityUpgrade.ipMult.canBeBought) {
      InfinityUpgrade.ipMult.purchase(1);
    }
    if (!InfinityUpgrade.ipOffline.isBought && InfinityUpgrade.ipOffline.canBeBought && InfinityUpgrade.skipResetGalaxy.isBought) {
      InfinityUpgrade.ipOffline.purchase();
    }

    // Upgrade Big Crunch autobuyer interval when skipResetGalaxy & ipMult(4) are done (and C12 unlocked bigCrunch)
    if (Autobuyer.bigCrunch.isUnlocked && InfinityUpgrade.skipResetGalaxy.isBought && InfinityUpgrade.ipMult.purchaseCount >= 4) {
      if (!Autobuyer.bigCrunch.hasMaxedInterval && Currency.infinityPoints.gte(Autobuyer.bigCrunch.cost)) {
        Autobuyer.bigCrunch.upgradeInterval(false);
      }
      if (Autobuyer.bigCrunch.hasMaxedInterval && !InfinityChallenge.isRunning) {
        if (NormalChallenge.isRunning) NormalChallenge.current.exit();
        breakInfinity();
        return;
      }
    }

    // Challenge management before Break Infinity:
    // 1. Use C8 after IU11 (totalTimeMult) until IU42 (galaxyBoost) is bought
    if (InfinityUpgrade.totalTimeMult.isBought && !InfinityUpgrade.galaxyBoost.isBought) {
      if (!NormalChallenge(8).isRunning && NormalChallenge(8).isUnlocked) {
        NormalChallenge(8).start();
        return;
      }
    } else if (NormalChallenge(8).isRunning && InfinityUpgrade.galaxyBoost.isBought) {
      NormalChallenge(8).exit();
      return;
    }

    // 2. Complete C11 after IU33 (dimboostMult)
    if (InfinityUpgrade.dimboostMult.isBought && !NormalChallenge(11).isCompleted && NormalChallenge(11).isUnlocked && !NormalChallenge(11).isRunning) {
      NormalChallenge(11).start();
      return;
    }

    // 3. Complete C12 after ipMult >= 4
    if (InfinityUpgrade.ipMult.purchaseCount >= 4 && !NormalChallenge(12).isCompleted && NormalChallenge(12).isUnlocked && !NormalChallenge(12).isRunning) {
      NormalChallenge(12).start();
      return;
    }

    setPhase("階段 2：無限升級與打破無限", `IP ${safeFormat(Currency.infinityPoints.value)} | 挑戰 ${NormalChallenge.current ? "C" + NormalChallenge.current.id : "正常"}`);

    if (Player.canCrunch) {
      bigCrunchResetRequest(true);
      return;
    }

    if (NormalChallenge(8).isRunning) {
      // C8 的獻祭會連反物質一起歸零，2~5 倍就按會一直重來，太久才按也慢；實測約 10 倍最快
      if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(10)) sacrificeReset();
      if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(false);
      buyDimensionsSmart(false);
      return;
    }

    // C11、C12 是一次性挑戰，不能套用下面刷無限用的星系／提升上限，否則 C12 只有 1 星系 4 提升要跑好幾個小時
    if (NormalChallenge.isRunning) {
      if (Autobuyer.galaxy.isUnlocked) Autobuyer.galaxy.limitGalaxies = false;
      if (Autobuyer.dimboost.isUnlocked) Autobuyer.dimboost.isActive = false;
      if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) {
        requestGalaxyReset(false);
        return;
      }
      if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
      if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied && DimBoost.purchasedBoosts < 8 + 5 * player.galaxies) {
        requestDimensionBoost(false);
        return;
      }
      buyDimensionsSmart(false);
      return;
    }

    // Stage 2 acceleration per guide Ch. 2.2:
    // - After IU42 (exit C8): limit to 1 Galaxy & 8 DimBoosts
    // - After IU44 (300 IP, starts with 4 boosts + 1 galaxy): 0 extra boosts/galaxies for <1.5s crunches!
    const targetGalaxies = 1;
    const targetBoosts = InfinityUpgrade.skipResetGalaxy.isBought ? 4 : 8;
    if (Autobuyer.galaxy.isUnlocked) {
      Autobuyer.galaxy.isActive = true;
      Autobuyer.galaxy.limitGalaxies = true;
      Autobuyer.galaxy.maxGalaxies = targetGalaxies;
    }
    if (Autobuyer.dimboost.isUnlocked) {
      Autobuyer.dimboost.isActive = !InfinityUpgrade.skipResetGalaxy.isBought;
      Autobuyer.dimboost.limitDimBoosts = true;
      Autobuyer.dimboost.maxDimBoosts = targetBoosts;
    }

    if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied && player.galaxies < targetGalaxies) {
      requestGalaxyReset(false);
      return;
    }
    // r38：這次無限先不獻祭，等第一個星系買到再說（攻略 2.1）
    const holdForR38 = !Achievement(38).isUnlocked && player.galaxies === 0 && player.requirementChecks.infinity.noSacrifice;
    if (!holdForR38 && Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
    if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied && DimBoost.purchasedBoosts < targetBoosts) {
      requestDimensionBoost(false);
      return;
    }
    buyDimensionsSmart(false);
  }

  // ========== Helper: Run Normal Challenges (C2..C12) & Time Grind ==========
  function getNextIncompleteNC() {
    const order = [8, 3, 4, 5, 7, 6, 11, 10, 12, 2, 9];
    for (const id of order) {
      if (NormalChallenge(id).isUnlocked && !NormalChallenge(id).isCompleted) return id;
    }
    return 0;
  }

  // 剛打破無限時 IP 太少，硬打 C2、C9 會拖很久（首次打破無限時要十幾分鐘）；先推 IP，買到 BIU21（1e5 IP）再回頭打
  function getNextNCAfterBreak() {
    return BreakInfinityUpgrade.infinitiedMult.isBought ? getNextIncompleteNC() : 0;
  }

  function handleActiveNormalChallenge(fastRegrind = false) {
    const nc = NormalChallenge.current;
    if (!nc) return false;
    setPhase("普通挑戰", `正在執行 C${nc.id}${fastRegrind ? " (刷時間)" : ""}`);

    if (Player.canCrunch) {
      bigCrunchResetRequest(true);
      return true;
    }

    if (nc.id === 9) {
      // C9 strict user strategy + ALL-dimension collision guard + deadlock breaker:
      // 1. Disable ALL AD1-8 & Tickspeed autobuyers so we control every purchase.
      // 2. All comparisons use SINGLE-unit cost (.cost / .cost.e), NOT costUntil10.
      // 3. Step 1: Buy highest unlocked tier (e.g. 8) in sets of 10 until unaffordable.
      // 4. Step 2: From highestTier - 1 down to 1, buy-10 only if:
      //    - nextDimCost(d) < AD(t+1).cost (user rule)
      //    - nextDimCost(d).e does NOT equal ANY other available AD.cost.e or Tickspeed.cost.e
      //    - d.cost.e does NOT equal Tickspeed.cost.e (never bump Tickspeed)
      // 5. Step 3: Buy Tickspeed only while Tickspeed.cost < AD1.cost AND nextTickspeedCost() < AD1.cost
      //    AND Tickspeed.cost.e does not equal any AD.cost.e.
      // 6. Step 4 (anti-deadlock): if nothing bought yet (e.g. existing ties from resets),
      //    buy the highest-tier affordable AD(t) that won't bump Tickspeed so C9 never freezes.
      player.auto.antimatterDims.isActive = false;
      for (let i = 0; i < 8; i++) Autobuyer.antimatterDimension.zeroIndexed[i].isActive = false;
      Autobuyer.tickspeed.isActive = false;
      if (fastRegrind) {
        const ipExp = Currency.infinityPoints.exponent;
        if (Autobuyer.bigCrunch.isUnlocked) {
          Autobuyer.bigCrunch.isActive = true;
          Autobuyer.bigCrunch.mode = AUTO_CRUNCH_MODE.AMOUNT;
          Autobuyer.bigCrunch.amount = new Decimal(0);
        }
        if (Autobuyer.galaxy.isUnlocked) {
          Autobuyer.galaxy.isActive = false;
          Autobuyer.galaxy.limitGalaxies = true;
          Autobuyer.galaxy.maxGalaxies = 0;
        }
        if (Autobuyer.dimboost.isUnlocked) {
          if (ipExp >= 25) {
            Autobuyer.dimboost.isActive = false;
          } else {
            Autobuyer.dimboost.isActive = true;
            Autobuyer.dimboost.limitDimBoosts = true;
            Autobuyer.dimboost.maxDimBoosts = 4;
            Autobuyer.dimboost.limitUntilGalaxies = false;
          }
        }
        if (ipExp < 25 && DimBoost.purchasedBoosts < 4 && DimBoost.canBeBought && DimBoost.requirement.isSatisfied) {
          requestDimensionBoost(false);
        }
        if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
      } else {
        if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(true);
        if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
        if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
      }

      if (AntimatterDimension(1).bought === 0 && Currency.antimatter.lt(100) && AntimatterDimension(1).isAffordable) {
        buyOneDimension(1);
      }

      const nextDimCost = (d) => {
        try {
          return d.costScale.calculateCost(Math.floor(d.bought / 10) + d.costBumps + 1);
        } catch {
          return new Decimal("1e308");
        }
      };

      const nextTickspeedCost = () => {
        try {
          return Tickspeed.costScale.calculateCost(player.totalTickBought + player.chall9TickspeedCostBumps + 1);
        } catch {
          return new Decimal("1e308");
        }
      };

      const getAvailableDims = () => {
        const list = [];
        for (let t = 1; t <= 8; t++) {
          const d = AntimatterDimension(t);
          if (d.isAvailableForPurchase) list.push(d);
        }
        return list;
      };

      for (let pass = 0; pass < 5; pass++) {
        let acted = false;
        const dims = getAvailableDims();
        if (!dims.length) break;
        const highestTier = dims[dims.length - 1].tier;
        const tsE = Tickspeed.isAvailableForPurchase ? Tickspeed.cost.e : -999;

        // Step 1: Buy highest unlocked tier until can't afford 10.
        // If hd.bought === 0 (needed to unlock the next dimension below it!), ALWAYS buy even if it ties Tickspeed!
        for (let k = 0; k < 20; k++) {
          const hd = AntimatterDimension(highestTier);
          if (!hd.isAvailableForPurchase || !hd.isAffordableUntil10) break;
          const curTsE = Tickspeed.isAvailableForPurchase ? Tickspeed.cost.e : -999;
          if (hd.bought > 0 && hd.cost.e === curTsE) break;
          if (!buyManyDimension(highestTier)) break;
          acted = true;
        }

        // Step 2: From highestTier - 1 down to 1, buy-10 only if strictly safe vs higher tier & ALL other dims
        for (let t = highestTier - 1; t >= 1; t--) {
          const d = AntimatterDimension(t);
          const higher = AntimatterDimension(t + 1);
          for (let k = 0; k < 20; k++) {
            if (!d.isAvailableForPurchase || !d.isAffordableUntil10) break;
            const curTsE = Tickspeed.isAvailableForPurchase ? Tickspeed.cost.e : -999;
            if (d.cost.e === curTsE) break;
            const nxt = nextDimCost(d);
            // User rule: next single-unit cost must be strictly < next higher tier's single-unit cost
            if (nxt.gte(higher.cost)) break;
            // All-dimension collision check: next cost.e must not collide with ANY other dim or Tickspeed
            const nxtE = nxt.e;
            if (nxtE === curTsE) break;
            let collides = false;
            for (let o = 1; o <= 8; o++) {
              if (o === t) continue;
              const od = AntimatterDimension(o);
              if (!od.isAvailableForPurchase) continue;
              if (od.cost.e === nxtE || od.cost.e === d.cost.e) { collides = true; break; }
            }
            if (collides) break;
            if (!buyManyDimension(t)) break;
            acted = true;
          }
        }

        // Step 3: Buy Tickspeed only while Tickspeed.cost < AD1.cost & nextTickspeedCost() < AD1.cost
        for (let k = 0; k < 50; k++) {
          if (!Tickspeed.isAvailableForPurchase || !Tickspeed.isAffordable) break;
          const ad1 = AntimatterDimension(1);
          const curTsE = Tickspeed.cost.e;
          if (!Tickspeed.cost.lt(ad1.cost)) break;
          if (!nextTickspeedCost().lt(ad1.cost)) break;
          let tsBump = false;
          for (let o = 1; o <= 8; o++) {
            const od = AntimatterDimension(o);
            if (od.isAvailableForPurchase && od.cost.e === curTsE) { tsBump = true; break; }
          }
          if (tsBump) break;
          if (!buyTickSpeed()) break;
          acted = true;
        }

        // Step 4 (anti-deadlock): buy highest affordable dim (preferring non-TS-bumping, but never freeze forever!)
        if (!acted) {
          const curTsE = Tickspeed.isAvailableForPurchase ? Tickspeed.cost.e : -999;
          for (let t = highestTier; t >= 1; t--) {
            const d = AntimatterDimension(t);
            if (!d.isAvailableForPurchase || !d.isAffordableUntil10) continue;
            if (d.cost.e === curTsE) continue;
            if (buyManyDimension(t)) {
              acted = true;
              break;
            }
          }
          if (!acted) {
            for (let t = highestTier; t >= 1; t--) {
              const d = AntimatterDimension(t);
              if (!d.isAvailableForPurchase || !d.isAffordableUntil10) continue;
              if (buyManyDimension(t)) {
                acted = true;
                break;
              }
            }
          }
        }

        if (!acted) break;
      }
      if (fastRegrind) {
        if (Currency.infinityPoints.exponent < 25 && DimBoost.purchasedBoosts < 4 && DimBoost.canBeBought && DimBoost.requirement.isSatisfied) {
          requestDimensionBoost(false);
        }
      } else {
        if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(true);
        if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
      }
      if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
      if (Player.canCrunch) bigCrunchResetRequest(true);
      return true;
    }

    if (nc.id === 2 && (!fastRegrind || Time.thisInfinityRealTime.totalSeconds > 3.0)) {
      // C2: buying halts ALL production to 0% for 3 mins! Never spam Max All (or stop spamming if fastRegrind didn't insta-clear).
      configureAllAutobuyersActive(false, AUTOBUYER_MODE.BUY_10);
      Autobuyer.tickspeed.isActive = false;
      if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(true);
      if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
      if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
      const now = Date.now();
      const pulseMs = fastRegrind ? 1500 : 3500;
      if (AntimatterDimension(1).bought === 0 || now - STATE.lastC2BuyAt >= pulseMs) {
        STATE.lastC2BuyAt = now;
        maxAll();
      }
      return true;
    }

    configureAllAutobuyersActive(true, AUTOBUYER_MODE.BUY_10);
    if (fastRegrind) {
      const ipExp = Currency.infinityPoints.exponent;
      const hasID2 = InfinityDimension(2).isUnlocked;
      const galCap = (!hasID2 && (nc.id === 10 || nc.id === 12)) ? 1 : 0;
      const needDB = ipExp < 25 && (!hasID2 || nc.id === 10 || nc.id === 12);
      if (Autobuyer.bigCrunch.isUnlocked) {
        Autobuyer.bigCrunch.isActive = true;
        Autobuyer.bigCrunch.mode = AUTO_CRUNCH_MODE.AMOUNT;
        Autobuyer.bigCrunch.amount = new Decimal(0);
      }
      if (Autobuyer.galaxy.isUnlocked) {
        Autobuyer.galaxy.isActive = galCap > 0;
        Autobuyer.galaxy.limitGalaxies = true;
        Autobuyer.galaxy.maxGalaxies = galCap;
      }
      if (Autobuyer.dimboost.isUnlocked) {
        if (!needDB) {
          Autobuyer.dimboost.isActive = false;
        } else {
          Autobuyer.dimboost.isActive = true;
          Autobuyer.dimboost.limitDimBoosts = true;
          Autobuyer.dimboost.maxDimBoosts = 4;
          Autobuyer.dimboost.limitUntilGalaxies = false;
        }
      }
      if (galCap > 0 && player.galaxies < galCap && Galaxy.canBeBought && Galaxy.requirement.isSatisfied) {
        requestGalaxyReset(false);
      }
      if (needDB && DimBoost.purchasedBoosts < 4 && DimBoost.canBeBought && DimBoost.requirement.isSatisfied) {
        requestDimensionBoost(false);
      }
      if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
      maxAll();
      return true;
    }

    if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(true);
    if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
    if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
    maxAll();
    return true;
  }

  function tryRegrindNCTimes() {
    if (!BreakInfinityUpgrade.slowestChallengeMult.isBought) return false;
    const worst = GameCache.worstChallengeTime.value;
    // Milestones aligned with guide Ch. 3.2:
    // L1 (BIU23, pre-ID1): <1000ms | L2 (immediately after ID1 unlocked! -> r74 & BIU23 5000x): <500ms | L3 (>=1e10): <300ms | L4 (>=1e25): <100ms
    const ipExp = Currency.infinityPoints.exponent;
    const hasID1 = InfinityDimension(1).isUnlocked;
    const targetLevel = ipExp >= 25 ? 4 : (ipExp >= 10 && hasID1 ? 3 : (hasID1 ? 2 : 1));
    const targetMs = targetLevel === 4 ? 100 : (targetLevel === 3 ? 300 : (targetLevel === 2 ? 500 : 1000));

    if (worst <= targetMs && !STATE.ncRegrindActive) {
      STATE.ncRegrindLevel = Math.max(STATE.ncRegrindLevel, targetLevel);
      return false;
    }
    if (STATE.ncRegrindLevel >= targetLevel && !STATE.ncRegrindActive) return false;

    // Reset tried set when entering a new milestone level
    if (STATE.ncRegrindTriedLevel !== targetLevel) {
      STATE.ncRegrindTriedLevel = targetLevel;
      STATE.ncRegrindTriedIds = new Set();
      STATE.ncRegrindPass = 1;
      STATE.ncRegrindPassStartWorst = worst;
    }

    // If currently running a regrind challenge
    if (NormalChallenge.isRunning) {
      if (!STATE.ncRegrindActive) return false; // User or incomplete NC is running; don't hijack
      const nc = NormalChallenge.current;
      // Timeout guard (15s) so a single challenge can never stall the pass
      if (STATE.ncRegrindStartAt > 0 && Date.now() - STATE.ncRegrindStartAt > 15000) {
        logMsg(`⏭ 重刷 C${nc.id} 逾時（>15s），跳過並恢復正常推進`);
        try { nc.exit(); } catch (_) {}
        if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
        STATE.ncRegrindStartAt = 0;
        return true;
      }
      setPhase("階段 3：重刷挑戰時間", `第 ${STATE.ncRegrindPass} 輪 C${nc.id}（目標 <${targetMs}ms，最慢 ${Math.round(worst)}ms）`);
      return handleActiveNormalChallenge(true);
    }

    // Pick SLOWEST untried challenge whose bestTime > targetMs (so BIU23 multiplier grows immediately!)
    let bestPick = -1;
    let bestPickTime = targetMs;
    for (let id = 2; id <= 12; id++) {
      if (STATE.ncRegrindTriedIds.has(id)) continue;
      if (NormalChallenge(id).isUnlocked) {
        const t = player.challenge.normal.bestTimes[id - 2];
        if (t > bestPickTime) {
          bestPickTime = t;
          bestPick = id;
        }
      }
    }
    if (bestPick > 0) {
      STATE.ncRegrindTriedIds.add(bestPick);
      STATE.ncRegrindActive = true;
      STATE.ncRegrindStartAt = Date.now();
      NormalChallenge(bestPick).start();
      setPhase("階段 3：重刷挑戰時間", `第 ${STATE.ncRegrindPass} 輪重刷 C${bestPick}（原 ${Math.round(bestPickTime)}ms → 目標 <${targetMs}ms）`);
      return true;
    }

    // If pass 1 dramatically improved worst time (>= 2x faster) and worst is still > targetMs, do 1 bonus pass with the new BIU23 boost!
    const curWorst = GameCache.worstChallengeTime.value;
    if (STATE.ncRegrindPass < 2 && curWorst > targetMs && curWorst * 2 <= STATE.ncRegrindPassStartWorst) {
      STATE.ncRegrindPass = 2;
      STATE.ncRegrindPassStartWorst = curWorst;
      STATE.ncRegrindTriedIds = new Set();
      logMsg(`⚡ 第 1 輪最慢降至 ${Math.round(curWorst)}ms（BIU23 倍率大幅提升），執行第 2 輪加速重刷！`);
      return true;
    }

    // Regrind complete! Immediately disable Big Crunch autobuyer so Stage 3 resumes cleanly
    STATE.ncRegrindActive = false;
    STATE.ncRegrindStartAt = 0;
    STATE.ncRegrindLevel = targetLevel;
    if (Autobuyer.bigCrunch.isUnlocked) {
      Autobuyer.bigCrunch.isActive = false;
    }
    logMsg(`⚡ 完成階段重刷挑戰時間（目前最慢 ${Math.round(curWorst)}ms，已關閉大坍縮自動購買器）`);
    return false;
  }

  // ========== PHASE 3: Break Infinity (3e4 -> 5e11 IP) ==========
  function runBreakInfinity() {
    // 0. Always unlock & buy affordable IDs first!
    while (!InfinityDimension(8).isUnlocked && InfinityDimensions.next().canUnlock) {
      InfinityDimensions.unlockNext();
    }
    InfinityDimensions.buyMax();

    // Reserve IP when pushing to unlock ID1 (needs 1e8 IP) or ID2 (pushID2 stays active while IP >= 1e10)
    // so ipMult (1e8 / 1e10) / BIU43 never drain IP and abort the long push mid-way!
    const preIpVal = Currency.infinityPoints.value;
    const reserveIP = (!InfinityDimension(1).isUnlocked && preIpVal.gte(1e8))
      ? new Decimal(1e8)
      : ((InfinityDimension(1).isUnlocked && !InfinityDimension(2).isUnlocked && preIpVal.gte(1e10))
        ? new Decimal(1e10)
        : new Decimal(0));
    const canSpendAfterReserve = (cost) => Currency.infinityPoints.value.minus(cost).gte(reserveIP);

    // 1e7 IP 時先買 BIU23（最慢挑戰倍率 3030× + 啟動重刷挑戰）再買同價的 2× IP
    const waitBIU23ForIpMult = !BreakInfinityUpgrade.slowestChallengeMult.isBought &&
      Decimal.gte(InfinityUpgrade.ipMult.cost, BreakInfinityUpgrade.slowestChallengeMult.cost);
    if (!waitBIU23ForIpMult && InfinityUpgrade.ipMult.canBeBought && canSpendAfterReserve(InfinityUpgrade.ipMult.cost)) {
      InfinityUpgrade.ipMult.purchase(1);
    }

    const stage3Upgrades = [
      BreakInfinityUpgrade.totalAMMult,          // 1e4
      BreakInfinityUpgrade.currentAMMult,        // 5e4
      BreakInfinityUpgrade.infinitiedMult,       // 1e5
      BreakInfinityUpgrade.achievementMult,      // 1e6
      BreakInfinityUpgrade.tickspeedCostMult,    // BIU41: 1e6, 5e6, 2.5e7, 1.25e8...
      BreakInfinityUpgrade.slowestChallengeMult, // BIU23: 1e7
      BreakInfinityUpgrade.dimCostMult,          // BIU42: 1e7, 5e10...
      BreakInfinityUpgrade.infinitiedGen,        // BIU31: 2e7
      BreakInfinityUpgrade.autobuyMaxDimboosts,  // BIU32: 5e9
      BreakInfinityUpgrade.galaxyBoost           // BIU33: 5e11
    ];
    for (let pass = 0; pass < 4; pass++) {
      const affordable = stage3Upgrades.filter(u => {
        if (!u || u.isBought || u.isCapped || !u.canBeBought || !canSpendAfterReserve(u.cost)) return false;
        // 買 BIU32（5B 批量維度提升）前不要先花 3.125B 買 BIU41，以免拖慢約 1.5 小時
        if (u === BreakInfinityUpgrade.tickspeedCostMult && !BreakInfinityUpgrade.autobuyMaxDimboosts.isBought && Decimal.gt(u.cost, 2e9)) return false;
        return true;
      });
      if (!affordable.length) break;
      affordable.sort((a, b) => {
        const cmp = Decimal.cmp(a.cost, b.cost);
        if (cmp !== 0) return cmp;
        if (a === BreakInfinityUpgrade.slowestChallengeMult) return -1;
        if (b === BreakInfinityUpgrade.slowestChallengeMult) return 1;
        return 0;
      });
      affordable[0].purchase();
    }
    if (InfinityDimension(1).isUnlocked && BreakInfinityUpgrade.slowestChallengeMult.isBought && BreakInfinityUpgrade.ipGen.canBeBought && Currency.infinityPoints.value.times(0.1).gte(BreakInfinityUpgrade.ipGen.cost) && canSpendAfterReserve(BreakInfinityUpgrade.ipGen.cost)) {
      BreakInfinityUpgrade.ipGen.purchase();
    }

    // 1. Finish remaining Normal Challenges once BIU21 is bought (exit leftover NC from before reload, or one started too early)
    if (NormalChallenge.isRunning) {
      if (tryRegrindNCTimes()) return;
      const isTooEarly = !BreakInfinityUpgrade.infinitiedMult.isBought;
      if ((NormalChallenge.current.isCompleted || isTooEarly) && STATE.activeAchTask === "") {
        NormalChallenge.current.exit();
        return;
      }
      handleActiveNormalChallenge(false);
      return;
    }
    const nextNC = getNextNCAfterBreak();
    if (nextNC > 0) {
      NormalChallenge(nextNC).start();
      return;
    }
    if (tryRegrindNCTimes()) return;

    configureAllAutobuyersActive(true, AUTOBUYER_MODE.BUY_10);
    if (reserveIP.eq(0)) upgradeCheapAutobuyers(0.1);

    // Dynamic Stage 3 autobuyer limits strictly per guide Ch. 3.2:
    // - 3e4 ~ 5e9 IP (pre-BIU32): Galaxy unlimited ON, DimBoost OFF (except long push at 1e8 IP to unlock ID1!)
    // - 5e9 ~ 5e10 IP (post-BIU32): Galaxy unlimited ON, DimBoost 0/7 ON (long push at 1e10 IP to unlock ID2!)
    // - 5e10 ~ 5e11 IP: Galaxy unlimited ON, DimBoost 0/8 ON
    const ipVal = Currency.infinityPoints.value;
    const hasBulkDB = BreakInfinityUpgrade.autobuyMaxDimboosts.isBought;
    const pushID1 = !InfinityDimension(1).isUnlocked && ipVal.gte(1e8);
    const pushID2 = InfinityDimension(1).isUnlocked && !InfinityDimension(2).isUnlocked && ipVal.gte(1e10);
    const longPush = pushID1 || pushID2;

    let dbModeLabel = "提升:關";
    let allowManualDB = false;

    if (STATE.activeAchTask === "") {
      if (Autobuyer.galaxy.isUnlocked) {
        Autobuyer.galaxy.isActive = true;
        Autobuyer.galaxy.limitGalaxies = false;
      }
      // Always keep the game's own Big Crunch autobuyer OFF in Stage 3
      // (our script manages galaxy-aware peak IP/min crunching, and skips during long pushes).
      if (Autobuyer.bigCrunch.isUnlocked) {
        Autobuyer.bigCrunch.isActive = false;
      }
      if (Autobuyer.dimboost.isUnlocked) {
        if (pushID1 && !hasBulkDB) {
          Autobuyer.dimboost.isActive = true;
          Autobuyer.dimboost.limitDimBoosts = false;
          Autobuyer.dimboost.limitUntilGalaxies = false;
          allowManualDB = true;
          dbModeLabel = "長跑解鎖ID1(提升開)";
        } else if (!hasBulkDB) {
          Autobuyer.dimboost.isActive = false;
          allowManualDB = false;
          dbModeLabel = "提升:關";
        } else {
          const galGate = ipVal.gte(2e10) ? 8 : 7;
          Autobuyer.dimboost.isActive = true;
          Autobuyer.dimboost.limitDimBoosts = true;
          Autobuyer.dimboost.maxDimBoosts = 0;
          Autobuyer.dimboost.buyMaxInterval = 0.6;
          Autobuyer.dimboost.limitUntilGalaxies = true;
          Autobuyer.dimboost.galaxies = galGate;
          // Let native bulk DimBoost autobuyer handle resets on its 0.6s cadence (only manually unlock AD5-8)
          allowManualDB = DimBoost.canUnlockNewDimension;
          dbModeLabel = pushID2 ? `長跑解鎖ID2(提升:0/${galGate})` : `提升:0/${galGate}`;
        }
      }
    }

    setPhase("階段 3：打破無限推進", `IP ${safeFormat(ipVal)} | ${dbModeLabel} → 目標 5e11 IP`);

    // Respect current Stage 3 limits!
    if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(true);
    if (allowManualDB && DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(hasBulkDB);
    if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
    maxAll();

    // Galaxy/DimBoost-aware Peak IP/min Crunch logic (fast peak turnaround, never interrupts fresh Galaxy/DB recovery)
    const tInf = Time.thisInfinityRealTime.totalSeconds;
    const nowMs = Date.now();
    if (player.galaxies !== STATE.s3LastGal) {
      STATE.s3LastGal = player.galaxies;
      STATE.s3LastGalAt = nowMs;
    }
    if (DimBoost.purchasedBoosts !== STATE.s3LastDB) {
      STATE.s3LastDB = DimBoost.purchasedBoosts;
      STATE.s3LastDBAt = nowMs;
    }
    // 平常一輪只有幾秒，超過 2 分鐘就是長跑剛解鎖完 ID1／ID2，要馬上坍縮回到短局；
    // 長局的 IP／分會一直緩慢上升，等它過峰值要好幾個小時
    if (!longPush && tInf > 120 && Player.canCrunch) {
      STATE.s3PeakIPmin = new Decimal(0);
      bigCrunchResetRequest(true);
      return;
    }
    if (tInf < 0.8 || !Player.canCrunch) {
      STATE.s3PeakIPmin = new Decimal(0);
    } else if (!longPush) {
      const gained = gainedInfinityPoints();
      const curIPmin = tInf > 0 ? gained.dividedBy(tInf / 60) : new Decimal(0);
      if (curIPmin.gt(STATE.s3PeakIPmin)) STATE.s3PeakIPmin = curIPmin;
      const nextUpg = stage3Upgrades
        .filter(u => u && !u.isBought && !u.isCapped)
        .sort((a, b) => Decimal.cmp(a.cost, b.cost))[0];
      const nextGoal = nextUpg ? nextUpg.cost : 5e11;
      // 這個階段一輪只有 1~3 秒，最後一個星系買完約 0.6 秒就過了峰值，多等都是浪費
      // （模擬買到 BIU13：等 0.6 秒要 34.7 分，等 1.2 秒再觀察 0.5 秒要 41.1 分）
      const galSettled = (nowMs - STATE.s3LastGalAt) >= 600;
      const dbSettled = (!allowManualDB && !hasBulkDB) || (nowMs - STATE.s3LastDBAt) >= 600;
      const pastPeak = galSettled && dbSettled && STATE.s3PeakIPmin.gt(0) && curIPmin.lt(STATE.s3PeakIPmin.times(0.95));
      const galaxyReady = Galaxy.canBeBought && Galaxy.requirement.isSatisfied;
      if (!galaxyReady && (gained.gte(nextGoal) || pastPeak)) {
        STATE.s3PeakIPmin = new Decimal(0);
        bigCrunchResetRequest(true);
        STATE.s3LastGal = player.galaxies;
        STATE.s3LastGalAt = nowMs;
        STATE.s3LastDB = DimBoost.purchasedBoosts;
        STATE.s3LastDBAt = nowMs;
      }
    }
  }

  // ========== 重置時機：以「每秒成長幾個數量級」找最佳重置點 ==========
  // 收益 L = log10(1 + 獲得量/持有量)，平均成長率 = L / (本輪秒數 + 重新起步秒數)。
  // 平均成長率過了峰值、又多觀察一段時間仍沒有新高，就代表再等下去不划算。
  const newRateTracker = () => ({ peak: 0, peakAt: 0, lastT: 0, sampleT: 0, sampleGain: new Decimal(0), stalled: false });
  const RATE_TRACKERS = { crunch: newRateTracker(), eternity: newRateTracker(), dilation: newRateTracker() };

  function isPastBestRate(name, gained, current, seconds, overhead, maxMargin = Infinity) {
    const tr = RATE_TRACKERS[name];
    if (seconds < tr.lastT) Object.assign(tr, newRateTracker());
    tr.lastT = seconds;
    // 每隔一段時間取樣一次：獲得量漲不到 5% 就視為這一輪已經停滯
    if (seconds >= tr.sampleT * 1.25 + 3) {
      tr.stalled = tr.sampleT > 0 && new Decimal(gained).lt(tr.sampleGain.times(1.05));
      tr.sampleT = seconds;
      tr.sampleGain = new Decimal(gained);
    }
    const ratio = new Decimal(gained).dividedBy(new Decimal(current).clampMin(1));
    // 比例極小時 1 + ratio 會被捨入成 1，改用 log10(1 + x) ≈ 0.4343x
    const growth = ratio.lt(1e-6) ? ratio.toNumber() * Math.LOG10E : ratio.plus(1).log10();
    if (growth <= 0) return false;
    const rate = growth / (seconds + overhead);
    if (rate > tr.peak) { tr.peak = rate; tr.peakAt = seconds; }
    // 剛起步時的小峰值不算數：預設至少要翻倍，等越久門檻越低（約 10 分鐘後降到 9%）；已停滯就不用再等。
    // 永恆的門檻低很多（持有的 EP 遠多於單次獲得量是常態）：至少 0.1%，半小時還不到才放行，
    // 否則 IP 還在往回推時的短暫停頓就會被當成峰值，一直重來而 EP 不動
    let minGrowth;
    if (name === "eternity") minGrowth = seconds > 1800 ? 0 : 0.0004;
    else minGrowth = tr.stalled && seconds > 15 ? 0 : 0.3 * Math.exp(-seconds / 300);
    return growth >= minGrowth && seconds >= tr.peakAt + Math.min(tr.peakAt * 0.1, maxMargin) + 0.5;
  }

  // 第 2 次永恆起，開局就已打破無限但沒有任何無限升級；階段 3 的「關閉維度提升」會讓第一次大坍縮永遠湊不到
  function rebuildInfinityAfterEternity() {
    buyInfinityUpgradesInOrder();
    if (InfinityUpgrade.skipResetGalaxy.isBought) {
      InfinityUpgrade.ipMult.buyMax();
      const upgrades = Object.values(BreakInfinityUpgrade).filter(u => u && !u.isBought && !u.isCapped);
      upgrades.sort((a, b) => Decimal.cmp(a.cost, b.cost));
      for (const u of upgrades) if (u.canBeBought) u.purchase();
    }
    while (!InfinityDimension(8).isUnlocked && InfinityDimensions.next().canUnlock) {
      InfinityDimensions.unlockNext();
    }
    InfinityDimensions.buyMax();
    upgradeCheapAutobuyers(0.1);

    configureAllAutobuyersActive(true, AUTOBUYER_MODE.BUY_10);
    if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
    if (Autobuyer.galaxy.isUnlocked) {
      Autobuyer.galaxy.isActive = true;
      Autobuyer.galaxy.limitGalaxies = false;
    }
    if (Autobuyer.dimboost.isUnlocked) {
      Autobuyer.dimboost.isActive = true;
      Autobuyer.dimboost.limitDimBoosts = false;
      Autobuyer.dimboost.limitUntilGalaxies = false;
    }
    setPhase("階段 6：永恆後重建無限", `IP ${safeFormat(Currency.infinityPoints.value)} → 買齊無限與打破無限升級`);

    if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(true);
    if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
    if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
    maxAll();
    if (Player.canCrunch) {
      const t = Time.thisInfinityRealTime.totalSeconds;
      if (isPastBestRate("crunch", gainedInfinityPoints(), Currency.infinityPoints.value, t, 1)) bigCrunchResetRequest(true);
    }
  }

  // 再等一個複製子星系（RG）是否划算：比較「現在就坍縮」和「多等一個 RG 再坍縮」的平均 IP 成長率。
  // 一個 RG 通常讓單輪 IP 多好幾個數量級，後期只看目前獲得量會太早坍縮，RG 永遠累積不起來
  // 還要幾秒才能再換 count 個 RG
  function getSecondsUntilRG(count) {
    const logPerSecond = Math.log10(1 + ReplicantiUpgrade.chance.value) * 1000 / getReplicantiInterval().toNumber();
    const current = Math.min(308.25, Replicanti.amount.clampMin(1).log10());
    return (308.25 * count - current) / logPerSecond;
  }

  function isWorthWaitingForRG(gained, current, seconds, weight = 1) {
    if (!Replicanti.areUnlocked) return false;
    const rg = Replicanti.galaxies;
    const log = STATE.rgValue;
    const gainedLog = new Decimal(gained).clampMin(1).log10();
    if (rg.bought !== log.bought || seconds < log.at) {
      // 用上一個 RG 帶來的實際漲幅估下一個的價值
      if (rg.bought > log.bought && log.bought > 0 && seconds > log.at) {
        log.delta = Math.min(30, Math.max(1, gainedLog - log.gainedLog));
      }
      log.bought = rg.bought;
      log.gainedLog = gainedLog;
      log.at = seconds;
    }
    if (rg.bought >= rg.max) return false;
    const waitSeconds = getSecondsUntilRG(1);
    const growth = new Decimal(gained).dividedBy(new Decimal(current).clampMin(1)).plus(1).log10();
    return (growth + log.delta * weight) / (seconds + waitSeconds) > growth / seconds;
  }

  // ========== PHASE 4: Infinity Challenges (IC1 ~ IC8 -> 1e140 IP) ==========
  // 由 8 到 1 買維度，但每組 10 個都留一個不買；每次呼叫再輪流單買一個維度
  function buyDimensionsKeepingSingles() {
    const nextSetCost = d => d.costScale.calculateCost(Math.floor(d.bought / 10) + d.costBumps + 1);
    let climbed = false;
    for (let t = 8; t >= 1; t--) {
      const d = AntimatterDimension(t);
      // 下一組也買得起才把這一組買滿
      for (let k = 0; k < 50 && d.isAvailableForPurchase && nextSetCost(d).lte(Currency.antimatter.value.dividedBy(20)); k++) {
        if (!buyManyDimension(t)) break;
        climbed = true;
      }
    }
    for (let k = 0; k < 8; k++) {
      const tier = STATE.icSingleTier;
      STATE.icSingleTier = tier > 1 ? tier - 1 : 8;
      const d = AntimatterDimension(tier);
      if (d.isAvailableForPurchase && d.boughtBefore10 < 9 && buyOneDimension(tier)) return;
    }
    if (climbed) return;
    // 單買的額度全部用完：把買得起的一組補滿，開出新的額度
    for (let t = 8; t >= 1; t--) {
      if (AntimatterDimension(t).isAvailableForPurchase && buyManyDimension(t)) return;
    }
  }

  // 反物質連續 10 秒沒有成長：用遊戲的「失去一個維度提升並重置」按鈕重新起跑（無限維度會保留累積）
  function quickResetIfFrozen() {
    const now = Date.now();
    const am = Currency.antimatter.value.clampMin(1).log10();
    const watch = STATE.icFreeze;
    if (am > watch.am + 1e-6 || am < watch.am - 1) {
      STATE.icFreeze = { am, at: now };
    } else if (now - watch.at > 10000 && !Player.canCrunch) {
      STATE.icFreeze = { am: 0, at: now };
      softReset(-1, true, true);
    }
  }

  function handleActiveIC() {
    const ic = InfinityChallenge.current;
    if (!ic) return false;
    setPhase("階段 4：無限挑戰", `正在執行 IC${ic.id} (AM ${safeFormat(Currency.antimatter.value)} / 目標 ${safeFormat(ic.goal)})`);

    if (Player.canCrunch) {
      bigCrunchResetRequest(true);
      return true;
    }

    if (ic.id === 4 || ic.id === 8) {
      // IC4：只有最後買的維度產量正常，所以要 8→1 輪流「單買一個」把產量一路往下傳（攻略第四章：IC4 必須關掉自動獻祭）。
      // IC8：產量每毫秒衰減、買東西才會回滿，所以每個 tick 都要留得出東西買。
      // 兩者都不能把每組 10 個一次買完，否則買不動時反物質就停住。
      for (let i = 0; i < 8; i++) Autobuyer.antimatterDimension.zeroIndexed[i].isActive = false;
      Autobuyer.tickspeed.isActive = true;
      if (Autobuyer.sacrifice.isUnlocked) Autobuyer.sacrifice.isActive = (ic.id === 8);
      if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(true);
      if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
      if (ic.id === 8 && Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
      buyMaxTickSpeed();
      buyDimensionsKeepingSingles();
      quickResetIfFrozen();
      return true;
    }

    if (ic.id === 5) {
      // IC5: AD1-7 Buy Single, AD8 Buy 10, Sacrifice at 2x
      for (let i = 0; i < 7; i++) {
        Autobuyer.antimatterDimension.zeroIndexed[i].isActive = true;
        Autobuyer.antimatterDimension.zeroIndexed[i].mode = AUTOBUYER_MODE.BUY_SINGLE;
      }
      Autobuyer.antimatterDimension.zeroIndexed[7].isActive = true;
      Autobuyer.antimatterDimension.zeroIndexed[7].mode = AUTOBUYER_MODE.BUY_10;
      if (Autobuyer.sacrifice.isUnlocked) Autobuyer.sacrifice.isActive = true;
      if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(true);
      if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
      if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
      buyMaxDimension(8);
      for (let t = 7; t >= 1; t--) buyOneDimension(t);
      buyMaxTickSpeed();
      return true;
    }

    configureAllAutobuyersActive(true, AUTOBUYER_MODE.BUY_10);
    if (Autobuyer.sacrifice.isUnlocked) Autobuyer.sacrifice.isActive = true;
    if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(true);
    if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
    if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
    maxAll();
    return true;
  }

  // IC 卡住判斷：每 2 分鐘看一次反物質進度，照目前速度 10 分鐘內到不了目標就先退出
  function isICStalled(ic) {
    const now = Date.now();
    const am = Currency.antimatter.value.clampMin(1).log10();
    const watch = STATE.icWatch;
    if (watch.id !== ic.id) {
      STATE.icWatch = { id: ic.id, checkedAt: now, bestAM: am };
      return false;
    }
    if (now - watch.checkedAt < 120000) return false;
    const best = Math.max(watch.bestAM, player.records.thisInfinity.maxAM.clampMin(1).log10());
    const remaining = ic.goal.log10() - best;
    const stalled = remaining > (best - watch.bestAM) * 5;
    STATE.icWatch = { id: ic.id, checkedAt: now, bestAM: best };
    return stalled;
  }

  function buyInfinityStageStuff() {
    upgradeCheapAutobuyers(0.05);
    while (!InfinityDimension(8).isUnlocked && InfinityDimensions.next().canUnlock) {
      InfinityDimensions.unlockNext();
    }
    InfinityDimensions.buyMax();
    InfinityUpgrade.ipMult.buyMax();
    for (const ru of [BreakInfinityUpgrade.autobuyerSpeed, BreakInfinityUpgrade.tickspeedCostMult, BreakInfinityUpgrade.dimCostMult, BreakInfinityUpgrade.ipGen]) {
      if (ru.canBeBought && Currency.infinityPoints.value.times(0.2).gte(ru.cost)) ru.purchase();
    }
  }

  // 估計這一輪還要幾秒反物質才到得了目標。產量由無限力量推動時，反物質的數量級大約隨 ln(時間) 成長，
  // 所以拿「現在」和「一半時間前」的差距外推
  function getSecondsUntilAM(target, seconds) {
    const cur = player.records.thisInfinity.maxAM.clampMin(1).log10();
    if (cur >= target) return 0;
    recordAMSample(cur, seconds);
    return predictSecondsUntilAM(target, seconds);
  }

  function recordAMSample(cur, seconds) {
    let samples = STATE.amSamples;
    if (samples.length && seconds < samples[samples.length - 1].t) samples = STATE.amSamples = [];
    if (!samples.length || seconds >= samples[samples.length - 1].t * 1.05 + 1) samples.push({ t: seconds, am: cur });
  }

  // 只讀不記錄：面板的預估時間也用這個，才不會影響坍縮判斷的取樣
  function predictSecondsUntilAM(target, seconds) {
    const cur = player.records.thisInfinity.maxAM.clampMin(1).log10();
    if (cur >= target) return 0;
    const half = STATE.amSamples.filter(x => x.t <= seconds / 2).pop();
    if (!half || cur <= half.am) return Infinity;
    const slope = (cur - half.am) / Math.log(seconds / half.t);
    return seconds * (Math.exp((target - cur) / slope) - 1);
  }

  // 快要解鎖下一個無限維度或 IC 時先別坍縮，但要划算才等：
  // 照這一輪的速度，靠坍縮讓 IP 漲 10 倍要幾秒，解鎖還要等的時間在它的 4 倍以內才等。
  // 坍縮還能大漲 IP 時就先坍縮，IP 高了會更快解鎖；IP 已經漲不動時才值得久等
  function isHoldingForUnlock(seconds, gained) {
    const targets = [];
    if (!InfinityDimension(8).isUnlocked) targets.push(InfinityDimensions.next().amRequirement.log10());
    const nextIC = InfinityChallenges.nextIC;
    if (nextIC) targets.push(nextIC.unlockAM.log10());
    const cur = player.records.thisInfinity.maxAM.clampMin(1).log10();
    const target = Math.min(...targets.filter(x => x > cur));
    if (!Number.isFinite(target)) return false;
    const eta = getSecondsUntilAM(target, seconds);
    // 現在坍縮會讓 IP 漲幾個數量級
    const growth = gained.dividedBy(Currency.infinityPoints.value.clampMin(1)).plus(1).log10();
    const secondsPerTenfold = seconds / growth;
    // 差不到 4.5%、坍縮又漲不到約 3 倍：再等一下可能剛好多換 1 個星系而大跳一段，最多試 15 分鐘
    if (cur > target * 0.955 && growth < 0.5 && seconds < 900) return true;
    return eta < secondsPerTenfold * 4 && seconds < 7200;
  }

  // 永恆後 IP 漲得快，剛解鎖就打 IC3 要爬十幾分鐘、IC7 要 4 分鐘；先坍縮幾次讓 IP 高一點，再打只要幾秒。
  // 首次永恆前 IP 漲得慢，實測解鎖就打比較快
  const IC_MIN_IP = { 3: new Decimal(1e60), 7: new Decimal(1e125) };

  function getICMinIP(id) {
    return new Decimal(STATE.icRetryIP[id] || (hasEternity() && IC_MIN_IP[id]) || 0);
  }

  function getNextIC() {
    const ip = Decimal.max(Currency.infinityPoints.value, player.records.thisEternity.maxIP);
    for (let id = 1; id <= 8; id++) {
      const ic = InfinityChallenge(id);
      if (ic.isUnlocked && !ic.isCompleted && ip.gte(getICMinIP(id))) return ic;
    }
    return null;
  }

  function runInfinityChallenges() {
    const isPelleDoomed = typeof Pelle !== "undefined" && Pelle.isDoomed;
    const repUnlockCost = (isPelleDoomed && typeof PelleRifts !== "undefined" && PelleRifts.vacuum && PelleRifts.vacuum.milestones[1] && PelleRifts.vacuum.milestones[1].canBeApplied)
      ? new Decimal(1e10)
      : new Decimal(1e140);
    // 先檢查複製子：IP 到解鎖門檻後不能先被 ID／IP 翻倍花掉；正常進度需先打完已解鎖 IC，佩勒真空 6% 後則直接解鎖複製子
    if (Currency.infinityPoints.gte(repUnlockCost)) {
      if (!InfinityChallenge.isRunning && (isPelleDoomed || !getNextIC())) {
        Replicanti.unlock();
        return;
      }
    } else {
      // 挑戰中也要買：進挑戰時才入帳的 IP 可以立刻變成 ID 與升級
      buyInfinityStageStuff();
    }

    if (NormalChallenge.isRunning) {
      if (tryRegrindNCTimes()) return;
      handleActiveNormalChallenge(false);
      return;
    }
    if (tryRegrindNCTimes()) return;

    if (InfinityChallenge.isRunning) {
      const ic = InfinityChallenge.current;
      if (!Player.canCrunch && isICStalled(ic)) {
        // 目前實力還過不了：以本輪最高 IP 的 10 倍作為重試門檻（避免買完 2× IP 把手頭 IP 花掉後永遠達不到門檻）
        const peakIP = Decimal.max(Currency.infinityPoints.value, player.records.thisEternity.maxIP);
        STATE.icRetryIP[ic.id] = peakIP.times(10);
        STATE.icWatch = { id: 0, checkedAt: 0, bestAM: 0 };
        logMsg(`⏭ IC${ic.id} 推不動，先退出，本輪最高 IP 達 ${safeFormat(STATE.icRetryIP[ic.id])} 再挑戰`);
        ic.exit();
        return;
      }
      handleActiveIC();
      return;
    }
    STATE.icWatch.id = 0;

    // Start next unlocked & incomplete IC
    const nextIC = getNextIC();
    if (nextIC) {
      nextIC.start();
      return;
    }

    configureAllAutobuyersActive(true, AUTOBUYER_MODE.BUY_10);

    // Stage 4 autobuyer limits per guide Ch. 3.2/4:
    // Auto Crunch OFF (long run), Auto Galaxy unlimited ON, Auto DimBoost 0 / (maxGalaxies - 5) ON
    // 門檻不能高於近期一輪實際達到的星系數，否則會等不到維度提升
    const galGateS4 = Math.max(8, Math.min(STATE.bestGalaxies - 5, STATE.lastRunGalaxies - 2));
    if (STATE.activeAchTask === "") {
      if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
      if (Autobuyer.galaxy.isUnlocked) {
        Autobuyer.galaxy.isActive = true;
        Autobuyer.galaxy.limitGalaxies = false;
      }
      if (Autobuyer.dimboost.isUnlocked) {
        Autobuyer.dimboost.isActive = true;
        Autobuyer.dimboost.buyMaxInterval = 0;
        Autobuyer.dimboost.limitUntilGalaxies = true;
        Autobuyer.dimboost.galaxies = galGateS4;
      }
    }

    setPhase("階段 4：無限挑戰推進", `IP ${safeFormat(Currency.infinityPoints.value)} | 提升:0/${galGateS4} → 目標 ${safeFormat(repUnlockCost)} IP`);

    if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(true);
    if ((DimBoost.canUnlockNewDimension || player.galaxies >= galGateS4) && DimBoost.canBeBought && DimBoost.requirement.isSatisfied) {
      requestDimensionBoost(true);
    }
    if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
    maxAll();

    // 過了平均成長率峰值就大坍縮（或已足夠解鎖複製子）
    if (Player.canCrunch) {
      const gained = gainedInfinityPoints();
      const t = Time.thisInfinityRealTime.totalSeconds;
      const pastBest = isPastBestRate("crunch", gained, Currency.infinityPoints.value, t, 3);
      if (gained.gte(repUnlockCost) || (pastBest && !isHoldingForUnlock(t, gained))) {
        STATE.lastRunGalaxies = player.galaxies;
        bigCrunchResetRequest(true);
      }
    }
  }

  // ========== PHASE 5: Replicanti -> First Eternity ==========
  // r88（單次維度犧牲 ≥1.8e308 倍）：平常 2 倍就犧牲，永遠碰不到；1e175 IP 後挑一輪整輪不犧牲來拿
  function isSavingSacrificeForR88() {
    if (Achievement(88).isUnlocked || Currency.infinityPoints.exponent < 175) return false;
    if (NormalChallenge.isRunning || InfinityChallenge.isRunning || EternityChallenge.isRunning) return false;
    const now = Date.now();
    if (now < (STATE.achCooldownUntil.r88 || 0)) return false;
    if (Time.thisInfinityRealTime.totalSeconds < 1200) return true;
    STATE.achCooldownUntil.r88 = now + 3 * 3600 * 1000;
    return false;
  }

  // 1e195 IP 起每輪先等 1 個 RG，1e233 起等 2 個，好盡快買到 1e240 的機率升級、1 小時內養滿複製子拿 r95。
  // 拿到 r95 後複製子與 1 個 RG 會留到下一輪，不必再硬等
  function getNeededRG() {
    const ipExp = Currency.infinityPoints.exponent;
    return ipExp < 195 || Achievement(95).isUnlocked ? 0 : (ipExp >= 233 ? 2 : 1);
  }

  function runReplicantiToEternity() {
    // 解 RU25 時首次永恆要有 1e400 IP
    if (Player.canEternity && !(isKeepingRU(10) && Currency.infinityPoints.exponent < 400)) {
      eternity(false, true);
      return;
    }

    configureAllAutobuyersActive(true, AUTOBUYER_MODE.BUY_10);
    if (STATE.activeAchTask === "") {
      if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
      if (Autobuyer.galaxy.isUnlocked) {
        Autobuyer.galaxy.isActive = true;
        Autobuyer.galaxy.limitGalaxies = false;
      }
      if (Autobuyer.dimboost.isUnlocked) {
        Autobuyer.dimboost.isActive = true;
        Autobuyer.dimboost.limitDimBoosts = false;
        Autobuyer.dimboost.limitUntilGalaxies = false;
      }
    }
    while (!InfinityDimension(8).isUnlocked && InfinityDimensions.next().canUnlock) {
      InfinityDimensions.unlockNext();
    }

    // Buy ALL affordable Replicanti upgrades first so ipMult/IDs never starve Replicanti
    for (let i = 0; i < 50; i++) {
      let bought = false;
      if (ReplicantiUpgrade.chance.canBeBought && ReplicantiUpgrade.chance.purchase()) bought = true;
      if (ReplicantiUpgrade.interval.canBeBought && ReplicantiUpgrade.interval.purchase()) bought = true;
      if (ReplicantiUpgrade.galaxies.canBeBought && ReplicantiUpgrade.galaxies.purchase()) bought = true;
      if (!bought) break;
    }
    InfinityUpgrade.ipMult.buyMax();
    InfinityDimensions.buyMax();

    if (Replicanti.galaxies.canBuyMore) {
      buyReplicantiGalaxy();
    }

    setPhase("階段 5：複製子推進", `IP ${safeFormat(Currency.infinityPoints.value)} | RG ${Replicanti.galaxies.bought}/${Replicanti.galaxies.max}`);

    if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(true);
    if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
    const savingSacrifice = isSavingSacrificeForR88();
    if (Autobuyer.sacrifice.isUnlocked) Autobuyer.sacrifice.isActive = !savingSacrifice;
    if (!savingSacrifice && Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
    maxAll();

    if (Player.canCrunch) {
      const gained = gainedInfinityPoints();
      const needRG = getNeededRG();
      const t = Time.thisInfinityRealTime.totalSeconds;
      // 剛拿到 RG，反物質還要幾分鐘才爬得上去；沿用之前的峰值會馬上坍縮，等於白等這個 RG
      if (Replicanti.galaxies.bought > STATE.rgValue.bought && t > STATE.rgValue.at) RATE_TRACKERS.crunch.peak = 0;
      // 還差一點就買得起 1e240 的升級時別坍縮：差這一級，複製子要 61 分鐘才滿，拿不到 r95
      const isShortOfR95 = needRG === 2 && gained.lt(1e240) && gained.gte(1e238) && t < 10800;
      // 攻略每輪漲約 1e5 倍才坍縮。只看平均速度會漲 2~10 倍就重來，每輪重爬反物質與無限力量反而更久；
      // 實測至少漲 1e3 倍最快（2 小時還不到就放行，以免卡住）
      const isWorthReset = gained.gte(Currency.infinityPoints.value.times(1e3)) || t > 7200;
      // 一輪可達 1~3 小時，過了峰值最多再看 3 分鐘
      const pastBest = isPastBestRate("crunch", gained, Currency.infinityPoints.value, t, 3, 180);
      // 上一個 RG 的漲幅混著無限力量的成長，只算一半才不會等過頭
      const waitRG = isWorthWaitingForRG(gained, Currency.infinityPoints.value, t, 0.5);
      if (Replicanti.galaxies.bought >= needRG && isWorthReset && pastBest && !waitRG && !isShortOfR95 && !savingSacrifice) {
        bigCrunchResetRequest(true);
      }
    }
  }

  // ========== Helper: Time Studies & Eternity Helpers ==========
  function normalizeTreeString(str) {
    return str.replace(/\s+/g, "").replace(/\|.*$/, "");
  }

  function currentStudyKey() {
    return [...player.timestudy.studies].sort((a, b) => a - b).join(",");
  }

  function targetStudyKey(str) {
    const tree = new TimeStudyTree(str);
    return tree.purchasedStudies
      .filter(s => typeof s.id === "number" && s.id <= 234)
      .map(s => s.id)
      .sort((a, b) => a - b)
      .join(",");
  }

  // deferRespec：要換路線時不強制重來，等下一次永恆再重置研究樹，避免丟掉進行中的 EP
  function ensureStudyTree(treeStr, forceRespecEternity = false, deferRespec = false) {
    const imported = new TimeStudyTree(treeStr);
    // Try direct purchase first (in case we just need to add studies)
    TimeStudyTree.commitToGameState(imported.purchasedStudies, true, false);

    // Check if we have extra/wrong studies compared to target
    const targetIds = new Set(imported.purchasedStudies.map(s => s.id).filter(id => typeof id === "number" && id <= 234));
    const hasWrongStudy = player.timestudy.studies.some(id => !targetIds.has(id));
    if (hasWrongStudy || forceRespecEternity) {
      player.respec = true;
      if (deferRespec && !forceRespecEternity && Time.thisEternityRealTime.totalSeconds > 5) return;
      if (Player.canEternity) {
        eternity(false, true);
      } else {
        eternity(true, true);
      }
      const fresh = new TimeStudyTree(treeStr);
      TimeStudyTree.commitToGameState(fresh.purchasedStudies, true, false);
    }
  }

  // spendEP = false：準備挑戰時把 EP 留在手上（永恆升級 1 依「未花費的 EP」加成無限維度）
  function configureEternityAutobuyers(spendEP = true) {
    configureAllAutobuyersActive(true, AUTOBUYER_MODE.BUY_10);
    if (Autobuyer.sacrifice.isUnlocked) Autobuyer.sacrifice.isActive = true;
    // 永恆時機由腳本決定；100 次永恆解鎖的自動永恆若開著，會每秒永恆一次，EP 完全不會成長
    if (Autobuyer.eternity.isUnlocked) Autobuyer.eternity.isActive = false;
    if (Autobuyer.dimboost.isUnlocked) {
      Autobuyer.dimboost.isActive = true;
      Autobuyer.dimboost.limitDimBoosts = false;
      Autobuyer.dimboost.limitUntilGalaxies = false;
    }
    if (Autobuyer.galaxy.isUnlocked) {
      Autobuyer.galaxy.isActive = true;
      if (STATE.activeAchTask === "") Autobuyer.galaxy.limitGalaxies = false;
    }
    if (Autobuyer.replicantiGalaxy.isUnlocked) {
      Autobuyer.replicantiGalaxy.isActive = !isHoldingRGForR134() && !isKeepingRU(6);
    }
    if (Autobuyer.ipMult.isUnlocked) Autobuyer.ipMult.isActive = true;
    for (const ab of Autobuyer.replicantiUpgrade.zeroIndexed) {
      if (ab.isUnlocked) ab.isActive = true;
    }
    for (const ab of Autobuyer.infinityDimension.zeroIndexed) {
      if (ab.isUnlocked) ab.isActive = true;
    }
    for (const ab of Autobuyer.timeDimension.zeroIndexed) {
      if (ab.isUnlocked) ab.isActive = spendEP;
    }
    if (Autobuyer.epMult.isUnlocked) Autobuyer.epMult.isActive = spendEP && !isKeepingRU(15);
    if (Autobuyer.timeTheorem.isUnlocked) Autobuyer.timeTheorem.isActive = spendEP;
  }

  function buyEternityUpgrades() {
    buyEPMult();
    for (const eu of [
      EternityUpgrade.idMultEP,
      EternityUpgrade.idMultEternities,
      EternityUpgrade.idMultICRecords,
      EternityUpgrade.tdMultAchs,
      EternityUpgrade.tdMultTheorems,
      EternityUpgrade.tdMultRealTime
    ]) {
      if (eu.canBeBought) eu.purchase();
    }
  }

  // 130 TT 以前的 EP 分配照攻略：5 倍 EP（每次讓 EP 變 5 倍）與永恆升級 1~4 是大目標，先存最便宜的那個；
  // 時間維度與 TT 比大目標便宜很多時才順手買（攻略各段的上限大約就是 1/10 與 1/4，時間維度再低一點更快），否則 EP 會一直花在小東西上
  function getEPSavingGoal() {
    const goals = [isKeepingRU(15)
      ? { name: "現實升級 RU35 解鎖（不買 5 倍 EP）", cost: new Decimal(1e10) }
      : { name: "買 5 倍 EP", cost: EternityUpgrade.epMult.cost }];
    const upgrades = [EternityUpgrade.idMultEP, EternityUpgrade.idMultEternities, EternityUpgrade.idMultICRecords, EternityUpgrade.tdMultAchs];
    upgrades.forEach((eu, i) => {
      if (!eu.isBought) goals.push({ name: `買永恆升級 ${i + 1}`, cost: new Decimal(eu.cost) });
    });
    return goals.reduce((x, y) => (y.cost.lt(x.cost) ? y : x));
  }

  // 54 TT 點得出研究 122（EP 35 倍）、78/82 TT 開 TS151/161/162、100 TT 開 TS171、130 TT 進 EC1，都比 5 倍 EP 還值得，快到時 EP 與長推都先給 TT
  const isNearKeyTT = () => {
    const tt = totalTT();
    return (tt >= 49 && tt < 54) || (tt >= 74 && tt < 86) || (tt >= 95 && tt < 100) || tt >= 125;
  };
  const getTTShare = () => (isNearKeyTT() ? 0.5 : EP_SHARE_TT);

  function spendEarlyEternityPoints() {
    for (const ab of Autobuyer.timeDimension.zeroIndexed) ab.isActive = false;
    if (Autobuyer.timeTheorem.isUnlocked) Autobuyer.timeTheorem.isActive = false;
    buyEternityUpgrades();
    const goalCost = getEPSavingGoal().cost;
    for (let tier = 1; tier <= 4; tier++) {
      while (TimeDimension(tier).cost.lte(goalCost.times(EP_SHARE_TD)) && buySingleTimeDimension(tier));
    }
    buyTheoremsWithoutEP();
    while (TimeTheoremPurchaseType.ep.cost.lte(goalCost.times(getTTShare())) && TimeTheoremPurchaseType.ep.purchase(false));
  }

  // 130 TT 後正在存錢買的大項；沒有就回傳 undefined
  function getLateSavingItem() {
    const items = isKeepingRU(15) ? [] : [{ name: "買 5 倍 EP", cost: EternityUpgrade.epMult.cost }];
    if (!EternityUpgrade.tdMultTheorems.isBought) items.push({ name: "買永恆升級 5", cost: new Decimal(1e40) });
    else if (!EternityUpgrade.tdMultRealTime.isBought) items.push({ name: "買永恆升級 6", cost: new Decimal(1e50) });
    return items.sort((x, y) => x.cost.compare(y.cost)).find(x => STATE.lastEPGain.times(20).gte(x.cost));
  }

  // 優先順序照試算表：5 倍 EP ＞ 永恆升級 ＞ 時間維度 ＞ TT。5 倍 EP 或永恆升級 5、6 在 20 次永恆內存得到就先存
  function spendEternityPoints() {
    // 17 TT 以前每 1 EP 都關鍵：先買 1 個第一時間維度（之後才能買 TT），其餘全部買 TT
    if (totalTT() < 17 && Currency.eternities.lt(100)) {
      if (TimeDimension(1).bought === 0) buySingleTimeDimension(1);
      TimeTheorems.buyMax(true);
      return;
    }
    if (totalTT() < 130 && !allECsDone()) {
      spendEarlyEternityPoints();
      return;
    }
    buyEPMult();
    buyEternityUpgrades();
    const savingForMult = getLateSavingItem() !== undefined;
    const nextStep = !allECsDone() ? getNextECStep() : null;
    const needTTForEC = nextStep && totalTT() < Math.max(nextStep.tt, STATE.ecRetryTT[nextStep.label] || 0);
    for (const ab of Autobuyer.timeDimension.zeroIndexed) if (savingForMult || needTTForEC) ab.isActive = false;
    if (savingForMult && Autobuyer.timeTheorem.isUnlocked) Autobuyer.timeTheorem.isActive = false;
    if (savingForMult) {
      buyTheoremsWithoutEP();
      return;
    }
    if (needTTForEC) {
      // 正在補下一個 EC 所需 TT 時：先買滿 TT，只順手買低於下顆 TT 單價 25% 的便宜時間維度，避免時間維度一直搶錢
      TimeTheorems.buyMax(true);
      const tdCap = TimeTheoremPurchaseType.ep.cost.times(0.25);
      const maxTier = isKeepingRU(13) ? 4 : 8;
      for (let tier = 1; tier <= maxTier; tier++) {
        while (TimeDimension(tier).cost.lte(tdCap) && buySingleTimeDimension(tier));
      }
      return;
    }
    maxAllTimeDimensions();
    TimeTheorems.buyMax(true);
  }

  // 現實後 TT 可能先夠了（膨脹古文字的 2 號詞條會生 TT，黑洞啟動時更快），這時腳本以為只剩存 EP，
  // 5 倍 EP 和時間維度就一直沒買，推進力停在很早的時候：模擬第 65 次現實在 EC6×5 停 90 分鐘以上，
  // 不獻祭的舊版第 75 次現實也多花 7 小時。所以存 EP 時，不到手上 1% 的便宜項目照買
  const CHEAP_EP_SHARE = 0.01;
  function spendSpareEternityPoints() {
    const isCheap = cost => Currency.eternityPoints.value.times(CHEAP_EP_SHARE).gte(cost);
    for (let i = 0; i < 100 && !isKeepingRU(15) && isCheap(EternityUpgrade.epMult.cost); i++) EternityUpgrade.epMult.purchase();
    for (const eu of EternityUpgrade.all) {
      if (eu !== EternityUpgrade.epMult && !eu.isBought && eu.canBeBought && isCheap(eu.cost)) eu.purchase();
    }
    const maxTier = isKeepingRU(13) ? 4 : 8;
    for (let tier = 1; tier <= maxTier; tier++) {
      for (let i = 0; i < 100 && isCheap(TimeDimension(tier).cost) && buySingleTimeDimension(tier); i++);
    }
    for (let i = 0; i < 100 && isCheap(TimeTheoremPurchaseType.ep.cost) && TimeTheoremPurchaseType.ep.purchase(false); i++);
  }

  function buyTheoremsWithoutEP() {
    if (TimeDimension(1).bought === 0) return;
    TimeTheoremPurchaseType.am.purchase(true);
    TimeTheoremPurchaseType.ip.purchase(true);
  }

  function buyEternityStuff(spendEP = true) {
    if (spendEP) {
      spendEternityPoints();
    } else {
      buyTheoremsWithoutEP();
    }
    // EC8 限制無限維度和複製子升級的購買次數，那兩種由 EC8 自己的分配方式買
    const isEC8 = EternityChallenge(8).isRunning;
    if (Replicanti.areUnlocked) {
      if (!isEC8) {
        ReplicantiUpgrade.chance.purchase();
        ReplicantiUpgrade.interval.purchase();
        ReplicantiUpgrade.galaxies.purchase();
      }
      if (Replicanti.galaxies.canBuyMore && !isHoldingRGForR134()) buyReplicantiGalaxy();
    }
    while (!InfinityDimension(8).isUnlocked && InfinityDimensions.next().canUnlock) {
      InfinityDimensions.unlockNext();
    }
    if (!isEC8) InfinityDimensions.buyMax();
    InfinityUpgrade.ipMult.buyMax();
    for (const biu of Object.values(BreakInfinityUpgrade)) {
      if (biu && biu.canBeBought) biu.purchase();
    }
  }

  function doSmartCrunchAndPush() {
    if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(true);
    if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
    if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
    maxAll();

    // 膨脹中有 TS181 自動產 IP，大坍縮只會害反物質重新起跑；實測整輪不坍縮約 50 分鐘過關，會坍縮的要 2 小時以上
    // 解鎖膨脹後，膨脹外也一樣：從 1e4048 EP 推 1 小時，會坍縮的漲 1e13 倍，不坍縮的漲 1e130 倍
    const isNoCrunchStage = player.dilation.active || (PlayerProgress.dilationUnlocked() && !EternityChallenge.isRunning);
    if (isNoCrunchStage && TimeStudy(181).isBought) return;

    if (Player.canCrunch) {
      if (!player.break) {
        bigCrunchResetRequest(true);
        return;
      }
      const gained = gainedInfinityPoints();
      const t = Time.thisInfinityRealTime.totalSeconds;
      const ip = Currency.infinityPoints.value;
      // 17 TT 以前每輪從頭推 IP：不特地等複製子星系，這輪能漲 1e10 倍就坍縮（實測比等星系、比漲更少就坍縮都快）；
      // 之後一輪很短，沿用原本的算法
      const isReady = getEarlyTargetEP() > 0
        ? gained.gte(ip.times(1e10)) || t > 1800
        : !isWorthWaitingForRG(gained, ip, t);
      if (isPastBestRate("crunch", gained, ip, t, 1) && isReady) {
        bigCrunchResetRequest(true);
      }
    }
  }

  function farmEternities(targetCount) {
    setPhase("刷永恆次數", `目前 ${safeFormat(Currency.eternities.value)} / 目標 ${targetCount}`);
    ensureStudyTree(ETERNITY_FARM_TREE);
    // 開啟自動永恆（0 EP）以啟用離線刷永恆里程碑，並關閉會拖慢循環的維度提升／星系（有里程碑時無需買）
    if (Autobuyer.eternity.isUnlocked) {
      Autobuyer.eternity.mode = AUTO_ETERNITY_MODE.AMOUNT;
      Autobuyer.eternity.amount = new Decimal(0);
      Autobuyer.eternity.isActive = true;
    }
    setGameTickTask("farm");
  }

  // 刷永恆次數的一步：夠永恆就永恆，不管拿多少 EP
  function farmEternityTick() {
    if (Player.canEternity) {
      eternity(false, true);
      return;
    }
    InfinityDimensions.buyMax();
    buyAndResetRepeatedly();
    crunchFastPush(1e80);
  }

  function farmInfinities(targetCount, treeStr) {
    setPhase("刷無限次數", `目前 ${safeFormat(Currency.infinitiesTotal.value)} / 目標 ${safeFormat(targetCount)}`);
    // TS32 讓每次大坍縮的無限次數再乘上維度提升次數，沒點出來會慢上幾百倍
    if (treeStr) ensureStudyTree(treeStr);
    // 拿到 r87（200 萬次無限）前，每次坍縮只看維度提升次數，所以關星系、每個 tick 衝滿維度提升就坍縮（攻略也這樣刷），
    // 實測每分鐘約 80 萬次；用自動機每 0.05 秒坍縮只有 3 千次，光拿 r87 就要 10 小時
    if (!Achievement(87).isUnlocked) {
      for (const ab of [Autobuyer.galaxy, Autobuyer.dimboost, Autobuyer.bigCrunch, Autobuyer.eternity]) ab.isActive = false;
      setGameTickTask("infinity");
      return;
    }
    // 拿到 r87 後改成每 5 秒坍縮一次（250 倍）。星系要開著：反物質推得越高，5 秒內的維度提升次數越多
    if (Autobuyer.galaxy.isUnlocked) Autobuyer.galaxy.isActive = true;
    if (Autobuyer.dimboost.isUnlocked) Autobuyer.dimboost.isActive = true;
    // Disable eternity autobuyer so game's offline/idle autoInfinitiesAvailable() stays active
    if (Autobuyer.eternity.isUnlocked) Autobuyer.eternity.isActive = false;
    maxAll();

    if (Autobuyer.bigCrunch.isUnlocked && Autobuyer.bigCrunch.hasAdditionalModes) {
      Autobuyer.bigCrunch.mode = AUTO_CRUNCH_MODE.TIME;
      Autobuyer.bigCrunch.time = 5;
      Autobuyer.bigCrunch.isActive = true;
      return;
    }

    // Fallback when time mode is not unlocked yet
    if (Player.canCrunch && Time.thisInfinityRealTime.totalSeconds >= 5.08) {
      bigCrunchResetRequest(true);
    }
  }

  // 刷無限次數的一步：先花幾秒推到 1e1000 IP，無限維度夠強，一個 tick 才買得到 400 多次維度提升；之後買完就坍縮
  function farmInfinityTick() {
    InfinityDimensions.buyMax();
    if (Currency.infinityPoints.exponent < 1000) {
      buyAndResetRepeatedly();
      crunchFastPush(1e35);
      return;
    }
    maxAll();
    for (let i = 0; i < 40 && DimBoost.canBeBought && DimBoost.requirement.isSatisfied; i++) {
      requestDimensionBoost(true);
      maxAll();
    }
    if (Player.canCrunch) bigCrunchResetRequest(true);
  }

  // ========== PHASE 6: Early Eternity (0 -> 130 TT) ==========
  // 重跑 IC1~IC8 壓低最佳時間來加強永恆升級 3，總和 0.61 秒就到上限 6.4e14 倍。
  // 一個 IC 只有幾個遊戲 tick，等腳本自己的循環才動手會慢好幾倍，所以重刷時每個遊戲 tick 都操作；
  // 每個 IC 每輪最多試 3 次，變強後再補一輪，直到上限
  function regrindICTimes() {
    const round = STATE.icRegrindRound;
    const minTT = [0, 40, 45, 54, 67, 85, 125, 130, 140, 180][round];
    const eu3 = EternityUpgrade.idMultICRecords;
    const doneEU3 = eu3.isBought && eu3.effectValue.gte(6e14);
    const needR112 = !Achievement(112).isUnlocked && hasEternity() && totalTT() >= 130;
    if (minTT === undefined || !eu3.isBought || totalTT() < minTT || (doneEU3 && !needR112)) return false;
    if (InfinityChallenge.isRunning) {
      if (Date.now() - STATE.icRegrindStartedAt > 60000) {
        STATE.icRegrindTries[InfinityChallenge.current.id] = 3;
        InfinityChallenge.current.exit();
        return true;
      }
      setGameTickTask("ic");
      handleActiveIC();
      return true;
    }
    if (Currency.infinityPoints.exponent < 600) return false;
    const targetMs = needR112 ? 90 : 66;
    const next = [1, 2, 3, 4, 5, 6, 7, 8].find(id =>
      player.challenge.infinity.bestTimes[id - 1] > targetMs && (STATE.icRegrindTries[id] || 0) < 3);
    if (!next) {
      logMsg(`⚡ IC 時間已重刷，永恆升級 3 倍率 ${safeFormat(eu3.effectValue)}×`);
      STATE.icRegrindRound++;
      STATE.icRegrindTries = {};
      return false;
    }
    STATE.icRegrindTries[next] = (STATE.icRegrindTries[next] || 0) + 1;
    STATE.icRegrindStartedAt = Date.now();
    setGameTickTask("ic");
    InfinityChallenge(next).start();
    rushActiveIC();
    return true;
  }

  // 起始反物質就夠買到下一次提升或星系時，同一個 tick 內連續「買滿 → 重置」，最後一定要買回維度，
  // 不然每次重置都空等一個 tick（重刷 IC 會從 1 個 tick 變成 4 個）
  function buyAndResetRepeatedly() {
    for (let i = 0; i < 10; i++) {
      maxAll();
      if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(true);
      else if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
      else return;
    }
    maxAll();
  }

  function rushActiveIC() {
    buyAndResetRepeatedly();
    handleActiveIC();
    if (InfinityChallenge.isRunning) maxAll();
  }

  // 以秒計較的動作（重刷 IC、早期永恆的短局）每個遊戲 tick 都操作一次：
  // 一輪永恆只有十幾秒，等腳本自己的循環（0.12 秒）才動手，每分鐘拿到的 EP 會少一半以上
  let isGameTickHooked = false;
  function hookGameTick() {
    if (isGameTickHooked) return;
    isGameTickHooked = true;
    EventHub.logic.on(GAME_EVENT.GAME_TICK_AFTER, () => {
      // 放寬至 60 秒，避免 Chrome 背景分頁把 setTimeout 降頻至 ≥1000ms 時切斷所有 GAME_TICK_AFTER 任務
      if (!STATE.running || Date.now() - gameTickTask.at > 60000) return;
      if (gameTickTask.name === "ic" && InfinityChallenge.isRunning) rushActiveIC();
      if (player.challenge.infinity.current || player.challenge.eternity.current) return;
      if (gameTickTask.name === "push") fastPushTick();
      if (gameTickTask.name === "farm") farmEternityTick();
      if (gameTickTask.name === "infinity") farmInfinityTick();
      if (gameTickTask.name === "unlock") unlockECTick(gameTickTask.ecId);
      if (gameTickTask.name === "lastTT") lastTTTick();
      if (gameTickTask.name === "r108") nineReplicantiTick();
      if (gameTickTask.name === "r131") bankInfinitiesTick(2e9);
      if (gameTickTask.name === "bank") bankInfinitiesTick(1e12);
      if (gameTickTask.name === "r143") risingEternityTick();
    });
  }

  // 每個 tick 要做的事由腳本的主循環指定，主循環每次開頭先清掉，所以離開這個階段就會停
  const gameTickTask = { name: "", at: 0, tree: "", ecId: 0 };
  function setGameTickTask(name, tree = "", ecId = 0) {
    if (name) hookGameTick();
    gameTickTask.name = name;
    gameTickTask.tree = tree; // 130 TT 後推 TT 用的研究樹；空的就依 EARLY_ETERNITY_TREES
    gameTickTask.ecId = ecId; // 正在推次要條件的永恆挑戰
    gameTickTask.at = Date.now();
  }

  // 早期永恆（17 TT 起）的一步：買滿、坍縮、永恆
  // 買了研究 181 之後每次永恆開局，先等 5 秒坍縮、共兩次：滿 5 秒的坍縮拿到的無限次數有 250 倍，倍率拉起來再停坍縮推進。
  // 從 890 TT 到 EC12×4，開局 0、1、2、4、8 次的推 EP 時間加起來是 188、196、167、172、196 分鐘，兩次最快；
  // EC10×1 之前無限次數還沒加成時間維度，多坍縮只會變慢（760 → 825 TT：0 次 45 分、2 次 65 分），所以不做
  const OPENING_CRUNCHES = 2;
  let openingCrunch = { at: 0, count: 0 };
  function crunchAtOpening() {
    const now = Time.thisEternityRealTime.totalSeconds;
    if (now < openingCrunch.at) openingCrunch.count = 0;
    openingCrunch.at = now;
    // 正常 20 秒內就做完；超過 1 分鐘表示是重新載入後接著推，不再坍縮
    if (now > 60 || openingCrunch.count >= OPENING_CRUNCHES) return false;
    if (!TimeStudy(181).isBought || EternityChallenge(10).completions === 0) return false;
    if (STATE.fastEternity.left > 0 || isChargingActiveEP()) return false;
    const t = Time.thisInfinityRealTime.totalSeconds;
    InfinityDimensions.buyMax();
    if (t < 3) buyAndResetRepeatedly();
    maxAll();
    if (Replicanti.galaxies.canBuyMore) buyReplicantiGalaxy();
    if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
    if (Player.canCrunch && t >= 5.05) {
      openingCrunch.count++;
      bigCrunchResetRequest(true);
    }
    return true;
  }

  function fastPushTick() {
    if (crunchAtOpening()) return;
    pushIPTick();
    if (STATE.fastEternity.left > 0) {
      runFastEternity();
    } else if (isChargingActiveEP()) {
      if (Player.canEternity) eternity(false, true);
      ensureEarlyEternityTree();
    } else if (eternityAtBestRate()) {
      ensureEarlyEternityTree();
      startFastEternities();
    } else if (gameTickTask.tree) {
      restartWithBetterTree();
    }
  }

  // 12,900 TT 前最後 100 個左右的 TT：照攻略在同一次永恆裡每 5.05 秒坍縮一次，刷到 20 億次無限
  //（無限次數加成無限維度），再停坍縮長掛
  function lastTTTick() {
    const t = Time.thisInfinityRealTime.totalSeconds;
    if (Time.thisEternityRealTime.totalSeconds < 45 || Currency.infinities.gte(2e9)) {
      pushIPTick();
      if (Currency.infinities.gte(2e9)) eternityAtBestRate();
      return;
    }
    // 刷無限次數時沒有評估永恆時機，要清掉上一輪的紀錄；否則一刷滿就被當成過了最佳時機而永恆，刷的次數全白費
    RATE_TRACKERS.eternity.lastT = Infinity;
    InfinityDimensions.buyMax();
    if (t < 3) buyAndResetRepeatedly();
    maxAll();
    if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
    if (Player.canCrunch && t >= 5.05) bigCrunchResetRequest(true);
  }

  // r131（20 億次保留無限）的一步：研究 191 讓每次永恆保留 5%。照攻略每 5.05 秒坍縮一次（滿 5 秒的次數有 250 倍），
  // 刷到約 300 億次再永恆，膨脹外約 5 個半小時；膨脹裡維度提升少，要刷好幾天
  function getBankedInfinitiesAfterEternity() {
    return Currency.infinitiesBanked.value.plus(Currency.infinities.value.times(getBankedRate()));
  }

  function bankInfinitiesTick(target) {
    if (!isHoldingForR134() && Player.canEternity && getBankedInfinitiesAfterEternity().gt(target)) {
      eternity(false, true);
      return;
    }
    const t = Time.thisInfinityRealTime.totalSeconds;
    InfinityDimensions.buyMax();
    if (t < 3) buyAndResetRepeatedly();
    maxAll();
    if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
    if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
    if (Player.canCrunch && t >= 5.05) bigCrunchResetRequest(true);
  }

  // r108（剛好 9 個複製子時永恆）的一步，每個 tick 看一次數量。
  // 機率 2%、5%、10%、20% 各跑 30 次，平均 5.1、2.7、1.9、1.7 秒；瀏覽器放背景時 10% 最快（平均 47 秒）
  const NINE_REPLICANTI_CHANCE = 0.1;
  function nineReplicantiTick() {
    if (Achievement(108).isUnlocked) return;
    const amount = Replicanti.amount.round();
    if (amount.gt(9) || (amount.eq(9) && Player.canEternity)) {
      eternity(!Player.canEternity, true);
      return;
    }
    InfinityDimensions.buyMax();
    buyAndResetRepeatedly();
    if (Player.canCrunch) crunchFastPush(1e10);
    if (!Player.canEternity) return;
    // 機率太高會直接跳過 9；間隔比一個 tick 還短的話，兩次檢查之間會長好幾次，一樣會跳過。
    // 瀏覽器放背景時一個 tick 約 1 秒，所以間隔要跟著 tick 的長度決定
    const { chance, interval } = ReplicantiUpgrade;
    const tickMs = Time.unscaledDeltaTime.totalMilliseconds;
    while (interval.canBeBought && getReplicantiInterval(false, interval.nextValue).gte(tickMs)) interval.purchase();
    // 後期的研究會讓間隔不用買就比一個 tick 短，這時機率要買少一點，一個 tick 才不會長太多
    const growthsPerTick = Math.max(1, tickMs / getReplicantiInterval(false).toNumber());
    while (chance.nextValue * growthsPerTick < NINE_REPLICANTI_CHANCE + 0.001 && chance.canBeBought) chance.purchase();
  }

  // ---- r143：最近 10 次永恆，每次的 EP 都至少是前一次的 1.8e308 倍 ----
  // 做到第幾次直接看遊戲的紀錄（重新載入後自動接續）：last 是最近一次的 EP 指數，count 是已經連續幾次
  const RISING_ETERNITY_STEP = 308.3;
  function getRisingEternities() {
    const runs = player.records.recentEternities.filter(run => run[0] !== Number.MAX_VALUE);
    const exponents = runs.map(run => run[2].clampMin(1).log10());
    let count = Math.min(exponents.length, 1);
    while (count < exponents.length && runs[count - 1][2].gte(runs[count][2].times(Decimal.NUMBER_MAX_VALUE))) count++;
    // 剩下的次數推不到那麼高：不是這一串的開頭，要從頭再來
    if (count > 0 && !canFinishRisingFrom(exponents[0], 10 - count)) count = 0;
    return { count, last: exponents[0] };
  }

  function canFinishRisingFrom(exponent, eternitiesLeft) {
    return exponent + RISING_ETERNITY_STEP * eternitiesLeft <= player.records.thisReality.maxEP.log10() - 5;
  }

  function risingEternityTick() {
    if (Achievement(143).isUnlocked || EternityChallenge.isRunning) return;
    const { count, last } = getRisingEternities();
    const gained = gainedEternityPoints().clampMin(1).log10();
    if (count === 0) {
      // 第 1 次的 EP 越少越好：清空研究樹、什麼都不買，只靠 1 個第 1 維推到能永恆
      if (player.timestudy.studies.length > 0) {
        player.respec = true;
        eternity(!Player.canEternity, true);
        return;
      }
      if (!Player.canEternity) {
        if (AntimatterDimension(1).amount.eq(0)) buyOneDimension(1);
        if (Player.canCrunch && gainedInfinityPoints().gte(Player.eternityGoal)) bigCrunchResetRequest(true);
        return;
      }
      if (!canFinishRisingFrom(gained, 9)) player.respec = true;
      eternity(false, true);
      return;
    }
    const missing = last + RISING_ETERNITY_STEP - gained;
    if (missing <= 0 && Player.canEternity) {
      eternity(false, true);
      return;
    }
    // 還沒啟動產量時先買 1 個第 1 維並等下一個 tick 結算，避免 gained=0 時算出過大的 step 一次衝過頭
    if (AntimatterDimension(1).amount.eq(0)) {
      buyOneDimension(1);
      return;
    }
    if (!Player.canEternity) {
      maxAll();
      InfinityDimensions.buyMax();
      InfinityUpgrade.ipMult.buyMax();
      if (Player.canCrunch) bigCrunchResetRequest(true);
      return;
    }
    // 先微調反物質星系、再逐顆加複製子星系，差距還大時同步逐個補買 DILATED_PUSH_TREE 的研究，徹底避免第 2 輪過衝或卡在沒 TS181
    const step = Math.min(20, Math.max(1, Math.floor(missing / 25)));
    InfinityDimensions.buyMax();
    InfinityUpgrade.ipMult.buyMax();
    if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
    if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
    maxAll();
    // 差距仍大時每 tick 補買 1 個研究（不含坍縮重置），平滑推升 EP 到目標
    if (missing > 40) {
      const ids = normalizeTreeString(DILATED_PUSH_TREE).split(",").map(Number);
      for (const id of ids) {
        const st = TimeStudy(id);
        if (st && !st.isBought && st.canBeBought) {
          st.purchase();
          break;
        }
      }
    }
    if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) {
      requestGalaxyReset(true, player.galaxies + step);
    }
    ReplicantiUpgrade.chance.autobuyerTick();
    ReplicantiUpgrade.interval.autobuyerTick();
    for (let i = 0; i < Math.min(5, step) && ReplicantiUpgrade.galaxies.canBeBought; i++) {
      ReplicantiUpgrade.galaxies.purchase();
    }
    if (Replicanti.galaxies.canBuyMore) {
      replicantiGalaxy(false); // 嚴禁批量全買 RG，每次只買 1 顆避免 EP 暴衝
    }
    if (!TimeStudy(181).isBought && Player.canCrunch && gainedInfinityPoints().gt(Currency.infinityPoints.value.times(1e30))) {
      bigCrunchResetRequest(true);
    }
  }

  // 推到永恆挑戰次要條件的一步：反物質和 IP 坍縮後會掉回去，所以每個 tick 先看買不買得起，再繼續推；不永恆
  function unlockECTick(ecId) {
    const study = TimeStudy.eternityChallenge(ecId);
    if (EternityChallenge(ecId).isUnlocked) return;
    if (study.canBeBought) study.purchase();
    else pushIPTick();
  }

  // 主動路漲 1e100 倍才坍縮；IP 過 1e10000 之後 1e100 倍一下就到，會坍縮太多次，改成 IP 指數的 3%
  //（例如 1e100000 IP 時漲 1e3000 倍；用 4600 TT 的存檔實測，一輪從 1 小時以上縮到幾分鐘）
  function getActiveCrunchMultiple() {
    const exponent = Currency.infinityPoints.exponent;
    return Decimal.pow10(exponent >= 10000 ? exponent * 0.03 : 100);
  }

  function pushIPTick() {
    InfinityDimensions.buyMax();
    buyAndResetRepeatedly();
    if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
    maxAll();
    // 研究 131 會停用遊戲的自動複製子星系，要自己買；主動路每次坍縮等漲更多倍，IP 推得更快
    const isActivePath = TimeStudy(131).isBought;
    if (isActivePath && Replicanti.galaxies.canBuyMore) buyReplicantiGalaxy();
    crunchFastPush(isActivePath ? getActiveCrunchMultiple() : 1e35);
  }

  // 買了研究 181（每秒入帳 1% IP）之後，漲不到那麼多倍就不再坍縮（攻略：加入 181 後記得關自動坍縮）：
  // 780 TT 實測，照舊坍縮每輪約 1e90 EP，停坍縮 3 分鐘有 1e95
  // 攻略：自動大坍縮 1e35 倍（實測比漲更少就坍縮、比原本的算法都快）；推到漲不了那麼多時才改用原本的算法
  function crunchFastPush(minMultiple) {
    if (!Player.canCrunch) return;
    const gained = gainedInfinityPoints();
    const ip = Currency.infinityPoints.value;
    const t = Time.thisInfinityRealTime.totalSeconds;
    const isPastBest = isPastBestRate("crunch", gained, ip, t, 1);
    const isReady = gained.gte(ip.clampMin(1).times(minMultiple)) ||
      (!Player.canEternity && ip.plus(gained).gte(Player.eternityGoal)) ||
      (t > 20 && isPastBest && !TimeStudy(181).isBought && !isWorthWaitingForRG(gained, ip, t));
    if (!isReady) return;
    crunchTimes = [crunchTimes[1], Time.thisEternityRealTime.totalSeconds];
    bigCrunchResetRequest(true);
  }

  // 每次坍縮後 EP 會停一下才又往上，所以要峰值之後又坍縮過兩次、還是沒有更好，才算真的過了峰值
  let crunchTimes = [0, 0];
  function hasCrunchedTwiceSince(seconds) {
    const t = Time.thisEternityRealTime.totalSeconds;
    return crunchTimes[0] > seconds && crunchTimes[0] < crunchTimes[1] && crunchTimes[1] <= t;
  }

  // 研究 121 依最近 10 次永恆的平均時間加成 EP，5 秒內到上限 50 倍：長推完會掉下來，所以下一輪長推前，
  // 先連續快速永恆拉回上限（看遊戲自己的紀錄決定，重新載入後會自動接著做）。這一輪已經超過 5 秒就直接長推
  function isChargingActiveEP() {
    const study = TimeStudy(121);
    return study.isBought && study.effectValue < 50 && Time.thisEternityRealTime.totalSeconds < 5;
  }

  // 研究 92 依最快永恆時間加成無限維度，2 秒到上限：換到無限維度路後（TT 變多也再試），連續快速永恆幾次壓低時間。
  // 攻略：自動大坍縮 1e35 倍、能永恆就永恆
  function startFastEternities() {
    const fast = STATE.fastEternity;
    const tt = totalTT();
    if (!TimeStudy(92).isBought || fast.tt === tt || player.records.bestEternity.time <= 2000) return false;
    Object.assign(fast, { tt, left: 5 });
    return true;
  }

  function runFastEternity() {
    const fast = STATE.fastEternity;
    if (Time.thisEternityRealTime.totalSeconds > 60) {
      fast.left = 0;
      return;
    }
    if (!Player.canEternity) return;
    STATE.lastEPGain = gainedEternityPoints();
    eternity(false, true);
    ensureEarlyEternityTree();
    fast.left--;
    if (fast.left === 0) logMsg(`⚡ 快速永恆完成，最快 ${(player.records.bestEternity.time / 1000).toFixed(1)} 秒`);
  }

  function runEarlyEternity() {
    configureEternityAutobuyers();
    buyEternityStuff();

    if (regrindICTimes()) return;

    const tt = totalTT();
    // At >= 117 TT, ensure at least 20k eternities for EC1x1
    if (tt >= 117 && Currency.eternities.lt(STATE.farmEternityTarget)) {
      farmEternities(STATE.farmEternityTarget);
      return;
    }

    ensureEarlyEternityTree();

    setPhase("階段 6：早期永恆", `TT ${tt} / 130 | EP ${safeFormat(Currency.eternityPoints.value)}`);
    if (tt >= 17) {
      setGameTickTask("push");
      return;
    }
    doSmartCrunchAndPush();
    eternityAtBestRate();
  }

  function ensureEarlyEternityTree() {
    const tt = totalTT();
    const tree = gameTickTask.tree || EARLY_ETERNITY_TREES.find(x => tt >= x.minTT).tree;
    ensureStudyTree(tree, false, true);
    // 早期 TT 少時先點了旁支（例如 21、33），後面的主線就買不起；同樣的 TT 重排能多點主線時，下次永恆重置研究
    if (isTreeOutdated(tree, tt)) player.respec = true;
  }

  // 用同樣的 TT 重排，能不能多點到這棵樹裡的研究
  function isTreeOutdated(tree, tt) {
    const ideal = trimTree(tree, tt).replace("|0", "").split(",").map(Number);
    return ideal.some(id => id > 0 && !TimeStudy(id).isBought);
  }

  // 這一輪 TT 多了很多、研究樹已經過時，而且現在永恆拿到的 EP 微不足道：繼續等也追不上，直接換樹重推
  function restartWithBetterTree() {
    const t = Time.thisEternityRealTime.totalSeconds;
    if (t < 600 || (t >= treeCheckedAt && t - treeCheckedAt < 60)) return;
    treeCheckedAt = t;
    if (!Player.canEternity || gainedEternityPoints().gte(player.records.thisReality.maxEP.times(1e-3))) return;
    if (!isTreeOutdated(gameTickTask.tree, totalTT())) return;
    logMsg("🌳 TT 已經夠點更好的研究樹，重新永恆換樹");
    eternity(false, true);
    ensureEarlyEternityTree();
  }
  let treeCheckedAt = 0;

  // 17 TT 以前每一輪都要從頭重建無限，所以比照試算表：一輪推久一點，
  // 直到 EP 夠買下一批 TT（11 TT 開 TS42、13 TT、17 TT 開 TS61）才永恆，夠了就馬上永恆；
  // 13 TT 時推到 1e500 IP 就會多 1 個 TT、當場點 TS51，所以直接推到 8 EP，不先拿 4 EP；IP 兩小時漲不到 10 倍就不再等
  function getEarlyTargetEP() {
    const tt = totalTT();
    if (tt >= 17 || Currency.eternities.gte(100)) return 0;
    return tt < 11 ? (TimeDimension(1).bought > 0 ? 3 : 1) : (tt < 13 ? 4 : 8);
  }

  function isHoldingEarlyEternity() {
    const ip = player.records.thisEternity.maxIP;
    const now = Date.now();
    if (ip.lt(STATE.earlyPushIP) || ip.gte(STATE.earlyPushIP.times(10))) {
      STATE.earlyPushIP = ip;
      STATE.earlyPushAt = now;
    }
    return now - STATE.earlyPushAt < 2 * 3600000;
  }

  // TT 有三個來源（反物質、IP、EP）。只追求 EP／分的短局碰不到下一個反物質／IP 門檻，
  // 所以該永恆時先估：再推多久會碰到門檻？比用 EP 買 1 個 TT 還快，這一輪就繼續推（攻略的「長推」）
  function recordTTPushSample() {
    const push = STATE.ttPush;
    const t = Time.thisEternityRealTime.totalSeconds;
    const last = push.samples[push.samples.length - 1];
    if (last && t < last.t) Object.assign(push, { samples: [], bestRate: 0, goal: null });
    if (Player.canEternity && t > 5) {
      const rate = gainedEternityPoints().dividedBy(t).toNumber();
      push.bestRate = Math.max(push.bestRate, rate);
      if (rate > STATE.epRate.rate) STATE.epRate = { rate, at: t };
    }
    if (last && t >= last.t && t < last.t * 1.1 + 2) return;
    const rec = player.records.thisEternity;
    push.samples.push({ t, am: rec.maxAM.clampMin(1).log10(), ip: rec.maxIP.clampMin(1).log10() });
    if (push.samples.length > 40) push.samples.shift();
  }

  // 估到下一個反物質／IP 的 TT 門檻還要幾秒：成長越來越慢，大致與「時間的對數」成正比
  function getTTPushGoal() {
    const { samples } = STATE.ttPush;
    const t = Time.thisEternityRealTime.totalSeconds;
    const past = samples.filter(x => x.t <= t / 1.4).pop();
    if (!past || past.t <= 0) return null;
    const rec = player.records.thisEternity;
    const goals = [
      { unit: "AM", key: "am", cost: TimeTheoremPurchaseType.am.cost, now: rec.maxAM },
      { unit: "IP", key: "ip", cost: TimeTheoremPurchaseType.ip.cost, now: rec.maxIP }
    ].map(g => {
      const now = g.now.clampMin(1).log10();
      const slope = (now - past[g.key]) / Math.log(t / past.t);
      const seconds = slope > 0 ? t * (Math.exp((g.cost.log10() - now) / slope) - 1) : Infinity;
      return { unit: g.unit, target: g.cost.exponent, seconds };
    });
    // 兩邊差不多時不要換來換去：正在推的那個優先，另一個快一倍以上才換
    const isPushed = g => STATE.ttPush.goal && STATE.ttPush.goal.unit === g.unit;
    const score = g => (isPushed(g) ? g.seconds / 2 : g.seconds);
    return score(goals[0]) <= score(goals[1]) ? goals[0] : goals[1];
  }

  // 每秒 EP 對時間常有好幾個峰：TT 變多後，推 100~300 秒比停在前面的小峰好得多。
  // 長推時會順便記下最好的一次；這一輪離那個水準還遠，就推到差不多的時間再說，真的到不了就重新記
  function isBelowKnownRate(t) {
    const known = STATE.epRate;
    if (STATE.ttPush.bestRate >= known.rate * 0.8) return false;
    if (t < known.at * 1.5) return true;
    STATE.epRate = { rate: STATE.ttPush.bestRate, at: t };
    return false;
  }

  function isPushingForTT() {
    const push = STATE.ttPush;
    const tt = totalTT();
    if (tt < 17 || Currency.eternities.lt(100)) return false;
    // 推不到就先回去刷 EP；多了 TT 或過了 10 分鐘再試
    if (tt === push.failedTT && Date.now() - push.failedAt < 600000) return false;
    const goal = getTTPushGoal();
    if (!goal) return false;
    const epCost = TimeTheoremPurchaseType.ep.cost;
    const worthEP = tt < 130 ? Decimal.min(epCost, getEPSavingGoal().cost.times(getTTShare())) : epCost;
    const epSeconds = worthEP.dividedBy(Math.max(push.bestRate, 1e-9)).toNumber();
    if (goal.seconds > epSeconds * (tt < 130 && isNearKeyTT() ? 2 : TT_PUSH_LIMIT)) {
      if (push.goal) Object.assign(push, { goal: null, failedTT: tt, failedAt: Date.now() });
      return false;
    }
    if (!push.goal || push.goal.target !== goal.target || push.goal.unit !== goal.unit) {
      logMsg(`📈 這一輪改成長推：推到 1e${goal.target} ${goal.unit}，多買 1 個 TT（目前 ${tt} TT）`);
    }
    push.goal = goal;
    return true;
  }

  // 依 EP 平均成長率決定何時永恆；EP 會花掉，所以用本次現實持有過的最高 EP 當基準
  function eternityAtBestRate() {
    recordTTPushSample();
    if (!Player.canEternity) return false;
    const t = Time.thisEternityRealTime.totalSeconds;
    const gained = gainedEternityPoints();
    const targetEP = getEarlyTargetEP();
    const hasReachedTarget = targetEP > 0 && gained.gte(targetEP);
    if (targetEP > 0 && !hasReachedTarget && isHoldingEarlyEternity()) return false;
    const base = Decimal.max(Currency.eternityPoints.value, player.records.thisReality.maxEP);
    // 100 次永恆前，一輪很短時先衝永恆次數拿里程碑
    const rushMilestones = Currency.eternities.lt(100) && t < 60;
    // 每個 tick 都操作時一輪只有十幾秒，峰值過後不用再多等那麼久
    const isFast = gameTickTask.name === "push";
    const isPastPeak = isPastBestRate("eternity", gained, base, t, isFast ? 0.5 : 5);
    const { peakAt } = RATE_TRACKERS.eternity;
    const isAtKnownBest = STATE.ttPush.bestRate >= STATE.epRate.rate * 0.85 && t > peakAt * 1.1 + 2;
    const isPastBest = isPastPeak && (t > peakAt * 1.5 + 20 || (isFast && (isAtKnownBest || hasCrunchedTwiceSince(peakAt))));
    if (!rushMilestones && !hasReachedTarget && !isPastBest) return false;
    if ((isFast && isBelowKnownRate(t)) || isPushingForTT()) return false;
    if (TimeStudy(181).isBought && Player.canCrunch) bigCrunchResetRequest(true);
    STATE.lastEPGain = gained;
    STATE.epRuns = [...STATE.epRuns, { seconds: t, ep: gained }].slice(-3);
    eternity(false, true);
    return true;
  }

  // ========== PHASE 7-8: 60 Eternity Challenges (130 -> 12,900 TT) ==========
  function getNextECStep() {
    return EC_PLAN.find(step => EternityChallenge(step.ecId).completions < step.comp && isECStepNeeded(step)) || null;
  }

  // 從樹的字串依序挑研究，總花費不超過 budget（要留 TT 買永恆挑戰時用）
  function trimTree(treeStr, budget) {
    const tree = new TimeStudyTree();
    for (const id of normalizeTreeString(treeStr).split(",")) {
      const study = TimeStudy(Number(id));
      if (study && tree.hasRequirements(study) && tree.spentTheorems[0] + study.cost <= budget) tree.buySingleStudy(study, false);
    }
    return `${tree.purchasedStudies.map(s => s.id).join(",")}|0`;
  }

  // 解鎖永恆挑戰次要條件用的樹：TT 夠就用時間維度路推進，並預留挑戰本身的 TT
  function getECUnlockTree(step) {
    const ownTree = step.tree.replace(/\|\d+!?$/, "|0");
    const budget = totalTT() - TimeStudy.eternityChallenge(step.ecId).cost;
    // EC4 的次要條件是無限次數，刷的時候已經點好挑戰用的樹；這時換樹要永恆，次數會歸零，刷完又得重來
    // EC7×2 起攻略也是用時間維度路推到解鎖：52 TT 就點得到 111；只有 ×1 用挑戰自己的樹推
    // EC8×1 的 TT 剛好，用攻略刷 EC8 條件的樹
    if (step.ecId === 8 && budget < 100) {
      return trimTree("11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,123,133,143|0", budget);
    }
    if (![2, 3, 7, 8, 9, 10].includes(step.ecId) || budget < (step.ecId === 7 ? 52 : 100)) return ownTree;
    // EC10 必須點出 TS181（最精簡路徑 + TS181 = 302 TT），在 858~871 TT 時須把 181 排在旁支前面，否則會把 181 裁掉而死鎖
    if (step.ecId === 10) {
      const ec10Base = TD_PUSH_BASE.replace("171,162,21,33,31,41,62,181", "171,181,162,21,33,31,41,62");
      return trimTree(ec10Base, budget);
    }
    // EC8 要點出 TS123，所以走放置路
    const base = step.ecId === 8 ? TD_PUSH_BASE.replace("121,131,141", "123,133,143") : TD_PUSH_BASE;
    return trimTree(base, budget);
  }

  // 進挑戰前要有的永恆次數。EC1×2 只要 4 萬次就能解鎖，但試算表建議 6 萬次：實測 4 萬次會停在 1e1998 IP、差一點過不了，
  // 6 萬次約 9 分鐘就過；EC1×3 本來就要 6 萬次，先刷不會浪費。
  // EC4×3 起照攻略先刷到 11 萬次：實測 EC6×2 從 3 小時縮到 19 分鐘，EC1×5 只有 10 萬次會停在 1e2583 IP 過不了
  function getECEternities(step) {
    if (EC_PLAN.indexOf(step) >= EC_PLAN.findIndex(x => x.label === "EC4×3")) return 110000;
    if (step.ecId !== 1) return 0;
    return step.comp === 2 ? 60000 : 20000 * step.comp;
  }

  // 進挑戰前要留的 EP：約等於下一個用 EP 買的 TT 價格（130 TT 時約 3e17，和試算表一致）
  // EC10 的次要條件就是 EP，至少要存到那麼多；EC6×5 照攻略要先買永恆升級 5（1e40 EP）
  const isEU5Needed = step => step.ecId === 6 && step.comp === 5 && !EternityUpgrade.tdMultTheorems.isBought;
  const isEC10EPShort = step => step.ecId === 10 && Currency.eternityPoints.lt(TimeStudy.eternityChallenge(10).requirementTotal);
  const isECReserveRequired = step => isEC10EPShort(step) || isEU5Needed(step);
  // 現實後進這些挑戰至少要有的 EP 指數（比模擬第 31～72 次現實平常進場時的少約 1e9 倍）。TT 先夠時，下一個 EP 換 TT 的
  // 價格還很低，照它存會太少：模擬第 65 次現實 3e32 EP 進 EC8×3 要停 1 小時，多存一點幾秒就過。最多多等 5 分鐘
  const EC_MIN_EP_EXPONENTS = {
    "EC6×4": 35, "EC8×2": 38, "EC6×5": 40, "EC8×3": 47, "EC9×1": 54, "EC9×2": 65, "EC8×4": 67, "EC9×3": 75, "EC9×4": 84, "EC8×5": 84
  };
  function getECReserveEP(step) {
    const exponent = player.realities > 0 ? EC_MIN_EP_EXPONENTS[step.label] || 0 : 0;
    const cost = TimeTheoremPurchaseType.ep.cost.clampMin(Decimal.pow10(exponent));
    if (isEU5Needed(step)) return Decimal.max(cost, EternityUpgrade.tdMultTheorems.cost);
    if (step.ecId === 10) return TimeStudy.eternityChallenge(10).requirementTotal;
    return cost;
  }

  // EC8 每次完成要買的複製子星系上限（攻略：×3、×4 買 4 個，其他不買）
  const EC8_MAX_RG = [0, 0, 4, 4, 0];

  // 攻略的 EC8 技巧：研究 133 會讓複製子慢 10 倍，所以 EC8×3、×4 先只點到 123 就進場，等複製子和星系滿了再補點
  function getECStartTree(step) {
    if (step.ecId !== 8 || !EC8_MAX_RG[step.comp - 1]) return step.tree;
    const ids = step.tree.split("|")[0].split(",").filter(id => Number(id) <= 123);
    return `${ids.join(",")}|8`;
  }

  // EC8×3、×4：前面漲得快就照常坍縮；慢下來就停坍縮等複製子和星系滿，補點剩下的研究，再一口氣推到目標
  //（實測 EC8×3：直接點滿 20 分鐘停在 1e2980 IP，照這個走法約 13 分鐘過關）。回傳 true 表示這次不要坍縮
  function holdInsideEC8(step, maxRG) {
    const t = Time.thisInfinityRealTime.totalSeconds;
    const missing = step.tree.split("|")[0].split(",").map(Number).filter(id => !TimeStudy(id).isBought);
    const isFull = player.replicanti.galaxies >= maxRG && Replicanti.amount.gte("1e300");
    if (missing.length > 0 && (isFull || t > 1800)) {
      for (const id of missing) TimeStudy(id).purchase();
    }
    const gained = gainedInfinityPoints();
    const ip = Currency.infinityPoints.value;
    const isReady = missing.length > 0 ? t < 30 && gained.gte(ip.times(1e30)) : t > 2700;
    if (Player.canCrunch && (isReady || ip.plus(gained).gte(Player.eternityGoal))) return false;
    buyAndResetRepeatedly();
    return true;
  }

  // EC4 限制大坍縮次數，照攻略的節點坍縮：×1 在 e400、e800 各一次；之後每次等複製子星系滿了再等 1 分鐘。
  // 最後一次要確定坍縮完就到目標才用掉，不夠就繼續等
  const EC4_CRUNCH_NODES = { 1: [400, 800], 3: [850, 1650, 2335, 2900, 3330, 3680] };
  const ec4FullRG = { at: 0, lastT: 0 }; // 這一輪從第幾秒起複製子星系是滿的
  function crunchInsideEC4(ec) {
    if (!Player.canCrunch) return;
    const used = Currency.infinities.value.toNumber();
    const left = ec.config.restriction(ec.completions) - used;
    if (left <= 0) return;
    const gained = gainedInfinityPoints();
    const t = Time.thisInfinityRealTime.totalSeconds;
    if (Replicanti.galaxies.bought < Replicanti.galaxies.max || t < ec4FullRG.lastT) ec4FullRG.at = t;
    ec4FullRG.lastT = t;
    if (Currency.infinityPoints.value.plus(gained).gte(ec.currentGoal)) {
      bigCrunchResetRequest(true);
      return;
    }
    if (left === 1) return;
    const node = (EC4_CRUNCH_NODES[ec.completions + 1] || [])[used];
    // 節點到不了（TT、EP 比攻略少）時，複製子星系滿了 5 分鐘也坍縮，免得一直等
    const fullSeconds = t - ec4FullRG.at;
    if (fullSeconds >= (node ? 300 : 60) || (node && gained.log10() >= node)) bigCrunchResetRequest(true);
  }

  // 永恆挑戰推不動判斷：每 30 分鐘看一次最高 IP，照目前速度 2 小時內到不了目標就先退出
  function isECStalled(ec) {
    const now = Date.now();
    const key = `${ec.id}x${ec.completions}`;
    const ip = player.records.thisEternity.maxIP.clampMin(1).log10();
    const watch = STATE.ecWatch;
    if (watch.key !== key) {
      STATE.ecWatch = { key, checkedAt: now, bestIP: ip };
      return false;
    }
    if (now - watch.checkedAt < 1800000) return false;
    const stalled = ec.currentGoal.log10() - ip > (ip - watch.bestIP) * 4;
    STATE.ecWatch = { key, checkedAt: now, bestIP: ip };
    return stalled;
  }

  // EC4（坍縮次數）和 EC12（時間）超過限制時，遊戲會直接判定失敗並退出。用同樣的 TT 馬上重打多半還是失敗，
  // 所以比照推不動的情況，先多累積一些 TT 再挑戰
  let hasFailedForR114 = false;

  // 挑戰失敗時遊戲會跳出要按確認的視窗。遊戲和腳本其實都照常跑，但看起來像停住了，所以自動關掉；
  // 只關這種訊息視窗，使用者自己打開的視窗不動
  function closeChallengeFailedModal() {
    if (ui.view.modal.current === Modal.message) Modal.message.hide();
  }

  function delayFailedEC(tt) {
    const [id, completions] = STATE.ecWatch.key.split("x").map(Number);
    if ((id !== 4 && id !== 12) || EternityChallenge(id).completions !== completions) return false;
    const label = `EC${id}×${completions + 1}`;
    STATE.ecRetryTT[label] = tt + Math.max(3, Math.ceil(tt * 0.03));
    closeChallengeFailedModal();
    logMsg(`⏭ ${label} 超過限制失敗了，累積到 ${STATE.ecRetryTT[label]} TT 再挑戰`);
    return true;
  }

  function runECPlan() {
    const step = getNextECStep();
    if (!step) return;

    const tt = totalTT();
    const needTT = Math.max(step.tt, STATE.ecRetryTT[step.label] || 0);
    const spendEP = !EternityChallenge.isRunning && tt < needTT;
    configureEternityAutobuyers(spendEP);
    buyEternityStuff(spendEP);
    if (player.realities > 0 && !spendEP && !EternityChallenge.isRunning) spendSpareEternityPoints();
    if (!EternityChallenge.isRunning) {
      const hasFailed = delayFailedEC(tt);
      STATE.ecWatch.key = "";
      if (hasFailed) return; // 需要的 TT 變多了，下一輪重新決定要做什麼
      // 130 TT 後仍要補刷 IC 時間以拉滿永恆升級 3（6.4e14×）並拿 r112，避免 EC1×2 因 EU3 不足卡在 e1998 IP
      if (regrindICTimes()) return;
    }

    if (EternityChallenge.isRunning && !Player.canEternity && isECStalled(EternityChallenge.current)) {
      const ec = EternityChallenge.current;
      const label = `EC${ec.id}×${ec.completions + 1}`;
      STATE.ecRetryTT[label] = tt + Math.max(3, Math.ceil(tt * 0.03));
      logMsg(`⏭ ${label} 推不動，先退出，累積到 ${STATE.ecRetryTT[label]} TT 再挑戰`);
      STATE.ecWatch.key = "";
      ec.exit(false);
      return;
    }

    // If running an EC right now
    if (EternityChallenge.isRunning) {
      const curEC = EternityChallenge.current;
      setPhase("階段 8：永恆挑戰進行中", `${step.label} (目前 EC${curEC.id}×${curEC.completions + 1}) | IP ${safeFormat(Currency.infinityPoints.value)}`);

      if (curEC.id === 4) {
        // EC4：大坍縮次數有限，不能一直坍縮。每 3 分鐘左右才坍縮一次，要在面板寫清楚，不然看起來像卡住
        setPhase("階段 8：永恆挑戰進行中", `${hasFailedForR114 ? "剛才故意失敗一次拿 r114，正在重打。" : ""}EC4×${curEC.completions + 1}：已坍縮 ${Currency.infinities.value.toNumber()} / ${curEC.config.restriction(curEC.completions)} 次，等複製子星系滿 1 分鐘再坍縮（約 3 分鐘一次）| IP ${safeFormat(Currency.infinityPoints.value)}`);
        if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
        if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(true);
        if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
        if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
        maxAll();
        if (Player.canEternity) {
          eternity(false, true);
          return;
        }
        crunchInsideEC4(curEC);
        return;
      }
      if (curEC.id === 8) {
        // EC8：ID 全買 ID1；複製子升級總共只能買 40 次，照攻略買到 9% 機率和指定的星系上限，剩下全買間隔
        const maxRG = EC8_MAX_RG[curEC.completions] || 0;
        if (InfinityDimension(1).isUnlocked) InfinityDimension(1).buyMax();
        if (ReplicantiUpgrade.chance.value < 0.09) {
          ReplicantiUpgrade.chance.purchase();
        } else if (ReplicantiUpgrade.galaxies.value < maxRG) {
          ReplicantiUpgrade.galaxies.purchase();
        } else {
          ReplicantiUpgrade.interval.purchase();
        }
        if (maxRG > 0 && !Player.canEternity && holdInsideEC8(step, maxRG)) return;
      }
      if (curEC.id === 12 && Autobuyer.eternity.isUnlocked) {
        Autobuyer.eternity.isActive = true;
        Autobuyer.eternity.mode = AUTO_ETERNITY_MODE.AMOUNT;
        Autobuyer.eternity.amount = new Decimal(0);
      }
      // EC10×1 靠無限次數加成：照攻略每 5.05 秒坍縮一次（滿 5 秒次數 250 倍），刷到 1.85 億次再推 IP（1.5 億次只到 e2985，會慢 4 倍多拖 30 分鐘）
      if (curEC.id === 10 && curEC.completions === 0 && !Player.canEternity && Currency.infinities.lt(1.85e8)) {
        // 每次拿到的次數看維度提升，買星系會把提升歸零，所以坍縮前 2 秒只買提升，免得剛歸零就坍縮
        const t = Time.thisInfinityRealTime.totalSeconds;
        if (t < 3) buyAndResetRepeatedly();
        maxAll();
        if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
        if (Player.canCrunch && t >= 5.05) bigCrunchResetRequest(true);
        return;
      }

      if (Player.canEternity) {
        eternity(false, true);
        return;
      }
      // EC9 不能買時間速度升級，只能靠時間碎片送的：把手上的 EP 都買成時間維度。EC9×5 原本留著 EP 沒買，
      // 1e441 時間碎片要等 1 小時；買滿後約 4 分鐘就到，過關從 48 分鐘縮到約 4 分鐘
      if (curEC.id === 9) maxAllTimeDimensions();
      // EC11 只剩維度提升和無限力量有用，IP 靠研究 181 每秒入帳：不坍縮，讓複製子一直長（研究 225 依複製子多給星系）。
      // 實測 EC11×2 一直坍縮 54 分鐘還差 1e24 倍，不坍縮約 7 分鐘過關。EC10×3 起也要等複製子（研究 192），24 → 5 分鐘
      const isWaitingReplicanti = curEC.id === 11 || (curEC.id === 10 && curEC.completions >= 2);
      if (isWaitingReplicanti && TimeStudy(181).isBought) {
        buyAndResetRepeatedly();
        if (Replicanti.galaxies.canBuyMore) buyReplicantiGalaxy();
        if (Currency.infinityPoints.value.plus(gainedInfinityPoints()).gte(Player.eternityGoal)) bigCrunchResetRequest(true);
        return;
      }
      doSmartCrunchAndPush();
      return;
    }

    // 1. Check TT requirement
    if (tt < needTT) {
      setPhase("階段 8：累積 TT", `目前 ${tt} TT → 需要 ${needTT} TT (${step.label})`);
      STATE.epReserveAt = 0;
      STATE.epReserveFor = "";
      ensureStudyTree(getLateFarmTree(), false, true);
      setGameTickTask("push", getLateFarmTree());
      return;
    }

    // 2. EC node: check secondary requirements
    const ecId = step.ecId;
    if (Currency.eternities.lt(getECEternities(step))) {
      farmEternities(getECEternities(step));
      return;
    }
    // 存 EP 要永恆，無限次數會歸零，所以一定要排在 EC4 刷無限次數（約 42 分鐘）前面，不然刷完又得從頭再刷。
    // 先存 EP 再解鎖並進挑戰（最多存 30 分鐘，EC10 和 EC6×5 一定要存到夠所以不限；存夠之後不再回頭存，以免研究樹來回重置）
    if (STATE.epReserveFor !== step.label && !canCatchUpECs()) {
      if (STATE.epReserveAt === 0) STATE.epReserveAt = Date.now();
      const reserve = getECReserveEP(step);
      const maxWait = player.realities > 0 && Currency.eternityPoints.gte(TimeTheoremPurchaseType.ep.cost) ? 300000 : 1800000;
      if (Currency.eternityPoints.lt(reserve) && (isECReserveRequired(step) || Date.now() - STATE.epReserveAt < maxWait)) {
        setPhase("階段 8：進挑戰前先存 EP", `${step.label}：EP ${safeFormat(Currency.eternityPoints.value)} / ${safeFormat(reserve)}`);
        ensureStudyTree(getLateFarmTree(), false, true);
        setGameTickTask("push", getLateFarmTree());
        return;
      }
      STATE.epReserveFor = step.label;
      STATE.epReserveAt = 0;
      if (isEU5Needed(step)) EternityUpgrade.tdMultTheorems.purchase();
    }

    if (isInfinityShort(step)) {
      farmInfinities(getEC4Infinities(step), step.tree.replace(/\|\d+!?$/, "|0"));
      return;
    }
    if (Autobuyer.bigCrunch.isUnlocked && Autobuyer.bigCrunch.isActive && Autobuyer.bigCrunch.mode === AUTO_CRUNCH_MODE.TIME) {
      Autobuyer.bigCrunch.isActive = false;
    }

    // Unlock EC if not unlocked yet
    const ecStudy = TimeStudy.eternityChallenge(ecId);
    if (!EternityChallenge(ecId).isUnlocked) {
      setPhase("階段 8：解鎖挑戰", `正在滿足 ${step.label} 次要條件...`);
      ensureStudyTree(getECUnlockTree(step));
      if (ecStudy.canBeBought) {
        ecStudy.purchase();
      } else {
        setGameTickTask("unlock", "", ecId);
        return;
      }
    }

    // Load exact EC tree & start EC
    setPhase("階段 8：準備進入挑戰", `${step.label} (${step.tt} TT)`);
    ensureStudyTree(getECStartTree(step));
    if (EternityChallenge(ecId).isUnlocked) {
      EternityChallenge(ecId).start(true);
    }
  }

  // ========== PHASE 9-10: Time Dilation -> First Reality ==========
  function buyDilationStuff() {
    // 可重複的三項依攻略順序 DU3 → DU1 → DU2；DU2 會清空 DT，所以放最後
    for (const key of [
      "doubleGalaxies", "tdMultReplicanti", "ndMultDT",
      "ipMultDT", "timeStudySplit", "dilationPenalty", "ttGenerator",
      "tachyonGain", "dtGain", "galaxyThreshold"
    ]) {
      const upg = DilationUpgrade[key];
      if (upg && upg.canBeBought) upg.purchase();
    }
    if (!isKeepingRU(13)) tryUnlockTimeDimensions();
    maxAllTimeDimensions();
    TimeTheorems.buyMax(true);
  }

  // 膨脹外推 EP：30 分鐘漲不到 1e20 倍才算推完，還在快速成長時不要回膨脹
  function isEPPushStalled() {
    const now = Date.now();
    const maxEP = player.records.thisReality.maxEP;
    const watch = STATE.epPushWatch;
    if (watch.at < STATE.dilationPhaseStart) {
      STATE.epPushWatch = { at: now, maxEP };
      return false;
    }
    // 第 2 次現實起升級多，回膨脹拿 DT 比在外面慢慢推划算得多：10 分鐘漲不到 1e100 倍就回去。
    // 實測第 4 次現實從 1e4348 EP 推 90 分鐘：原本的標準到 1e4506，這樣到 1e5050
    const [seconds, minGrowth] = player.realities > 0 ? [600, 100] : [1800, 20];
    if (now - watch.at < seconds * 1000) return false;
    // 離首次現實的 EP 很近時，漲得慢一點也直接推完，不為了一點點再回膨脹 4 小時
    const missing = getRealityEPExponent() - maxEP.log10();
    const isStalled = maxEP.log10() - watch.maxEP.clampMin(1).log10() < (missing > 0 ? Math.min(minGrowth, missing / 3) : minGrowth);
    STATE.epPushWatch = { at: now, maxEP };
    return isStalled;
  }

  // 還沒有 r137 和膨脹升級 10 之前，膨脹外大多在等 DT，推 EP 幾乎不動。照攻略 9.3 把這段空檔拿來拿成就：
  // 先推 EP，10 分鐘漲不到 1e20 倍就停下來刷。
  // 還沒有 r134 時，同一次永恆裡掛複製子、每 5.05 秒坍縮一次，約 6 小時拿到 r134，r131 也刷到差不多，中途不永恆。
  // 只差 r131 時，每刷 80 分鐘或買到膨脹升級就再推一次；進膨脹前的永恆會把刷到的 5% 存起來，不會白刷
  function shouldFarmWhileWaiting() {
    if (player.realities > 0) return false;
    if (isHoldingForR134()) return true;
    const maxEP = player.records.thisReality.maxEP;
    // 剛解鎖膨脹時 TP 還少，多進幾次膨脹、繼續推 EP 比較快，1e1600 EP 起才真的卡在等 DT
    if (maxEP.exponent < 1600) return false;
    const canHold = !Achievement(134).isUnlocked && maxEP.exponent < 2300;
    if (Achievement(131).isUnlocked && !canHold) return false;
    const now = Date.now();
    const upgrades = player.dilation.upgrades.size;
    const watch = STATE.bankWatch;
    const isNewRound = watch.at < STATE.dilationPhaseStart || watch.upgrades !== upgrades ||
      (watch.isOn ? now - watch.at > 80 * 60000 : maxEP.gte(watch.maxEP.times(1e20)));
    if (isNewRound) STATE.bankWatch = { at: now, maxEP, upgrades, isOn: false, isHolding: false };
    else if (!watch.isOn && now - watch.at > 600000) STATE.bankWatch = { at: now, maxEP, upgrades, isOn: true, isHolding: canHold };
    return STATE.bankWatch.isOn;
  }

  // 膨脹外正在掛複製子等 r134：這次永恆不能斷，不進膨脹、不永恆、也不去補會重開永恆的成就
  function isHoldingForR134() {
    return STATE.bankWatch.isHolding === true && !Achievement(134).isUnlocked && player.realities === 0 &&
      !player.dilation.active && !EternityChallenge.isRunning;
  }

  // 被動路線從頭掛約 6 小時，主動路約 9 小時：掛到 1e15800（約 2 小時 20 分）以前，改走被動路線重掛比較快；
  // 超過就用原本的路線掛完，不要清掉進度。
  // 換路線的永恆會把刷到的無限次數存 5%，不會白刷
  const SWITCH_PATH_REPLICANTI_EXP = 15800;
  // 換完路線 IP 從零開始，馬上每 5 秒坍縮會停在低 IP，維度提升少、每次坍縮的無限次數少四分之一。
  // 先照平常買複製子星系、不坍縮推幾分鐘把 IP 拉高再刷；複製子剛開始長得很快，這幾分鐘很快補回來
  const HOLD_PUSH_SECONDS = 120;
  function isRaisingIPForHold() {
    return isHoldingForR134() && TimeStudy(132).isBought && Time.thisEternityRealTime.totalSeconds < HOLD_PUSH_SECONDS;
  }

  function startBankingInfinities() {
    if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
    if (isHoldingForR134() && (TimeStudy(132).isBought || Replicanti.amount.exponent < SWITCH_PATH_REPLICANTI_EXP)) {
      ensureStudyTree(toPassiveTree(DILATED_PUSH_TREE));
    } else {
      ensureStudyTree(DILATED_PUSH_TREE, false, true);
    }
    if (isRaisingIPForHold()) {
      setGameTickTask("");
      doSmartCrunchAndPush();
      return;
    }
    setGameTickTask("r131");
  }

  // 首次現實前先推到 1e4297 EP（3 RM）並拿到 r143，之後各次現實不受這個條件限制
  const FIRST_REALITY_EP = 4297;
  function getRealityEPExponent() {
    return player.realities > 0 ? getRealityEPForRM(getTargetRM()) : FIRST_REALITY_EP;
  }

  function hasEnoughEPForReality() {
    return player.records.thisReality.maxEP.gte(Decimal.pow10(getRealityEPExponent()));
  }

  function isReadyForReality() {
    if (!isRealityAvailable()) return false;
    return player.realities > 0 || (hasEnoughEPForReality() && Achievement(143).isUnlocked);
  }

  // 每買一個複製子星系，複製子就除以 1.8e308；買到上限後就別再買，不然等 r134 時會一直倒退
  function isHoldingRGForR134() {
    return (isHoldingForR134() && !isRaisingIPForHold()) || (player.dilation.active && Replicanti.amount.exponent >= 9000 && isWaitingForR134());
  }

  function isWaitingForR134() {
    return !Achievement(134).isUnlocked && player.realities === 0 && player.records.thisReality.maxEP.exponent >= 2400;
  }

  // 要連續等好幾小時的兩個成就，面板拆成小目標，不然會一直顯示推 EP、預估也不準
  function getLongAchGoal() {
    const isWaitingInDilation = player.dilation.active && isWaitingForR134() &&
      Achievement(137).isUnlocked && DilationUpgrade.ttGenerator.isBought;
    if (isWaitingInDilation || isHoldingForR134()) {
      const cur = Replicanti.amount;
      const step = Math.min(18000, (Math.floor(cur.exponent / 500) + 1) * 500);
      return {
        text: `${isWaitingInDilation ? "在膨脹裡" : "等 DT 時"}掛複製子到 1e${step}（目前 1e${cur.exponent}；大目標 1e18000 拿 r134）`,
        spec: { cur, target: Decimal.pow10(step), unit: "複製子", mode: "log" }
      };
    }
    if (STATE.bankWatch.isOn && !Achievement(131).isUnlocked && !player.dilation.active) {
      const cur = getBankedInfinitiesAfterEternity();
      const target = new Decimal(getStepTarget(new Decimal(cur).toNumber(), 2e8, 2e9));
      return {
        text: `等 DT 時刷保留無限次數至 ${safeFormat(target)}（目前 ${safeFormat(cur)}；大目標 ${safeFormat(new Decimal(2e9))} 拿 r131）`,
        spec: { cur, target, unit: "保留無限", mode: "linear" }
      };
    }
    return null;
  }

  function runDilationToReality() {
    configureEternityAutobuyers();
    buyEternityStuff();
    buyDilationStuff();

    // Unlock Time Dilation first
    if (!PlayerProgress.dilationUnlocked()) {
      setPhase("階段 9：解鎖時間膨脹", `TT ${totalTT()} / 12,900`);
      const isEarly = totalTT() < 12900;
      if (isEarly && !canUnlockDilationEarly()) {
        if (Perk.bypassECDilation.canBeApplied && totalTT() < DILR_TT && STATE.dilrStuckAt === 0) {
          STATE.dilrStuckAt = Date.now();
        }
        ensureStudyTree(getLateFarmTree(), false, true);
        setGameTickTask(totalTT() >= 12800 ? "lastTT" : "push", getLateFarmTree());
        return;
      }
      ensureStudyTree(isEarly ? DILR_TREE : DILATION_TREE);
      if (TimeStudy.dilation.canBeBought) {
        TimeStudy.dilation.purchase();
      }
      return;
    }
    STATE.dilrWaitAt = 0;
    STATE.dilrStuckAt = 0;

    // Buy TimeStudy.reality as soon as possible
    if (TimeStudy.reality.canBeBought) {
      TimeStudy.reality.purchase();
    }

    // RU33（不買 TD5～8 衝 1e4000 EP）防死鎖：若古文字尚不足、在 1e2000~1e4000 EP 區間連續 4 小時漲不到 e30，
    // 本次現實先放棄 RU33 並解放 TD5～8 順利結算 RM，下次現實變強後會自動重試
    if (isKeepingRU(13)) {
      const rSec = Time.thisRealityRealTime.totalSeconds;
      const maxEPExp = player.records.thisReality.maxEP.clampMin(1).log10();
      if (maxEPExp >= 2000 && maxEPExp < 4000) {
        if (rSec < STATE.ru33Watch.at || STATE.ru33Watch.at === 0 || maxEPExp >= STATE.ru33Watch.epExp + 30) {
          STATE.ru33Watch = { at: rSec, epExp: maxEPExp };
        } else if (rSec - STATE.ru33Watch.at >= 14400) {
          STATE.ru33GiveUpAt = player.realities;
          logMsg(`⏭ RU33 不買 TD5～8 停滯在 1e${Math.floor(maxEPExp)} EP，本次先解放 TD5～8，下次現實再試`);
        }
      }
    }

    const now = Date.now();
    if (STATE.dilationPhaseStart === 0) STATE.dilationPhaseStart = now;

    // 有 r137（膨脹中 DT、TT 加倍）和 DU10（自動產 TT）之後，大部分時間留在膨脹裡（攻略 10.2）
    const isFarmingInDilation = Achievement(137).isUnlocked && DilationUpgrade.ttGenerator.isBought;

    if (player.dilation.active) {
      setPhase("階段 9-10：時間膨脹中", `TP ${safeFormat(Currency.tachyonParticles.value)} | DT ${safeFormat(Currency.dilatedTime.value)}`);
      // r138 要清空研究樹，拿到後還在膨脹裡，馬上補回來，不然會空著樹待 4 小時
      if (player.timestudy.studies.length === 0) ensureStudyTree(DILATION_TREE);
      doSmartCrunchAndPush();

      // 膨脹中 30 分鐘看一次進度；照目前速度到不了 1.8e308 IP 就先退出，等 EP 成長 1e30 倍再試
      const ip = player.records.thisEternity.maxIP.clampMin(1).log10();
      if (!Player.canEternity && now - STATE.dilationWatch.checkedAt > 1800000) {
        const progress = ip - STATE.dilationWatch.bestIP;
        STATE.dilationWatch = { checkedAt: now, bestIP: ip };
        if (Player.eternityGoal.log10() - ip > progress * 4) {
          STATE.dilationRetryEP = player.records.thisReality.maxEP.times(1e30);
          logMsg(`⏭ 時間膨脹推不到永恆，先退出，EP 達 ${safeFormat(STATE.dilationRetryEP)} 再試`);
          eternity(true, true);
          return;
        }
      }

      // TP 看這一輪的最高反物質：過了最佳成長率才結束；15 分鐘後仍超不過手上的 TP 就放棄這一輪
      const elapsed = (now - STATE.dilationPhaseStart) / 1000;
      const currentTP = Currency.tachyonParticles.value;
      const gainTP = getTP(player.records.thisEternity.maxAM, true).minus(currentTP).clampMin(0);
      const isPastPeak = gainTP.gt(0) && elapsed > 20 && isPastBestRate("dilation", gainTP, currentTP, elapsed, 60);
      let isDone = gainTP.gt(0) ? isPastPeak : elapsed > 900;
      if (isFarmingInDilation) {
        // 待到 DT 翻倍（最多 4 小時）再出去推 EP；買到 3 倍 TP 之類的大幅成長則先結算。
        // 第 2 次現實起推 EP 快得多，最多待 1 小時：實測第 6 次現實 3 小時後 1e6659 EP，待 4 小時的是 1e6630
        const maxStay = player.realities > 0 ? 3600 : 14400;
        isDone = Currency.dilatedTime.value.gte(STATE.dilationMark.dt.times(2)) || elapsed > maxStay ||
          (isPastPeak && gainTP.gt(currentTP.times(0.2)));
        // r134（1e18000 複製子）照攻略在膨脹裡等：同一次永恆約 6 個半小時，期間 DT、TT 照樣加倍。
        // 攻略是 1e2650 EP 之後才等；買到膨脹升級 10 到那時之間 TP 幾乎不變，提早等再快約 5 小時
        if (isWaitingForR134() && elapsed < 50000) {
          isDone = false;
          setPhase("階段 9-10：時間膨脹中", `等複製子到 1e18000 拿 r134（目前 1e${Replicanti.amount.exponent}）| DT ${safeFormat(Currency.dilatedTime.value)}`);
        }
      }
      if (Player.canEternity && isDone) {
        if (gainTP.gt(0)) logMsg(`🌀 膨脹結束：TP ${safeFormat(currentTP)} → ${safeFormat(currentTP.plus(gainTP))}`);
        eternity(false, true);
        STATE.dilationPhase = "PUSH";
        STATE.dilationPhaseStart = now;
      }
      return;
    }

    // Outside Dilation: decide whether to Dilate or Push EP
    // 膨脹外的反物質沒有被削弱，拿來估 TP 一定偏高，會變成每次永恆都重進膨脹、EP 永遠不動。
    // 所以改成有新的膨脹升級、或 EP 成長 1e50 倍之後才再進一次
    const mark = STATE.dilationMark;
    const powerKey = [
      player.dilation.rebuyables[3], DilationUpgrade.ndMultDT.isBought,
      DilationUpgrade.timeStudySplit.isBought, DilationUpgrade.dilationPenalty.isBought
    ].join();
    // 重新整理後沒有紀錄：後期先推 EP，不急著回膨脹
    if (mark.powerKey === "" && isFarmingInDilation) mark.powerKey = powerKey;
    const isStronger = Currency.tachyonParticles.eq(0) || mark.powerKey !== powerKey ||
      (isFarmingInDilation ? isEPPushStalled() : player.records.thisReality.maxEP.gte(mark.maxEP.times("1e50")));
    const canRetryDilation = player.records.thisReality.maxEP.gte(STATE.dilationRetryEP);
    const laterDilationTree = isFarmingInDilation && isWaitingForR134() ? toPassiveTree(DILATION_TREE) : DILATION_TREE;
    const dilationTree = DilationUpgrade.ndMultDT.isBought ? laterDilationTree : FIRST_DILATION_TREE;
    if (canRetryDilation && isStronger && !isHoldingForR134()) {
      // 重進膨脹前先把已推高但未結算的 EP 落袋並買升級，避免 600 秒超時直接進膨脹導致 maxEP 停滯不前
      if (Player.canEternity && gainedEternityPoints().gt(player.records.thisReality.maxEP)) {
        eternity(false, true);
        buyEternityStuff();
      }
      STATE.dilationMark = { powerKey, maxEP: player.records.thisReality.maxEP, dt: Currency.dilatedTime.value };
      STATE.dilationWatch = { checkedAt: now, bestIP: 0 };
      ensureStudyTree(dilationTree);
      STATE.dilationPhase = "DILATE";
      STATE.dilationPhaseStart = now;
      startDilatedEternity(true);
      return;
    }

    if (!isFarmingInDilation && shouldFarmWhileWaiting()) {
      const bankText = Achievement(131).isUnlocked ? "" : `保留無限次數 ${safeFormat(getBankedInfinitiesAfterEternity())} / 2.00 B | `;
      const replicantiText = isHoldingForR134() ? `複製子 1e${Replicanti.amount.exponent} / 1e18000 | ` : "";
      const names = [isHoldingForR134() ? "r134" : "", Achievement(131).isUnlocked ? "" : "r131"].filter(Boolean).join("、");
      setPhase(`階段 10：等 DT，先刷 ${names}`, `${replicantiText}${bankText}DT ${safeFormat(Currency.dilatedTime.value)}`);
      startBankingInfinities();
      if (isHoldingForR134()) Autobuyer.replicantiGalaxy.isActive = isRaisingIPForHold();
      return;
    }

    setPhase(`階段 10：${player.realities > 0 ? "推 EP 準備現實" : "衝擊首次現實 EP"}`, `EP ${safeFormat(Currency.eternityPoints.value)} / 1e${getRealityEPExponent()} | DT ${safeFormat(Currency.dilatedTime.value)}`);
    ensureStudyTree(DILATED_PUSH_TREE, false, true);
    doSmartCrunchAndPush();

    // 不能固定每 25 秒永恆：IP 還沒推回原本高度就重來，EP 會永遠不動。攻略：每漲 1e20 倍就永恆；漲不到才看成長率
    // 第 2 次現實起 isEPPushStalled() 是 600 秒，必須早於 600 秒開始依成長率結算（120s 起算，約 200s 就能結算），否則永遠輪不到它就先被切回膨脹
    // 只有 RU24 / RU33 需在剛跨過 1e4000 EP 時立刻結算鎖定解鎖；RU54 目標是 5,000 RM（約 1e8940 EP），不可在 e4000 就一直重設永恆
    const pendingRU = getPendingCondition();
    const isUnlockingRU = Player.canEternity && (pendingRU === "RU24" || pendingRU === "RU33") &&
      Currency.eternityPoints.exponent < 4000 && gainedEternityPoints().exponent >= 4000;
    const rateEternityWait = player.realities > 0 ? 120 : 600;
    if (isUnlockingRU || (Player.canEternity && gainedEternityPoints().gte(player.records.thisReality.maxEP.times(1e20)))) {
      eternity(false, true);
    } else if (Time.thisEternityRealTime.totalSeconds > rateEternityWait) {
      eternityAtBestRate();
    }
  }

  // ========== Auto Achievement Solver (r11 ~ r143) ==========
  function getMissingPreRealityAchs() {
    if (typeof Achievements === "undefined" || !Achievements.preReality) return [];
    return Achievements.preReality.filter(a => !a.isUnlocked).map(a => a.id);
  }

  function setAchTask(name) {
    if (STATE.activeAchTask !== name) {
      STATE.activeAchTask = name;
      STATE.achTaskStartedAt = Date.now();
      if (name) logMsg(`🏆 補成就：${name}`);
    }
  }

  function trySolveInstantAchievements() {
    // r28: buy a single 1st AD when you have >= 1e150 of them
    if (!Achievement(28).isUnlocked && AntimatterDimension(1).amount.exponent >= 150) {
      if (buyOneDimension(1)) logMsg("🏆 已觸發成就 r28 (單買 1st AD)");
    }
    // r23: have exactly 99 8th ADs
    if (!Achievement(23).isUnlocked && !hasInfinity()) {
      const ad8 = AntimatterDimension(8).amount.toNumber();
      if (ad8 >= 90 && ad8 < 99 && AntimatterDimension(8).isAvailableForPurchase && AntimatterDimension(8).isAffordable) {
        buyOneDimension(8);
        return true;
      }
    }
    // r88: >= 1.8e308x single sacrifice
    if (!Achievement(88).isUnlocked && Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(Decimal.NUMBER_MAX_VALUE)) {
      sacrificeReset();
      logMsg("🏆 已觸發成就 r88 (單次獻祭 ≥ 1e308x)");
    }
    // r32: >= 600x sacrifice outside C8
    if (!Achievement(32).isUnlocked && !NormalChallenge(8).isRunning && Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(600)) {
      sacrificeReset();
      logMsg("🏆 已觸發成就 r32 (非 C8 獻祭 ≥ 600x)");
    }
    return false;
  }

  // 每個成就最多連續嘗試的秒數；時間到還沒拿到就先放棄，隔 10 倍時間再試，避免一直重來卡住主線
  const ACH_TRY_SECONDS = {
    r23: 120, r34: 600, r36: 600, r71: 300, r81: 120, r101: 300, r108: 900, r111: 1800, r116: 120, r122: 300, r124: 180, r125: 600, r126: 900, r128: 900, r131: 36000, r132: 1800, r133: 900, r138: 900, r143: 1800
  };

  function canTryAch(id) {
    const now = Date.now();
    if (now < (STATE.achCooldownUntil[id] || 0)) return false;
    if (!STATE.activeAchTask.startsWith(`${id} `)) return true;
    const limit = ACH_TRY_SECONDS[id];
    if (now - STATE.achTaskStartedAt <= limit * 1000) return true;
    STATE.achCooldownUntil[id] = now + limit * 10000;
    logMsg(`⏭ 成就 ${id} 試了 ${Math.round(limit / 60)} 分鐘還拿不到，先繼續主線`);
    setAchTask("");
    if (NormalChallenge.isRunning) NormalChallenge.current.exit();
    if (Autobuyer.galaxy.isUnlocked) Autobuyer.galaxy.limitGalaxies = false;
    configureAllAutobuyersActive(true, AUTOBUYER_MODE.BUY_10);
    return false;
  }

  function trySolveActiveAchievement() {
    // Safe helper: only run active detours when we won't stall core progression
    const ipExp = Currency.infinityPoints.exponent;
    const epExp = Currency.eternityPoints.exponent;
    const tt = totalTT();
    const now = Date.now();
    const hasID1 = InfinityDimension(1).isUnlocked;
    const inLongPush = !hasID1 && Currency.infinityPoints.gte(1e8) && Currency.antimatter.exponent >= 900;

    // r43: How the antitables have turned (8 > 7 > ... > 1 multiplier)
    // Verified 2-phase Broken-Infinity strategy: climb to 5+ Galaxies -> turn off AD1..8 & trigger DB5 (resets bought=0 & unlocks Sacrifice) -> single-step-per-tick bottom-up ladder + Sacrifice!
    if (!Achievement(43).isUnlocked && player.break && ipExp >= 7 && !inLongPush && !NormalChallenge.isRunning && !InfinityChallenge.isRunning && !EternityChallenge.isRunning && now >= (STATE.achCooldownUntil.r43 || 0)) {
      if (STATE.r43Phase === "") {
        setAchTask("r43 (反客為主：8>7>...>1 倍率)");
        if (Autobuyer.dimboost.isUnlocked) Autobuyer.dimboost.isActive = false;
        if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
        if (Autobuyer.sacrifice.isUnlocked) Autobuyer.sacrifice.isActive = false;
        if (Autobuyer.galaxy.isUnlocked) Autobuyer.galaxy.isActive = false;
        for (let i = 0; i < 8; i++) Autobuyer.antimatterDimension.zeroIndexed[i].isActive = true;
        if (Autobuyer.tickspeed.isUnlocked) Autobuyer.tickspeed.isActive = true;
        if (Player.canCrunch) {
          bigCrunchResetRequest(true);
        } else {
          NormalChallenge(12).start();
          NormalChallenge(12).exit();
        }
        STATE.r43Phase = "GET_GALS";
        return true;
      }
      if (STATE.r43Phase === "GET_GALS") {
        if (Autobuyer.dimboost.isUnlocked) Autobuyer.dimboost.isActive = false;
        if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
        if (Autobuyer.galaxy.isUnlocked) Autobuyer.galaxy.isActive = false;
        maxAll();
        if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied && (player.galaxies < 5 || DimBoost.purchasedBoosts >= 5)) {
          if (player.galaxies >= 5 && DimBoost.purchasedBoosts >= 5) {
            for (let i = 0; i < 8; i++) Autobuyer.antimatterDimension.zeroIndexed[i].isActive = false;
            requestGalaxyReset(false);
            STATE.r43Phase = "CLIMB";
          } else {
            requestGalaxyReset(false);
          }
        } else if (player.galaxies >= 5 && DimBoost.purchasedBoosts < 5 && DimBoost.canBeBought && DimBoost.requirement.isSatisfied) {
          for (let i = 0; i < 8; i++) Autobuyer.antimatterDimension.zeroIndexed[i].isActive = false;
          requestDimensionBoost(false);
          STATE.r43Phase = "CLIMB";
        }
      } else {
        for (let i = 0; i < 8; i++) Autobuyer.antimatterDimension.zeroIndexed[i].isActive = false;
        if (Autobuyer.dimboost.isUnlocked) Autobuyer.dimboost.isActive = false;
        if (Autobuyer.galaxy.isUnlocked) Autobuyer.galaxy.isActive = false;
        if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
        if (Autobuyer.sacrifice.isUnlocked) Autobuyer.sacrifice.isActive = false;
        if (AntimatterDimension(1).bought === 0) buyOneDimension(1);
        for (let t = 2; t <= 8; t++) {
          if (AntimatterDimension(t).bought === 0 && AntimatterDimension(t).isAvailableForPurchase && Currency.antimatter.gte(AntimatterDimension(t).cost)) {
            buyOneDimension(t);
          }
        }
        buyMaxTickSpeed();
        // Buy at most ONE set of 10 per tick on the lowest out-of-order tier so cached multipliers never overshoot
        let allBelow8Ordered = true;
        for (let t = 2; t <= 7; t++) {
          if (AntimatterDimension(t).multiplier.lte(AntimatterDimension(t - 1).multiplier)) {
            buyManyDimension(t);
            allBelow8Ordered = false;
            break;
          }
        }
        if (allBelow8Ordered && AntimatterDimension(8).multiplier.lte(AntimatterDimension(7).multiplier)) {
          if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) {
            sacrificeReset();
          } else {
            buyManyDimension(8);
          }
        }
      }
      if (now - STATE.achTaskStartedAt > 25000) {
        STATE.r43Phase = "";
        STATE.achCooldownUntil.r43 = now + 60000;
        configureAllAutobuyersActive(true, AUTOBUYER_MODE.BUY_10);
        setAchTask("");
      }
      return true;
    } else if (STATE.r43Phase !== "") {
      STATE.r43Phase = "";
      configureAllAutobuyersActive(true, AUTOBUYER_MODE.BUY_10);
      if (STATE.activeAchTask.startsWith("r43")) setAchTask("");
    }

    // r78: Blink of an eye (Infinity in under 250ms) — right after ID1 is unlocked per guide Ch.3.2!
    if (!Achievement(78).isUnlocked && player.break && hasID1 && !NormalChallenge.isRunning && !InfinityChallenge.isRunning && !EternityChallenge.isRunning && now >= (STATE.achCooldownUntil.r78 || 0)) {
      setAchTask("r78 (轉瞬之間：250ms 內無限)");
      configureAllAutobuyersActive(true, AUTOBUYER_MODE.BUY_10);
      if (Autobuyer.dimboost.isUnlocked) Autobuyer.dimboost.isActive = false;
      if (Autobuyer.galaxy.isUnlocked) Autobuyer.galaxy.isActive = false;
      if (Autobuyer.bigCrunch.isUnlocked) {
        Autobuyer.bigCrunch.mode = AUTO_CRUNCH_MODE.AMOUNT;
        Autobuyer.bigCrunch.amount = new Decimal(0);
        Autobuyer.bigCrunch.isActive = true;
      }
      maxAll();
      if (Player.canCrunch) bigCrunchResetRequest(true);
      if (now - STATE.achTaskStartedAt > 5000) {
        if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
        STATE.achCooldownUntil.r78 = now + 60000;
        setAchTask("");
      }
      return true;
    } else if (STATE.activeAchTask.startsWith("r78")) {
      if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
      setAchTask("");
    }

    // r34: Infinity with no 8th AD (C10 disables 8th AD)
    if (!Achievement(34).isUnlocked && player.break && ipExp >= 8 && NormalChallenge(10).isUnlocked && canTryAch("r34")) {
      setAchTask("r34 (無第 8 維無限)");
      if (!NormalChallenge(10).isRunning) {
        NormalChallenge(10).start();
        return true;
      }
      handleActiveNormalChallenge(false);
      return true;
    }

    // r36: Infinity with exactly 1 Antimatter Galaxy
    if (!Achievement(36).isUnlocked && player.break && ipExp >= 12 && !NormalChallenge.isRunning && !InfinityChallenge.isRunning && canTryAch("r36")) {
      setAchTask("r36 (僅 1 星系無限)");
      if (Autobuyer.galaxy.isUnlocked) {
        Autobuyer.galaxy.limitGalaxies = true;
        Autobuyer.galaxy.maxGalaxies = 1;
      }
      if (player.galaxies === 0 && Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(false);
      if (player.galaxies > 1 && Player.canCrunch) { bigCrunchResetRequest(true); return true; }
      maxAll();
      if (Player.canCrunch && player.galaxies === 1) {
        bigCrunchResetRequest(true);
        if (Autobuyer.galaxy.isUnlocked) Autobuyer.galaxy.limitGalaxies = false;
      }
      return true;
    }

    // r64: Normal Challenge infinity with 0 DimBoosts & 0 Galaxies (right after ID1 unlocked per guide Ch.3.2!)
    if (!Achievement(64).isUnlocked && player.break && (hasID1 || ipExp >= 15) && !InfinityChallenge.isRunning && !EternityChallenge.isRunning && now >= (STATE.achCooldownUntil.r64 || 0)) {
      setAchTask("r64 (挑戰中 0 提升 0 星系無限)");
      if (Autobuyer.dimboost.isUnlocked) Autobuyer.dimboost.isActive = false;
      if (Autobuyer.galaxy.isUnlocked) Autobuyer.galaxy.isActive = false;
      if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
      if (!NormalChallenge(3).isRunning) {
        NormalChallenge(3).start();
        return true;
      }
      maxAll();
      if (Player.canCrunch) bigCrunchResetRequest(true);
      if (now - STATE.achTaskStartedAt > 15000) {
        try { NormalChallenge(3).exit(); } catch (_) {}
        STATE.achCooldownUntil.r64 = now + 60000;
        setAchTask("");
      }
      return true;
    } else if (STATE.activeAchTask.startsWith("r64")) {
      setAchTask("");
    }

    // r71: ERROR 909 - C2 with only a single 1st AD, 0 boosts, 0 galaxies
    if (!Achievement(71).isUnlocked && player.break && ipExp >= 55 && !EternityChallenge.isRunning && canTryAch("r71")) {
      setAchTask("r71 (錯誤 909：C2 單買 1 個第 1 維)");
      if (!NormalChallenge(2).isRunning) {
        if (Autobuyer.dimboost.isUnlocked) Autobuyer.dimboost.isActive = false;
        if (Autobuyer.galaxy.isUnlocked) Autobuyer.galaxy.isActive = false;
        if (Autobuyer.tickspeed.isUnlocked) Autobuyer.tickspeed.isActive = false;
        if (Autobuyer.sacrifice.isUnlocked) Autobuyer.sacrifice.isActive = false;
        if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
        for (let i = 0; i < 8; i++) Autobuyer.antimatterDimension.zeroIndexed[i].isActive = false;
        NormalChallenge(2).start();
        return true;
      }
      if (AntimatterDimension(1).amount.eq(0)) buyOneDimension(1);
      if (Player.canCrunch) {
        bigCrunchResetRequest(true);
        configureAllAutobuyersActive(true, AUTOBUYER_MODE.BUY_10);
      }
      return true;
    }

    // r115: Start an Infinity Challenge inside an Eternity Challenge
    if (!Achievement(115).isUnlocked && EternityChallenge.isRunning && InfinityChallenge(1).isUnlocked) {
      setAchTask("r115 (EC 中進入 IC)");
      InfinityChallenge(1).start();
      return true;
    }

    // r114: Fail an Eternity Challenge (do once inside EC4)
    if (!Achievement(114).isUnlocked && EternityChallenge(4).isRunning && Player.canCrunch) {
      setAchTask("r114 (EC4 故意失敗)");
      STATE.ecWatch.key = "";
      bigCrunchReset(true, false);
      if (!EternityChallenge.isRunning) {
        hasFailedForR114 = true;
        closeChallengeFailedModal();
        logMsg("💡 故意失敗一次拿成就 r114，接著自動重進 EC4 正式打，約 45 分鐘");
      }
      return true;
    }

    // r111：連續 10 次大坍縮，每次的 IP 都至少是前一次的 1.8e308 倍。攻略排在 EC3×1 之後、EC4×1 之前：
    // 從新的一次永恆開始，第一次一能坍縮就坍縮，之後漲夠 1.8e308 倍才坍縮
    const canRestartForAch = EternityChallenge(3).completions > 0 && !player.dilation.active && !EternityChallenge.isRunning &&
      !isFarmingEC4Infinities();
    if (!Achievement(111).isUnlocked && canRestartForAch && canTryAch("r111")) {
      const isStarting = !STATE.activeAchTask.startsWith("r111 ");
      setAchTask("r111 (連續 10 次坍縮，每次 IP 都漲 1.8e308 倍)");
      if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
      if (Autobuyer.eternity.isUnlocked) Autobuyer.eternity.isActive = false; // EC12 會打開自動永恆
      if (isStarting) {
        eternity(!Player.canEternity, true);
        ensureStudyTree(getLateFarmTree(), false, true);
        return true;
      }
      const last = player.records.recentInfinities[0];
      const isFirst = last[0] === Number.MAX_VALUE;
      InfinityDimensions.buyMax();
      buyAndResetRepeatedly();
      if (Replicanti.galaxies.canBuyMore) buyReplicantiGalaxy();
      if (Player.canCrunch && (isFirst || gainedInfinityPoints().gte(last[2].times(Decimal.NUMBER_MAX_VALUE)))) bigCrunchResetRequest(true);
      return true;
    }

    // r116（只用 1 次無限就永恆）、r107（不到 10 次無限就永恆）：研究樹不點 32（無限次數會乘上維度提升次數），
    // 而且每次都在 5 秒內坍縮（r87 之後滿 5 秒會變 250 次）。第一次坍縮就夠永恆的話兩個一起拿，不夠就湊到 9 次以內先拿 r107
    if ((!Achievement(116).isUnlocked || !Achievement(107).isUnlocked) && canRestartForAch && canTryAch("r116")) {
      const isStarting = !STATE.activeAchTask.startsWith("r116 ");
      setAchTask("r116 (只用 1 次無限就永恆，順便拿 r107)");
      if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
      if (Autobuyer.eternity.isUnlocked) Autobuyer.eternity.isActive = false;
      const t = Time.thisInfinityRealTime.totalSeconds;
      const used = Currency.infinities.value.toNumber();
      if (!isStarting && Player.canEternity && used < 10) {
        eternity(false, true);
        return true;
      }
      if (isStarting || used >= 9 || t >= 5 || TimeStudy(32).isBought) {
        player.respec = true;
        eternity(!Player.canEternity, true);
        ensureStudyTree(R116_TREE);
        return true;
      }
      InfinityDimensions.buyMax();
      buyAndResetRepeatedly();
      if (Replicanti.galaxies.canBuyMore) buyReplicantiGalaxy();
      const isEnough = gainedInfinityPoints().gte(Player.eternityGoal);
      if (Player.canCrunch && (isEnough || t >= 4.5)) bigCrunchResetRequest(true);
      return true;
    }

    // r108：剛好 9 個複製子時永恆。永恆後複製子從 1 開始、升級歸零，所以先推到能永恆，再買速度與機率讓它快點長到 9 個；
    // 跳過 9 就重新永恆再來，一輪只要幾秒
    if (!Achievement(108).isUnlocked && canRestartForAch && canTryAch("r108")) {
      const isStarting = !STATE.activeAchTask.startsWith("r108 ");
      setAchTask("r108 (剛好 9 個複製子時永恆)");
      for (const ab of Autobuyer.replicantiUpgrade.zeroIndexed) ab.isActive = false;
      if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
      if (Autobuyer.eternity.isUnlocked) Autobuyer.eternity.isActive = false;
      if (isStarting) {
        eternity(!Player.canEternity, true);
        ensureStudyTree(getLateFarmTree(), false, true); // 沒有研究時 IP 推不到永恆，複製子先超過 9 就會一直重來
      }
      setGameTickTask("r108");
      nineReplicantiTick();
      return true;
    }

    // r101: Eternity without buying AD 1-7。排在 r111 後面：r111 讓維度提升和星系不再重置反物質，幾秒就拿得到
    if (!Achievement(101).isUnlocked && canRestartForAch && canTryAch("r101")) {
      setAchTask("r101 (不買第 1~7 維永恆)");
      // 重新永恆前就要關掉，不然新的一輪一開始就被自動購買搶先買了第 1~7 維，會一直重來
      for (let i = 0; i < 7; i++) Autobuyer.antimatterDimension.zeroIndexed[i].isActive = false;
      if (player.requirementChecks.eternity.onlyAD8) {
        Autobuyer.antimatterDimension.zeroIndexed[7].isActive = true;
        if (player.timestudy.studies.length === 0) ensureStudyTree(TD_PUSH_BASE, false, true);
        // 起始反物質只夠買 9 個第 8 維度，湊不滿 10 個一組，所以先單買；計數頻率等有第 8 維度再買，免得把反物質花光
        if (AntimatterDimension(8).bought < 10) for (let i = 0; i < 10 && buyOneDimension(8); i++);
        buyMaxDimension(8);
        if (AntimatterDimension(8).bought > 0) buyMaxTickSpeed();
        if (Player.canEternity) { eternity(false, true); setAchTask(""); return true; }
        // 一能坍縮就坍縮的話 IP 長不起來，永遠湊不到永恆；要漲夠多倍才坍縮
        InfinityDimensions.buyMax();
        if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
        crunchFastPush(1e10);
        return true;
      }
      if (Player.canEternity) eternity(false, true);
      else eternity(true, true);
      return true;
    }

    // r23 後備解法：若首次無限前漏掉「剛好 99 個第 8 維」，永恆後快速補拿以免卡首次現實
    if (!Achievement(23).isUnlocked && hasEternity() && !EternityChallenge.isRunning && !player.dilation.active && canTryAch("r23")) {
      setAchTask("r23 (第九維度是謊言：剛好 99 個第 8 維)");
      Autobuyer.antimatterDimension.zeroIndexed[7].isActive = false;
      if (Autobuyer.dimboost.isUnlocked) Autobuyer.dimboost.isActive = false;
      if (Autobuyer.galaxy.isUnlocked) Autobuyer.galaxy.isActive = false;
      if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
      if (Autobuyer.eternity.isUnlocked) Autobuyer.eternity.isActive = false;
      const ad8 = AntimatterDimension(8).amount;
      if (ad8.gt(99)) {
        if (Player.canCrunch) bigCrunchResetRequest(true);
        else eternity(true, true);
        return true;
      }
      for (let t = 1; t <= 7; t++) buyMaxDimension(t);
      buyMaxTickSpeed();
      for (let i = 0; i < 10 && AntimatterDimension(8).amount.lt(99) && buyOneDimension(8); i++);
      return true;
    }

    // r122: Eternity without buying AD 2-8（攻略在 3542 TT 才拿得到）
    if (!Achievement(122).isUnlocked && hasEternity() && tt >= 3500 && !EternityChallenge.isRunning && !player.dilation.active && canTryAch("r122")) {
      setAchTask("r122 (不買第 2~8 維永恆)");
      // 同 r101：重新永恆前就要關掉
      for (let i = 1; i < 8; i++) Autobuyer.antimatterDimension.zeroIndexed[i].isActive = false;
      if (player.requirementChecks.eternity.onlyAD1) {
        Autobuyer.antimatterDimension.zeroIndexed[0].isActive = true;
        if (player.timestudy.studies.length === 0) ensureStudyTree(TD_PUSH_BASE, false, true);
        buyMaxDimension(1);
        buyMaxTickSpeed();
        if (Player.canEternity) { eternity(false, true); setAchTask(""); return true; }
        InfinityDimensions.buyMax();
        crunchFastPush(1e10);
        return true;
      }
      if (Player.canEternity) eternity(false, true);
      else eternity(true, true);
      return true;
    }

    // r126: 180x more Replicanti Galaxies than Antimatter Galaxies (遊戲要求 player.galaxies > 0 且 RG >= 180 * player.galaxies)
    // 複製子星系上限靠 IP 買，永恆就歸零，所以不能重新永恆：等這一輪上限到 180，坍縮一次讓反物質星系歸零，
    // 接著單買剛好 1 顆反物質星系，再把複製子星系買到滿
    if (!Achievement(126).isUnlocked && hasEternity() && Replicanti.galaxies.max >= 180 && !EternityChallenge.isRunning && !player.dilation.active && canTryAch("r126")) {
      setAchTask("r126 (流行音樂：RG ≥ 180×星系)");
      if (Autobuyer.galaxy.isUnlocked) Autobuyer.galaxy.isActive = false;
      if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
      maxAll();
      if (player.galaxies > 1) {
        if (Player.canCrunch) bigCrunchResetRequest(true);
      } else {
        if (player.galaxies === 0 && Galaxy.canBeBought && Galaxy.requirement.isSatisfied) {
          requestGalaxyReset(false);
        }
        if (Replicanti.galaxies.canBuyMore) {
          buyReplicantiGalaxy();
        }
      }
      return true;
    }

    // r128: e22000 IP without Time Studies（攻略在 1e830 EP 才拿；1e495 EP 試 15 分鐘只到 e18000 IP）
    if (!Achievement(128).isUnlocked && hasEternity() && epExp >= 830 && !EternityChallenge.isRunning && !player.dilation.active && canTryAch("r128")) {
      setAchTask("r128 (無技能樹達 e22000 IP)");
      if (player.timestudy.studies.length > 0) {
        player.respec = true;
        eternity(true, true);
        return true;
      }
      doSmartCrunchAndPush();
      return true;
    }

    // r124: 長久的關係（單次無限內連續 60 秒 ID1 每秒產量 > 當前無限力量）
    // 關閉自動 ID／自動坍縮／自動永恆並重置無限力量，僅在產量接近無限力量時補買 1 個 ID1（每次 ×50 倍，可維持數百秒）
    if (!Achievement(124).isUnlocked && PlayerProgress.dilationUnlocked() && epExp >= 2000 && !EternityChallenge.isRunning && !player.dilation.active && canTryAch("r124")) {
      const isStarting = !STATE.activeAchTask.startsWith("r124 ");
      setAchTask("r124 (長久的關係：ID1 產速 > 無限力量維持 60 秒)");
      for (const ab of Autobuyer.infinityDimension.zeroIndexed) ab.isActive = false;
      if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
      if (Autobuyer.eternity.isUnlocked) Autobuyer.eternity.isActive = false;
      if (isStarting) {
        if (Player.canCrunch) bigCrunchResetRequest(true);
        else eternity(true, true);
        return true;
      }
      const id1 = InfinityDimension(1);
      if (id1.isUnlocked && (id1.bought === 0 || id1.productionPerSecond.lte(Currency.infinityPower.value.times(2)))) {
        id1.buySingle();
      }
      return true;
    }

    // r125: e90 IP with no Infinities and no AD1
    // 第 2 維度會產出第 1 維度，一產出就不算數；要進普通挑戰 C12（每個維度改產出低兩級的），只買 8、6、4、2，
    // 反物質才推得到 1.8e308。不能大坍縮，IP 靠研究 181 每秒入帳：解鎖膨脹前掛 40 分鐘只到 1e82，
    // 等買到膨脹升級 7（依 DT 加成 IP）再做，幾秒就到
    const isR125Running = STATE.activeAchTask.startsWith("r125 ");
    if (Achievement(125).isUnlocked && isR125Running && NormalChallenge(12).isRunning) {
      setAchTask("");
      eternity(true, true);
      return true;
    }
    if (!Achievement(125).isUnlocked && PlayerProgress.dilationUnlocked() && DilationUpgrade.ipMultDT.isBought &&
      !isHoldingForR134() && !player.dilation.active && !EternityChallenge.isRunning && canTryAch("r125")) {
      setAchTask("r125 (0 無限 0 第 1 維達 e90 IP)");
      if (!player.requirementChecks.eternity.noAD1 || Currency.infinities.gt(0) || !NormalChallenge(12).isRunning) {
        for (const ab of Autobuyer.antimatterDimension.zeroIndexed) ab.isActive = false;
        if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
        // 能永恆就正常永恆：強制重開不會把這輪的無限次數存進保留次數
        eternity(!Player.canEternity, true);
        ensureStudyTree(R125_TREE);
        NormalChallenge(12).start();
        return true;
      }
      for (const tier of [8, 6, 4, 2]) buyMaxDimension(tier);
      buyMaxTickSpeed();
      InfinityUpgrade.ipMult.buyMax();
      return true;
    }

    // r81：15 秒內完成 IC5。重刷 IC 時會順便拿到；IC 時間早就刷滿的存檔不會再重刷，要單獨補
    if (!Achievement(81).isUnlocked && hasEternity() && ipExp >= 600 && InfinityChallenge(5).isUnlocked &&
      !NormalChallenge.isRunning && !EternityChallenge.isRunning && !player.dilation.active && canTryAch("r81")) {
      setAchTask("r81 (15 秒內完成 IC5)");
      setGameTickTask("ic");
      if (InfinityChallenge.isRunning && InfinityChallenge.current.id === 5) handleActiveIC();
      else InfinityChallenge(5).start();
      return true;
    }

    // r131：20 億次保留無限。現實研究要前 13 行成就全拿到，少了它會永遠進不了首次現實
    if (!Achievement(131).isUnlocked && PlayerProgress.dilationUnlocked() && epExp >= 2650 && !EternityChallenge.isRunning && !player.dilation.active && canTryAch("r131")) {
      setAchTask("r131 (保留 20 億次無限)");
      configureEternityAutobuyers();
      if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
      buyEternityStuff();
      buyDilationStuff();
      ensureStudyTree(DILATED_PUSH_TREE);
      setGameTickTask("r131");
      return true;
    }

    // r132: 569 Antimatter Galaxies with 0 RG (post-Dilation)
    if (!Achievement(132).isUnlocked && PlayerProgress.dilationUnlocked() && epExp >= 2400 && !EternityChallenge.isRunning && !player.dilation.active && canTryAch("r132")) {
      setAchTask("r132 (0 RG 達 569 星系)");
      // 還原 r133 可能關掉的 ID／ipMult 自動購買器，並補回研究樹
      configureEternityAutobuyers();
      if (Autobuyer.replicantiGalaxy.isUnlocked) Autobuyer.replicantiGalaxy.isActive = false;
      ensureStudyTree(DILATED_PUSH_TREE);
      if (!player.requirementChecks.eternity.noRG) {
        eternity(true, true);
        return true;
      }
      doSmartCrunchAndPush();
      return true;
    }

    // r133: e200000 IP with no IDs and no ipMult (post-Dilation)
    if (!Achievement(133).isUnlocked && PlayerProgress.dilationUnlocked() && epExp >= 2300 && !EternityChallenge.isRunning && !player.dilation.active && canTryAch("r133")) {
      setAchTask("r133 (不買 ID 與 IP 倍率達 e200000 IP)");
      ensureStudyTree(DILATED_PUSH_TREE);
      const hasID = Array.from({ length: 8 }, (_, i) => InfinityDimension(i + 1).baseAmount).some(x => x > 0);
      if (hasID || player.IPMultPurchases > 0) {
        for (const ab of Autobuyer.infinityDimension.zeroIndexed) ab.isActive = false;
        if (Autobuyer.ipMult.isUnlocked) Autobuyer.ipMult.isActive = false;
        eternity(true, true);
        return true;
      }
      // 主動路的 TS131 會停用自動複製子星系，要自己買；少了它 IP 只到 e130000 左右
      if (Replicanti.galaxies.canBuyMore) buyReplicantiGalaxy();
      doSmartCrunchAndPush();
      return true;
    }

    // r138: e26000 IP without Time Studies while Dilated (post-Dilation)
    if (!Achievement(138).isUnlocked && PlayerProgress.dilationUnlocked() && epExp >= 3600 && !EternityChallenge.isRunning && canTryAch("r138")) {
      setAchTask("r138 (膨脹且無技能樹達 e26000 IP)");
      // r132、r133 會關掉複製子星系、無限維度與 IP 倍率的自動購買，這裡要全部打開
      configureEternityAutobuyers();
      buyEternityStuff();
      if (player.timestudy.studies.length > 0) {
        player.respec = true;
        eternity(true, true);
        return true;
      }
      if (!player.dilation.active) {
        startDilatedEternity(true);
        return true;
      }
      doSmartCrunchAndPush();
      return true;
    }

    // r143：排在推到 1e4297 EP 之後，首次現實前的最後一步（研究樹由 risingEternityTick 視需要逐個補點，避免第 2 輪過衝）
    if (!Achievement(143).isUnlocked && player.realities === 0 && TimeStudy.reality.isBought && hasEnoughEPForReality() &&
      !player.dilation.active && !EternityChallenge.isRunning && canTryAch("r143")) {
      setAchTask("r143 (連續 10 次永恆，每次 EP 都多 1.8e308 倍)");
      for (const ab of Autobuyers.all) if (ab.isUnlocked) ab.isActive = false;
      setGameTickTask("r143");
      risingEternityTick();
      return true;
    }

    setAchTask("");
    return false;
  }

  // ========== 第 2～30 次現實（攻略第十一章）：目標 RM、現實升級條件、技能樹、古文字、黑洞 ==========
  // 現實後各項進度歸零，但「解鎖過」的旗標不會；用旗標判斷會跳過首次無限、首次永恆前的專用打法，慢上好幾倍
  function hasInfinity() {
    return player.realities > 0 ? Currency.infinitiesTotal.gt(0) || Currency.eternities.gt(0) : PlayerProgress.infinityUnlocked();
  }

  function hasEternity() {
    return player.realities > 0 ? Currency.eternities.gt(0) : PlayerProgress.eternityUnlocked();
  }

  // 每次現實的目標 RM（索引是已完成的現實次數）；第 6～10 次各 145，之後看每分鐘 RM 決定
  const REALITY_TARGET_RM = [3, 6, 30, 55, 100, 145];
  function getTargetRM() {
    return REALITY_TARGET_RM[Math.min(player.realities, REALITY_TARGET_RM.length - 1)];
  }

  // 平均每分鐘 RM 開始下降時，到目標的七成就可以現實：第 4 次現實模擬最後 1e200 倍 EP 要再等 6 小時，只多 16 RM
  const getMinRM = isSlow => Math.floor(getTargetRM() * (isSlow ? 0.4 : 0.7));

  // RM = 1000^(EP 指數 / 4000 - 1)，10 RM 以下是另一條直線
  function getRealityEPForRM(rm) {
    const base = rm / new Decimal(MachineHandler.realityMachineMultiplier).toNumber();
    if (base < 10) return Math.max(4000, Math.ceil((base + 26) / 27 * 4000));
    return Math.ceil((Math.log10(base) / 3 + 1) * 4000);
  }

  const isRUReady = id => RealityUpgrade(id).isBought || RealityUpgrade(id).isAvailableForPurchase;
  const getOwnGlyphs = () => [...Glyphs.active, ...Glyphs.inventory].filter(g => g && g.type !== "companion" && g.type !== "cursed");
  const hasGlyphEffect = (g, type, num) => g.type === type && getGlyphEffectNums(g).includes(num);
  const isGlyphActive = (type, num) => Glyphs.activeWithoutCompanion.some(g => hasGlyphEffect(g, type, num));

  // 這次現實正在解的條件：解完以前，會破壞條件的動作先不做。編號是遊戲內部的，註解是攻略的 RU 編號
  function isKeepingRU(id) {
    if (player.realities === 0 || isRUReady(id)) return false;
    const checks = player.requirementChecks;
    const isFirstEternity = checks.reality.noEternities;
    switch (id) {
      case 6: // RU21：首次永恆前不買複製子星系。有 RU25（開局 100 次永恆）後再解才不花時間
        return isFirstEternity && RealityUpgrade(10).isBought && checks.eternity.noRG;
      case 8: // RU23：首次永恆前不拿自動成就，也等 RU25
        return isFirstEternity && RealityUpgrade(10).isBought && !player.reality.gainedAutoAchievements;
      case 10: // RU25：首次永恆推到 1e400 IP，攻略用兩個力量古文字
        return isFirstEternity && Glyphs.activeWithoutCompanion.filter(g => g.type === "power").length >= 2;
      case 12: // RU32：1e70 EP 前不打 EC1，有技能 EC1R 才不擋住研究 181
        return Perk.bypassEC1Lock.canBeApplied && EternityChallenge(1).completions === 0;
      case 13: // RU33：1e4000 EP 前不買第 5～8 時間維度。必須已買下 RU24（拿到第 4 個古文字槽）才推得動，若該輪卡死則本次先放棄
        return player.realities >= 5 && RealityUpgrade(9).isBought && STATE.ru33GiveUpAt !== player.realities &&
          [5, 6, 7, 8].every(tier => TimeDimension(tier).amount.eq(0));
      case 15: // RU35：1e10 EP 前不買 5 倍 EP，要有加 EP 的時間古文字
        return player.realities >= 5 && player.epmultUpgrades === 0 && isGlyphActive("time", 4);
      default:
        return false;
    }
  }

  function buyReplicantiGalaxy() {
    if (!isKeepingRU(6)) replicantiGalaxy(true);
  }

  function buyEPMult() {
    if (!isKeepingRU(15)) EternityUpgrade.epMult.buyMax(true);
  }

  // 攻略 11.1：有力量古文字與 RU12 後，EC1 打 1 次、EC4 打 3 次就夠；有 DILR 後不用 EC12，EC11 打 3 次。
  // 那是為了早點進膨脹。膨脹會自動產 TT 之後，回頭補打跳過的只要幾分鐘，獎勵卻很大：
  // 實測第 6 次現實停在 1e6144 EP，補完 EC11、EC12 馬上到 1e6629。EC4 要先刷很久的無限次數，不補
  const needsPreDilationECs = () => (
    (!PlayerProgress.dilationUnlocked() && STATE.dilrStuckAt > 0 && Date.now() - STATE.dilrStuckAt > 600000) ||
    (PlayerProgress.dilationUnlocked() && Currency.tachyonParticles.eq(0) && player.records.thisReality.maxEP.lt(STATE.dilationRetryEP))
  );

  function isECStepNeeded(step) {
    if (player.realities === 0) return true;
    if (step.ecId === 4) return step.comp <= 3;
    if (step.ecId === 1 && isKeepingRU(12)) return false;
    if (canCatchUpECs() || needsPreDilationECs()) return true;
    if (step.ecId === 1) return step.comp <= 1;
    if (!Perk.bypassECDilation.canBeApplied) return true;
    return step.ecId !== 12 && (step.ecId !== 11 || step.comp <= 3);
  }

  const canCatchUpECs = () => !player.dilation.active && DilationUpgrade.ttGenerator.isBought && totalTT() >= 1e5;

  // 有 DILR 時至少留 5,400 TT 給首次膨脹研究樹（5,000 + 5,400 = 10,400 TT），免得買完膨脹只剩 ~2,900 TT 過不了首次膨脹又卡死在 dilationRetryEP；
  // 若跳過 EC11×4/5 與 EC12 後 10 分鐘仍衝不到 10,400 TT，會由 needsPreDilationECs() 自動回頭補打 EC11/12 突破瓶頸
  const DILR_TT = 10400;
  function canUnlockDilationEarly() {
    if (totalTT() < 5000) {
      STATE.dilrWaitAt = 0;
      STATE.dilrStuckAt = 0;
    }
    if (!Perk.bypassECDilation.canBeApplied || totalTT() < DILR_TT) return false;
    if (STATE.dilrWaitAt === 0) STATE.dilrWaitAt = Date.now();
    return Date.now() - STATE.dilrWaitAt > 600000;
  }

  // 技能樹照攻略 11.5 的點法；前面的還不能點就先往後找，不讓技能點數閒著
  const PERK_PLAN = (
    "START EU1 EU2 DAU DILR EC5R PASS EC1R ECR ECB ACT TTS ACH1 ACH2 ACH3 ACH4 ACHNR TTF TTM TGR TP1 TP2 TP3 TP4 DU1 DU2 ATT ATD REAL " +
    "SAM ANR STP IDL EC2R EC3R SIP1 SIP2 SEP1 SEP2 SEP3 IDAS REPAS DAS DAB PEC1 PEC2 PEC3"
  ).split(" ");

  function buyPerksSmart() {
    while (Currency.perkPoints.value >= 1) {
      const perk = PERK_PLAN.map(label => Perks.all.find(p => p.label === label)).find(p => p && p.canBeBought) ||
        Perks.all.find(p => p.canBeBought);
      if (!perk) return;
      perk.purchase();
      if (!perk.isBought) return;
      logMsg(`🌳 點技能樹：${perk.label}`);
    }
  }

  // 攻略的代號（RU11～55）和遊戲內部編號（1～25）互換
  const getRUName = id => `RU${Math.ceil(id / 5)}${(id - 1) % 5 + 1}`;

  // 現實升級與黑洞的購買順序（攻略 11.1、11.4、11.6）：回傳下一個要買的，買不起就存著
  function getNextRealityPurchase() {
    const ru = (id, level = 1) => {
      const upgrade = RealityUpgrade(id);
      const isDone = id <= 5 ? upgrade.boughtAmount >= level : upgrade.isBought || !upgrade.isAvailableForPurchase;
      return isDone ? null : { name: getRUName(id), cost: new Decimal(upgrade.cost), buy: () => upgrade.purchase() };
    };
    const unlockHole = BlackHole(1).isUnlocked ? null
      : { name: "解鎖黑洞", cost: new Decimal(100), buy: () => BlackHoles.unlock() };
    const isRow2Done = [6, 7, 8, 10].every(id => RealityUpgrade(id).isBought);
    const planned = [
      ru(2), ru(4), ru(1), ru(3), ru(5), ru(10), ru(8), ru(9), ru(7), ru(6),
      isRow2Done ? unlockHole : null,
      ru(12), ru(15), ru(13), ru(11), ru(14)
    ].find(x => x);
    if (planned) return planned;
    if (!isRow2Done || !BlackHole(1).isUnlocked) return null;
    // 之後便宜的先買；第四行先於同價位的其他項目，黑洞與第一行照優先順序排
    const holes = [["intervalUpgrade", "冷卻"], ["durationUpgrade", "持續"], ["powerUpgrade", "倍率"]];
    // 第 28～30 次先買完攻略要求在第 30 次前買完的，黑洞排後面
    const holeWeight = player.realities >= 27 && player.realities <= 30 ? 30 : 1.5;
    const options = [];
    for (const id of [16, 17, 18, 19, 20, 21, 22, 23, 24, 25]) options.push([ru(id), 0.5]);
    for (const id of [2, 4, 1, 3, 5]) options.push([ru(id, Infinity), 1]);
    for (const id of Teresa.isUnlocked ? [1, 2] : [1]) {
      const hole = BlackHole(id);
      for (const [key, label] of holes) {
        if (hole.isPermanent && key !== "powerUpgrade") continue;
        const upgrade = hole[key];
        options.push([{ name: `黑洞${id === 2 ? " 2 " : ""}${label}`, cost: new Decimal(upgrade.cost), buy: () => upgrade.purchase() }, holeWeight]);
      }
    }
    return options.filter(x => x[0]).sort((x, y) => x[0].cost.times(x[1]).compare(y[0].cost.times(y[1])))[0][0];
  }

  function buyRealityPurchases() {
    for (let i = 0; i < 50; i++) {
      const next = getNextRealityPurchase();
      if (!next || Currency.realityMachines.lt(next.cost)) return;
      const before = Currency.realityMachines.value;
      next.buy();
      if (Currency.realityMachines.value.gte(before)) return;
      logMsg(`✨ 購買${next.name}（${safeFormat(next.cost)} RM）`);
    }
  }

  // 攻略 11.2 的早期配置：T 一定要（加 EP），D、R 為主，P 其次；數值看等級與稀有度
  const EARLY_GLYPH_WEIGHTS = {
    time: { 1: 2, 2: 1, 3: 5, 4: 10 },
    dilation: { 1: 4, 2: 3, 3: 8, 4: 3 },
    replication: { 1: 2, 2: 3, 3: 7, 4: 3 },
    power: { 1: 1, 2: 2, 3: 5, 4: 2 },
    infinity: { 1: 1, 2: 1, 3: 3, 4: 1 }
  };
  const EARLY_GLYPH_REPEAT = { time: 0.4, dilation: 0.85, replication: 0.7, power: 0.7, infinity: 0.3 };

  function getEarlyGlyphScore(g, repeat = 0) {
    const weights = EARLY_GLYPH_WEIGHTS[g.type];
    if (!weights) return 0;
    const base = getGlyphEffectNums(g).reduce((sum, num) => sum + weights[num], 0);
    return base * Math.sqrt(g.level) * g.strength * EARLY_GLYPH_REPEAT[g.type] ** repeat;
  }

  // 攻略 13.2：1e9 RM 之後刷 RM 用的整組是 PPIIR → RRIIP 這幾種：無限至少 2 個、複製至少 1 個，其餘是力量、無限或複製。
  // 分數是「裝了這個詞條，一次現實的 RM 變成幾倍」取 ln，用 1e14 RM 的存檔、300 級強度 2.5 逐個詞條模擬量出來的。
  // 量不到差別的不計分；複製 4 號（古文字等級）不影響 RM
  const RM_GLYPH_VALUES = {
    power: { 2: 0.06, 3: 1.7 },
    infinity: { 1: 0.49, 3: 1.24, 4: 0.02 },
    replication: { 1: 1.21, 2: 0.32, 3: 0.37 },
    time: { 1: 0.09, 3: 1.16, 4: 0.02 },
    dilation: { 1: 0.2, 3: 1, 4: 0.05 }
  };
  function getRMGlyphScore(g) {
    const values = RM_GLYPH_VALUES[g.type];
    if (!values) return 0;
    const scaled = Math.sqrt(g.level / 300) * g.strength / 2.5;
    // 維度指數（P3、I3、T3）有固定的底，等級只占 0.2 次方，低等級的也很有用
    const exponent = (1 + g.level ** 0.2 * g.strength ** 0.4) / 5.5;
    return getGlyphEffectNums(g).reduce((sum, num) => sum + (values[num] || 0) * (num === 3 && ["power", "infinity", "time"].includes(g.type) ? exponent : scaled), 0);
  }

  // 先裝一定要的種類，其餘依分數補、每種有上限；湊不齊時用剩下分數最高的補，什麼種類都算
  function pickByScore(pool, required, limits, score) {
    const sorted = [...pool].sort((x, y) => score(y) - score(x));
    const set = [];
    for (const [type, count] of Object.entries(required)) set.push(...sorted.filter(g => g.type === type).slice(0, count));
    const left = { ...limits };
    for (const g of sorted) {
      if (set.length >= Glyphs.activeSlotCount) break;
      if (set.includes(g) || !left[g.type]) continue;
      left[g.type]--;
      set.push(g);
    }
    return [...set, ...sorted.filter(g => !set.includes(g))].slice(0, Glyphs.activeSlotCount);
  }
  const pickRMGlyphs = pool => pickByScore(pool, { infinity: 2, replication: 1 }, { power: 2, infinity: 1, replication: 1 }, getRMGlyphScore);

  // 攻略 13.2：刷古文字等級用 RRRDD／RRRRD（R234、D123）。分數是同樣量出來的「新古文字等級變成幾倍」取 ln，
  // 複製 4 號一個就讓等級從 157 變 271
  const LEVEL_GLYPH_VALUES = {
    replication: { 1: 0.03, 2: 0.06, 3: 0.06, 4: 0.55 },
    dilation: { 1: 0.01, 3: 0.18 },
    time: { 2: 0.06, 3: 0.02 },
    power: { 3: 0.03 },
    infinity: { 3: 0.02 }
  };
  const getLevelGlyphScore = g => getGlyphEffectNums(g).reduce((sum, num) => sum + ((LEVEL_GLYPH_VALUES[g.type] || {})[num] || 0), 0) *
    Math.sqrt(g.level / 300) * g.strength;
  const pickLevelGlyphs = pool => [...pool].sort((x, y) => getLevelGlyphScore(y) - getLevelGlyphScore(x)).slice(0, Glyphs.activeSlotCount);

  // 刷 RM 的整組只會給很低等級的新古文字，一直用會換不到更好的。整組平均還不到 450 級（攻略的目標）時先刷等級，
  // 刷到平均接近刷等級拿得到的等級就換回刷 RM，之後每 10 次現實再試一次看等級有沒有提高。
  // 快到 1e14 RM 時，特蕾莎的現實要的複製還不夠也繼續刷；一輪最多 12 次，免得運氣不好一直沒 RM
  const TARGET_GLYPH_LEVEL = 450;
  const MAX_LEVEL_REALITIES = 12;
  function isLevelReality(pool) {
    const isForTeresa = !Teresa.runCompleted && player.reality.maxRM.gte(1e13) && !isTeresaSetReady(pool);
    const set = pickRMGlyphs(pool);
    const average = set.reduce((sum, g) => sum + g.level, 0) / set.length;
    // 特蕾莎完成前目標約 450 級；完成後到解鎖鹿頸長（1e24 RM）期間不可在 450 級封頂，
    // 每 10 次現實試一次刷等級，若可刷等級比現有刷 RM 組平均高 15% 以上就持續升級（單輪最多 6 次）
    if (!Teresa.runCompleted && average >= TARGET_GLYPH_LEVEL && !isForTeresa) return false;
    const maxCount = Teresa.runCompleted ? 6 : MAX_LEVEL_REALITIES;
    const { level, at, count } = STATE.levelFarm;
    if (player.realities >= at + 10) return true;
    return player.realities === at && count < maxCount && (average < level * 0.85 || isForTeresa);
  }

  // 攻略 13.2：特蕾莎的現實裝時間 1 個、複製 3 個，再加 1 個最強的。裡面複製最重要：模擬整組差不多強時，
  // 有 2 個強的複製約 15 分鐘就完成，只有 1 個要 4 小時以上；第 3 個複製太弱時改裝力量、無限反而快
  const TERESA_REPLICATION_BONUS = 1.5;
  const getTeresaGlyphScore = g => getRMGlyphScore(g) * (g.type === "replication" ? TERESA_REPLICATION_BONUS : 1);
  const pickTeresaGlyphs = pool => pickByScore(pool, { time: 1, replication: 2 }, { replication: 1, power: 2, infinity: 1 }, getTeresaGlyphScore);

  // 攻略說要 450 級左右；模擬平均 300 級以上、複製加起來有 3 分（大約兩個 400 級帶 1 號詞條的）才打得快
  const TERESA_MIN_AVERAGE_LEVEL = 300;
  const TERESA_MIN_REPLICATION_SCORE = 3;
  function isTeresaSetReady(pool) {
    const set = pickTeresaGlyphs(pool);
    return set.reduce((sum, g) => sum + g.level, 0) >= TERESA_MIN_AVERAGE_LEVEL * Glyphs.activeSlotCount &&
      set.filter(g => g.type === "replication").reduce((sum, g) => sum + getRMGlyphScore(g), 0) >= TERESA_MIN_REPLICATION_SCORE;
  }

  // 從擁有的古文字挑一組：每次挑加上去分數最高的
  function pickGlyphSet(pool, count) {
    const left = [...pool];
    const set = [];
    while (set.length < count && left.length > 0) {
      const score = g => getEarlyGlyphScore(g, set.filter(x => x.type === g.type).length);
      left.sort((x, y) => score(y) - score(x));
      set.push(left.shift());
    }
    return set;
  }

  const getSetScore = set => set.reduce((sum, g, i) => sum + getEarlyGlyphScore(g, set.slice(0, i).filter(x => x.type === g.type).length), 0);

  // RU24：只裝 1 個 3 級以上的古文字推到 1e4000 EP。攻略用加 EP 的時間或力量；模擬只裝膨脹要多花半天，
  // 所以第 8 次現實前沒有這兩種就先不解，照常裝滿
  function getSingleGlyph(pool) {
    const rank = g => (hasGlyphEffect(g, "time", 4) ? 1000 : (g.type === "power" ? 500 : 0)) + getEarlyGlyphScore(g);
    const isGood = g => hasGlyphEffect(g, "time", 4) || g.type === "power" || player.realities >= 7;
    return pool.filter(g => g.level >= 3 && isGood(g)).sort((x, y) => rank(y) - rank(x))[0];
  }

  const isSolvingRU24 = () => player.realities >= 4 && !isRUReady(9) && getSingleGlyph(getOwnGlyphs()) !== undefined;
  // RU54（0 古文字達 5,000 RM，約 1e8940 EP）：買齊第 4 行現實升級（RU41~45，含第二個黑洞）、五種獻祭各達 5e4 後才空槽推。
  // 模擬第 49 次現實：獻祭是 0 時兩小時只到 1e4500 EP，各 5e4 時一個多小時就到 1e8800 EP
  const SACRIFICE_TYPES = ["power", "infinity", "time", "replication", "dilation"];
  const RU54_MIN_SACRIFICE = 5e4;
  const RU54_MAX_SECONDS = 3 * 3600;
  const RU54_RETRY_REALITIES = 10;
  const hasRU54Sacrifice = () => SACRIFICE_TYPES.every(type => player.reality.glyphs.sac[type] >= RU54_MIN_SACRIFICE);
  const shouldSolveRU54 = () => !isRUReady(24) && player.realities >= STATE.ru54RetryAt &&
    [16, 17, 18, 19, 20].every(id => RealityUpgrade(id).isBought) && hasRU54Sacrifice();
  const isSolvingRU54 = () => shouldSolveRU54() && Glyphs.activeWithoutCompanion.length === 0;

  // 空槽推太久還不到 5,000 RM 就先放棄：直接現實，下一次裝回古文字照常跑，多做幾次現實變強後再試，不會停在同一次現實。
  // 不留在原地接著推：前面空推的時間會算進平均每分鐘 RM，模擬要再多等 2 小時以上才會現實，重來一次只要 20 分鐘左右
  function giveUpRU54IfSlow() {
    if (!isSolvingRU54() || Time.thisRealityRealTime.totalSeconds < RU54_MAX_SECONDS) return;
    const gained = MachineHandler.gainedRealityMachines;
    if (gained.gte(5000)) return;
    STATE.ru54RetryAt = player.realities + RU54_RETRY_REALITIES;
    logMsg(`⏭ RU54 空槽推了 ${RU54_MAX_SECONDS / 3600} 小時只有 ${safeFormat(gained)} RM，先照常現實，第 ${STATE.ru54RetryAt} 次再試`);
  }
  const hasGivenUpRU54 = () => STATE.ru54RetryAt === player.realities + RU54_RETRY_REALITIES;

  // 第四行 RU41～43 要在現實當下裝著 4 個符合條件的古文字
  const ROW4_GLYPH_CHECKS = {
    16: g => g.strength >= 1.5,
    17: g => getGlyphEffectNums(g).length >= 2,
    18: g => g.level >= 10
  };

  // 攻略 13.2：1e16 RM 時用 5 個帶 P1（AD 乘數 >1e19000x）的 P 古文字 + 暫停黑洞 + Ninja RealFast 解 r154
  function isR154PowerGlyph(g) {
    if (!g || g.type !== "power" || !hasGlyphEffect(g, "power", 1)) return false;
    if (typeof GlyphEffects !== "undefined" && GlyphEffects.powermult && typeof GlyphEffects.powermult.effect === "function") {
      try { return GlyphEffects.powermult.effect(g.level, g.strength).gte("1e19000"); } catch (_) {}
    }
    return g.level * g.strength >= 520;
  }
  function getR154PowerScore(g) {
    if (!g || g.type !== "power") return 0;
    const nums = getGlyphEffectNums(g);
    const fx = (nums.includes(1) ? 10 : 0) + (nums.includes(3) ? 5 : 0) + (nums.includes(2) ? 2 : 0) + (nums.includes(4) ? 2 : 0);
    return fx * Math.sqrt(Math.max(1, g.level) / 300) * (g.strength || 1);
  }
  const pickR154Glyphs = pool => pool.filter(isR154PowerGlyph).sort((x, y) => getR154PowerScore(y) - getR154PowerScore(x)).slice(0, Glyphs.activeSlotCount);
  const isR154SetReady = pool => pool.filter(isR154PowerGlyph).length >= Glyphs.activeSlotCount;
  const isSolvingR154 = () => STATE.r154Attempting && !Achievement(154).isUnlocked && !isInCelestialReality();

  function getPlannedGlyphs() {
    const pool = getOwnGlyphs();
    const slots = Glyphs.activeSlotCount;
    if (isSolvingR154()) return pickR154Glyphs(pool);
    if (Teresa.isRunning) return pickTeresaGlyphs(pool);
    if (isAfter1e9RM()) return isLevelReality(pool) ? pickLevelGlyphs(pool) : pickRMGlyphs(pool);
    if (shouldSolveRU54()) return [];
    if (isSolvingRU24()) return [getSingleGlyph(pool)];
    if (!isRUReady(10)) {
      const powers = pool.filter(g => g.type === "power").sort((x, y) => getEarlyGlyphScore(y) - getEarlyGlyphScore(x));
      if (powers.length >= 2) return [...powers.slice(0, 2), ...pickGlyphSet(pool.filter(g => !powers.slice(0, 2).includes(g)), slots - 2)];
    }
    if (slots >= 4) {
      const checks = Object.keys(ROW4_GLYPH_CHECKS).map(Number).filter(id => !isRUReady(id));
      for (; checks.length > 0; checks.pop()) {
        const fit = pool.filter(g => checks.every(id => ROW4_GLYPH_CHECKS[id](g)));
        if (fit.length >= 4) return pickGlyphSet(fit, 4);
      }
    }
    // RU31（1e12 次保留無限）、RU34（1e7 次永恆）各要一個專用的詞條
    const needs = [[11, "infinity", 4], [14, "time", 2]].filter(([id]) => BlackHole(1).isUnlocked && !isRUReady(id));
    const special = needs.map(([, type, num]) => pool.filter(g => hasGlyphEffect(g, type, num)).sort((x, y) => getEarlyGlyphScore(y) - getEarlyGlyphScore(x))[0]).filter(g => g);
    const picked = [...new Set(special)];
    return [...picked, ...pickGlyphSet(pool.filter(g => !picked.includes(g)), slots - picked.length)];
  }

  // 獻祭拿不回來，這些都留著：下一次要裝的整組（含 RU54 解完後的第 5 格）、每種最好的 2 個、每種詞條最好的 1 個、
  // RU41～43 還沒解時符合條件的 4 個。裝備中、保護列、自訂外觀與特殊種類在 sacrificeSpareGlyphs 就先排除
  function getKeptGlyphs() {
    const pool = getOwnGlyphs();
    const byScore = (x, y) => getEarlyGlyphScore(y) - getEarlyGlyphScore(x);
    const kept = new Set([...getPlannedGlyphs(), ...pickGlyphSet(pool, 5)]);
    // 1e9 RM 後刷 RM 和刷等級會輪流裝，兩組都要留；刷 RM 的每種再多留到 2 個，之後換配置才有得選
    if (isAfter1e9RM()) {
      [...pickRMGlyphs(pool), ...pickLevelGlyphs(pool)].forEach(g => kept.add(g));
      for (const type of ["power", "infinity", "replication"]) {
        pool.filter(g => g.type === type).sort((x, y) => getRMGlyphScore(y) - getRMGlyphScore(x)).slice(0, 2).forEach(g => kept.add(g));
      }
    }
    // 1e14 RM 起提前留 5 個帶 P1 的力量古文字，1e16 RM 解 r154 不會被獻祭掉
    if (!Achievement(154).isUnlocked && player.reality.maxRM.gte(1e14)) {
      pool.filter(g => g.type === "power" && hasGlyphEffect(g, "power", 1))
        .sort((x, y) => getR154PowerScore(y) - getR154PowerScore(x))
        .slice(0, 5)
        .forEach(g => kept.add(g));
    }
    // 1e20 RM 起預留鹿頸長所需古文字：DRRRR（速刷PP）、TRIPD（刷RS）、高稀有度 P13×5（第1層）、I24（第2~3層）
    if (player.reality.maxRM.gte(1e20) && (typeof EffarigUnlock === "undefined" || !EffarigUnlock.reality.isUnlocked)) {
      const byRarity = (x, y) => (y.strength || 1) - (x.strength || 1) || (y.level || 1) - (x.level || 1);
      pool.filter(g => g.type === "dilation" && hasGlyphEffect(g, "dilation", 2)).sort(byRarity).slice(0, 2).forEach(g => kept.add(g));
      pool.filter(g => g.type === "replication" && hasGlyphEffect(g, "replication", 1) && hasGlyphEffect(g, "replication", 3)).sort(byRarity).slice(0, 4).forEach(g => kept.add(g));
      pool.filter(g => g.type === "replication" && hasGlyphEffect(g, "replication", 1) && (g.level || 0) >= 1500).sort(byRarity).slice(0, 2).forEach(g => kept.add(g));
      pool.filter(g => g.type === "power" && hasGlyphEffect(g, "power", 1) && hasGlyphEffect(g, "power", 3)).sort(byRarity).slice(0, 5).forEach(g => kept.add(g));
      pool.filter(g => g.type === "power" && hasGlyphEffect(g, "power", 1) && hasGlyphEffect(g, "power", 3) && (g.level || 0) >= 1500).sort(byRarity).slice(0, 2).forEach(g => kept.add(g));
      pool.filter(g => g.type === "infinity" && hasGlyphEffect(g, "infinity", 2) && hasGlyphEffect(g, "infinity", 4)).sort(byRarity).slice(0, 2).forEach(g => kept.add(g));
      pool.filter(g => g.type === "infinity" && hasGlyphEffect(g, "infinity", 2) && hasGlyphEffect(g, "infinity", 4) && (g.level || 0) >= 1500).sort(byRarity).slice(0, 2).forEach(g => kept.add(g));
      for (const type of SACRIFICE_TYPES) {
        const mostFx = pool.filter(g => g.type === type).sort((x, y) => getGlyphEffectNums(y).length - getGlyphEffectNums(x).length || byRarity(x, y))[0];
        if (mostFx) kept.add(mostFx);
      }
    }
    const needSacForRU54 = GlyphSacrificeHandler.canSacrifice && !isRUReady(24) && !Teresa.isUnlocked;
    const maxSac = GlyphSacrificeHandler.canSacrifice ? Math.max(...SACRIFICE_TYPES.map(t => player.reality.glyphs.sac[t] || 0)) : 0;
    for (const type of SACRIFICE_TYPES) {
      const sameType = pool.filter(g => g.type === type).sort(byScore);
      const isLaggingSac = Teresa.runCompleted && maxSac >= 1e9 && (player.reality.glyphs.sac[type] || 0) < maxSac * 1e-4;
      if ((needSacForRU54 && player.reality.glyphs.sac[type] < RU54_MIN_SACRIFICE) || isLaggingSac) {
        // 正在湊 RU54 獻祭（五種各 5e4）或特蕾莎後某類獻祭嚴重落後（例如膨脹停在 1e5 而其他已 1e19）：
        // 除了已在裝備／最佳配置清單的古文字與未解 RU31/RU34 所需的 I4/T2，不額外囤積該類多餘古文字
        if (type === "infinity" && !isRUReady(11)) {
          const i4 = sameType.find(g => hasGlyphEffect(g, "infinity", 4));
          if (i4) kept.add(i4);
        }
        if (type === "time" && !isRUReady(14)) {
          const t2 = sameType.find(g => hasGlyphEffect(g, "time", 2));
          if (t2) kept.add(t2);
        }
        continue;
      }
      sameType.slice(0, 2).forEach(g => kept.add(g));
      for (const num of [1, 2, 3, 4]) {
        const best = sameType.filter(g => getGlyphEffectNums(g).includes(num)).sort((x, y) => y.level * y.strength - x.level * x.strength)[0];
        if (best) kept.add(best);
      }
    }
    const checks = Object.keys(ROW4_GLYPH_CHECKS).map(Number).filter(id => !isRUReady(id));
    for (const ids of [checks, ...checks.map(id => [id])]) {
      if (ids.length > 0) pickGlyphSet(pool.filter(g => ids.every(id => ROW4_GLYPH_CHECKS[id](g))), 4).forEach(g => kept.add(g));
    }
    return kept;
  }

  // 買了 RU44 後馬上獻祭用不到的古文字，不等倉庫滿：攻略第 30 次現實後要五種各 4e3～5e4，RU54 才推得動。
  // 解鎖特蕾莎後先停，等第一次特蕾莎的現實完成、獻祭倍率大漲後再繼續（攻略 13.2）。
  // 只在解鎖鹿頸長前做，那之前沒有鹿頸長、現實古文字，也還沒有煉金
  function sacrificeSpareGlyphs() {
    if (!GlyphSacrificeHandler.canSacrifice || GlyphSelection.active || (Teresa.isUnlocked && !Teresa.runCompleted)) return;
    const candidates = Glyphs.inventory.filter(g => g && g.idx >= Glyphs.protectedSlots && SACRIFICE_TYPES.includes(g.type) &&
      g.color === undefined && g.symbol === undefined && g.cosmetic === undefined);
    if (candidates.length === 0) return;
    const kept = getKeptGlyphs();
    const spare = candidates.filter(g => !kept.has(g));
    if (spare.length === 0) return;
    const names = spare.map(g => `${getGlyphCode(g)}（${g.level} 級）`);
    for (const glyph of spare) GlyphSacrificeHandler.sacrificeGlyph(glyph, true);
    const sac = player.reality.glyphs.sac;
    logMsg(`🔥 獻祭 ${spare.length} 個多餘古文字：${names.slice(0, 5).join("、")}${names.length > 5 ? "…" : ""}，五種最少的累積 ${safeFormat(new Decimal(Math.min(...SACRIFICE_TYPES.map(t => sac[t]))))}`);
  }

  // 空的欄位才裝；要換掉已經裝的得重來這次現實，所以都等下次現實開始時一起換
  function equipPlannedGlyphs() {
    if (shouldSolveRU54()) return;
    if (Glyphs.activeWithoutCompanion.length >= Glyphs.activeSlotCount) return;
    if (GlyphSelection.active) return;
    const planned = getPlannedGlyphs();
    // 推 RU24 時先只裝一個；買到 RU24 後計畫會變成裝滿
    if (isSolvingRU24() && Glyphs.activeWithoutCompanion.length > 0) return;
    for (const glyph of planned) {
      if (Glyphs.active.includes(glyph) || !Glyphs.inventory.includes(glyph)) continue;
      const slot = [...Array(Glyphs.activeSlotCount).keys()].find(i => !Glyphs.active[i]);
      if (slot === undefined) return;
      const code = getGlyphCode(glyph);
      Glyphs.equip(glyph, slot);
      if (Glyphs.active[slot] === glyph) logMsg(`🔮 裝備 ${code}（${glyph.level} 級）`);
    }
  }

  const SACRIFICE_CHOICE_WEIGHT = 0.6;

  // 現實時 4 選 1：先補下一次要解條件的古文字，其餘挑能讓整組最強的
  function chooseRealityGlyph() {
    const choices = GlyphSelection.upcomingGlyphs;
    const own = getOwnGlyphs();
    const count = Math.max(4, Glyphs.activeSlotCount);
    const isRU25Next = !isRUReady(10) && own.filter(g => g.type === "power").length < 2;
    const isRU24Next = !isRUReady(9) && player.realities >= 3 && !own.some(g => g.level >= 3 && (hasGlyphEffect(g, "time", 4) || g.type === "power"));
    const needR154Power = !Achievement(154).isUnlocked && player.reality.maxRM.gte(1e15) && !isR154SetReady(own);
    const maxSac = GlyphSacrificeHandler.canSacrifice ? Math.max(...SACRIFICE_TYPES.map(t => player.reality.glyphs.sac[t] || 0)) : 0;
    // 獻祭還不到 RU54 要的量時，優先選缺最多的種類拿來獻祭（避免無限獻祭長期為 0 卡住 RU54）
    const sacrificeNeed = g => {
      if (!GlyphSacrificeHandler.canSacrifice || !SACRIFICE_TYPES.includes(g.type)) return 0;
      const missing = Math.max(0, RU54_MIN_SACRIFICE - player.reality.glyphs.sac[g.type]);
      if (missing <= 0) return 0;
      const deficitRatio = missing / RU54_MIN_SACRIFICE;
      const gainRatio = Math.min(GlyphSacrificeHandler.glyphSacrificeGain(g), missing) / RU54_MIN_SACRIFICE;
      return deficitRatio * 0.7 + gainRatio * 0.3;
    };
    const value = g => {
      if (isAfter1e9RM()) {
        const getSetValue = (pick, score) => pick([...own, g]).reduce((sum, x) => sum + score(x), 0);
        const r154Bonus = needR154Power && isR154PowerGlyph(g) ? 1e5 + getR154PowerScore(g) : 0;
        const sacCatchup = Teresa.runCompleted && GlyphSacrificeHandler.canSacrifice && SACRIFICE_TYPES.includes(g.type) &&
          maxSac >= 1e9 && (player.reality.glyphs.sac[g.type] || 0) < maxSac * 1e-4 ? 5e4 : 0;
        return r154Bonus + sacCatchup + getSetValue(pickRMGlyphs, getRMGlyphScore) + 0.3 * getSetValue(pickLevelGlyphs, getLevelGlyphScore) +
          (Teresa.runCompleted ? 0 : getSetValue(pickTeresaGlyphs, getTeresaGlyphScore)) + getRMGlyphScore(g) * 0.01 + getEarlyGlyphScore(g) * 1e-6;
      }
      let score = getSetScore(pickGlyphSet([...own, g], count)) * (1 + SACRIFICE_CHOICE_WEIGHT * sacrificeNeed(g));
      if (isRU25Next && g.type === "power") score += 1e6;
      if (isRU24Next && g.level >= 3) score += hasGlyphEffect(g, "time", 4) ? 1e6 : (g.type === "power" ? 5e5 : 0);
      if (!isRUReady(11) && player.realities >= 5 && hasGlyphEffect(g, "infinity", 4) && !own.some(x => hasGlyphEffect(x, "infinity", 4))) score += 1e5;
      if (!isRUReady(14) && player.realities >= 5 && hasGlyphEffect(g, "time", 2) && !own.some(x => hasGlyphEffect(x, "time", 2))) score += 1e5;
      return score + getEarlyGlyphScore(g) * 1e-3;
    };
    const best = choices.map((g, index) => ({ g, index, score: value(g) })).sort((x, y) => y.score - x.score)[0];
    return { index: best.index, label: `${getGlyphCode(best.g)}（${best.g.level} 級）` };
  }

  const isAfter1e9RM = () => Teresa.isUnlocked && player.reality.maxRM.gte(1e9);

  // 攻略 11.6：黑洞冷卻完、啟動前 5 秒自動暫停，留到膨脹後期刷 DT 再放。
  // 後期指已有 r137（膨脹中 DT 加倍）和自動產 TT；在膨脹裡放掉，效果最大
  function manageBlackHole() {
    const hole = BlackHole(1);
    if (!hole.isUnlocked) return;
    // 解 r154（遊戲時間 5 秒內現實）時全程暫停黑洞，避免黑洞加速讓遊戲時間瞬間超過 5 秒
    if (isSolvingR154()) {
      if (!BlackHoles.arePaused) BlackHoles.togglePause();
      player.blackHoleAutoPauseMode = BLACK_HOLE_PAUSE_MODE.PAUSE_BEFORE_BH1;
      return;
    }
    // 解 RU53（遊戲時間 15 分鐘內現實）時先暫停黑洞，避免黑洞加速讓遊戲時間瞬間超過 15 分鐘
    if (!isRUReady(23) && RealityUpgrade(19).isBought && !isSolvingRU54() && Time.thisReality.totalMinutes < 15) {
      if (!BlackHoles.arePaused) BlackHoles.togglePause();
      player.blackHoleAutoPauseMode = BLACK_HOLE_PAUSE_MODE.PAUSE_BEFORE_BH1;
      return;
    }
    // 攻略 13.2：約 1e9 RM 後啟動占比夠高，不再暫停，讓它一直循環。模擬每次現實從 14 分鐘縮到 11 分鐘
    if (isAfter1e9RM()) {
      if (BlackHoles.arePaused) BlackHoles.togglePause();
      player.blackHoleAutoPauseMode = BLACK_HOLE_PAUSE_MODE.NO_PAUSE;
      return;
    }
    const isLate = player.dilation.active && Achievement(137).isUnlocked && DilationUpgrade.ttGenerator.isBought;
    if (isLate && BlackHoles.arePaused) {
      BlackHoles.togglePause();
      logMsg("🕳 膨脹後期，釋放黑洞");
    }
    // 剛放開到真的啟動前還有幾秒，這時若照樣自動暫停會放不出來
    const isReleasing = isLate || hole.isActive;
    player.blackHoleAutoPauseMode = isReleasing ? BLACK_HOLE_PAUSE_MODE.NO_PAUSE : BLACK_HOLE_PAUSE_MODE.PAUSE_BEFORE_BH1;
  }

  // 還沒解完、這次現實就解得了的條件
  function getPendingCondition() {
    if (isSolvingRU54() && MachineHandler.gainedRealityMachines.lt(5000)) return "RU54";
    if (isSolvingRU24() && player.requirementChecks.reality.maxGlyphs <= 1) return "RU24";
    if (isKeepingRU(13)) return "RU33";
    return getFarmingCondition();
  }

  // RU31（1e12 次保留無限）、RU34（1e7 次永恆）只看次數，RM 夠了再刷；估計超過 3 小時就留給下次現實，
  // 等古文字和第一行現實升級更強再解
  const RU_FARM_SECONDS = 10800;
  function getBankedRate() {
    return (TimeStudy(191).isBought ? 0.05 : 0) + (Achievement(131).isUnlocked ? 0.05 : 0);
  }

  function getFarmingCondition() {
    if (player.realities < 5 || !RealityUpgrade(9).isBought || !isRealityAvailable()) return "";
    if (MachineHandler.gainedRealityMachines.lt(getMinRM())) return "";
    // 刷永恆時每秒約 10 次
    const eternitySeconds = new Decimal(1e7).minus(Currency.eternities.value).dividedBy(gainedEternities().times(10));
    if (!isRUReady(14) && eternitySeconds.lt(RU_FARM_SECONDS)) return "RU34";
    // 每 5 秒坍縮一次，那時約有 3 萬次維度提升、600 個星系，滿 5 秒再乘 250
    const infinities = new Decimal(getAdjustedGlyphEffect("infinityinfmult")).times(RealityUpgrade(5).effectOrDefault(1))
      .times(RealityUpgrade(7).isBought ? 20 : 1).times(Achievement(131).isUnlocked ? 2 : 1).times(250 * 3e4);
    const bankSeconds = new Decimal(1e12).minus(Currency.infinitiesBanked.value).dividedBy(infinities.times(0.1)).times(5);
    if (!isRUReady(11) && bankSeconds.lt(RU_FARM_SECONDS)) return "RU31";
    return "";
  }

  // 回傳 true 表示正在刷，這個 tick 不做別的
  function farmForRealityUpgrade() {
    const target = getFarmingCondition();
    if (target === "" || EternityChallenge.isRunning) return false;
    if (player.dilation.active) {
      eternity(!Player.canEternity, true);
      return true;
    }
    configureEternityAutobuyers();
    if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
    if (target === "RU34") {
      farmEternities(1e7);
      return true;
    }
    buyEternityStuff();
    buyDilationStuff();
    ensureStudyTree(DILATED_PUSH_TREE);
    setPhase("刷保留無限次數（解鎖 RU31）", `${safeFormat(getBankedInfinitiesAfterEternity())} / ${safeFormat(new Decimal(1e12))}`);
    setGameTickTask("bank");
    return true;
  }

  // 每分鐘 RM：這次現實從頭算起的平均。過了最高點就該現實，不用等推不動
  function isPastBestRM() {
    const gained = MachineHandler.gainedRealityMachines.toNumber();
    const seconds = Time.thisRealityRealTime.totalSeconds;
    const best = STATE.realityRate;
    if (seconds < best.at) STATE.realityRate = { rate: 0, at: 0 };
    const rate = gained / Math.max(seconds, 1);
    if (rate > STATE.realityRate.rate) STATE.realityRate = { rate, at: seconds };
    // 前十次漲得平緩，一到頂就現實最省時間（上限多等 30 分鐘，避免超長存檔重載後又乾等數小時）
    if (player.realities < 10) return seconds > STATE.realityRate.at + Math.min(STATE.realityRate.at * 0.03 + 60, 1800);
    // 之後 EP 是一段一段跳著漲的（膨脹和推 EP 輪流），剛停一下不代表到頂：要再過 10 分鐘、平均少一成五才算
    return seconds > STATE.realityRate.at + 600 && rate < STATE.realityRate.rate * 0.85;
  }

  function isReadyForNextReality() {
    if (Teresa.isRunning) return isTeresaRunDone();
    if (!isRealityAvailable() || GlyphSelection.active) return false;
    if (isSolvingR154() && Time.thisReality.totalSeconds <= 5) return true;
    if (getPendingCondition() !== "") return false;
    const gained = MachineHandler.gainedRealityMachines;
    // 正在解 RU54（空槽達 5,000 RM）或 RU53（15 分鐘遊戲時間內現實）：達標立即現實鎖定解鎖
    if (isSolvingRU54() && gained.gte(5000)) return true;
    if (hasGivenUpRU54()) return true;
    if (!isRUReady(23) && RealityUpgrade(19).isBought && !isSolvingRU54() && Time.thisReality.totalMinutes < 15) return true;
    const isPastBest = isPastBestRM();
    if (player.realities < 5 && gained.gte(getTargetRM())) return true;
    // 平均每分鐘 RM 比最好的時候少很多，代表這次推不上去，不硬等到目標的七成
    const seconds = Time.thisRealityRealTime.totalSeconds;
    const rate = gained.toNumber() / Math.max(seconds, 1);
    // 追蹤 1e4000 EP 之後的 EP 推高速度：存下一個膨脹升級（如 1e23 DT）常需 4～6 小時，
    // 所以連續 12 小時仍漲不到 e30 EP 才算真正到頂，避免在存 DT 期間提前以極低 RM 結算
    const epExp = player.records.thisReality.maxEP.clampMin(1).log10();
    const epWatch = STATE.realityEPWatch;
    if (seconds < epWatch.at || epWatch.at === 0 || epExp >= epWatch.epExp + 30) {
      STATE.realityEPWatch = { at: seconds, epExp };
    }
    const isEPFlatlined = seconds - STATE.realityEPWatch.at >= 43200; // 12 小時漲不到 e30 EP
    // 前 10 次現實若古文字運氣極差（例如第 3 次僅 5～8 RM 到頂、遠低於 getMinRM(true)=12），
    // 在 EP 確實停滯滿 12 小時（或 RM 速率跌破峰值 40% 且過 8 小時）時直接結算，避免永久死鎖
    const isEarlyStalled = player.realities > 0 && player.realities < 10 && isPastBest && gained.gte(1) && (
      (isEPFlatlined && seconds > STATE.realityRate.at + 43200) ||
      (seconds > STATE.realityRate.at + 28800 && rate < STATE.realityRate.rate * 0.4)
    );
    if (isEarlyStalled) return true;
    return isPastBest && gained.gte(getMinRM(rate < STATE.realityRate.rate * (player.realities < 10 ? 0.93 : 0.7)));
  }

  function performReality() {
    const gained = MachineHandler.gainedRealityMachines;
    // 第一次現實固定給力量與同伴古文字，沒得選
    const { index, label } = player.realities > 0 ? chooseRealityGlyph() : { index: 0, label: "力量古文字" };
    player.reality.respec = true; // 下一次現實重新配古文字
    const before = player.realities;
    const wasTeresa = Teresa.isRunning;
    const wasR154 = isSolvingR154();
    // 更新腳本或剛過 1e9 RM 的那一次裝的還不是刷等級的整組，不能算
    const wasLevel = !wasTeresa && !wasR154 && isAfter1e9RM() && isLevelReality(getOwnGlyphs()) && pickLevelGlyphs(getOwnGlyphs()).every(g => Glyphs.active.includes(g));
    const level = gainedGlyphLevel().actualLevel;
    processManualReality(false, index);
    if (player.realities === before) return;
    logMsg(`🌌 完成第 ${player.realities} 次現實：+${safeFormat(gained)} RM，選了 ${label}`);
    if (wasLevel) STATE.levelFarm = { level, at: player.realities, count: STATE.levelFarm.at === before ? STATE.levelFarm.count + 1 : 1 };
    if (wasTeresa) {
      closeChallengeFailedModal(); // 完成訊息已寫進紀錄，不留視窗擋畫面
      logMsg(`🔮 完成特蕾莎的現實：古文字獻祭 ${safeFormat(new Decimal(Teresa.runRewardMultiplier))} 倍`);
    }
    if (wasR154) {
      STATE.r154Attempting = false;
      if (BlackHoles.arePaused) BlackHoles.togglePause();
      player.blackHoleAutoPauseMode = BLACK_HOLE_PAUSE_MODE.NO_PAUSE;
      if (Achievement(154).isUnlocked) {
        logMsg("🏆 完成成就 r154（I am speed，遊戲時間 5 秒內現實）！");
      } else {
        STATE.r154RetryAt = player.realities + R154_RETRY_REALITIES;
        logMsg(`⏭ r154 本次現實未達成 5 秒內條件，將於第 ${STATE.r154RetryAt} 次現實後重試`);
      }
    }
    if (enterTeresaReality()) return;
    startR154Attempt();
  }

  // 解 RU23 期間關掉遊戲的自動補成就，解完就打開；使用者自己關的不動
  function manageAutoAchievements() {
    if (isKeepingRU(8)) {
      if (player.reality.autoAchieve) {
        player.reality.autoAchieve = false;
        STATE.isAutoAchieveHeld = true;
      }
    } else if (STATE.isAutoAchieveHeld) {
      player.reality.autoAchieve = true;
      STATE.isAutoAchieveHeld = false;
    }
  }

  // ---------- 自動機（攻略十二章 ①②）：腳本補上自動機自己不會做的事，並負責按現實 ----------
  // 解鎖後自動匯入缺的腳本與常數；同名的不動，使用者改過的內容照用。每組關鍵字只試匯入一次
  const triedAutomatorImports = new Set();
  function findOrImportAutomatorScript(names) {
    const found = findAutomatorScriptByKeywords(names);
    const key = names.join("|");
    if (found || triedAutomatorImports.has(key)) return found;
    triedAutomatorImports.add(key);
    importNinjaAutomatorBundle();
    return findAutomatorScriptByKeywords(names);
  }
  function getEarlyAutomatorScript() {
    // 攻略 12.2 ②：解鎖古文字獻祭（RU44）後換第二份；13.2：約 1e9 RM 後換第三份；1e16 RM 解 r154 用 Ninja RealFast
    if (isSolvingR154()) return findOrImportAutomatorScript(["realfast", "real fast"]);
    const sacNames = RealityUpgrade(19).isBought ? ["glyphsac", "glyph sac"] : ["preecr", "pre ecr"];
    const mainNames = isAfter1e9RM() ? ["e9toe60", "e9 to e60"] : sacNames;
    const names = Teresa.isRunning ? ["cel1"] : mainNames;
    return findOrImportAutomatorScript(names);
  }

  // 攻略的 PreECR 主樹用研究 226，GlyphSac 用 225；兩份腳本共用同一個常數，換腳本時跟著換。改過別的就不動
  function syncMainTreeConstant() {
    const { constants } = player.reality.automator;
    const packed = NINJA_AUTOMATOR_BUNDLE.constants.TREE_MAIN;
    const variants = [packed, packed.replace(",225", ",226")];
    const wanted = variants[RealityUpgrade(19).isBought ? 0 : 1];
    if (!variants.includes(constants.TREE_MAIN) || constants.TREE_MAIN === wanted) return;
    AutomatorBackend.modifyConstant("TREE_MAIN", wanted);
  }

  // 自動機只管研究、坍縮、永恆和進出挑戰；還沒有對應技能或自動購買器的東西由腳本買
  function buyForAutomator() {
    player.auto.autobuyersOn = true;
    configureAllAutobuyersActive(true, AUTOBUYER_MODE.BUY_10);
    for (const ab of [Autobuyer.sacrifice, Autobuyer.dimboost, Autobuyer.galaxy, Autobuyer.ipMult, Autobuyer.epMult, Autobuyer.timeTheorem]) {
      if (ab.isUnlocked) ab.isActive = true;
    }
    if (Autobuyer.dimboost.isUnlocked) Object.assign(Autobuyer.dimboost, { limitDimBoosts: false, limitUntilGalaxies: false });
    if (Autobuyer.galaxy.isUnlocked) Autobuyer.galaxy.limitGalaxies = false;
    if (Autobuyer.replicantiGalaxy.isUnlocked) Autobuyer.replicantiGalaxy.isActive = !isKeepingRU(6);
    for (const group of [Autobuyer.replicantiUpgrade, Autobuyer.infinityDimension, Autobuyer.timeDimension, Autobuyer.dilationUpgrade]) {
      for (const ab of group.zeroIndexed) if (ab.isUnlocked) ab.isActive = true;
    }
    buyEternityStuff();
    if (PlayerProgress.dilationUnlocked()) {
      buyDilationStuff();
      if (TimeStudy.reality.canBeBought) TimeStudy.reality.purchase();
    }
  }

  // 前段（TT、永恆挑戰、第一次膨脹）由腳本推，之後交給自動機。自動機每一步都有固定的等待，模擬第 21 次現實：
  // 全交給自動機 2 小時才 590 TT，腳本自己推 35 分鐘就解鎖膨脹；膨脹之後兩邊差不多快。
  // 要等第一次膨脹拿到 TP 才交：PreECR 看到 TP 是 0 會等總 TT 到 12,858，但解鎖膨脹已經花掉 5,000，會等不到
  function runEarlyAutomator() {
    STATE.coopScriptName = "";
    if (!STATE.automatorCoop || !Player.automatorUnlocked) return false;
    const isSkipped = player.realities < STATE.automatorSkipUntil && player.realities >= STATE.automatorSkipUntil - 2;
    // 特蕾莎的現實與 r154（Ninja RealFast）皆從頭就交給自動機
    const isTooEarly = !Teresa.isRunning && !isSolvingR154() && (Currency.tachyonParticles.eq(0) || isSkipped);
    if (isTooEarly || (!AutomatorBackend.isRunning && !isSolvingR154() && (EternityChallenge.isRunning || player.dilation.active))) {
      if (AutomatorBackend.isRunning) AutomatorBackend.stop();
      return false;
    }
    const target = getEarlyAutomatorScript();
    if (!target) return false;
    syncMainTreeConstant();
    buyForAutomator();
    player.reality.automator.state.repeat = false;
    player.reality.automator.state.forceRestart = true; // 每次現實從頭跑
    const isWrongScript = AutomatorBackend.state.topLevelScript !== target.id;
    if ((isWrongScript || !AutomatorBackend.isRunning) && Date.now() - STATE.lastCoopSwitchAt > (isSolvingR154() ? 500 : 3000)) {
      STATE.lastCoopSwitchAt = Date.now();
      AutomatorBackend.start(target.id, AUTOMATOR_MODE.RUN, true);
      logMsg(`🤝 自動機開始執行：${target.name}`);
    }
    // 自動機的等待條件是固定的，實力不夠時會一直等下去：20 分鐘內 EP 漲不到 1e50 倍、也沒多打過永恆挑戰，
    // 這次和下一次現實就由腳本推，之後再讓自動機試。實測第 12 次現實停在 1e1364 EP 等單次 1e2000 EP
    const ep = player.records.thisReality.maxEP.clampMin(1).log10();
    const ecs = EternityChallenges.all.reduce((sum, ec) => sum + ec.completions, 0);
    const watch = STATE.automatorWatch;
    if (watch.at === 0 || ep < watch.ep || ep - watch.ep >= 50 || ecs !== watch.ecs) STATE.automatorWatch = { ep, ecs, at: Date.now() };
    if (Date.now() - STATE.automatorWatch.at > 1200000 && !Teresa.isRunning && !isSolvingR154()) {
      STATE.automatorSkipUntil = player.realities + 2;
      STATE.automatorWatch = { ep: 0, ecs: 0, at: 0 };
      AutomatorBackend.stop();
      if (EternityChallenge.isRunning) EternityChallenge.current.exit(false);
      logMsg("🤝 自動機 20 分鐘沒有進展，這次和下一次現實由腳本推");
      return true;
    }
    STATE.coopScriptName = target.name;
    if (isSolvingR154()) {
      setPhase("⚡ 挑戰成就 r154（5 秒內現實）", `${target.name}｜遊戲時間 ${Time.thisReality.totalSeconds.toFixed(2)}s / 5s｜EP ${safeFormat(Currency.eternityPoints.value)}`);
    } else {
      setPhase("🤝 自動機執行中", `${target.name}｜EP ${safeFormat(player.records.thisReality.maxEP)}｜可拿 ${safeFormat(MachineHandler.gainedRealityMachines)} RM`);
    }
    return true;
  }

  // ========== Post-Reality Module (v2.0: Reality -> Cel-1~7 -> End) ==========
  function buyRealityAndImaginaryUpgrades() {
    const rmSpendRatio = (typeof TeresaUnlocks !== "undefined" && TeresaUnlocks.effarig && TeresaUnlocks.effarig.isUnlocked) ? 0.5 : 0.2;
    if (typeof RealityUpgrades !== "undefined") {
      for (const ru of RealityUpgrades.all) {
        if (!ru) continue;
        if (ru.isRebuyable) {
          if (ru.canBeBought && Currency.realityMachines.value.times(rmSpendRatio).gte(ru.cost)) {
            ru.purchase();
          }
        } else if (!ru.isBought && ru.canBeBought) {
          ru.purchase();
          logMsg(`✨ 購買現實升級：RU${ru.id}`);
        }
      }
    }
    if (typeof ImaginaryUpgrades !== "undefined") {
      for (const iu of ImaginaryUpgrades.all) {
        if (!iu) continue;
        if (iu.isRebuyable) {
          if (iu.canBeBought && Currency.imaginaryMachines.value * 0.25 >= iu.cost) {
            iu.purchase();
          }
        } else if (!iu.isBought && iu.canBeBought) {
          iu.purchase();
          logMsg(`💫 購買虛幻升級：iU${iu.id}`);
        }
      }
    }
  }

  function maintainBlackHoles() {
    if (typeof BlackHoles === "undefined" || (typeof Pelle !== "undefined" && Pelle.isDoomed)) return;
    const bhSpendRatio = (typeof TeresaUnlocks !== "undefined" && TeresaUnlocks.effarig && TeresaUnlocks.effarig.isUnlocked) ? 0.5 : 0.15;
    if (!BlackHole(1).isUnlocked && Currency.realityMachines.gte(100)) {
      try { BlackHoles.unlock(); logMsg("🕳 已解鎖黑洞！"); } catch (_) {}
    }
    for (let i = 1; i <= 2; i++) {
      const bh = BlackHole(i);
      if (!bh || !bh.isUnlocked) continue;
      if (!bh.isPermanent && bh.intervalUpgrade.isAffordable && Currency.realityMachines.value.times(bhSpendRatio).gte(bh.intervalUpgrade.cost)) {
        bh.intervalUpgrade.purchase();
      }
      if (!bh.isPermanent && bh.durationUpgrade.isAffordable && Currency.realityMachines.value.times(bhSpendRatio).gte(bh.durationUpgrade.cost)) {
        bh.durationUpgrade.purchase();
      }
      if (bh.powerUpgrade.isAffordable && Currency.realityMachines.value.times(bhSpendRatio).gte(bh.powerUpgrade.cost)) {
        bh.powerUpgrade.purchase();
      }
    }
  }

  function scoreGlyphBasic(g) {
    if (!g) return -1;
    const fxCount = getGlyphEffectNums(g).length || 1;
    const lvl = g.level || 1;
    const str = g.strength || 1;
    const typeBonus = ({ power: 1.3, time: 1.25, replication: 1.25, dilation: 1.2, infinity: 1.15, effarig: 1.4, reality: 1.5, companion: 1.0 })[g.type] || 1;
    return lvl * str * (1 + fxCount * 0.25) * typeBonus;
  }

  function maintainGlyphs(skipFilterSync = false) {
    if (typeof Glyphs === "undefined" || (typeof Pelle !== "undefined" && Pelle.isDoomed)) return;
    const now = Date.now();
    if (now - STATE.lastGlyphEquipAt < 1500) return;
    STATE.lastGlyphEquipAt = now;

    // v2.6: keep AutoGlyphProcessor filter synced to current preset & missing glyphs
    if (!skipFilterSync) {
      const gate = syncAutoGlyphFilter(STATE.activeLoadout);
      if (gate) {
        STATE.waitingForGlyphs = !gate.allMatched;
      }
    }

    // Auto-equip empty slots with highest scoring inventory glyphs
    // Protect special slot-limited challenges: Cel-6 Tier 9 (iU55: <= 1 non-companion), V1 Glyph Knight, and iU53 (cursed-only)
    const maxSlots = Glyphs.activeSlotCount || 3;
    const isCel6Tier9 = typeof Laitela !== "undefined" && Laitela.isRunning && Laitela.maxAllowedDimension === 0;
    const isV1GlyphKnight = typeof V !== "undefined" && V.isRunning && detectNextVAchievementPreset() === "glyphKnight";
    const isDoingIU53 = !isIUUnlocked(23) && (Glyphs.active || []).some(g => g && g.type === "cursed");
    let allowedSlots = maxSlots;
    if (isCel6Tier9) allowedSlots = 1;
    else if (isV1GlyphKnight && typeof VRunUnlock !== "undefined") {
      allowedSlots = Math.max(0, 5 - (VRunUnlock(0) ? VRunUnlock(0).completions : 0));
    } else if (isDoingIU53) {
      allowedSlots = 0;
    }

    for (let slot = 0; slot < maxSlots; slot++) {
      if (Glyphs.active[slot]) continue;
      if (((Glyphs.active || []).filter(g => g && g.type !== "companion").length >= allowedSlots)) break;
      const candidates = (Glyphs.inventory || []).filter(g => g && g.type !== "cursed" && (!isCel6Tier9 || g.type === "dilation"));
      if (!candidates.length) break;
      candidates.sort((a, b) => scoreGlyphForPreset(b, STATE.activeLoadout) - scoreGlyphForPreset(a, STATE.activeLoadout));
      try { Glyphs.equip(candidates[0], slot); } catch (_) {}
    }

    // 維持至少 activeSlotCount + 1 格空倉庫，確保 5 槽 respec 卸除與新現實古文字永遠有空間不會殘留卡死
    ensureGlyphInventorySpace(Math.max(2, maxSlots + 1));
  }

  function ensureGlyphInventorySpace(minFree = 6) {
    if (typeof Glyphs === "undefined" || typeof GameCache === "undefined" || !GameCache.glyphInventorySpace) return;
    if (GameCache.glyphInventorySpace.value >= minFree) return;
    if (typeof Glyphs.autoClean === "function") {
      try { Glyphs.autoClean(minFree, true); } catch (_) {}
    }
    if (GameCache.glyphInventorySpace.value >= minFree) return;
    const kept = (typeof getKeptGlyphs === "function") ? getKeptGlyphs() : new Set();
    for (let guard = 0; guard < 15 && GameCache.glyphInventorySpace.value < minFree; guard++) {
      const unprotected = (Glyphs.inventory || []).filter(g => g && g.type !== "companion" && g.type !== "cursed" && g.idx >= (Glyphs.protectedSlots || 0));
      if (!unprotected.length) break;
      unprotected.sort((a, b) => (kept.has(a) ? 1 : 0) - (kept.has(b) ? 1 : 0) || scoreGlyphBasic(a) - scoreGlyphBasic(b));
      const target = unprotected[0];
      try {
        if (typeof AutoGlyphProcessor !== "undefined" && typeof AutoGlyphProcessor.getRidOfGlyph === "function") {
          AutoGlyphProcessor.getRidOfGlyph(target);
        } else if (typeof GlyphSacrificeHandler !== "undefined") {
          GlyphSacrificeHandler.sacrificeGlyph(target, true);
        } else {
          break;
        }
      } catch (_) {
        break;
      }
    }
  }

  // ========== v2.8: Full Cel-5 (Ra) Automation (Guide Ch.17) ==========
  const RA_CHARGE_INSIDE = [
    "totalTimeMult", "thisInfinityTimeMult", "unspentIPMult",
    "dim18mult", "dim27mult", "dim36mult", "dim45mult",
    "buy10Mult", "dimboostMult", "galaxyBoost", "resetBoost", "ipGen"
  ];
  const RA_CHARGE_OUTSIDE = [
    "resetBoost", "totalTimeMult", "thisInfinityTimeMult", "unspentIPMult",
    "dim18mult", "dim27mult", "dim36mult", "dim45mult",
    "dimboostMult", "galaxyBoost", "buy10Mult", "ipGen"
  ];

  function getTargetRaPet() {
    if (typeof Ra === "undefined" || !Ra.pets) return null;
    const cap = Ra.levelCap || 25;
    const ter = Ra.pets.teresa, eff = Ra.pets.effarig, ens = Ra.pets.enslaved, vp = Ra.pets.v;
    // Guide Ch.17.2 exact milestone order:
    // T8 -> E8 -> T10 -> N8 -> V6 -> E10 -> N10 -> E15 -> E20 -> E25 -> lowest < 25
    const checks = [
      [ter, 8], [eff, 8], [ter, 10], [ens, 8], [vp, 6],
      [eff, 10], [ens, 10], [eff, 15], [eff, 20], [eff, 25]
    ];
    for (const [pet, targetLv] of checks) {
      if (pet && pet.isUnlocked && pet.level < Math.min(targetLv, cap)) return pet;
    }
    const unlocked = (Ra.pets.all || []).filter(p => p && p.isUnlocked && p.level < cap);
    if (!unlocked.length) return null;
    unlocked.sort((a, b) => a.level - b.level);
    return unlocked[0];
  }

  function maintainRa() {
    if (typeof Ra === "undefined" || !Ra.isUnlocked) return;
    const cap = Ra.levelCap || 25;

    // 1. Guide Ch.17.1 exact memory priority: Level Up > Chunk Upgrade (+50%) > Memory Upgrade (+30%)
    if (Ra.pets && Array.isArray(Ra.pets.all)) {
      for (const pet of Ra.pets.all) {
        if (!pet || !pet.isUnlocked) continue;
        if (pet.level < cap && pet.memories >= pet.requiredMemories) {
          pet.levelUp();
          logMsg(`☀ 太陽神寵物升級：${pet.id} Lv.${pet.level}`);
        }
        if (pet.canBuyChunkUpgrade && !pet.chunkUpgradeCapped) {
          pet.purchaseChunkUpgrade();
        }
        if (pet.canBuyMemoryUpgrade && !pet.memoryUpgradeCapped) {
          pet.purchaseMemoryUpgrade();
        }
      }
    }

    // 2. Auto-select Remembrance for the current milestone pet (unlocked at total pet level >= 20)
    if (Ra.remembrance && Ra.remembrance.isUnlocked) {
      const targetPet = getTargetRaPet();
      const wantName = targetPet ? targetPet.name : "";
      if (Ra.petWithRemembrance !== wantName) {
        Ra.petWithRemembrance = wantName;
        logMsg(wantName ? `☀ 切換太陽神懷念目標：${wantName}` : "☀ 四天神全滿 25 級，已關閉懷念");
      }
    }

    // 3. Auto-charge Infinity Upgrades per Guide Ch.17.1 (inside vs outside Cel-5)
    if (Ra.totalCharges > 0 && typeof InfinityUpgrade !== "undefined") {
      const order = Ra.isRunning ? RA_CHARGE_INSIDE : RA_CHARGE_OUTSIDE;
      if (Ra.chargesLeft > 0) {
        for (const key of order) {
          if (Ra.chargesLeft <= 0) break;
          const upg = InfinityUpgrade[key];
          if (upg && upg.canCharge) upg.charge();
        }
      } else if (Ra.totalCharges < 12) {
        // Schedule discharge on next Reality if current charged set doesn't match the desired top N
        const desiredTop = order.slice(0, Ra.totalCharges);
        const mismatch = desiredTop.some(key => InfinityUpgrade[key] && !InfinityUpgrade[key].isCharged);
        if (mismatch && player.celestials && player.celestials.ra && !player.celestials.ra.disCharge) {
          player.celestials.ra.disCharge = true;
        }
      }
    }

    // 4. Inside Ra's Reality: disable Auto-Reality + Pulse / Discharge Black Hole (skip BH release if doing iU54 inverted BH!)
    const doingIU54 = Ra.isRunning && !isIUUnlocked(24) && player.blackHoleNegative < 1;
    if (Ra.isRunning) {
      if (typeof Autobuyer !== "undefined" && Autobuyer.reality && Autobuyer.reality.isUnlocked && Autobuyer.reality.isActive) {
        Autobuyer.reality.isActive = false;
      }
      if (!doingIU54 && typeof Enslaved !== "undefined") {
        if (Ra.unlocks && Ra.unlocks.autoPulseTime && Ra.unlocks.autoPulseTime.canBeApplied) {
          if (!player.celestials.enslaved.isAutoReleasing) {
            player.celestials.enslaved.isAutoReleasing = true;
            logMsg("☀ 已開啟黑洞脈衝（Pulse）");
          }
        } else if (player.celestials.enslaved.stored > 1000 && Enslaved.canRelease(false)) {
          try { Enslaved.useStoredTime(false); } catch (_) {}
        }
      }
    }
    // Restore inverted Black Hole once iU54 is unlocked!
    if (isIUUnlocked(24) && player.blackHoleNegative < 1) {
      player.blackHoleNegative = 1;
      logMsg("✅ 已解鎖 iU54，恢復黑洞正常流速");
    }

    // 5. Glyph Alchemy automation: REFINE_TO_CAP + guard T4 resources >= 15,000 when Reality alchemy reaction is on
    if (Ra.unlocks && Ra.unlocks.unlockGlyphAlchemy && Ra.unlocks.unlockGlyphAlchemy.canBeApplied) {
      if (typeof AutoGlyphProcessor !== "undefined" && typeof AUTO_GLYPH_REJECT !== "undefined") {
        if (AutoGlyphProcessor.sacMode !== AUTO_GLYPH_REJECT.REFINE_TO_CAP) {
          AutoGlyphProcessor.sacMode = AUTO_GLYPH_REJECT.REFINE_TO_CAP;
        }
      }
      if (typeof AlchemyResource !== "undefined" && AlchemyResource.reality && AlchemyResource.reality.isUnlocked) {
        const t4Low = ["effarig", "exponential", "force", "uncountability", "boundless", "multiversal", "unpredictability"]
          .some(k => AlchemyResource[k] && AlchemyResource[k].isUnlocked && AlchemyResource[k].amount < 15000);
        const realityReaction = AlchemyResource.reality.reaction;
        if (t4Low && realityReaction && realityReaction.isActive) {
          realityReaction.isActive = false;
          logMsg("🧪 第四層煉金資源 < 15,000，已暫停現實古文字合成保護資源");
        }
      }
    }
  }

  // ========== v2.8: Full Cel-6 (Lai'tela) Automation (Guide Ch.18) ==========
  function isIUUnlocked(id) {
    if (typeof ImaginaryUpgrade === "undefined") return false;
    const u = ImaginaryUpgrade(id);
    return Boolean(u && (u.isBought || u.isAvailableForPurchase));
  }

  function getTargetAnnihilationGain(curMult) {
    if (curMult === undefined) curMult = (typeof Laitela !== "undefined" ? Laitela.darkMatterMult : 1) || 1;
    if (curMult < 100) return 5;
    if (curMult < 1000) return 10;
    if (curMult < 2e4) return 100;
    if (curMult < 2e5) return 200;
    if (curMult < 2e7) return 13000;
    if (curMult < 1e8) return 130000;
    if (curMult < 1e9) return 200000;
    return Infinity; // Stop farming Annihilation once >= 1e9x!
  }

  function maintainLaitela() {
    if (typeof Laitela === "undefined" || !Laitela.isUnlocked) return;

    const sings = (typeof Currency !== "undefined" && Currency.singularities) ? Currency.singularities.value : 0;
    const mult = Laitela.darkMatterMult || 1;
    const annTarget = getTargetAnnihilationGain(mult);
    const waitingManualAnn = Laitela.annihilationUnlocked && mult < 1000 && Laitela.canAnnihilate && Laitela.darkMatterMultGain < annTarget;

    // 1. DMD Upgrades: greedy cheapest-first via native Laitela.maxAllDMDimensions(4)
    // (pause buying DM upgrades briefly while waiting for early manual annihilation gain to tick up)
    if (!waitingManualAnn) {
      if (typeof Laitela.maxAllDMDimensions === "function") {
        try { Laitela.maxAllDMDimensions(4); } catch (_) {}
      } else if (typeof DarkMatterDimensions !== "undefined") {
        for (const d of DarkMatterDimensions.all) {
          if (!d || !d.isUnlocked) continue;
          if (typeof d.buyManyInterval === "function") d.buyManyInterval();
          if (typeof d.buyManyPowerDM === "function") d.buyManyPowerDM();
          if (typeof d.buyManyPowerDE === "function") d.buyManyPowerDE();
        }
      }
    }

    // 2. DMD Ascension with STRICT Guide Ch.18.2 safeguard:
    // NEVER ascend DMD 1 before 1.2e5 Singularities (negative gain at ~1.5e3 Singularities!)
    const canAscendDMD1 = sings >= 1.2e5;
    if (typeof Autobuyer !== "undefined" && Autobuyer.darkMatterDimsAscension && Autobuyer.darkMatterDimsAscension.isUnlocked) {
      // Keep auto-ascension OFF until 1.2e5 Singularities or while burst-annihilating
      const annAutoOn = Autobuyer.annihilation && Autobuyer.annihilation.isUnlocked && Autobuyer.annihilation.isActive;
      Autobuyer.darkMatterDimsAscension.isActive = canAscendDMD1 && !annAutoOn;
    }
    if (typeof DarkMatterDimensions !== "undefined") {
      for (const d of DarkMatterDimensions.all) {
        if (!d || !d.isUnlocked || d.interval > d.intervalPurchaseCap) continue;
        if (d.tier === 1 && !canAscendDMD1) continue;
        d.ascend();
      }
    }

    // 3. Dark Matter Annihilation (Guide Ch.18.2: +5 -> +10 -> +100 -> ... -> stop at 1e9x)
    if (Laitela.annihilationUnlocked) {
      const hasAutoAnn = typeof Autobuyer !== "undefined" && Autobuyer.annihilation && Autobuyer.annihilation.isUnlocked;
      if (mult >= 1e9) {
        if (hasAutoAnn && Autobuyer.annihilation.isActive) {
          Autobuyer.annihilation.isActive = false;
          logMsg("✅ 暗物質湮滅倍率已達 1e9×，自動停刷湮滅");
        }
      } else if (hasAutoAnn) {
        Autobuyer.annihilation.multiplier = annTarget;
        Autobuyer.annihilation.isActive = true;
      } else if (Laitela.canAnnihilate && Laitela.darkMatterMultGain >= annTarget) {
        try {
          if (Laitela.annihilate(false)) {
            logMsg(`💥 執行暗物質湮滅！（目前總倍率 ${safeFormat(Laitela.darkMatterMult)}×）`);
          }
        } catch (_) {}
      }
    }

    // 4. Singularity Condensing + STRICT iU42 protection (never manually perform when waiting for auto-condense >= 20!)
    if (typeof Singularity !== "undefined") {
      const autoCondUnlocked = typeof SingularityMilestone !== "undefined" && SingularityMilestone.autoCondense && SingularityMilestone.autoCondense.canBeApplied;
      const needIU42 = !isIUUnlocked(17) && autoCondUnlocked && sings >= 50;

      if (needIU42) {
        if (typeof Autobuyer !== "undefined" && Autobuyer.singularity && Autobuyer.singularity.isUnlocked) {
          Autobuyer.singularity.isActive = true;
        }
        // Raise cap until a single auto-condense yields >= 20 Singularities (NEVER call Singularity.perform() manually!)
        if (Singularity.singularitiesGained < 20) {
          Singularity.increaseCap();
          logMsg(`⚫ 上調奇點上限以自動凝聚 ≥20 奇點解鎖 iU42（目前單次 ${Singularity.singularitiesGained}）`);
        }
      } else if (autoCondUnlocked && sings >= 10) {
        if (typeof Autobuyer !== "undefined" && Autobuyer.singularity && Autobuyer.singularity.isUnlocked) {
          Autobuyer.singularity.isActive = true;
        }
        // Dynamic cap tuning: raise if < 5s per condense for better bulk mult; lower if > 600s
        const tCond = Singularity.timePerCondense;
        if (Number.isFinite(tCond) && tCond > 0) {
          if (tCond < 5 && player.celestials.laitela.singularityCapIncreases < 50) {
            Singularity.increaseCap();
          } else if (tCond > 600 && player.celestials.laitela.singularityCapIncreases > 0) {
            Singularity.decreaseCap();
          }
        }
      } else if (Singularity.capIsReached) {
        try { Singularity.perform(); logMsg("⚫ 已執行奇點重置！"); } catch (_) {}
      }
    }

    // 5. Special iU51 (restore Continuum once unlocked) & iU55 (Tier 9 single-D Dilation push)
    if (isIUUnlocked(21) && player.auto && player.auto.disableContinuum) {
      Laitela.setContinuum(true);
      logMsg("✅ 已解鎖 iU51，自動重新啟用連續體");
    }
    // Inside Lai'tela Tier 9 (maxAllowedDimension === 0) for iU55: enter Dilation & push to 1e4000 EP
    if (Laitela.isRunning && Laitela.maxAllowedDimension === 0 && !isIUUnlocked(25)) {
      if (PlayerProgress.dilationUnlocked() && !player.dilation.active && typeof startDilatedEternity === "function") {
        try { startDilatedEternity(true); } catch (_) {}
      }
    }
  }

  // 1e14（特蕾莎現實）、1e21（技能點數商店）、1e24（鹿頸長）：照 1/10 要多等一個數量級，持有量的一半以內補得滿就先補滿
  function getTeresaPourTarget(poured, rm) {
    if (poured < 1e18 && poured + rm >= 1e18) return 1e18;
    for (const milestone of [1e14, 1e21, 1e24]) {
      if (poured < milestone && poured + rm / 2 >= milestone) return milestone;
    }
    return Math.min(rm / 10, Teresa.pouredAmountCap);
  }

  // 倒入量維持在持有 RM 的 1/10；持有量足以一次倒到 1e18（自動 EP 里程碑）時就直接倒到 1e18
  function pourTeresaRM() {
    for (let i = 0; i < 500; i++) {
      const rm = Currency.realityMachines.value.toNumber();
      const poured = Teresa.pouredAmount;
      const target = getTeresaPourTarget(poured, rm);
      if (poured >= target) return;
      // 遊戲以「按住的秒數」加速；每次歸零，讓一步大約只倒已倒量的 1%~25%
      Teresa.timePoured = 0;
      Teresa.pourRM(Math.min(5, Math.max(1, Math.sqrt(100 * (target - poured) / (poured + 1e6)))));
    }
  }

  function maintainCelestials() {
    if (typeof Pelle !== "undefined" && Pelle.isDoomed) return;

    // Cel-1 Teresa: Perk Shop & RM pouring (never buy uncapped musicGlyph / fillMusicGlyph!)
    if (typeof Teresa !== "undefined" && Teresa.isUnlocked) {
      if (typeof PerkShopUpgrade !== "undefined") {
        // 攻略 13.2 / 14.1：1e24 RM 速刷 PP 時優先存 1000 PP 買第 4 項加速自動購買（autoSpeed），其餘依 RM 倍率 > 古文字等級 > 膨脹批次 > 加速
        const savingForAutoSpeed = (STATE.effarigMode === "ppFast" || (typeof TeresaUnlocks !== "undefined" && TeresaUnlocks.effarig.isUnlocked && needsEffarigPPFarm())) &&
          PerkShopUpgrade.autoSpeed && !PerkShopUpgrade.autoSpeed.isCapped && PerkShopUpgrade.autoSpeed.boughtAmount < 1;
        if (savingForAutoSpeed) {
          if (PerkShopUpgrade.autoSpeed.canBeBought) {
            PerkShopUpgrade.autoSpeed.purchase();
            logMsg("⚡ 技能點數商店：已購買「自動購買加速」(autoSpeed)！");
          } else {
            for (let i = 0; i < 10; i++) {
              let bought = false;
              for (const key of ["rmMult", "glyphLevel", "bulkDilation"]) {
                const u = PerkShopUpgrade[key];
                if (u && u.canBeBought && u.cost < 100) { u.purchase(); bought = true; }
              }
              if (!bought) break;
            }
          }
        } else {
          for (let i = 0; i < 15; i++) {
            let bought = false;
            for (const key of ["rmMult", "glyphLevel", "bulkDilation", "autoSpeed"]) {
              const u = PerkShopUpgrade[key];
              if (u && u.canBeBought) { u.purchase(); bought = true; }
            }
            if (!bought) break;
          }
        }
      }
      const hasIU52 = typeof ImaginaryUpgrade !== "undefined" && ImaginaryUpgrade(22) && ImaginaryUpgrade(22).isBought;
      if (!hasIU52) pourTeresaRM();
    }

    // Cel-2 Effarig: auto-buy Relic Shard unlocks & set 14/31/40/15 glyph level weights (Guide 14.1)
    if (typeof TeresaUnlocks !== "undefined" && TeresaUnlocks.effarig.canBeApplied && typeof EffarigUnlock !== "undefined") {
      for (const u of EffarigUnlock.all) {
        if (u && !u.isUnlocked && u.cost && Currency.relicShards.gte(u.cost)) {
          u.purchase();
          logMsg(`🦌 解鎖鹿頸長升級：${u.id}`);
        }
      }
      if (EffarigUnlock.adjuster && EffarigUnlock.adjuster.isUnlocked && !STATE.effarigWeightsApplied) {
        const w = player && player.celestials && player.celestials.effarig && player.celestials.effarig.glyphWeights;
        if (w) {
          const isDefault = w.ep === 25 && w.repl === 25 && w.dt === 25 && w.eternities === 25;
          if (isDefault) {
            Object.assign(w, { ep: 14, repl: 31, dt: 40, eternities: 15 });
            logMsg("⚖️ 已依攻略調整古文字等級因子權重：EP 14 / 複製子 31 / DT 40 / 永恆 15");
          }
          STATE.effarigWeightsApplied = true;
        }
      }
    }

    // Cel-3 Nameless Ones: auto-buy Tesseracts
    if (typeof Tesseracts !== "undefined" && Tesseracts.canBuyTesseract) {
      try { Tesseracts.buyTesseract(); } catch (_) {}
    }

    // Cel-4 V: auto-unlock celestial & check for new V achievement completions
    if (typeof V !== "undefined") {
      if (V.canUnlockCelestial && typeof VUnlocks !== "undefined" && VUnlocks.vAchievementUnlock && !VUnlocks.vAchievementUnlock.isUnlocked) {
        try { V.unlockCelestial(); logMsg("⭐ 已自動解鎖天神：薇（V）！"); } catch (_) {}
      }
      if (typeof VUnlocks !== "undefined" && VUnlocks.vAchievementUnlock && VUnlocks.vAchievementUnlock.isUnlocked) {
        try { V.checkForUnlocks(); } catch (_) {}
      }
    }

    // Cel-5 Ra & Cel-6 Lai'tela full automation (v2.8)
    maintainRa();
    maintainLaitela();
  }

  // ========== v2.2: Exact "全流程編號" Glyph Engine (Guide Ch.11.2 / 15.1 / 16.2) ==========
  // Numbering rule: 1=左上, 2=右上, 3=左下, 4=右下; Effarig E1~E7 clockwise from bottom-left RM mult
  const GLYPH_FX_TO_NUM = {
    power:       { powermult: 1, powerdimboost: 2, powerpow: 3, powerbuy10: 4 },
    infinity:    { infinityrate: 1, infinityIP: 2, infinitypow: 3, infinityinfmult: 4 },
    replication: { replicationpow: 1, replicationdtgain: 2, replicationspeed: 3, replicationglyphlevel: 4 },
    time:        { timespeed: 1, timeetermult: 2, timepow: 3, timeEP: 4 },
    dilation:    { dilationgalaxyThreshold: 1, dilationTTgen: 2, dilationDT: 3, dilationpow: 4 },
    effarig:     { effarigrm: 1, effarigglyph: 2, effarigblackhole: 3, effarigachievement: 4, effarigforgotten: 5, effarigdimensions: 6, effarigantimatter: 7 }
  };

  const GLYPH_TYPE_LETTER = {
    power: "P", infinity: "I", replication: "R", time: "T", dilation: "D", effarig: "E", reality: "Y", companion: "C"
  };

  const GLYPH_FX_OFFSET = { time: 0, dilation: 4, replication: 8, infinity: 12, power: 16, effarig: 20 };

  function getGlyphEffectNums(g) {
    if (!g) return [];
    // 遊戲用位元記詞條，每種古文字佔 4 個位元（鹿頸長 7 個），順序見 GLYPH_FX_LOCAL_IDX
    if (typeof g.effects === "number") {
      const offset = GLYPH_FX_OFFSET[g.type];
      const indexes = GLYPH_FX_LOCAL_IDX[g.type];
      if (offset === undefined || !indexes) return [];
      return Object.keys(indexes).map(Number).filter(num => (g.effects & (1 << (offset + indexes[num]))) !== 0);
    }
    const map = GLYPH_FX_TO_NUM[g.type];
    if (!map || !Array.isArray(g.effects)) return [];
    const nums = [];
    for (const fx of g.effects) {
      if (map[fx] !== undefined) nums.push(map[fx]);
    }
    return nums.sort((a, b) => a - b);
  }

  function getGlyphCode(g) {
    if (!g) return "?";
    const letter = GLYPH_TYPE_LETTER[g.type] || g.type[0].toUpperCase();
    const nums = getGlyphEffectNums(g);
    return letter + nums.join("");
  }

  // Exact formations from guide:
  // formation: array of preferred slot types (in order), or fallback order
  // wanted[type]: array of desired effect numbers (guide 全流程編號)
  // forbidden[type]: array of penalized effect numbers (e.g. R4 when farming RM!)
  const GLYPH_PRESETS = {
    default: {
      label: "自動陣型 (依進度)",
      dynamic: true
    },
    early: {
      label: "前期開荒 TPDD",
      formation: ["time", "power", "dilation", "dilation", "replication"],
      wanted: { time: [3, 4], power: [2, 3, 4], dilation: [1, 3], replication: [2, 3, 4], infinity: [3, 4] },
      forbidden: {}
    },
    rmPreE: {
      label: "刷 RM 鹿頸長前 (RRIIP)",
      formation: ["replication", "replication", "infinity", "infinity", "power"],
      wanted: { replication: [1, 2, 3], infinity: [1, 3], power: [3, 1, 2, 4], time: [1, 2, 3] },
      forbidden: { replication: [4] }
    },
    r154: {
      label: "成就 r154 5秒現實 (PPPPP)",
      formation: ["power", "power", "power", "power", "power"],
      wanted: { power: [1, 3, 2, 4] },
      forbidden: {}
    },
    ppFast: {
      label: "1e24 RM 速刷技能點 (DRRRR)",
      formation: ["dilation", "replication", "replication", "replication", "replication"],
      wanted: { dilation: [2, 1, 3], replication: [1, 3, 2] },
      forbidden: {}
    },
    relicShards: {
      label: "刷遺跡碎片 RS (TRIPD)",
      formation: ["time", "replication", "infinity", "power", "dilation"],
      wanted: { time: [1, 2, 3, 4], replication: [1, 2, 3, 4], infinity: [1, 2, 3, 4], power: [1, 2, 3, 4], dilation: [1, 2, 3, 4] },
      forbidden: {}
    },
    effarig1: {
      label: "鹿頸長第 1 層：無限 (PPPPP)",
      formation: ["power", "power", "power", "power", "power"],
      wanted: { power: [1, 3, 2, 4] },
      forbidden: {},
      rarityPriority: true,
      levelCap: 100
    },
    effarig2: {
      label: "鹿頸長第 2~3 層 (DRRIP)",
      formation: ["dilation", "replication", "replication", "infinity", "power"],
      wanted: { dilation: [2], replication: [1], infinity: [2, 4], power: [1, 3] },
      forbidden: {},
      rarityPriority: true,
      levelCap: 1500
    },
    bhCharge: {
      label: "存黑洞時間 (TTTTT/ETTTT)",
      formation: ["effarig", "time", "time", "time", "time"],
      wanted: { effarig: [3], time: [1, 2, 3, 4] },
      forbidden: {}
    },
    rm: {
      label: "刷 RM (ETRRR)",
      formation: ["effarig", "time", "replication", "replication", "replication"],
      wanted: { effarig: [1, 3, 4, 6, 7], time: [1, 2, 3], replication: [1, 2, 3], power: [2, 3, 4], infinity: [1, 3, 4] },
      forbidden: { replication: [4], effarig: [2] } // 刷 RM 的 R 不要 4 號 GL 詞條，E 不要 2 號
    },
    rmHigh: {
      label: "刷 RM 30ST+ (E1347)",
      formation: ["effarig", "time", "replication", "replication", "replication"],
      wanted: { effarig: [1, 3, 4, 7], time: [1, 2, 3], replication: [1, 2, 3], power: [2, 3, 4] },
      forbidden: { replication: [4], effarig: [2] }
    },
    gl: {
      label: "刷古文字等級 (EDRRR)",
      formation: ["effarig", "dilation", "replication", "replication", "replication"],
      wanted: { effarig: [2, 3], dilation: [1, 2, 3], replication: [2, 3, 4] },
      forbidden: { effarig: [1] }
    },
    teresa: {
      label: "Cel-1 特蕾莎 (ETTRR)",
      formation: ["effarig", "time", "time", "replication", "replication"],
      wanted: { effarig: [3, 5, 6, 7], time: [1, 2, 3], replication: [1, 2, 3], power: [2, 3, 4] },
      forbidden: {}
    },
    nameless: {
      label: "Cel-3 無名氏 (ETRRP)",
      formation: ["effarig", "time", "replication", "replication", "power"],
      wanted: { effarig: [3, 5, 6, 7], time: [1, 2, 3], replication: [1, 2, 3], power: [2, 3, 4] },
      forbidden: { infinity: [1, 2, 3, 4], dilation: [1, 2, 3, 4] },
      banTypes: ["infinity", "dilation"]
    },
    glyphKnight: {
      label: "V1 古文騎士 (DR/R)",
      formation: ["replication", "dilation", "power", "time", "effarig"],
      wanted: { replication: [1, 2, 3], dilation: [1, 2, 3], power: [2, 3, 4], time: [1, 2, 3, 4], effarig: [3, 5, 7] },
      forbidden: {}
    },
    antiStellar: {
      label: "V2 反．恆星 (EDDDR)",
      formation: ["effarig", "dilation", "dilation", "dilation", "replication"],
      wanted: { effarig: [3, 4, 5, 7], dilation: [1, 2, 3], replication: [2, 3, 4] },
      forbidden: { infinity: [1, 2, 3, 4] }
    },
    se7en: {
      label: "V3 致命7質 (EPPPP)",
      formation: ["effarig", "power", "power", "power", "power"],
      wanted: { effarig: [3, 5, 7], power: [1, 2, 3, 4] },
      forbidden: { infinity: [1, 2, 3, 4] },
      banTypes: ["infinity"]
    },
    youngBoy: {
      label: "V4 菜就多練 (ETTTT)",
      formation: ["effarig", "time", "time", "time", "time"],
      wanted: { effarig: [3, 5, 6, 7], time: [1, 2, 3, 4] },
      forbidden: { dilation: [1, 2, 3, 4] },
      banTypes: ["dilation"]
    },
    eternalSunshine: {
      label: "V5 永恆曙光 (ETRRR)",
      formation: ["effarig", "time", "replication", "replication", "replication"],
      wanted: { effarig: [3, 4, 5, 6, 7], time: [1, 2, 3, 4], replication: [1, 2, 3, 4] },
      forbidden: {}
    },
    matterception: {
      label: "V6 物質感知 (EDDDP)",
      formation: ["effarig", "dilation", "dilation", "dilation", "power"],
      wanted: { effarig: [3, 5, 6, 7], dilation: [1, 2, 3, 4], power: [1, 2, 3, 4] },
      forbidden: {}
    },
    // Cel-5 Ra memory farming presets (Guide Ch.17.1)
    raTeresa: {
      label: "C5 特蕾莎記憶 (EIIPP)",
      formation: ["effarig", "infinity", "infinity", "power", "power"],
      wanted: { effarig: [3, 4, 5, 7], infinity: [1, 2, 3, 4], power: [1, 2, 3, 4] },
      forbidden: {}
    },
    raEffarig: {
      label: "C5 鹿頸長記憶 (ETRIP)",
      formation: ["effarig", "time", "replication", "infinity", "power"],
      wanted: { effarig: [3, 4, 5, 7], time: [1, 2, 3, 4], replication: [1, 2, 3, 4], infinity: [1, 2, 3, 4], power: [1, 2, 3, 4] },
      forbidden: {}
    },
    raNameless: {
      label: "C5 無名氏記憶 (TTRRR)",
      formation: ["time", "time", "replication", "replication", "replication"],
      wanted: { time: [1, 2, 3, 4], replication: [1, 2, 3, 4] },
      forbidden: {}
    },
    raV: {
      label: "C5 薇記憶 (RRRRR/RRRRI)",
      formation: ["replication", "replication", "replication", "replication", "infinity"],
      wanted: { replication: [1, 2, 3, 4], infinity: [1, 2, 3, 4] },
      forbidden: {}
    },
    // Cel-6 Lai'tela Singularity & Reality presets (Guide Ch.18.1)
    cel6SingEarly: {
      label: "C6 刷奇點初期 (IIIII)",
      formation: ["infinity", "infinity", "infinity", "infinity", "infinity"],
      wanted: { infinity: [1, 2, 3, 4] },
      forbidden: {}
    },
    cel6SingMid1: {
      label: "C6 刷奇點中期1 (YDDII)",
      formation: ["reality", "dilation", "dilation", "infinity", "infinity"],
      wanted: { dilation: [1, 2, 3, 4], infinity: [1, 2, 3, 4] },
      forbidden: {}
    },
    cel6SingMid2: {
      label: "C6 刷奇點中期2 (YEDDI)",
      formation: ["reality", "effarig", "dilation", "dilation", "infinity"],
      wanted: { effarig: [3, 4, 5, 6, 7], dilation: [1, 2, 3, 4], infinity: [1, 2, 3, 4] },
      forbidden: {}
    },
    cel6SingLate: {
      label: "C6 刷奇點終局 (EDDDD)",
      formation: ["effarig", "dilation", "dilation", "dilation", "dilation"],
      wanted: { effarig: [3, 4, 5, 6, 7], dilation: [1, 2, 3, 4] },
      forbidden: {}
    },
    cel6RealityA: {
      label: "C6 萊特拉現實 (YEDDD)",
      formation: ["reality", "effarig", "dilation", "dilation", "dilation"],
      wanted: { effarig: [3, 4, 5, 6, 7], dilation: [1, 2, 3, 4] },
      forbidden: {}
    },
    cel6RealityB: {
      label: "C6 萊特拉第3/7層 (YDDDD)",
      formation: ["reality", "dilation", "dilation", "dilation", "dilation"],
      wanted: { dilation: [1, 2, 3, 4] },
      forbidden: {}
    },
    cel6Reality9: {
      label: "C6 第9層解iU55 (單D)",
      formation: ["dilation"],
      maxSlots: 1,
      wanted: { dilation: [1, 2, 3, 4] },
      forbidden: {}
    },
    cel6IM: {
      label: "C6 刷iM (YETTP/YEIII)",
      formation: ["reality", "effarig", "time", "time", "power"],
      wanted: { effarig: [1, 3, 4, 5, 7], time: [1, 2, 3, 4], power: [1, 2, 3, 4], infinity: [1, 2, 3, 4] },
      forbidden: {}
    }
  };

  function resolveEffectivePresetKey(presetKey) {
    if (presetKey === "raMemory") {
      const tp = getTargetRaPet();
      if (tp) {
        if (tp.id === "teresa") return "raTeresa";
        if (tp.id === "effarig") return "raEffarig";
        if (tp.id === "enslaved") return "raNameless";
        if (tp.id === "v") return "raV";
      }
      return "raEffarig";
    }
    if (presetKey === "cel6Sing") {
      const sings = (typeof Currency !== "undefined" && Currency.singularities) ? Currency.singularities.value : 0;
      if (sings >= 3e33) return "cel6SingLate";
      if (sings >= 8e22) return "cel6SingMid2";
      if (sings >= 3e9) return "cel6SingMid1";
      return "cel6SingEarly";
    }
    if (presetKey === "cel6Reality") {
      const tier = (typeof Laitela !== "undefined") ? (Laitela.difficultyTier || 0) : 0;
      if (tier >= 8) return "cel6Reality9";
      if (tier === 2 || tier === 6) return "cel6RealityB";
      return "cel6RealityA";
    }
    if (presetKey === "effarig") {
      const stage = (typeof Effarig !== "undefined") ? Effarig.currentStage : 1;
      return stage === 1 ? "effarig1" : "effarig2";
    }
    if (presetKey && presetKey !== "default" && GLYPH_PRESETS[presetKey]) return presetKey;

    if (typeof Effarig !== "undefined" && Effarig.isRunning) {
      return Effarig.currentStage === 1 ? "effarig1" : "effarig2";
    }
    if (typeof Laitela !== "undefined" && Laitela.isRunning) {
      return resolveEffectivePresetKey("cel6Reality");
    }
    if (typeof Ra !== "undefined" && Ra.isRunning) {
      return resolveEffectivePresetKey("raMemory");
    }
    if (typeof Laitela !== "undefined" && Laitela.isUnlocked) {
      const sings = (typeof Currency !== "undefined" && Currency.singularities) ? Currency.singularities.value : 0;
      if (sings >= 3e3) return resolveEffectivePresetKey("cel6Sing");
      return "cel6IM";
    }
    const rmExp = (typeof Currency !== "undefined" && Currency.realityMachines) ? Currency.realityMachines.exponent : 0;
    const hasEffGlyphs = typeof EffarigUnlock !== "undefined" && EffarigUnlock.reality && EffarigUnlock.reality.isUnlocked;
    const has30ST = (typeof V !== "undefined" && V.spaceTheorems >= 30);
    if (rmExp < 14) return "early";
    if (!hasEffGlyphs) return "rmPreE";
    return has30ST ? "rmHigh" : "rm";
  }

  // Guide priority: 詞條種類 (effect match) ＞ 數值效果 (rarity/level)
  function scoreGlyphForType(g, targetType, presetKey) {
    if (!g || g.type === "cursed" || g.type === "companion") return -1;
    const effKey = resolveEffectivePresetKey(presetKey);
    const preset = GLYPH_PRESETS[effKey] || GLYPH_PRESETS.rm;
    if (preset.banTypes && preset.banTypes.includes(g.type)) return -1;
    if (targetType && g.type !== targetType) return -1;

    const nums = getGlyphEffectNums(g);
    const want = (preset.wanted && preset.wanted[g.type]) || [];
    const forb = (preset.forbidden && preset.forbidden[g.type]) || [];

    // 刷遺跡碎片（RS）最看詞條數量，其次稀有度與等級
    if (effKey === "relicShards") {
      return Math.pow(10, nums.length) * (1 + (g.strength || 1)) * (1 + Math.log10(Math.max(10, g.level || 1)));
    }
    // 鹿頸長前刷 RM（RRIIP）：改用實測 RM 倍率公式計分，避免 364 級 3 詞條力量蓋過 1579 級核心 P13
    if (effKey === "rmPreE") {
      const hasForb = forb.some(f => nums.includes(f));
      return Math.max(1e-6, getRMGlyphScore(g)) * (hasForb ? 0.05 : 1);
    }
    // 刷古文字等級（DRRRR / EDRRR）：一般古文字用實測等級公式（重 R4 與 D3）
    if (effKey === "gl" && g.type !== "effarig" && g.type !== "reality") {
      return Math.max(1e-6, getLevelGlyphScore(g));
    }

    let fxScore = 1;
    if (g.type === "reality") {
      fxScore = 1e6; // Reality glyphs always top priority for matching slots
    } else {
      let hits = 0;
      for (const n of nums) {
        if (want.includes(n)) {
          hits++;
          fxScore *= 10; // Strict: each wanted 全流程編號 effect multiplies score by 10x!
        } else if (forb.includes(n)) {
          fxScore *= 0.01; // Heavy penalty for forbidden effects (e.g. R4 when farming RM)
        }
      }
      // 鹿頸長第 2~3 層：D2、R1、I2+I4、P1+P3 為核心剛需詞條
      if (effKey === "effarig2") {
        if (g.type === "dilation" && nums.includes(2)) fxScore *= 100;
        if (g.type === "replication" && nums.includes(1)) fxScore *= 50;
        if (g.type === "infinity" && nums.includes(2) && nums.includes(4)) fxScore *= 200;
        if (g.type === "power" && nums.includes(1) && nums.includes(3)) fxScore *= 50;
      } else if (effKey === "effarig1" && g.type === "power" && nums.includes(1) && nums.includes(3)) {
        fxScore *= 50;
      } else if (effKey === "ppFast") {
        if (g.type === "dilation" && nums.includes(2)) fxScore *= 200;
        if (g.type === "replication" && nums.includes(1) && nums.includes(3)) fxScore *= 50;
      }
      // Bonus if ALL core wanted effects are present
      if (want.length > 0 && hits >= Math.min(3, want.length)) fxScore *= 5;
    }

    const lvl = preset.levelCap ? Math.min(g.level || 1, preset.levelCap) : (g.level || 1);
    const str = g.strength || 1;
    // 鹿頸長現實內等級被鎖上限，滿上限前等級與稀有度並重，達上限後只看稀有度（strength）與詞條！
    if (preset.rarityPriority) {
      const lvlFactor = preset.levelCap ? Math.pow(Math.min(1, lvl / preset.levelCap), 2) : (1 + Math.log10(Math.max(10, lvl)) * 0.1);
      return fxScore * Math.pow(str, 3) * lvlFactor;
    }
    // Secondary tie-breaker: rarity & sqrt(level) so high-level glyphs properly beat obsolete low-level ones
    return fxScore * Math.sqrt(Math.max(1, lvl)) * (1 + str);
  }

  function scoreGlyphForPreset(g, presetKey) {
    return scoreGlyphForType(g, null, presetKey);
  }

  // ========== v2.6: AutoGlyphProcessor Filter Sync & Missing-Glyph Gate ==========
  // Maps each glyph type's 全流程編號 (guide) to local index in player.reality.glyphs.filter.types[type].effectScores
  // Verified from src/core/secret-formula/reality/glyph-effects.js bitmaskIndex - bitmaskIndexOffset(type)
  const GLYPH_FX_LOCAL_IDX = {
    time:        { 1: 1, 2: 2, 3: 0, 4: 3 },               // offset 0: 0=timepow(3), 1=timespeed(1), 2=timeetermult(2), 3=timeEP(4)
    dilation:    { 1: 1, 2: 2, 3: 0, 4: 3 },               // offset 4: 0=dilationDT(3), 1=galaxyThreshold(1), 2=TTgen(2), 3=pow(4)
    replication: { 1: 1, 2: 2, 3: 0, 4: 3 },               // offset 8: 0=speed(3), 1=pow(1), 2=dtgain(2), 3=glyphlevel(4)
    infinity:    { 1: 1, 2: 2, 3: 0, 4: 3 },               // offset 12: 0=pow(3), 1=rate(1), 2=IP(2), 3=infmult(4)
    power:       { 1: 1, 2: 2, 3: 0, 4: 3 },               // offset 16: 0=pow(3), 1=mult(1), 2=dimboost(2), 3=buy10(4)
    effarig:     { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 7: 6 } // offset 20: E1..E7 clockwise
  };

  function getMappedPresetFormation(preset, targetCount) {
    const effUnlocked = typeof EffarigUnlock !== "undefined" && EffarigUnlock.reality && EffarigUnlock.reality.isUnlocked;
    const realUnlocked = typeof AlchemyResource !== "undefined" && AlchemyResource.reality && AlchemyResource.reality.isUnlocked;
    return (preset.formation || ["effarig", "time", "replication", "replication", "replication"])
      .slice(0, targetCount)
      .map(t => {
        if (t === "effarig" && !effUnlocked) {
          if (preset === GLYPH_PRESETS.bhCharge) return "time";
          if (preset === GLYPH_PRESETS.gl) return "replication";
          return "power";
        }
        if (t === "reality" && !realUnlocked) return effUnlocked ? "effarig" : "replication";
        return t;
      });
  }

  const EFFARIG_L2_MIN_LEVEL = 1500;
  const EFFARIG_L2_MIN_RARITY = 73;
  const EFFARIG_L2_MIN_STRENGTH = 1 + EFFARIG_L2_MIN_RARITY * 0.025; // 73% -> 2.825

  function matchesEffarig2Slot(g, wantType) {
    if (!g || g.type !== wantType) return false;
    const nums = getGlyphEffectNums(g);
    if (wantType === "dilation") return nums.includes(2);
    if ((g.level || 0) < EFFARIG_L2_MIN_LEVEL || (g.strength || 1) < EFFARIG_L2_MIN_STRENGTH) return false;
    if (wantType === "replication") return nums.includes(1);
    if (wantType === "infinity") return nums.includes(2) && nums.includes(4);
    if (wantType === "power") return nums.includes(1) && nums.includes(3);
    return true;
  }

  function hasRequiredGlyphsForPreset(presetKey) {
    const effKey = resolveEffectivePresetKey(presetKey);
    const preset = GLYPH_PRESETS[effKey] || GLYPH_PRESETS.rm;
    const maxSlots = (typeof Glyphs !== "undefined" && Glyphs.activeSlotCount) ? Glyphs.activeSlotCount : 3;
    let targetCount = preset.maxSlots ? Math.min(maxSlots, preset.maxSlots) : maxSlots;
    if (effKey === "glyphKnight" && typeof VRunUnlock !== "undefined") {
      const comps = VRunUnlock(0) ? VRunUnlock(0).completions : 0;
      targetCount = Math.max(0, 5 - comps);
    }
    const formation = getMappedPresetFormation(preset, targetCount);

    const pool = [];
    if (typeof Glyphs !== "undefined") {
      for (const g of (Glyphs.active || [])) if (g && g.type !== "cursed" && g.type !== "companion") pool.push(g);
      for (const g of (Glyphs.inventory || [])) if (g && g.type !== "cursed" && g.type !== "companion") pool.push(g);
    }

    const usedIds = new Set();
    const missingTypes = [];
    const missingCounts = {};
    let matched = 0;

    for (const wantType of formation) {
      const wantNums = (preset.wanted && preset.wanted[wantType]) || [];
      const forbNums = (preset.forbidden && preset.forbidden[wantType]) || [];
      const cands = pool.filter(g => {
        if (usedIds.has(g.id) || g.type !== wantType) return false;
        if (effKey === "effarig2") return matchesEffarig2Slot(g, wantType);
        const nums = getGlyphEffectNums(g);
        // Must have NO forbidden effects
        if (forbNums.some(f => nums.includes(f))) return false;
        // Must match wanted effects
        if (wantNums.length === 0) return true;
        const hits = nums.filter(n => wantNums.includes(n)).length;
        const minHits = effKey === "early" ? 1 : (effKey === "relicShards" ? 4 : Math.min(2, wantNums.length, Math.max(1, nums.length)));
        return hits >= minHits;
      });
      if (cands.length > 0) {
        cands.sort((a, b) => scoreGlyphForType(b, wantType, effKey) - scoreGlyphForType(a, wantType, effKey));
        usedIds.add(cands[0].id);
        matched++;
      } else {
        missingTypes.push(wantType);
        missingCounts[wantType] = (missingCounts[wantType] || 0) + 1;
      }
    }

    const missingSummary = Object.entries(missingCounts)
      .map(([t, c]) => `${GLYPH_TYPE_LETTER[t] || t[0].toUpperCase()}×${c}`)
      .join(" ");

    return {
      presetKey: effKey,
      label: preset.label || effKey,
      allMatched: missingTypes.length === 0,
      matched,
      total: formation.length,
      missingTypes: [...new Set(missingTypes)],
      missingCounts,
      missingSummary
    };
  }

  function syncAutoGlyphFilter(presetKey) {
    if (!STATE.autoGlyphFilter) return null;
    if (typeof AutoGlyphProcessor === "undefined" || typeof AUTO_GLYPH_SCORE === "undefined") return null;
    const filter = player && player.reality && player.reality.glyphs && player.reality.glyphs.filter;
    if (!filter || !filter.types) return null;

    // 攻略 12.2 ⑨ / 14.1：速刷技能點數（PP）時改用「最低古文字獻祭總和」自動獻祭，避免塞滿倉庫
    if (STATE.effarigMode === "ppFast") {
      if (AutoGlyphProcessor.scoreMode !== AUTO_GLYPH_SCORE.LOWEST_SACRIFICE) {
        AutoGlyphProcessor.scoreMode = AUTO_GLYPH_SCORE.LOWEST_SACRIFICE;
        STATE.lastFilterKey = "ppFast|LOWEST_SACRIFICE";
        logMsg("🧪 速刷技能點模式：已切換古文字篩選器為「最低古文字獻祭總和」");
      }
      return hasRequiredGlyphsForPreset("ppFast");
    }

    const gate = hasRequiredGlyphsForPreset(presetKey);
    const preset = GLYPH_PRESETS[gate.presetKey] || GLYPH_PRESETS.rm;
    const missingSet = new Set(gate.missingTypes);
    const banSet = new Set(preset.banTypes || []);

    const filterSig = `${gate.presetKey}|${[...missingSet].sort().join(",")}`;
    if (STATE.lastFilterKey !== filterSig) {
      STATE.lastFilterKey = filterSig;
      AutoGlyphProcessor.scoreMode = AUTO_GLYPH_SCORE.EFFECT_SCORE;
      const effarig2Core = { dilation: [2], replication: [1], infinity: [2, 4], power: [1, 3] };
      for (const [type, idxMap] of Object.entries(GLYPH_FX_LOCAL_IDX)) {
        const cfg = filter.types[type];
        if (!cfg || !Array.isArray(cfg.effectScores)) continue;
        const isBanned = banSet.has(type);
        const isMissing = missingSet.has(type);

        // 鹿頸長第 2~3 層：精準過濾缺失部位的核心詞條 + >=73% 稀有度（其餘自動獻祭避免塞爆倉庫）
        if (gate.presetKey === "effarig2" && !gate.allMatched) {
          for (let i = 0; i < cfg.effectScores.length; i++) cfg.effectScores[i] = 0;
          const reqNums = effarig2Core[type] || [];
          if (isMissing && reqNums.length > 0) {
            for (const num of reqNums) {
              const localIdx = idxMap[num];
              if (localIdx !== undefined && localIdx < cfg.effectScores.length) cfg.effectScores[localIdx] = 200;
            }
            cfg.score = reqNums.length * 200 + (type === "dilation" ? 0 : EFFARIG_L2_MIN_RARITY);
          } else {
            cfg.score = 999;
          }
          continue;
        }

        const wantNums = (preset.wanted && preset.wanted[type]) || [];
        const forbNums = (preset.forbidden && preset.forbidden[type]) || [];
        const wantedScore = isBanned ? -500 : (isMissing ? 200 : 40);
        const neutralScore = isBanned ? -500 : (isMissing ? 10 : 0);
        const forbScore = -500;

        for (let i = 0; i < cfg.effectScores.length; i++) cfg.effectScores[i] = neutralScore;
        for (const num of wantNums) {
          const localIdx = idxMap[num];
          if (localIdx !== undefined && localIdx < cfg.effectScores.length) cfg.effectScores[localIdx] = wantedScore;
        }
        for (const num of forbNums) {
          const localIdx = idxMap[num];
          if (localIdx !== undefined && localIdx < cfg.effectScores.length) cfg.effectScores[localIdx] = forbScore;
        }
        cfg.score = isBanned ? 999 : (isMissing ? 150 : 80);
      }
      if (gate.allMatched) {
        logMsg(`✅ 符文已全數符合 ${gate.label}（${gate.matched}/${gate.total}），已恢復平衡過濾器`);
      } else {
        logMsg(`🧪 自動調整符文過濾器：目標 ${gate.label}（缺 ${gate.missingSummary}），只挑符合詞條直到齊全`);
      }
    }
    return gate;
  }

  function equipPresetLoadout(presetKey, forceSwap = false) {
    if (typeof Glyphs === "undefined" || (typeof Pelle !== "undefined" && Pelle.isDoomed)) return 0;
    const effKey = resolveEffectivePresetKey(presetKey);
    const preset = GLYPH_PRESETS[effKey] || GLYPH_PRESETS.rm;
    STATE.activeLoadout = presetKey;

    const maxSlots = Glyphs.activeSlotCount || 3;
    let targetCount = preset.maxSlots ? Math.min(maxSlots, preset.maxSlots) : maxSlots;
    if (effKey === "glyphKnight" && typeof VRunUnlock !== "undefined") {
      const comps = VRunUnlock(0) ? VRunUnlock(0).completions : 0;
      targetCount = Math.max(0, 5 - comps);
    }

    // Build pool from inventory (+ active if forceSwap)
    const pool = [...(Glyphs.inventory || []).filter(g => g && g.type !== "cursed" && g.type !== "companion")];
    if (forceSwap) {
      for (const ag of (Glyphs.active || [])) {
        if (ag && ag.type !== "cursed" && ag.type !== "companion") pool.push(ag);
      }
    }

    // Match each formation slot strictly by type first, picking the highest 全流程編號 effect score
    const fullFormation = getMappedPresetFormation(preset, targetCount);
    const formation = [...fullFormation];
    let needToPick = targetCount;
    if (!forceSwap) {
      const existingActive = (Glyphs.active || []).filter(g => g && g.type !== "companion" && g.type !== "cursed");
      needToPick = Math.max(0, targetCount - existingActive.length);
      for (const ag of existingActive) {
        const idx = formation.indexOf(ag.type);
        if (idx >= 0) formation.splice(idx, 1);
      }
    }
    const chosen = [];
    const usedIds = new Set();

    // Pass 1: exact formation type match
    for (let i = 0; i < formation.length && chosen.length < needToPick; i++) {
      const wantType = formation[i];
      const cands = pool.filter(g => !usedIds.has(g.id) && g.type === wantType);
      if (!cands.length) continue;
      cands.sort((a, b) => scoreGlyphForType(b, wantType, effKey) - scoreGlyphForType(a, wantType, effKey));
      if (scoreGlyphForType(cands[0], wantType, effKey) > 0) {
        chosen.push(cands[0]);
        usedIds.add(cands[0].id);
      }
    }

    // Pass 2: fill any remaining slots with best non-banned glyphs
    while (chosen.length < needToPick) {
      const cands = pool.filter(g => !usedIds.has(g.id) && scoreGlyphForType(g, null, effKey) > 0);
      if (!cands.length) break;
      cands.sort((a, b) => scoreGlyphForType(b, null, effKey) - scoreGlyphForType(a, null, effKey));
      chosen.push(cands[0]);
      usedIds.add(cands[0].id);
    }

    if (!forceSwap) {
      let equipped = 0;
      for (let slot = 0; slot < targetCount; slot++) {
        if (Glyphs.active[slot]) continue;
        const pick = chosen.find(c => c && Glyphs.inventory.includes(c));
        if (!pick) break;
        try { Glyphs.equip(pick, slot); equipped++; } catch (_) {}
      }
      return equipped;
    }

    // Force-swap: unequip active glyphs not in chosen (respecting free inventory space)
    const chosenIds = new Set(chosen.map(c => c.id));
    for (let slot = 0; slot < maxSlots; slot++) {
      const ag = Glyphs.active[slot];
      if (!ag || ag.type === "companion") continue;
      if (slot >= targetCount || !chosenIds.has(ag.id)) {
        const freeIdx = Glyphs.findFreeIndex ? Glyphs.findFreeIndex(false) : Glyphs.inventory.findIndex(x => x === null);
        if (freeIdx >= 0) {
          try { Glyphs.unequip(slot, freeIdx); } catch (_) {}
        }
      }
    }
    for (let slot = 0; slot < targetCount; slot++) {
      if (Glyphs.active[slot]) continue;
      const pick = chosen.find(c => !Glyphs.active.includes(c) && Glyphs.inventory.includes(c));
      if (!pick) break;
      try { Glyphs.equip(pick, slot); } catch (_) {}
    }
    const codes = chosen.map(getGlyphCode).join(" ");
    logMsg(`💎 配裝 ${preset.label}：${codes || "無"}`);
    return chosen.length;
  }

  function detectNextVAchievementPreset() {
    if (typeof VRunUnlock === "undefined") return "default";
    // Order: easiest/recommended first
    const order = [
      [0, "glyphKnight"],
      [1, "antiStellar"],
      [2, "se7en"],
      [3, "youngBoy"],
      [4, "eternalSunshine"],
      [5, "matterception"]
    ];
    for (const [id, key] of order) {
      const vu = VRunUnlock(id);
      if (vu && vu.completions < 6) return key;
    }
    return "default";
  }

  function getNamelessPuzzleStatus() {
    if (typeof EnslavedProgress === "undefined") return { done: 0, total: 7, next: "" };
    const checks = [
      ["secretStudy", "隱藏研究 TS12 (+100 TT)"],
      ["feelEternity", "FEEL ETERNITY"],
      ["storedTime", "釋放 1 年儲存時間"],
      ["ec1", "一次拿超過 5 次 EC1"],
      ["ec6", "EC6 完成 5 次後再進入"],
      ["challengeCombo", "EC6 內進入 C10"],
      ["c10", "C10 買超過 1 個星系"]
    ];
    let done = 0;
    let next = "";
    for (const [k, label] of checks) {
      const prog = EnslavedProgress[k];
      if (prog && prog.hasProgress) done++;
      else if (!next) next = label;
    }
    return { done, total: checks.length, next };
  }

  function solveNamelessPuzzle() {
    if (typeof Enslaved === "undefined" || !Enslaved.isRunning) return false;
    const status = getNamelessPuzzleStatus();
    setPhase("🕰 Cel-3 無名氏解謎", `已完成 ${status.done}/${status.total} 項線索`);

    // 1. Secret Time Study (TS12) for +100 TT
    if (!player.celestials.enslaved.hasSecretStudy) {
      player.celestials.enslaved.hasSecretStudy = true;
      Currency.timeTheorems.add(100);
      if (EnslavedProgress.secretStudy) EnslavedProgress.secretStudy.giveProgress();
      logMsg("🕰 已點擊隱藏研究 TS12 (+100 TT)");
    }

    // 2. FEEL ETERNITY button (replaces Fix Infinity inside Nameless)
    if (player.break && EnslavedProgress.feelEternity && !EnslavedProgress.feelEternity.hasProgress) {
      try {
        Enslaved.feelEternity();
        logMsg("🕰 已觸發 FEEL ETERNITY！");
      } catch (_) {}
    }

    // 3. Discharge stored game time (>= 1 year = 31536000000 ms)
    const ONE_YEAR_MS = 365 * 24 * 3600 * 1000;
    if (EnslavedProgress.storedTime && !EnslavedProgress.storedTime.hasProgress) {
      const stored = player.celestials.enslaved.stored || 0;
      if (stored >= ONE_YEAR_MS) {
        try {
          Enslaved.useStoredTime(false);
          logMsg("🕰 已釋放 >1 年儲存時間！");
        } catch (_) {}
      }
    }

    // 4. EC6 + C10 Combo (cheaper RGs & galaxies without 8th ADs)
    if (EternityChallenge(6).completions >= 5 && EnslavedProgress.challengeCombo && !EnslavedProgress.challengeCombo.hasProgress) {
      if (!EternityChallenge(6).isRunning) {
        if (EternityChallenge(6).isUnlocked) {
          EternityChallenge(6).start(true);
          logMsg("🕰 已於完成 5 次後再次進入 EC6！");
        }
      } else if (!NormalChallenge(10).isRunning) {
        NormalChallenge(10).start();
        logMsg("🕰 已在 EC6 內進入 C10（解鎖組合技）！");
      }
    }

    // 5. Auto-equip Nameless glyph preset if enabled
    if (STATE.autoLoadoutEnabled && STATE.activeLoadout !== "nameless") {
      equipPresetLoadout("nameless", false);
    }

    return true;
  }

  // ---------- Cel-7: Pelle (Doomed Reality) — Full Guide Limits (Ch. 19~22) ----------
  const CEL7_EARLY_TREES = [
    { minTT: 103, tree: "11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,171|0" },
    { minTT: 75,  tree: "11,21,22,32,42,51,61,71,81,91,101,111,123,133,143,151,161,171|0" },
    { minTT: 48,  tree: "11,21,22,32,42,51,61,71,81,91,101,111,123,133|0" },
    { minTT: 11,  tree: "11,21,22,32,42,51,61,71,81,91,101|0" },
    { minTT: 0,   tree: "11,21,22|0" }
  ];
  const CEL7_DILATION_TREE = "11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,71,72,81,82,91,92,101,102,111,123,133,143,151,161,162,171,181,191,192,193,214,201,211,212,213,222,223,226,228,232,234|0";

  function buyPelleUpgradesSmart() {
    if (typeof PelleUpgrade === "undefined") return;
    // Per guide Ch. 19.1: PU11 (AD mult) is #1 highest priority!
    const pu11 = PelleUpgrade.antimatterDimensionMult;
    const pu13 = PelleUpgrade.glyphLevels;
    const pu14 = PelleUpgrade.infConversion;
    const pu15 = PelleUpgrade.galaxyPower;
    const pu12 = PelleUpgrade.timeSpeedMult;
    if (pu11 && pu11.canBeBought) pu11.purchase();

    // Buy affordable one-time QoL / keep upgrades next
    const rebuyKeys = new Set(["antimatterDimensionMult", "timeSpeedMult", "glyphLevels", "infConversion", "galaxyPower"]);
    if (Array.isArray(PelleUpgrade.all)) {
      for (const u of PelleUpgrade.all) {
        if (u && !rebuyKeys.has(u.id) && !u.isBought && u.canBeBought) {
          u.purchase();
          logMsg(`🔥 購買佩勒保留升級：${u.id}`);
        }
      }
    }

    // Remaining rebuyables: PU13/PU14 > PU15 >> skip PU12 (timeSpeedMult) unless <1% RS
    const rs = Currency.realityShards ? Currency.realityShards.value : new Decimal(0);
    const pu11Cap = !pu11 || pu11.isCapped;
    const pu11Cost = pu11 ? pu11.cost : new Decimal("1e308");

    if (pu13 && pu13.canBeBought && (pu11Cap || pu13.cost.lte(pu11Cost.times(0.5)))) pu13.purchase();
    if (pu14 && pu14.canBeBought && (pu11Cap || pu14.cost.lte(pu11Cost.times(0.5)))) pu14.purchase();
    if (pu15 && pu15.canBeBought && (pu11Cap || pu15.cost.lte(pu11Cost.times(0.3)))) pu15.purchase();
    // Skip PU12 (game speed) unless practically free (<1% of current RS) to save RS for walls
    if (pu12 && pu12.canBeBought && rs.times(0.01).gte(pu12.cost)) pu12.purchase();
  }

  function buyGalaxyGeneratorSmart() {
    // 裂痕 4 填滿後，遊戲要玩家按一下「解鎖星系生成器」，這裡代按
    if (!Pelle.hasGalaxyGenerator && PelleRifts.recursion.milestones[2].canBeApplied) {
      player.celestials.pelle.galaxyGenerator.unlocked = true;
      logMsg("🔥 已解鎖星系生成器！");
    }
    if (typeof GalaxyGenerator === "undefined" || !Pelle.hasGalaxyGenerator || typeof GalaxyGeneratorUpgrades === "undefined") return;
    // Per guide Ch. 22.2: prioritize upgrades 3~5 (AM/IP/EP) which don't spend galaxies
    const freeKeys = ["antimatterMult", "IPMult", "EPMult"];
    for (const k of freeKeys) {
      const u = GalaxyGeneratorUpgrades[k];
      if (u && u.canBeBought) u.purchase();
    }
    // Only spend galaxies on upgrades 1~2 when we hold >= 2x their cost (always buy first additive immediately to bootstrap generation > 0/s!)
    const totalGals = (typeof Currency !== "undefined" && Currency.galaxyGeneratorGalaxies)
      ? Currency.galaxyGeneratorGalaxies.value
      : GalaxyGenerator.galaxies;
    const galKeys = ["additive", "multiplicative"];
    for (const k of galKeys) {
      const u = GalaxyGeneratorUpgrades[k];
      if (!u || !u.canBeBought) continue;
      const isBootstrap = k === "additive" && u.boughtAmount === 0;
      if (isBootstrap || new Decimal(u.cost).times(2).lte(totalGals)) u.purchase();
    }
    // 星系數到上限時要抽乾對應的裂痕才會繼續生成
    if (GalaxyGenerator.isCapped && GalaxyGenerator.capRift && !GalaxyGenerator.sacrificeActive) {
      GalaxyGenerator.startSacrifice();
      logMsg("🔥 星系生成器已達上限，開始抽取裂痕");
    }
  }

  function managePelleRifts() {
    if (typeof PelleRifts === "undefined") return;
    const r = {
      vacuum: PelleRifts.vacuum,
      decay: PelleRifts.decay,
      chaos: PelleRifts.chaos,
      recursion: PelleRifts.recursion,
      paradox: PelleRifts.paradox
    };
    const unlocked = key => r[key] && r[key].canBeApplied && !r[key].isMaxed;

    // Choose up to 2 highest-priority rifts for current Pelle stage
    const desired = [];
    const pick = key => {
      if (desired.length < 2 && unlocked(key) && !desired.includes(key)) desired.push(key);
    };

    if (unlocked("paradox")) {
      // Dilation stage: always fill Paradox (Rift 5); pair with Recursion (Rift 4) once EP >= 1e1000 or Paradox >= 50%
      pick("paradox");
      if (unlocked("recursion") && (Currency.eternityPoints.exponent >= 1000 || r.paradox.percentage >= 0.5)) {
        pick("recursion");
      }
      pick("chaos");
      pick("vacuum");
    } else if (unlocked("chaos")) {
      // Eternity stage: rush Chaos 9% (locks Decay) & 15% (unlocks glyph effects)
      if (r.chaos.percentage < 0.09) {
        pick("chaos");
        pick("decay");
      } else if (r.chaos.percentage < 0.15) {
        pick("chaos");
        pick("vacuum");
      } else {
        pick("recursion");
        pick("chaos");
        pick("vacuum");
        pick("decay");
      }
    } else {
      // Pre-Eternity: Decay (Rift 2) & Vacuum (Rift 1)
      pick("decay");
      pick("vacuum");
    }

    // Turn OFF any active rift not in desired first (strictly respects max 2 active rifts)
    for (const key of Object.keys(r)) {
      const rift = r[key];
      if (rift && rift.isActive && !desired.includes(key)) {
        try { rift.toggle(); } catch (_) {}
      }
    }
    // Turn ON desired rifts
    for (const key of desired) {
      const rift = r[key];
      if (rift && !rift.isActive && rift.canBeApplied && !rift.isMaxed) {
        try { rift.toggle(); } catch (_) {}
      }
    }
  }

  function equipPelleSingleGlyph(wantedType) {
    if (typeof Glyphs === "undefined" || typeof PelleRifts === "undefined") return;
    // Pelle unlocks 1 glyph slot at Vacuum Rift 4%
    if (!PelleRifts.vacuum || !PelleRifts.vacuum.milestones[0] || !PelleRifts.vacuum.milestones[0].canBeApplied) return;
    const cur = Glyphs.active[0];
    if (cur && cur.type === wantedType) return;
    const cands = (Glyphs.inventory || []).filter(g => g && g.type === wantedType);
    if (!cands.length) return;
    // 若已裝備其他古文字且裂痕 3 已達 15%（解鎖古文字詞條），非挑戰期間透過末日洗槽切換目標古文字
    if (cur) {
      const chaos15 = PelleRifts.chaos && PelleRifts.chaos.percentage >= 0.15;
      if (!chaos15) return;
      // 末日會清掉永恆挑戰完成次數與 TT，兩個保留升級都買了才能為了換古文字主動末日；
      // 還沒買齊就只勾「重新配置」，等下次本來就要做的末日再順便換
      const keepsProgress = PelleUpgrade.keepEternityChallenges.canBeApplied && PelleUpgrade.timeStudiesNoReset.canBeApplied;
      if (!keepsProgress) {
        player.reality.respec = true;
        return;
      }
      if (EternityChallenge.isRunning || Date.now() - STATE.lastArmageddonAt < 15000) return;
      if (typeof Pelle !== "undefined" && typeof Pelle.armageddon === "function") {
        player.reality.respec = true;
        STATE.lastArmageddonAt = Date.now();
        try {
          Pelle.armageddon(true);
          logMsg(`🔥 佩勒切換古文字（${cur.type} → ${wantedType}），已執行末日卸除`);
        } catch (_) {}
      }
      return;
    }
    cands.sort((a, b) => (b.strength || 1) - (a.strength || 1) || (b.level || 1) - (a.level || 1));
    try {
      Glyphs.equip(cands[0], 0);
      logMsg(`🔥 佩勒單槽裝備古文字：${wantedType}`);
    } catch (_) {}
  }

  function isPelleHoldingTimeGlyph() {
    return typeof Glyphs !== "undefined" && Glyphs.active[0] && Glyphs.active[0].type === "time";
  }

  function getPellePushTree(tt) {
    if (tt >= 11000) return trimTree(CEL7_DILATION_TREE, tt);
    const pushes = CEL7_EC_PLAN.filter(s => s.type === "PUSH" && tt >= s.tt);
    if (pushes.length > 0) return trimTree(pushes[pushes.length - 1].tree, tt);
    return trimTree("11,21,22,32,42,51,61,73,83,93,103,111,123,133,143,151,161,162,171,181,191,211,212|0", tt);
  }

  function getNextCel7ECStep() {
    const tt = totalTT();
    for (let idx = 0; idx < CEL7_EC_PLAN.length; idx++) {
      const step = CEL7_EC_PLAN[idx];
      if (step.type === "EC") {
        if (EternityChallenge(step.ecId).completions < step.comp) return step;
      } else {
        const nextEC = CEL7_EC_PLAN.slice(idx + 1).find(s => s.type === "EC");
        if (nextEC && EternityChallenge(nextEC.ecId).completions >= nextEC.comp) continue;
        if (nextEC && tt >= nextEC.tt) continue;
        const nextStep = CEL7_EC_PLAN[idx + 1];
        if (nextStep && nextStep.type === "PUSH" && tt >= nextStep.tt) continue;
        return step;
      }
    }
    return null;
  }

  function runPelleDilation() {
    configureEternityAutobuyers();
    buyEternityStuff();
    equipPelleSingleGlyph("dilation");

    // Pre-Dilation check (Ch. 21 footer): unlock Dilation once >= 14,700 TT
    if (!PlayerProgress.dilationUnlocked()) {
      ensureStudyTree(CEL7_DILATION_TREE);
      if (TimeStudy.dilation.canBeBought) TimeStudy.dilation.purchase();
      setPhase("🔥 Cel-7 佩勒膨脹前", `TT ${totalTT()} | 裂痕4 ${(PelleRifts.recursion.percentage * 100).toFixed(1)}%`);
      doSmartCrunchAndPush();
      eternityAtBestRate();
      return;
    }

    ensureStudyTree(CEL7_DILATION_TREE);
    // 遺物達 3.8e7 才能在佩勒中膨脹；沒有膨脹就拿不到 TP，裂痕 5 也不會開
    if (Pelle.canDilateInPelle && !player.dilation.active) {
      startDilatedEternity(true);
      return;
    }
    tryUnlockTimeDimensions();
    maxAllTimeDimensions();
    TimeTheorems.buyMax(true);

    // Ch. 22.1: pause DU spending at 1e15 / 1e25 / 1e50 DT until Paradox Rift hits 15% / 25% / 50%
    const dtExp = Currency.dilatedTime.exponent;
    const pPct = PelleRifts.paradox ? PelleRifts.paradox.percentage : 0;
    const holdForParadox =
      (dtExp >= 15 && pPct < 0.15) ||
      (dtExp >= 25 && pPct < 0.25) ||
      (dtExp >= 50 && pPct < 0.50);

    if (!holdForParadox) {
      // One-time DUs first, then rebuyable priority: DU4 > DU1 > DU5 > DU6 > DU2 (DU3 only after Paradox >= 50%)
      const duOrder = [
        "doubleGalaxies", "tdMultReplicanti", "ndMultDT", "ipMultDT",
        "timeStudySplit", "dilationPenalty", "ttGenerator", "galaxyThresholdPelle", "flatDilationMult",
        "dtGainPelle", "dtGain", "galaxyMultiplier", "tickspeedPower", "galaxyThreshold"
      ];
      if (pPct >= 0.50) duOrder.push("tachyonGain");
      for (const k of duOrder) {
        const u = DilationUpgrade[k];
        if (u && u.canBeBought) u.purchase();
      }
    }

    // Buy Tesseracts at Galaxy Generator end-game (~1e12 galaxies)
    if (typeof Tesseracts !== "undefined" && Tesseracts.canBuyTesseract) {
      try { Tesseracts.buyTesseract(); } catch (_) {}
    }

    setPhase("🔥 Cel-7 佩勒膨脹終局", `DT ${safeFormat(Currency.dilatedTime.value)} | 裂痕5 ${(pPct * 100).toFixed(1)}%${holdForParadox ? " (存DT填裂痕5)" : ""}`);
    doSmartCrunchAndPush();
    eternityAtBestRate();
  }

  function runPelle() {
    if (typeof GameEnd !== "undefined" && GameEnd.creditsEverClosed) {
      setPhase("🏆 全遊戲通關！", "佩勒終局已完成");
      return;
    }

    // 佩勒中成就失效，開局只有 10 反物質，剛好買 1 個第一維度；「全部買滿」湊不齊 10 個會直接跳過
    if (AntimatterDimension(1).amount.eq(0)) buyOneDimension(1);

    buyPelleUpgradesSmart();
    buyGalaxyGeneratorSmart();
    managePelleRifts();

    // Strike 1 pre-crunch safety (Ch. 19.2):
    // 1) Before 2nd remnant at 5e13 AM, don't reset with DimBoost — armageddon first
    // 2) At 1.8e308 AM before Strike 1, armageddon once for ~118 remnants before crunching
    const now = Date.now();
    const curRem = Currency.remnants ? Currency.remnants.value : 0;
    const gainRem = (typeof Pelle !== "undefined" && Pelle.remnantsGain) ? Pelle.remnantsGain : 0;
    if (!PelleStrikes.infinity.hasStrike) {
      if (Player.canCrunch && curRem < 100 && gainRem >= 80 && typeof Pelle.armageddon === "function") {
        STATE.lastArmageddonAt = now;
        try { Pelle.armageddon(true); logMsg(`🔥 衝擊1前末日：+${safeFormat(gainRem)} 遺物`); } catch (_) {}
        return;
      }
    }

    // Safe periodic Armageddon when remnants jump >= 10x (skip while inside EC or holding DT for Paradox)
    if (now - STATE.lastArmageddonAt > 30000 && !EternityChallenge.isRunning && typeof Pelle !== "undefined" && typeof Pelle.armageddon === "function") {
      if (gainRem > 0 && (curRem === 0 || gainRem >= curRem * 10)) {
        STATE.lastArmageddonAt = now;
        try { Pelle.armageddon(true); logMsg(`🔥 執行世界末日！+${safeFormat(gainRem)} 遺物`); } catch (_) {}
        return;
      }
    }

    // Equip Power glyph once Vacuum 4% unlocks the slot (before Chaos 15%)
    if (PelleRifts.chaos && PelleRifts.chaos.percentage < 0.15) {
      equipPelleSingleGlyph("power");
    }

    // Pre-Eternity inside Pelle reuses our Stage 1~5 dynamic limits (Stage 2 1G/8DB, Stage 3 提升:關/0/7/0/8, Stage 4 0/(maxG-5))
    if (!hasInfinity()) {
      // Ch. 19.2: before 2nd remnant at 5e13 AM, hold DimBoosts so we grab remnant #2 first
      if (!PelleStrikes.infinity.hasStrike && curRem < 2 && Currency.antimatter.exponent >= 12) {
        if (gainRem >= 2) {
          STATE.lastArmageddonAt = now;
          try { Pelle.armageddon(true); } catch (_) {}
          return;
        }
        buyDimensionsSmart(false);
        return;
      }
      runPreInfinity();
    } else if (!player.break) {
      runFirstInfinityToBreak();
    } else if (!BreakInfinityUpgrade.galaxyBoost.isBought) {
      runBreakInfinity();
    } else if (!Replicanti.areUnlocked) {
      runInfinityChallenges();
    } else if (!hasEternity()) {
      runReplicantiToEternity();
    } else if (totalTT() < 143 && !allECsDone()) {
      // Ch. 20: Cel-7 Early Eternity (1 EP -> 143 TT)
      configureEternityAutobuyers();
      // Time Glyph key limit (Ch. 20.1): keep EP unspent when holding Time glyph at >= 1e15 EP
      const holdTDForTimeGlyph = isPelleHoldingTimeGlyph() && Currency.eternityPoints.exponent >= 15;
      if (holdTDForTimeGlyph) {
        for (const ab of Autobuyer.timeDimension.zeroIndexed) ab.isActive = false;
      } else {
        maxAllTimeDimensions();
      }
      TimeTheorems.buyMax(true);
      for (const eu of [
        EternityUpgrade.idMultEP, EternityUpgrade.idMultEternities,
        EternityUpgrade.idMultICRecords, EternityUpgrade.tdMultAchs,
        EternityUpgrade.tdMultTheorems, EternityUpgrade.tdMultRealTime
      ]) {
        if (eu.canBeBought) eu.purchase();
      }
      if (Replicanti.areUnlocked) {
        ReplicantiUpgrade.chance.purchase();
        ReplicantiUpgrade.interval.purchase();
        ReplicantiUpgrade.galaxies.purchase();
        if (Replicanti.galaxies.canBuyMore) buyReplicantiGalaxy();
      }
      InfinityDimensions.buyMax();
      InfinityUpgrade.ipMult.buyMax();

      const tt = totalTT();
      const picked = CEL7_EARLY_TREES.find(x => tt >= x.minTT) || CEL7_EARLY_TREES[CEL7_EARLY_TREES.length - 1];
      ensureStudyTree(picked.tree);
      setPhase("🔥 Cel-7 永恆開局", `TT ${tt} / 143 | EP ${safeFormat(Currency.eternityPoints.value)}${holdTDForTimeGlyph ? " (關自動TD保EP)" : ""}`);
      doSmartCrunchAndPush();
      if (Player.canEternity && (Currency.eternityPoints.lt(10) || gainedEternityPoints().gte(Currency.eternityPoints.value.times(2)))) {
        eternity(false, true);
      }
    } else if (!allECsDone()) {
      const step = getNextCel7ECStep();
      if (!step) return;
      configureEternityAutobuyers();

      const holdTDForTimeGlyph = isPelleHoldingTimeGlyph() && Currency.eternityPoints.exponent >= 15;
      if (holdTDForTimeGlyph) {
        for (const ab of Autobuyer.timeDimension.zeroIndexed) ab.isActive = false;
      } else {
        maxAllTimeDimensions();
      }
      TimeTheorems.buyMax(true);
      for (const eu of [
        EternityUpgrade.idMultEP, EternityUpgrade.idMultEternities,
        EternityUpgrade.idMultICRecords, EternityUpgrade.tdMultAchs,
        EternityUpgrade.tdMultTheorems, EternityUpgrade.tdMultRealTime
      ]) {
        if (eu.canBeBought) eu.purchase();
      }

      // Equip recommended Cel-7 glyph if slot is free
      if (step.glyph) equipPelleSingleGlyph(step.glyph);

      const tt = totalTT();
      if (EternityChallenge.isRunning) {
        const curEC = EternityChallenge.current;
        setPhase("🔥 Cel-7 佩勒 EC", `${step.label} (${step.glyph || "Infin"}) | IP ${safeFormat(Currency.infinityPoints.value)}`);

        // Cel-7 EC-specific limits:
        if (curEC.id === 4) {
          // EC4：大坍縮次數有限，不能一直坍縮
          if (Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
          if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(true);
          if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(true);
          maxAll();
          crunchInsideEC4(curEC);
          if (Player.canEternity) eternity(false, true);
          return;
        }
        if (curEC.id === 8) {
          // EC8: disable ID & Replicanti autobuyers, buy ID1 only, chance cap 10%/5%/3%
          for (const ab of Autobuyer.infinityDimension.zeroIndexed) ab.isActive = false;
          for (const ab of Autobuyer.replicantiUpgrade.zeroIndexed) ab.isActive = false;
          if (InfinityDimension(1).isUnlocked) InfinityDimension(1).buyMax();
          const chanceCap = curEC.completions >= 4 ? 0.03 : (curEC.completions === 3 ? 0.05 : 0.10);
          if (ReplicantiUpgrade.chance.value < chanceCap) ReplicantiUpgrade.chance.purchase();
          ReplicantiUpgrade.galaxies.purchase();
          ReplicantiUpgrade.interval.purchase();
        }
        if (curEC.id === 10) {
          // EC10: hold C to rapidly build Infinities
          maxAll();
          if (Player.canCrunch) bigCrunchResetRequest(true);
          if (Player.canEternity) eternity(false, true);
          return;
        }
        if (curEC.id === 12 && Autobuyer.eternity.isUnlocked) {
          Autobuyer.eternity.isActive = true;
          Autobuyer.eternity.mode = AUTO_ETERNITY_MODE.AMOUNT;
          Autobuyer.eternity.amount = new Decimal(0);
        }

        if (Player.canEternity) eternity(false, true);
        else doSmartCrunchAndPush();
        return;
      }

      // Check TT threshold before entering next Cel-7 EC
      if (tt < step.tt) {
        setPhase("🔥 Cel-7 累積 TT", `目前 ${tt} / ${step.tt} TT（為了 ${step.label}，建議古文字 ${step.glyph}）`);
        ensureStudyTree(getPellePushTree(tt), false, true);
        doSmartCrunchAndPush();
        if (Player.canEternity && gainedEternityPoints().gte(Currency.eternityPoints.value.times(2))) {
          eternity(false, true);
        }
        return;
      }

      setPhase("🔥 Cel-7 佩勒推進", `準備 ${step.label} (${step.tt} TT, ${step.glyph})`);
      ensureStudyTree(step.tree);
      if (step.type === "EC") {
        const ecStudy = TimeStudy.eternityChallenge(step.ecId);
        if (!EternityChallenge(step.ecId).isUnlocked && ecStudy.canBeBought) ecStudy.purchase();
        if (EternityChallenge(step.ecId).isUnlocked) EternityChallenge(step.ecId).start(true);
        else doSmartCrunchAndPush();
      } else {
        doSmartCrunchAndPush();
        if (Player.canEternity && gainedEternityPoints().gte(Currency.eternityPoints.value.times(2))) {
          eternity(false, true);
        }
      }
    } else {
      runPelleDilation();
    }
  }

  // ========== v2.5: Automator Co-op Engine ==========
  function findAutomatorScriptByKeywords(keywordGroups) {
    try {
      const raw = player && player.reality && player.reality.automator && player.reality.automator.scripts;
      if (!raw) return null;
      const list = Array.isArray(raw) ? raw : Object.values(raw);
      for (const kw of keywordGroups) {
        const norm = kw.toLowerCase().replace(/\s+/g, "");
        const hit = list.find(sc => sc && typeof sc.name === "string" && sc.name.toLowerCase().replace(/\s+/g, "").includes(norm));
        if (hit && hit.id !== undefined) return { id: hit.id, name: hit.name };
      }
    } catch (_) {}
    return null;
  }

  function importNinjaAutomatorBundle() {
    try {
      const auto = player && player.reality && player.reality.automator;
      if (!auto || !NINJA_AUTOMATOR_BUNDLE) {
        logMsg("⚠️ 尚未載入存檔，無法匯入自動機腳本");
        return { addedScripts: 0, addedConstants: 0 };
      }
      // 1. Add any missing constants without overwriting user's customized ones
      let addedConstants = 0;
      const consts = auto.constants || (auto.constants = {});
      const sortOrder = Array.isArray(auto.constantSortOrder) ? auto.constantSortOrder : (auto.constantSortOrder = []);
      for (const [k, v] of Object.entries(NINJA_AUTOMATOR_BUNDLE.constants || {})) {
        if (!Object.prototype.hasOwnProperty.call(consts, k)) {
          if (typeof AutomatorBackend !== "undefined" && typeof AutomatorBackend.modifyConstant === "function") {
            AutomatorBackend.modifyConstant(k, v);
          } else {
            consts[k] = v;
            if (!sortOrder.includes(k)) sortOrder.push(k);
          }
          addedConstants++;
        }
      }

      // 2. Add any missing Ninja scripts (deduplicated by normalized name)
      const existingNames = new Set(
        Object.values(auto.scripts || {})
          .filter(sc => sc && typeof sc.name === "string")
          .map(sc => sc.name.toLowerCase().replace(/\s+/g, ""))
      );
      let addedScripts = 0;
      for (const sc of (NINJA_AUTOMATOR_BUNDLE.scripts || [])) {
        const norm = sc.name.toLowerCase().replace(/\s+/g, "");
        if (existingNames.has(norm)) continue;
        if (typeof AutomatorData !== "undefined" && typeof AutomatorData.createNewScript === "function") {
          AutomatorData.createNewScript(sc.content, sc.name);
        } else {
          const ids = Object.keys(auto.scripts || {}).map(Number).filter(Number.isFinite);
          const nextId = ids.length ? Math.max(...ids) + 1 : 1;
          auto.scripts[nextId] = { id: nextId, name: sc.name, content: sc.content };
        }
        existingNames.add(norm);
        addedScripts++;
      }

      // 遊戲另有一份腳本清單，不重新載入的話，剛匯入的腳本要等重新整理頁面才跑得起來
      if (addedScripts > 0) AutomatorBackend.initializeFromSave();
      if (addedScripts > 0 && auto.state) {
        auto.state.repeat = true;
        auto.state.forceRestart = true;
      }
      if (addedScripts > 0 || addedConstants > 0) {
        logMsg(`📥 已匯入 ${addedScripts} 份 Ninja 自動機腳本與 ${addedConstants} 個常數！`);
      } else {
        logMsg("✅ Ninja 自動機腳本與常數已完整存在，無需重複匯入");
      }
      return { addedScripts, addedConstants };
    } catch (e) {
      logMsg(`⚠️ 匯入 Ninja 自動機失敗：${e && e.message ? e.message : e}`);
      return { addedScripts: 0, addedConstants: 0 };
    }
  }

  function getDesiredCoopScript() {
    if (isSolvingR154()) {
      const sc = findOrImportAutomatorScript(["realfast", "real fast"]);
      if (sc) return { ...sc, reason: "成就 r154（5 秒內現實）" };
    }
    if (STATE.effarigMode === "ppFast" && !isInCelestialReality()) {
      const sc = findOrImportAutomatorScript(["ppfast", "pp fast"]);
      if (sc) return { ...sc, reason: "1e24 RM 速刷技能點數（PP）" };
    }
    if (typeof Teresa !== "undefined" && Teresa.isRunning) {
      const sc = findOrImportAutomatorScript(["cel1"]);
      if (sc) return { ...sc, reason: "Cel-1 特蕾莎首次現實" };
    }
    if (typeof V !== "undefined" && V.isRunning) {
      const sc = findOrImportAutomatorScript(["cel4"]);
      if (sc) return { ...sc, reason: "Cel-4 V 挑戰" };
    }
    if (typeof Laitela !== "undefined" && Laitela.isRunning) {
      const sc = findOrImportAutomatorScript(["cel6", "cel5"]);
      if (sc) return { ...sc, reason: "Cel-6 萊特拉現實（跳過膨脹）" };
    }
    if ((typeof Ra !== "undefined" && Ra.isUnlocked) || (typeof Laitela !== "undefined" && Laitela.isUnlocked)) {
      const sc = findOrImportAutomatorScript(["cel5", "cel6"]);
      if (sc) return { ...sc, reason: "Cel-5/Cel-6 後期推進" };
    }
    if (Currency.realityMachines.gte(1e9) || player.reality.maxRM.gte(1e9)) {
      const sc = findOrImportAutomatorScript(["e9toe60", "e9 to e60"]);
      if (sc) return { ...sc, reason: "e9~e60 RM 推進" };
    }
    const sacObj = player && player.reality && player.reality.glyphs && player.reality.glyphs.sac;
    const hasGlyphSac = (sacObj && Object.values(sacObj).some(v => new Decimal(v).gt(0))) ||
      (typeof GlyphSacrificeHandler !== "undefined" && GlyphSacrificeHandler.canSacrifice) ||
      player.realities >= 30 || Currency.realityMachines.gte(1e4);
    if (hasGlyphSac) {
      const sc = findOrImportAutomatorScript(["glyphsac", "glyph sac"]);
      if (sc) return { ...sc, reason: "符文獻祭 → e9 RM" };
    }
    const pre = findOrImportAutomatorScript(["preecr", "pre ecr"]);
    if (pre) return { ...pre, reason: "自動機解鎖 → 符文獻祭前" };
    return null;
  }

  function syncCel4AutomatorConstants() {
    try {
      const consts = player && player.reality && player.reality.automator && player.reality.automator.constants;
      if (!consts) return;
      const inV = typeof V !== "undefined" && V.isRunning;
      const preset = inV ? detectNextVAchievementPreset() : "";
      const desired = {
        SE7EN: preset === "se7en" ? "1" : "0",
        MATTER: preset === "matterception" ? "1" : "0",
        YOUNG: preset === "youngBoy" ? "1" : "0"
      };
      for (const [k, v] of Object.entries(desired)) {
        if (Object.prototype.hasOwnProperty.call(consts, k) && String(consts[k]) !== v) {
          consts[k] = v;
          logMsg(`🔧 切換自動機常數 ${k} = ${v}`);
        }
      }
    } catch (_) {}
  }

  function runAutomatorCoopTick() {
    if (!STATE.automatorCoop) { STATE.coopScriptName = ""; return false; }
    if (typeof Player === "undefined" || !Player.automatorUnlocked) { STATE.coopScriptName = ""; return false; }
    if (typeof AutomatorBackend === "undefined") return false;
    if (typeof Pelle !== "undefined" && Pelle.isDoomed) return false;
    if (typeof Enslaved !== "undefined" && Enslaved.isRunning) return false;
    if (typeof Effarig !== "undefined" && Effarig.isRunning) return false;

    // 先買齊技能樹、現實/虛幻升級與天神升級（含鹿頸長 RS 解鎖、14/31/40/15 權重與技能點商店），讓階段判斷同一 tick 即刻生效
    buyPerksSmart();
    buyRealityAndImaginaryUpgrades();
    maintainCelestials();

    // 鹿頸長階段（1e24 RM 起，解鎖鹿頸長古文字前）同步階段模式、黑洞充能與古文字切換
    const effPlan = syncEffarigPhaseDuringCoop();
    if (typeof Effarig !== "undefined" && Effarig.isRunning) return true;

    const target = getDesiredCoopScript();
    if (!target) {
      STATE.coopScriptName = "未找到匹配腳本";
      return false;
    }

    // Companion tasks that Automator does not handle
    maintainBlackHoles();
    if (isSolvingR154()) {
      if (!BlackHoles.arePaused) BlackHoles.togglePause();
      if (typeof BLACK_HOLE_PAUSE_MODE !== "undefined") player.blackHoleAutoPauseMode = BLACK_HOLE_PAUSE_MODE.PAUSE_BEFORE_BH1;
    } else if ((Currency.realityMachines.gte(1e9) || player.reality.maxRM.gte(1e9)) && typeof BLACK_HOLE_PAUSE_MODE !== "undefined") {
      if (BlackHoles.arePaused) BlackHoles.togglePause();
      player.blackHoleAutoPauseMode = BLACK_HOLE_PAUSE_MODE.NO_PAUSE;
    }
    maintainGlyphs(true);

    // 交接給自動機協作（特別是剛解鎖鹿頸長從 runEarlyReality 切入時）必須確保 TT、時間維度等自動購買器已開啟，
    // 否則前階段關掉的 Autobuyer.timeTheorem / timeDimension 會讓 Ninja e9 to e60 卡死在 0 TT
    if (typeof V === "undefined" || !V.isRunning) {
      buyForAutomator();
    } else {
      player.auto.autobuyersOn = true;
      for (const ab of [Autobuyer.ipMult, Autobuyer.epMult, Autobuyer.timeTheorem]) {
        if (ab && ab.isUnlocked) ab.isActive = true;
      }
      for (const group of [Autobuyer.replicantiUpgrade, Autobuyer.infinityDimension, Autobuyer.timeDimension, Autobuyer.dilationUpgrade]) {
        if (group && group.zeroIndexed) {
          for (const ab of group.zeroIndexed) if (ab && ab.isUnlocked) ab.isActive = true;
        }
      }
      if (PlayerProgress.dilationUnlocked()) {
        buyDilationStuff();
        if (typeof TimeStudy !== "undefined" && TimeStudy.reality && !TimeStudy.reality.isBought && TimeStudy.reality.canBeBought) {
          TimeStudy.reality.purchase();
        }
      }
    }

    // Sync V challenge constants (SE7EN / MATTER / YOUNG) & v2.6 glyph filter gate
    syncCel4AutomatorConstants();
    const filterTarget = (typeof V !== "undefined" && V.isRunning)
      ? (detectNextVAchievementPreset() || STATE.activeLoadout)
      : (typeof Teresa !== "undefined" && Teresa.isRunning
          ? "teresa"
          : (typeof Laitela !== "undefined" && Laitela.isRunning
              ? "cel6Reality"
              : (typeof Ra !== "undefined" && Ra.isRunning
                  ? "raMemory"
                  : (effPlan && effPlan.filterPreset ? effPlan.filterPreset : STATE.activeLoadout))));
    const gate = syncAutoGlyphFilter(filterTarget);
    if (gate) {
      if (!gate.allMatched) {
        STATE.waitingForGlyphs = true;
      } else {
        if (STATE.waitingForGlyphs && STATE.autoLoadoutEnabled && !effPlan) {
          equipPresetLoadout(filterTarget, false);
          logMsg(`✅ 目標符文已全數符合 ${gate.label}（${gate.matched}/${gate.total}），繼續推進！`);
        }
        STATE.waitingForGlyphs = false;
      }
    }
    if (typeof V !== "undefined" && V.isRunning && STATE.autoLoadoutEnabled) {
      const vPreset = detectNextVAchievementPreset();
      if (vPreset && STATE.activeLoadout !== vPreset && (!gate || gate.allMatched)) {
        equipPresetLoadout(vPreset, false);
      }
    }

    // 速刷 PP 模式開重複執行，確保每次 0.3 秒現實後立刻從頭再跑
    if (player && player.reality && player.reality.automator && player.reality.automator.state) {
      player.reality.automator.state.repeat = STATE.effarigMode === "ppFast";
      player.reality.automator.state.forceRestart = true;
    }

    // Ensure matching Automator script is active & running
    const now = Date.now();
    const curId = AutomatorBackend.state ? AutomatorBackend.state.topLevelScript : null;
    const switchCooldown = (isSolvingR154() || STATE.effarigMode === "ppFast") ? 500 : 3000;
    if ((curId !== target.id || !AutomatorBackend.isRunning) && now - STATE.lastCoopSwitchAt > switchCooldown) {
      STATE.lastCoopSwitchAt = now;
      try {
        AutomatorBackend.start(target.id, typeof AUTOMATOR_MODE !== "undefined" ? AUTOMATOR_MODE.RUN : 0, true);
        logMsg(`🤝 自動機協作切換：${target.name}（${target.reason}）`);
      } catch (_) {}
    }
    STATE.coopScriptName = target.name;
    if (isSolvingR154()) {
      setPhase("⚡ 挑戰成就 r154（5 秒內現實）", `${target.name}｜遊戲時間 ${Time.thisReality.totalSeconds.toFixed(2)}s / 5s｜EP ${safeFormat(Currency.eternityPoints.value)}`);
    } else if (STATE.effarigMode === "ppFast") {
      setPhase("⚡ Cel-2 速刷技能點數（PP）", `PP ${safeFormat(new Decimal(Currency.perkPoints.value))}｜${target.name}｜現實 #${player.realities}`);
    } else if (STATE.effarigMode === "rsFarm") {
      setPhase("🦌 Cel-2 刷遺跡碎片（RS）", `TRIPD｜目前 RS ${safeFormat(new Decimal(Currency.relicShards.value))}（本輪 +${safeFormat(new Decimal(Effarig.shardsGained))}）`);
    } else if (STATE.effarigMode === "bhCharge") {
      setPhase("🕳 Cel-3 存黑洞時間（準備鹿頸長第 3 層）", `已存 ${safeFormat(new Decimal(getStoredBlackHoleYears()))} / 1.00e20 年`);
    } else {
      const waitSuffix = (gate && !gate.allMatched) ? `｜⏳ 缺符文 ${gate.missingSummary}` : "";
      setPhase("🤝 自動機協作模式", `接管腳本：${target.name}（${target.reason}）${waitSuffix}`);
    }
    return true;
  }

  function runEarlyReality() {
    if (player.realities === 0) {
      performReality();
      return;
    }
    buyPerksSmart();
    buyRealityPurchases();
    giveUpRU54IfSlow();
    giveUpTeresaIfSlow();
    giveUpR154IfSlow();
    if (shouldAttemptR154() && !STATE.r154Attempting && Time.thisRealityRealTime.totalSeconds < 5) {
      if (startR154Attempt()) return;
    }
    equipPlannedGlyphs();
    sacrificeSpareGlyphs();
    // 買完 RU44（古文字獻祭）後若倉庫已滿，自動清理最差的未保護古文字，避免 40/40 卡死現實
    if (typeof GlyphSacrificeHandler !== "undefined" && GlyphSacrificeHandler.canSacrifice &&
      typeof GameCache !== "undefined" && GameCache.glyphInventorySpace && GameCache.glyphInventorySpace.value === 0) {
      if (typeof Glyphs.autoClean === "function") {
        try { Glyphs.autoClean(1, true); } catch (_) {}
      }
      if (GameCache.glyphInventorySpace.value === 0) {
        const unprotected = (Glyphs.inventory || []).filter(g => g && g.type !== "companion" && g.type !== "cursed" && g.idx >= (Glyphs.protectedSlots || 0));
        if (unprotected.length) {
          const kept = getKeptGlyphs();
          unprotected.sort((a, b) => kept.has(a) - kept.has(b) || getEarlyGlyphScore(a) - getEarlyGlyphScore(b));
          try { GlyphSacrificeHandler.sacrificeGlyph(unprotected[0], true); } catch (_) {}
        }
      }
    }
    manageBlackHole();
    manageAutoAchievements();
    if (isReadyForNextReality()) {
      performReality();
      return;
    }
    // 成就清空後開局只有 10 反物質，整組 10 個買不起，自動購買器不會動；先單買讓產量起來
    if (Currency.antimatter.lt(1e15) && !InfinityChallenge.isRunning) buyDimensionsSmart(false);
    if (farmForRealityUpgrade()) {
      if (Player.automatorUnlocked && AutomatorBackend.isRunning) AutomatorBackend.stop();
      return;
    }
    if (runEarlyAutomator()) return;
    runMainProgression();
  }

  // 第一次特蕾莎的現實也走同一套，只是從頭就交給自動機
  const isFirstTeresaRun = () => Teresa.isRunning && !Teresa.runCompleted;
  const isBeforeEffarig = () => !Teresa.isUnlocked || isFirstTeresaRun() || (!TeresaUnlocks.effarig.isUnlocked && !isInCelestialReality());

  // ========== 成就 r154（1e16 RM：遊戲時間 5 秒內現實，攻略 13.2） ==========
  const R154_RETRY_REALITIES = 10;
  const R154_MAX_REAL_SECONDS = 180;
  const canRunRealFast = () => STATE.automatorCoop && Player.automatorUnlocked && findOrImportAutomatorScript(["realfast", "real fast"]) !== null;

  function shouldAttemptR154() {
    if (Achievement(154).isUnlocked || isInCelestialReality() || player.realities < STATE.r154RetryAt) return false;
    if (!Teresa.runCompleted && !TeresaUnlocks.effarig.isUnlocked) return false;
    if (player.reality.maxRM.lt(1e16)) return false;
    if (!canRunRealFast()) return false;
    return isR154SetReady(getOwnGlyphs());
  }

  // 必須先暫停黑洞再裝備 PPPPP 並重置現實，確保開局即滿裝且遊戲時間由 0.00s 起算
  function startR154Attempt() {
    if (!shouldAttemptR154()) return false;
    if (!BlackHoles.arePaused) BlackHoles.togglePause();
    if (typeof BLACK_HOLE_PAUSE_MODE !== "undefined") player.blackHoleAutoPauseMode = BLACK_HOLE_PAUSE_MODE.PAUSE_BEFORE_BH1;
    if (typeof Autobuyer !== "undefined" && Autobuyer.reality && Autobuyer.reality.isUnlocked) Autobuyer.reality.isActive = false;

    const picked = pickR154Glyphs(getOwnGlyphs());
    if (picked.length < Glyphs.activeSlotCount) return false;
    if (Glyphs.activeWithoutCompanion.some(g => !picked.includes(g))) {
      player.reality.respec = true;
      beginProcessReality(getRealityProps(true));
    }
    for (const glyph of picked) {
      if (Glyphs.active.includes(glyph) || !Glyphs.inventory.includes(glyph)) continue;
      const slot = [...Array(Glyphs.activeSlotCount).keys()].find(i => !Glyphs.active[i]);
      if (slot === undefined) break;
      Glyphs.equip(glyph, slot);
    }
    player.reality.respec = false;
    beginProcessReality(getRealityProps(true));
    player.reality.respec = true; // 這次現實完成後自動卸除 PPPPP
    STATE.r154Attempting = true;
    const rf = findOrImportAutomatorScript(["realfast", "real fast"]);
    if (rf && typeof AutomatorBackend !== "undefined") {
      if (player.reality.automator && player.reality.automator.state) {
        player.reality.automator.state.repeat = false;
        player.reality.automator.state.forceRestart = true;
      }
      STATE.lastCoopSwitchAt = Date.now();
      try { AutomatorBackend.start(rf.id, typeof AUTOMATOR_MODE !== "undefined" ? AUTOMATOR_MODE.RUN : 0, true); } catch (_) {}
    }
    logMsg(`⚡ 開始挑戰成就 r154（5 秒內現實）：已暫停黑洞、裝備 ${picked.map(getGlyphCode).join(" ")} 並啟動 Ninja RealFast`);
    return true;
  }

  function giveUpR154IfSlow() {
    if (!STATE.r154Attempting) return;
    if (Achievement(154).isUnlocked) {
      STATE.r154Attempting = false;
      if (BlackHoles.arePaused) BlackHoles.togglePause();
      if (typeof BLACK_HOLE_PAUSE_MODE !== "undefined") player.blackHoleAutoPauseMode = BLACK_HOLE_PAUSE_MODE.NO_PAUSE;
      logMsg("🏆 完成成就 r154（I am speed，遊戲時間 5 秒內現實）！");
      return;
    }
    if (Time.thisReality.totalSeconds <= 5 && Time.thisRealityRealTime.totalSeconds <= R154_MAX_REAL_SECONDS) return;
    const reason = Time.thisReality.totalSeconds > 5
      ? `遊戲時間已超過 5 秒（${Time.thisReality.totalSeconds.toFixed(1)}s）`
      : `實際時間已超過 ${R154_MAX_REAL_SECONDS} 秒`;
    STATE.r154Attempting = false;
    STATE.r154RetryAt = player.realities + R154_RETRY_REALITIES;
    if (typeof AutomatorBackend !== "undefined" && AutomatorBackend.isRunning) AutomatorBackend.stop();
    if (BlackHoles.arePaused) BlackHoles.togglePause();
    if (typeof BLACK_HOLE_PAUSE_MODE !== "undefined") player.blackHoleAutoPauseMode = BLACK_HOLE_PAUSE_MODE.NO_PAUSE;
    player.reality.respec = true;
    beginProcessReality(getRealityProps(true));
    resetRunStateForNewReality();
    logMsg(`⏭ r154 本次嘗試中止（${reason}），恢復正常推進，第 ${STATE.r154RetryAt} 次現實後重試`);
  }

  // ========== 特蕾莎的現實（攻略 13.2） ==========
  const TERESA_MAX_SECONDS = 6 * 3600;
  const TERESA_RETRY_REALITIES = 10;
  // 裡面要靠自動機的 Cel1 腳本推，沒開協作模式或沒有這份腳本就不進去，也不會把自己進場的人踢出來
  const canRunCel1 = () => STATE.automatorCoop && Player.automatorUnlocked && findOrImportAutomatorScript(["cel1"]) !== null;
  function shouldEnterTeresa() {
    if (!TeresaUnlocks.run.isUnlocked || Teresa.runCompleted || isInCelestialReality() || player.realities < STATE.teresaRetryAt) return false;
    if (!canRunCel1()) return false;
    return isTeresaSetReady(getOwnGlyphs());
  }

  // 剛現實完才進去：進場會重置這一次現實，這時沒有進度可以損失
  function enterTeresaReality() {
    if (!shouldEnterTeresa()) return false;
    beginProcessReality(getRealityProps(true));
    Teresa.initializeRun();
    logMsg("🔮 進入特蕾莎的現實");
    return true;
  }

  // 古文字不夠強時會一直推不到現實，先離開刷幾次再試
  function giveUpTeresaIfSlow() {
    if (!isFirstTeresaRun() || !canRunCel1() || isRealityAvailable() || Time.thisRealityRealTime.totalSeconds < TERESA_MAX_SECONDS) return;
    beginProcessReality(getRealityProps(true));
    STATE.teresaRetryAt = player.realities + TERESA_RETRY_REALITIES;
    resetRunStateForNewReality();
    logMsg(`⏭ 特蕾莎的現實推了 ${TERESA_MAX_SECONDS / 3600} 小時還不能現實，先離開，第 ${STATE.teresaRetryAt} 次現實後再試`);
  }

  // 獎勵看離開當下的反物質，要等漲不動、又剛好在最高點附近才離開
  function isTeresaRunDone() {
    if (!isRealityAvailable() || GlyphSelection.active) return false;
    const am = Currency.antimatter.value.clampMin(1).log10();
    if (am > STATE.teresaPeak.am * 1.02) STATE.teresaPeak = { am, at: Date.now() };
    return Date.now() - STATE.teresaPeak.at > 600000 && am >= STATE.teresaPeak.am * 0.99;
  }

  // ========== Cel-2 鹿頸長（1e24 RM 起：速刷 PP、刷 RS、換古文字、三層試煉，攻略第十四章） ==========
  const YEAR_MS = 365 * 24 * 3600 * 1000;
  const EFFARIG_L3_BH_YEARS = 1e20;
  const EFFARIG_MAX_SECONDS = 20 * 60;
  const EFFARIG_RETRY_REALITIES = 10;
  const EFFARIG_L2_TREE = "11,21,22,31,32,33,41,42,51,61,62,72,82,92,102,111,123,133,143,151,161,162,171,181";
  const EFFARIG_L3_FULL_TREE = "11,21,22,31,32,33,41,42,51,61,62,72,82,92,102,111,123,133,143,151,161,162,171,181,191,192,193,201,211,212,213,214,222,224,225,228,232,234,71,81,91,101,73,83,93,103";

  const canRunPPFast = () => STATE.automatorCoop && Player.automatorUnlocked && findOrImportAutomatorScript(["ppfast", "pp fast"]) !== null;

  function getStoredBlackHoleYears() {
    const stored = (typeof player !== "undefined" && player.celestials && player.celestials.enslaved) ? (player.celestials.enslaved.stored || 0) : 0;
    return stored / YEAR_MS;
  }

  // 攻略 14.1：1e24 RM 起用 DRRRR + Ninja PPFast 買完 <1000 PP 商店升級（並優先買第 1 級 autoSpeed = 1000 PP）
  function needsEffarigPPFarm() {
    if (typeof TeresaUnlocks === "undefined" || !TeresaUnlocks.effarig.isUnlocked) return false;
    if (typeof PerkShopUpgrade === "undefined") return false;
    if (typeof Ra !== "undefined" && Ra.isUnlocked) return false;
    const autoSpeedDone = !PerkShopUpgrade.autoSpeed || PerkShopUpgrade.autoSpeed.isCapped || PerkShopUpgrade.autoSpeed.boughtAmount >= 1;
    const cheapShopLeft = ["rmMult", "glyphLevel", "bulkDilation"].some(k => {
      const u = PerkShopUpgrade[k];
      return u && !u.isCapped && u.cost < 1000;
    });
    return !autoSpeedDone || cheapShopLeft;
  }

  function isPPFastSetReady(pool) {
    const hasD2 = pool.some(g => g.type === "dilation" && hasGlyphEffect(g, "dilation", 2));
    const rCount = pool.filter(g => g.type === "replication" && (hasGlyphEffect(g, "replication", 1) || hasGlyphEffect(g, "replication", 3))).length;
    return hasD2 && rCount >= 2;
  }

  // 鹿頸長第 1 層（無限，上限 100 級）：5 個帶 P13 的高稀有度力量古文字，或 4P(P13) + 1D(D2)
  function isEffarig1SetReady(pool) {
    const p13 = pool.filter(g => g.type === "power" && hasGlyphEffect(g, "power", 1) && hasGlyphEffect(g, "power", 3));
    const hasD2 = pool.some(g => g.type === "dilation" && hasGlyphEffect(g, "dilation", 2));
    if (p13.length >= Glyphs.activeSlotCount) return true;
    return p13.length >= Math.max(4, Glyphs.activeSlotCount - 1) && hasD2;
  }

  // 鹿頸長第 2~3 層（永恆/現實，上限 1500/2000 級）：DRRIP（D2 + 兩顆 R1 + I24 + P13，其中 R/I/P 需達 Lv>=1500 且稀有度>=73%）
  function isEffarig2SetReady(pool) {
    const hasD2 = pool.some(g => matchesEffarig2Slot(g, "dilation"));
    const r1Count = pool.filter(g => matchesEffarig2Slot(g, "replication")).length;
    const hasI24 = pool.some(g => matchesEffarig2Slot(g, "infinity"));
    const hasP13 = pool.some(g => matchesEffarig2Slot(g, "power"));
    return hasD2 && r1Count >= 2 && hasI24 && hasP13;
  }

  function isPresetEquipped(presetKey) {
    const effKey = resolveEffectivePresetKey(presetKey);
    const preset = GLYPH_PRESETS[effKey];
    if (!preset) return true;
    const maxSlots = Glyphs.activeSlotCount || 5;
    const targetCount = preset.maxSlots ? Math.min(maxSlots, preset.maxSlots) : maxSlots;
    const formation = getMappedPresetFormation(preset, targetCount);
    const active = Glyphs.activeWithoutCompanion;
    if (active.length < targetCount) return false;
    const need = {};
    for (const t of formation) need[t] = (need[t] || 0) + 1;
    const have = {};
    for (const g of active) have[g.type] = (have[g.type] || 0) + 1;
    for (const [t, c] of Object.entries(need)) {
      if ((have[t] || 0) < c) return false;
    }
    if (effKey === "ppFast" && !active.some(g => g.type === "dilation" && hasGlyphEffect(g, "dilation", 2))) return false;
    if (effKey === "effarig2" && (!active.some(g => matchesEffarig2Slot(g, "dilation")) ||
      active.filter(g => matchesEffarig2Slot(g, "replication")).length < 2 ||
      !active.some(g => matchesEffarig2Slot(g, "infinity")) ||
      !active.some(g => matchesEffarig2Slot(g, "power")))) return false;
    return true;
  }

  function getNextEffarigShopUnlock() {
    if (typeof EffarigUnlock === "undefined") return null;
    for (const key of ["adjuster", "glyphFilter", "setSaves", "run"]) {
      const u = EffarigUnlock[key];
      if (u && !u.isUnlocked) return u;
    }
    return null;
  }

  // 決定 1e24 RM 起鹿頸長時期的下一步（速刷 PP、刷 RS、存黑洞、進鹿頸長三層試煉、或推 RM 補古文字）
  function getDesiredEffarigPlan() {
    if (typeof TeresaUnlocks === "undefined" || !TeresaUnlocks.effarig.isUnlocked) return null;
    if (typeof EffarigUnlock === "undefined" || EffarigUnlock.reality.isUnlocked) return null;
    if (typeof Ra !== "undefined" && Ra.isUnlocked) return null;
    if (isInCelestialReality() || isSolvingR154()) return null;

    const pool = getOwnGlyphs();
    const canRetryEffarig = player.realities >= STATE.effarigRetryAt;

    // 1. 鹿頸長第 1 層（無限）
    if (EffarigUnlock.run.isUnlocked && !EffarigUnlock.infinity.isUnlocked) {
      if (canRetryEffarig && isEffarig1SetReady(pool)) {
        return { mode: "effarigRun", layer: 1, preset: "effarig1", filterPreset: "effarig1", label: "進入鹿頸長第 1 層（無限）" };
      }
      if (!isEffarig1SetReady(pool)) {
        return { mode: "rmPush", preset: "rmPreE", filterPreset: "effarig1", label: "刷鹿頸長第 1 層古文字（PPPPP）" };
      }
    }

    // 2. 鹿頸長第 2 層（永恆）→ 解鎖 Cel-3 無名氏
    if (EffarigUnlock.infinity.isUnlocked && !EffarigUnlock.eternity.isUnlocked) {
      if (canRetryEffarig && isEffarig2SetReady(pool)) {
        return { mode: "effarigRun", layer: 2, preset: "effarig2", filterPreset: "effarig2", label: "進入鹿頸長第 2 層（永恆）" };
      }
      if (!isEffarig2SetReady(pool)) {
        return { mode: "effarig2Farm", preset: "gl", filterPreset: "effarig2", label: "用 DRRRR 刷鹿頸長第 2 層 Lv1500+/73%+ 古文字" };
      }
    }

    // 3. 鹿頸長第 3 層（現實）：先在 Cel-3 存滿 1e20 年黑洞時間，再進第 3 層解鎖鹿頸長古文字 E
    if (EffarigUnlock.eternity.isUnlocked && !EffarigUnlock.reality.isUnlocked) {
      const hasBH = getStoredBlackHoleYears() >= EFFARIG_L3_BH_YEARS;
      if (canRetryEffarig && isEffarig2SetReady(pool) && hasBH) {
        return { mode: "effarigRun", layer: 3, preset: "effarig2", filterPreset: "effarig2", label: "進入鹿頸長第 3 層（現實）" };
      }
      if (isEffarig2SetReady(pool) && typeof Enslaved !== "undefined" && Enslaved.isUnlocked && !hasBH) {
        return { mode: "bhCharge", preset: "bhCharge", filterPreset: "effarig2", label: "Cel-3 存 1e20 年黑洞時間（準備第 3 層）" };
      }
      if (!isEffarig2SetReady(pool)) {
        return { mode: "effarig2Farm", preset: "gl", filterPreset: "effarig2", label: "用 DRRRR 刷鹿頸長第 3 層 Lv1500+/73%+ 古文字" };
      }
    }

    // 4. 先刷出前兩項低價 RS 解鎖（1e7 權重、2e8 篩選器），之後速刷 PP 才能自動獻祭不卡倉庫
    const nextRS = getNextEffarigShopUnlock();
    const needEarlyRS = nextRS && nextRS.cost <= 3e9 && player.realities >= STATE.rsFarmRetryAt;
    const needEarlyFilter = (!EffarigUnlock.adjuster.isUnlocked || !EffarigUnlock.glyphFilter.isUnlocked) && player.realities >= STATE.rsFarmRetryAt;
    if (needEarlyFilter) {
      return { mode: "rsFarm", preset: "relicShards", filterPreset: "ppFast", targetRS: nextRS.cost, label: `裝備 TRIPD 刷 ${safeFormat(new Decimal(nextRS.cost))} RS` };
    }

    // 5. 1e24 RM 速刷技能點數（PP）：DRRRR + Ninja PPFast，買完 <1000 PP 商店升級 + 第 1 級 autoSpeed
    if (needsEffarigPPFarm() && canRunPPFast() && player.realities >= STATE.ppFarmRetryAt) {
      if (isPPFastSetReady(pool)) {
        return { mode: "ppFast", preset: "ppFast", filterPreset: "ppFast", label: "1e24 RM 速刷技能點數（DRRRR + PPFast）" };
      }
      return { mode: "rmPush", preset: "rmPreE", filterPreset: "ppFast", label: "補齊速刷 PP 古文字（D2 + R13）" };
    }

    // 6. 剩餘 RS 解鎖（3e9 預設；以及 1e30 RM 後刷 5e11 RS 解鎖鹿頸長現實）
    const readyForRunRS = nextRS && nextRS.id === 3 && (player.reality.maxRM.gte(1e30) || Effarig.shardsGained >= 1e10) && player.realities >= STATE.rsFarmRetryAt;
    if (needEarlyRS || readyForRunRS) {
      const rsFilter = (nextRS && nextRS.id === 3) ? "relicShards" : "effarig1";
      return { mode: "rsFarm", preset: "relicShards", filterPreset: rsFilter, targetRS: nextRS.cost, label: `裝備 TRIPD 刷 ${safeFormat(new Decimal(nextRS.cost))} RS` };
    }

    // 7. 1e24 → 1e30 RM 期間輪流「刷古文字等級（DRRRR）」與「刷 RM（RRIIP）」，同時預先收集鹿頸長第 1/2 層古文字
    if (isLevelReality(pool)) {
      const glSet = pickLevelGlyphs(pool);
      const glAvg = glSet.reduce((s, g) => s + g.level, 0) / Math.max(1, glSet.length);
      const glFilter = (STATE.levelFarm.level > 0 && glAvg < STATE.levelFarm.level * 0.78) ? "gl" : "rmPreE";
      return { mode: "glFarm", preset: "gl", filterPreset: glFilter, label: "刷古文字等級（DRRRR）" };
    }
    const nextFilter = !isEffarig1SetReady(pool) ? "effarig1" : (!isEffarig2SetReady(pool) ? "effarig2" : "rmPreE");
    return { mode: "rmPush", preset: "rmPreE", filterPreset: nextFilter, label: "推進至 1e30 RM（RRIIP）" };
  }

  // 在剛開新現實（或換裝時機）用合法 respec 切換古文字，不中途作弊卸除
  function equipFreshEffarigPreset(presetKey, keepAcrossRealities = false) {
    if (!STATE.autoLoadoutEnabled) return false;
    if (!isPresetEquipped(presetKey)) {
      const now = Date.now();
      // 若剛試過換同一個預設卻因缺少符文仍未湊齊，冷卻 15 秒避免無限重置卡在 0.00h
      if (STATE.lastEffarigSwapKey === presetKey && now - (STATE.lastEffarigSwapAt || 0) < 15000) {
        return false;
      }
      STATE.lastEffarigSwapKey = presetKey;
      STATE.lastEffarigSwapAt = now;
      if (Glyphs.activeWithoutCompanion.length > 0) {
        ensureGlyphInventorySpace(Glyphs.activeWithoutCompanion.length + 1);
        player.reality.respec = true;
        beginProcessReality(getRealityProps(true));
      }
      equipPresetLoadout(presetKey, false);
      const codes = Glyphs.activeWithoutCompanion.map(getGlyphCode).join(" ");
      const label = (GLYPH_PRESETS[resolveEffectivePresetKey(presetKey)] || {}).label || presetKey;
      logMsg(`💎 鹿頸長階段換裝 ${label}：${codes || "無"}`);
    }
    player.reality.respec = !keepAcrossRealities;
    return true;
  }

  function enterEffarigReality() {
    const plan = getDesiredEffarigPlan();
    if (!plan || plan.mode !== "effarigRun") return false;
    if (typeof Enslaved !== "undefined" && Enslaved.isStoringGameTime) Enslaved.toggleStoreBlackHole();
    if (BlackHoles.arePaused) BlackHoles.togglePause();
    if (typeof Autobuyer !== "undefined" && Autobuyer.reality && Autobuyer.reality.isUnlocked) Autobuyer.reality.isActive = false;
    if (typeof AutomatorBackend !== "undefined" && AutomatorBackend.isRunning) AutomatorBackend.stop();

    // 合法換好目標古文字（PPPPP 或 DRRIP），再以 respec=false 進入鹿頸長現實
    if (STATE.autoLoadoutEnabled && !isPresetEquipped(plan.preset)) {
      if (Glyphs.activeWithoutCompanion.length > 0) {
        ensureGlyphInventorySpace(Glyphs.activeWithoutCompanion.length + 1);
        player.reality.respec = true;
        beginProcessReality(getRealityProps(true));
      }
      equipPresetLoadout(plan.preset, false);
    }
    STATE.effarigMode = "";
    player.reality.respec = false;
    beginProcessReality(getRealityProps(true));
    Effarig.initializeRun();
    player.reality.respec = true; // 本層通關重置後自動卸除，方便下一層換裝
    const codes = Glyphs.activeWithoutCompanion.map(getGlyphCode).join(" ");
    logMsg(`🦌 進入鹿頸長第 ${plan.layer} 層試煉（${Effarig.currentStageName}）｜裝備：${codes}`);
    return true;
  }

  function syncEffarigPhaseDuringCoop() {
    const plan = getDesiredEffarigPlan();
    if (!plan) {
      if (STATE.effarigMode === "bhCharge" && typeof Enslaved !== "undefined" && Enslaved.isStoringGameTime) {
        Enslaved.toggleStoreBlackHole();
      }
      if (STATE.effarigMode === "ppFast") {
        STATE.effarigMode = "";
        STATE.lastFilterKey = "";
        if (typeof AutomatorBackend !== "undefined" && AutomatorBackend.isRunning) AutomatorBackend.stop();
        player.reality.respec = true;
        logMsg("✅ 速刷技能點數完成！恢復主線推進");
      } else {
        STATE.effarigMode = "";
      }
      return null;
    }

    // 退出速刷 PP（已完成所有 <1000 PP 商店升級 + autoSpeed）
    if (STATE.effarigMode === "ppFast" && plan.mode !== "ppFast") {
      STATE.effarigMode = "";
      STATE.lastFilterKey = "";
      if (typeof AutomatorBackend !== "undefined" && AutomatorBackend.isRunning) AutomatorBackend.stop();
      logMsg("✅ 1e24 RM 速刷技能點數達標！正在切換古文字與腳本");
      if (Time.thisRealityRealTime.totalSeconds < 15) {
        equipFreshEffarigPreset(plan.preset, false);
      } else {
        player.reality.respec = true;
      }
    }

    // 速刷 PP 卡住保護：若單次速刷超過 90 秒仍未現實，先暫停速刷 10 次現實
    if (plan.mode === "ppFast" && STATE.effarigMode === "ppFast" && Time.thisRealityRealTime.totalSeconds > 90) {
      STATE.effarigMode = "";
      STATE.ppFarmRetryAt = player.realities + 10;
      STATE.lastFilterKey = "";
      if (typeof AutomatorBackend !== "undefined" && AutomatorBackend.isRunning) AutomatorBackend.stop();
      player.reality.respec = true;
      beginProcessReality(getRealityProps(true));
      logMsg(`⏭ 速刷 PP 單次超過 90 秒，先切回推 RM，第 ${STATE.ppFarmRetryAt} 次現實後重試`);
      return null;
    }

    // 鹿頸長第 3 層前：在 Cel-3 充能存滿 1e20 年黑洞時間
    if (plan.mode === "bhCharge") {
      STATE.effarigMode = "bhCharge";
      if (BlackHoles.arePaused) BlackHoles.togglePause();
      if (typeof Enslaved !== "undefined" && Enslaved.canModifyGameTimeStorage && !Enslaved.isStoringGameTime) {
        Enslaved.toggleStoreBlackHole();
        logMsg("🕳 開啟 Cel-3 黑洞充能，累積至 1e20 年以挑戰鹿頸長第 3 層");
      }
      if (Time.thisRealityRealTime.totalSeconds < 5 && !isPresetEquipped("bhCharge")) {
        equipFreshEffarigPreset("bhCharge", false);
      }
      return plan;
    } else if (STATE.effarigMode === "bhCharge" && typeof Enslaved !== "undefined" && Enslaved.isStoringGameTime) {
      Enslaved.toggleStoreBlackHole();
      logMsg(`✅ 已存滿 ${safeFormat(new Decimal(getStoredBlackHoleYears()))} 年黑洞時間！`);
    }

    // 剛開新現實時可直接進鹿頸長試煉或換上目標古文字（不丟失任何長推的進度）
    if (plan.mode === "effarigRun") {
      if (Time.thisRealityRealTime.totalSeconds < 10) {
        if (enterEffarigReality()) return plan;
      } else {
        player.reality.respec = true;
      }
      return plan;
    }

    if (plan.mode === "ppFast") {
      if (STATE.effarigMode !== "ppFast") {
        if (Time.thisRealityRealTime.totalSeconds < 10 || isPresetEquipped("ppFast")) {
          STATE.effarigMode = "ppFast";
          STATE.lastFilterKey = "";
          equipFreshEffarigPreset("ppFast", true);
          logMsg("⚡ 進入 1e24 RM 速刷技能點數模式（DRRRR + Ninja PPFast）");
        } else {
          player.reality.respec = true;
        }
      } else {
        player.reality.respec = false; // 速刷期間維持 DRRRR 不卸除
        if (Glyphs.activeWithoutCompanion.length < Glyphs.activeSlotCount) {
          equipPresetLoadout("ppFast", false);
        }
      }
      return plan;
    }

    STATE.effarigMode = (plan.mode === "rsFarm" || plan.mode === "glFarm" || plan.mode === "effarig2Farm") ? plan.mode : "";
    const keepAcross = plan.mode === "effarig2Farm";
    if (Time.thisRealityRealTime.totalSeconds < 5 && !isPresetEquipped(plan.preset)) {
      equipFreshEffarigPreset(plan.preset, keepAcross);
    } else if (!isPresetEquipped(plan.preset)) {
      player.reality.respec = true;
    } else if (keepAcross) {
      player.reality.respec = false;
    }
    return plan;
  }

  function buyStudiesNoRespec(treeStr) {
    if (typeof TimeStudy === "undefined") return;
    const ids = treeStr.split(",").map(Number).filter(Number.isFinite);
    for (const id of ids) {
      const ts = TimeStudy(id);
      if (ts && !ts.isBought && ts.canBeBought) ts.purchase();
    }
  }

  // 鹿頸長的現實三層試煉全自動推進（攻略 14.2）
  function runEffarigReality() {
    if (typeof AutomatorBackend !== "undefined" && AutomatorBackend.isRunning) AutomatorBackend.stop();
    if (typeof Autobuyer !== "undefined" && Autobuyer.reality && Autobuyer.reality.isUnlocked) Autobuyer.reality.isActive = false;
    if (BlackHoles.arePaused) BlackHoles.togglePause();
    if (typeof BLACK_HOLE_PAUSE_MODE !== "undefined") player.blackHoleAutoPauseMode = BLACK_HOLE_PAUSE_MODE.NO_PAUSE;
    if (typeof Enslaved !== "undefined" && Enslaved.isStoringGameTime) Enslaved.toggleStoreBlackHole();
    player.reality.respec = true;

    buyPerksSmart();
    buyRealityAndImaginaryUpgrades();
    maintainBlackHoles();

    const stage = Effarig.currentStage;

    // 若玩家開了「重試天神」，第 1 層過關後可能帶 PPPPP 自動進第 2 層：立即退出換 DRRIP 再進
    if (stage >= 2 && Time.thisRealityRealTime.totalSeconds < 5 && Glyphs.activeWithoutCompanion.length > 0 &&
      Glyphs.activeWithoutCompanion.every(g => g.type === "power")) {
      player.reality.respec = true;
      beginProcessReality(getRealityProps(true));
      logMsg("🦌 第 1 層過關後自動退出，準備換裝 DRRIP 進第 2 層");
      return;
    }

    // 超時保護：20 分鐘仍未完成本層則退出，刷幾次現實強化後再試
    if (Time.thisRealityRealTime.totalSeconds > EFFARIG_MAX_SECONDS) {
      STATE.effarigRetryAt = player.realities + EFFARIG_RETRY_REALITIES;
      player.reality.respec = true;
      beginProcessReality(getRealityProps(true));
      resetRunStateForNewReality();
      logMsg(`⏭ 鹿頸長第 ${stage} 層已推超過 ${EFFARIG_MAX_SECONDS / 60} 分鐘未通關，先離開，第 ${STATE.effarigRetryAt} 次現實後重試`);
      return;
    }

    // 啟用基礎自動購買器（第 2 層 ipMult 滿 1e50 上限、買完 TS181 後關閉 ipMult/timeTheorem 避免浪費 IP 買不到 ID7/ID8）
    player.auto.autobuyersOn = true;
    configureAllAutobuyersActive(true, AUTOBUYER_MODE.BUY_10);
    const l2IpMultCapped = stage === 2 && typeof InfinityUpgrade !== "undefined" && InfinityUpgrade.ipMult && InfinityUpgrade.ipMult.effectValue.gte(1e50);
    const l2Has181 = stage === 2 && typeof TimeStudy !== "undefined" && TimeStudy(181).isBought;
    for (const ab of [Autobuyer.sacrifice, Autobuyer.dimboost, Autobuyer.galaxy, Autobuyer.epMult]) {
      if (ab && ab.isUnlocked) ab.isActive = true;
    }
    if (Autobuyer.ipMult && Autobuyer.ipMult.isUnlocked) Autobuyer.ipMult.isActive = !l2IpMultCapped;
    if (Autobuyer.timeTheorem && Autobuyer.timeTheorem.isUnlocked) Autobuyer.timeTheorem.isActive = !l2Has181;
    if (Autobuyer.dimboost && Autobuyer.dimboost.isUnlocked) Object.assign(Autobuyer.dimboost, { limitDimBoosts: false, limitUntilGalaxies: false });
    if (Autobuyer.galaxy && Autobuyer.galaxy.isUnlocked) Autobuyer.galaxy.limitGalaxies = false;

    // ===== 第 1 層（無限）：衝 1e308 AM 大坍縮 =====
    if (stage === 1) {
      setPhase("🦌 Cel-2 鹿頸長第 1 層（無限）", `AM ${safeFormat(Currency.antimatter.value)} / 1.8e308｜星系 ${player.galaxies}`);
      if (Player.canCrunch) {
        bigCrunchResetRequest(true);
        if (EffarigUnlock.infinity.isUnlocked) {
          closeChallengeFailedModal();
          logMsg("🦌 完成鹿頸長第 1 層（無限）！準備換裝 DRRIP 挑戰第 2 層");
        }
        return;
      }
      if (Galaxy.canBeBought && Galaxy.requirement.isSatisfied) requestGalaxyReset(false);
      if (DimBoost.canBeBought && DimBoost.requirement.isSatisfied) requestDimensionBoost(false);
      if (Sacrifice.canSacrifice && Sacrifice.nextBoost.gte(2)) sacrificeReset();
      buyDimensionsSmart(false);
      return;
    }

    // 第 2 / 3 層共用：啟用 ID / 複製子 / RG / 打破無限 / 購買 TT
    if (Autobuyer.replicantiGalaxy && Autobuyer.replicantiGalaxy.isUnlocked) Autobuyer.replicantiGalaxy.isActive = true;
    for (const group of [Autobuyer.replicantiUpgrade, Autobuyer.infinityDimension, Autobuyer.timeDimension, Autobuyer.dilationUpgrade]) {
      if (group && group.zeroIndexed) for (const ab of group.zeroIndexed) if (ab.isUnlocked) ab.isActive = true;
    }
    if (!player.break && Autobuyer.bigCrunch && Autobuyer.bigCrunch.hasMaxedInterval) {
      try { breakInfinity(); } catch (_) {}
    }
    if (typeof Replicanti !== "undefined") {
      if (!Replicanti.areUnlocked && Replicanti.canUnlock) {
        try { Replicanti.unlock(); } catch (_) {}
      }
      if (Replicanti.areUnlocked) {
        ReplicantiUpgrade.chance.purchase();
        ReplicantiUpgrade.interval.purchase();
        ReplicantiUpgrade.galaxies.purchase();
        if (Replicanti.galaxies.canBuyMore && typeof replicantiGalaxy === "function") replicantiGalaxy(false);
      }
    }
    while (typeof InfinityDimension !== "undefined" && !InfinityDimension(8).isUnlocked && InfinityDimensions.next().canUnlock) {
      InfinityDimensions.unlockNext();
    }
    if (typeof InfinityDimensions !== "undefined") InfinityDimensions.buyMax();
    if (!l2IpMultCapped && typeof InfinityUpgrade !== "undefined" && InfinityUpgrade.ipMult) InfinityUpgrade.ipMult.buyMax();
    if (!l2Has181 && typeof TimeTheoremPurchaseType !== "undefined") {
      try { TimeTheoremPurchaseType.am.purchase(true); TimeTheoremPurchaseType.ip.purchase(true); } catch (_) {}
    }
    if (typeof InfinityUpgrade !== "undefined" && Array.isArray(InfinityUpgrade.all)) {
      for (const u of InfinityUpgrade.all) if (u && !u.isBought && u.canBeBought) u.purchase();
    }
    if (typeof BreakInfinityUpgrade !== "undefined" && Array.isArray(BreakInfinityUpgrade.all)) {
      for (const u of BreakInfinityUpgrade.all) if (u && !u.isBought && u.canBeBought) u.purchase();
    }

    // ===== 第 2 層（永恆）：ID 路 + 放置路 + TS181 → 1.8e308 IP 永恆 =====
    if (stage === 2) {
      setPhase("🦌 Cel-2 鹿頸長第 2 層（永恆）", `IP ${safeFormat(Currency.infinityPoints.value)} / 1.8e308｜TT ${totalTT()}`);
      if (Player.canEternity) {
        eternity(false, true);
        if (EffarigUnlock.eternity.isUnlocked) {
          closeChallengeFailedModal();
          logMsg("🦌 完成鹿頸長第 2 層（永恆）！已解鎖 Cel-3 無名氏！");
        }
        return;
      }
      const l2Tree = (typeof EternityChallenge !== "undefined" && EternityChallenge(10).completions >= 1)
        ? EFFARIG_L3_FULL_TREE : EFFARIG_L2_TREE;
      buyStudiesNoRespec(l2Tree);
      if (TimeStudy(181).isBought) {
        if (Autobuyer.bigCrunch && Autobuyer.bigCrunch.isUnlocked) Autobuyer.bigCrunch.isActive = false;
      } else if (Player.canCrunch && (!hasInfinity() || gainedInfinityPoints().gt(Currency.infinityPoints.value.times(1e5)))) {
        bigCrunchResetRequest(true);
      }
      buyDimensionsSmart(false);
      return;
    }

    // ===== 第 3 層（現實）：ID+掛機+TS181 → 進 EC10 釋放 1e20 年黑洞時間 → 達成現實！ =====
    if (isRealityAvailable()) {
      processManualReality(false);
      if (EffarigUnlock.reality.isUnlocked) {
        closeChallengeFailedModal();
        logMsg("🦌 完成鹿頸長第 3 層（現實）！已解鎖鹿頸長古文字 E（Ϙ）！");
      }
      return;
    }
    buyEternityStuff();
    if (PlayerProgress.dilationUnlocked()) buyDilationStuff();

    const hasStoredBH = getStoredBlackHoleYears() >= 1e15;
    if (hasStoredBH) {
      setPhase("🦌 Cel-2 鹿頸長第 3 層（現實）", `準備進 EC10 釋放黑洞｜EP ${safeFormat(Currency.eternityPoints.value)}｜TT ${totalTT()}`);
      buyStudiesNoRespec(EFFARIG_L2_TREE);
      if (TimeStudy(181).isBought && Autobuyer.bigCrunch && Autobuyer.bigCrunch.isUnlocked) {
        Autobuyer.bigCrunch.isActive = false;
      } else if (!TimeStudy(181).isBought && Player.canCrunch && (!hasInfinity() || gainedInfinityPoints().gt(Currency.infinityPoints.value.times(1e5)))) {
        bigCrunchResetRequest(true);
      }
      if (EternityChallenge(10).isRunning) {
        if (typeof Enslaved !== "undefined" && Enslaved.canRelease(false) && player.celestials.enslaved.stored > 0) {
          Enslaved.useStoredTime(false);
          logMsg("🕳 鹿頸長第 3 層：已在 EC10 內釋放儲存的黑洞時間！");
        }
        return;
      }
      if (TimeStudy(181).isBought) {
        const ec10Study = TimeStudy.eternityChallenge(10);
        if (!EternityChallenge(10).isUnlocked && ec10Study && ec10Study.canBeBought) {
          ec10Study.purchase();
        }
        if (EternityChallenge(10).isUnlocked) {
          EternityChallenge(10).start(true);
          logMsg("🦌 鹿頸長第 3 層：已進入 EC10，準備釋放儲存的黑洞時間！");
          return;
        }
      }
      if (Player.canEternity && gainedEternityPoints().gt(Currency.eternityPoints.value.times(100))) {
        eternity(false, true);
      }
      return;
    }

    // 黑洞釋放後：退出 EC10、買滿研究 + 膨脹 + TD5~8 + 現實研究 → 執行現實！
    setPhase("🦌 Cel-2 鹿頸長第 3 層（現實）", `黑洞已釋放，收尾現實｜EP ${safeFormat(Currency.eternityPoints.value)}｜TT ${totalTT()}`);
    if (EternityChallenge(10).isRunning && Player.canEternity) {
      eternity(false, true);
      return;
    }
    buyStudiesNoRespec(EFFARIG_L3_FULL_TREE);
    if (TimeStudy.dilation && !TimeStudy.dilation.isBought && TimeStudy.dilation.canBeBought) TimeStudy.dilation.purchase();
    for (let t = 5; t <= 8; t++) {
      const td = TimeStudy.timeDimension(t);
      if (td && !td.isBought && td.canBeBought) td.purchase();
    }
    if (TimeStudy.reality && !TimeStudy.reality.isBought && TimeStudy.reality.canBeBought) TimeStudy.reality.purchase();
    if (isRealityAvailable()) {
      processManualReality(false);
      if (EffarigUnlock.reality.isUnlocked) {
        closeChallengeFailedModal();
        logMsg("🦌 完成鹿頸長第 3 層（現實）！已解鎖鹿頸長古文字 E（Ϙ）！");
      }
      return;
    }
    if (Currency.eternityPoints.lt("1e4000")) {
      if (Player.canEternity && gainedEternityPoints().gte("1e4000")) {
        eternity(false, true);
      } else if (PlayerProgress.dilationUnlocked() && Currency.tachyonParticles.eq(0) && !player.dilation.active && typeof startDilatedEternity === "function") {
        try { startDilatedEternity(true); } catch (_) {}
      } else if (player.dilation.active && Time.thisEternityRealTime.totalSeconds >= 1 && Player.canEternity) {
        eternity(false, true);
      } else if (Player.canEternity && gainedEternityPoints().gt(Currency.eternityPoints.value.times(1e10))) {
        eternity(false, true);
      }
    }
  }

  // 自動機的主線腳本沒有現實指令，也沒開現實自動購買器時，推到漲不動由這裡按
  function realityDuringCoop() {
    if (isInCelestialReality() || GlyphSelection.active || !isRealityAvailable()) return;
    // 速刷 PP 時由 Ninja PPFast 的 reality 指令高速觸發，這裡不干預
    if (STATE.effarigMode === "ppFast") return;
    // 挑戰 r154 時只要在 5 秒遊戲時間內能現實就立刻按！
    if (isSolvingR154() && Time.thisReality.totalSeconds <= 5) {
      if (!EffarigUnlock.glyphFilter.isUnlocked) {
        performReality();
        return;
      }
      player.reality.respec = true;
      const before = player.realities;
      processManualReality(false);
      if (player.realities > before) {
        STATE.r154Attempting = false;
        if (BlackHoles.arePaused) BlackHoles.togglePause();
        if (typeof BLACK_HOLE_PAUSE_MODE !== "undefined") player.blackHoleAutoPauseMode = BLACK_HOLE_PAUSE_MODE.NO_PAUSE;
        if (Achievement(154).isUnlocked) logMsg("🏆 完成成就 r154（I am speed，遊戲時間 5 秒內現實）！");
      }
      return;
    }
    if (Autobuyer.reality.isUnlocked && Autobuyer.reality.isActive) return;

    const effPlan = getDesiredEffarigPlan();
    const rsGoalMet = STATE.effarigMode === "rsFarm" && effPlan && effPlan.targetRS &&
      (Currency.relicShards.value + Effarig.shardsGained >= effPlan.targetRS);
    const fastEff2GoalMet = STATE.effarigMode === "effarig2Farm" &&
      gainedGlyphLevel().actualLevel >= EFFARIG_L2_MIN_LEVEL && Time.thisRealityRealTime.totalSeconds >= 2;
    if (!rsGoalMet && !fastEff2GoalMet && !isPastBestRM()) return;

    const wasRSFarm = STATE.effarigMode === "rsFarm";
    const wasGLFarm = STATE.effarigMode === "glFarm" && isPresetEquipped("gl");
    const gainedRS = Effarig.shardsGained;
    const gainedGL = gainedGlyphLevel().actualLevel;
    const rsTarget = effPlan ? effPlan.targetRS : 0;

    if (!EffarigUnlock.glyphFilter.isUnlocked) {
      const before = player.realities;
      performReality();
      if (wasGLFarm && player.realities > before) {
        STATE.levelFarm = { level: gainedGL, at: player.realities, count: STATE.levelFarm.at === before ? STATE.levelFarm.count + 1 : 1 };
      }
      if (wasRSFarm && rsTarget && gainedRS < rsTarget * 0.002) {
        STATE.rsFarmRetryAt = player.realities + 5;
        logMsg(`⏭ 本次 TRIPD 只拿到 ${safeFormat(new Decimal(gainedRS))} RS（目標 ${safeFormat(new Decimal(rsTarget))}），先推 5 次 RM 再刷 RS`);
      }
      enterEffarigReality();
      return;
    }
    // 有古文字過濾器後交給它挑，不合格的直接獻祭；若下一階段需換古文字先設 respec（並先清空間避免殘留）
    const nextPlan = getDesiredEffarigPlan();
    if (shouldAttemptR154() || (nextPlan && !isPresetEquipped(nextPlan.preset))) {
      player.reality.respec = true;
    }
    if (player.reality.respec) {
      ensureGlyphInventorySpace(Glyphs.activeWithoutCompanion.length + 1);
    }
    const gained = MachineHandler.gainedRealityMachines;
    const before = player.realities;
    processManualReality(false);
    if (player.realities === before) return;
    if (wasGLFarm) {
      STATE.levelFarm = { level: gainedGL, at: player.realities, count: STATE.levelFarm.at === before ? STATE.levelFarm.count + 1 : 1 };
    }
    logMsg(`🌌 完成第 ${player.realities} 次現實：+${safeFormat(gained)} RM${gainedRS > 0 ? `、+${safeFormat(new Decimal(gainedRS))} RS` : ""}${wasGLFarm ? `（GL ${gainedGL}）` : ""}`);
    if (wasRSFarm && rsTarget && gainedRS < rsTarget * 0.002 && Currency.relicShards.value < rsTarget) {
      STATE.rsFarmRetryAt = player.realities + 5;
      logMsg(`⏭ 本次 TRIPD 只拿到 ${safeFormat(new Decimal(gainedRS))} RS（目標 ${safeFormat(new Decimal(rsTarget))}），先推 5 次 RM 再刷 RS`);
    }
    if (enterTeresaReality()) return;
    if (startR154Attempt()) return;
    if (enterEffarigReality()) return;
    const afterPlan = getDesiredEffarigPlan();
    if (afterPlan && afterPlan.preset && !isPresetEquipped(afterPlan.preset)) {
      equipFreshEffarigPreset(afterPlan.preset, afterPlan.mode === "ppFast");
    }
  }

  function runPostReality() {
    // Pelle (Cel-7 Doomed Reality) takes over its own loop
    if (typeof Pelle !== "undefined" && Pelle.isDoomed) {
      runPelle();
      return;
    }

    // Cel-2 Effarig's Reality (Layers 1/2/3) dedicated handler
    if (typeof Effarig !== "undefined" && Effarig.isRunning) {
      runEffarigReality();
      return;
    }

    // 解鎖特蕾莎（買齊現實升級）前，照攻略第十一章的計畫跑。解鎖後到鹿頸長前走法一樣，只多了奉上 RM：
    // 自動機的主線腳本不會按現實，全交給它的話會一直停在同一次現實
    if (isBeforeEffarig()) {
      if (Teresa.isUnlocked) maintainCelestials();
      runEarlyReality();
      return;
    }

    // 1e16 RM 起若尚未完成 r154（包含從 1e24+ RM 存檔接手），在此處理超時與新現實啟動
    giveUpR154IfSlow();
    if (shouldAttemptR154() && !STATE.r154Attempting && Time.thisRealityRealTime.totalSeconds < 5) {
      if (startR154Attempt()) return;
    }

    // v2.5: Hand main loop over to player's Ninja Automator when unlocked & enabled
    if (runAutomatorCoopTick()) {
      realityDuringCoop();
      return;
    }

    buyPerksSmart();
    buyRealityAndImaginaryUpgrades();
    maintainBlackHoles();
    maintainGlyphs();
    maintainCelestials();

    // Cel-3 Nameless Puzzle active solver
    if (typeof Enslaved !== "undefined" && Enslaved.isRunning) {
      solveNamelessPuzzle();
    } else if (typeof V !== "undefined" && V.isRunning && STATE.autoLoadoutEnabled) {
      // Cel-4 V auto-glyph preset detection
      const vPreset = detectNextVAchievementPreset();
      if (vPreset && STATE.activeLoadout !== vPreset) {
        equipPresetLoadout(vPreset, false);
      }
    }

    // Trigger Reality automatically once available (and not inside a Celestial run unless completed)
    if (isRealityAvailable() && !isInCelestialReality()) {
      const gainedRM = (typeof MachineHandler !== "undefined" && MachineHandler.gainedRealityMachines) ? MachineHandler.gainedRealityMachines : new Decimal(0);
      if (gainedRM.gte(STATE.autoRealityMinRM)) {
        try {
          processManualReality(false);
          logMsg(`🌌 自動執行現實！第 ${player.realities} 次 (+${safeFormat(gainedRM)} RM)`);
          return;
        } catch (_) {}
      }
    }

    // Reuse core progression loop inside each Reality
    runMainProgression();
  }

  // ========== Next Goal Summary ==========
  // ========== 小目標：一個目標要跑很久時，改顯示最近會碰到的一步 ==========
  // 目標只看「這次永恆／現實到過的最高值」，花掉 IP、EP 或中途重來都不會倒退，完成紀錄才不會誤報
  function getStepTarget(current, step, final) {
    return Math.min(final, (Math.floor(current / step) + 1) * step);
  }

  // TT 每 5 個一步；130 以上改成目前位數的十分之一（130→140、1300→1400）
  function getTTStep(final) {
    const tt = totalTT();
    return getStepTarget(tt, tt < 130 ? 5 : 10 ** (Math.floor(Math.log10(tt)) - 1), final);
  }

  // 130~300 TT 時多 1 個 TT 就要好幾分鐘到幾十分鐘，改看下一個 TT；之後 TT 一次進很多，才看 TT 數
  const isSlowTT = () => totalTT() >= 130 && totalTT() < 300;
  const getLateTTGoal = step => getEarlyEPGoal(`${step.tt} TT 進 ${step.label}`);

  // EC4 要的無限次數：先到 200 萬次拿 r87（之後快很多），再每 2000 萬次一步
  const getEC4Infinities = step => (100 + 25 * (step.comp - 1)) * 1e6;
  const isInfinityShort = step => step.type === "EC" && step.ecId === 4 &&
    !TimeStudy.eternityChallenge(4).wasRequirementPreviouslyMet && Currency.infinitiesTotal.lt(getEC4Infinities(step));
  // EC4 前的無限次數刷到一半：這時重新永恆會歸零，不能插隊去拿成就
  function isFarmingEC4Infinities() {
    const step = getNextECStep();
    return step !== null && totalTT() >= step.tt && isInfinityShort(step) && Currency.infinities.gt(1e6);
  }
  function getInfinityGoal(step) {
    const cur = Currency.infinitiesTotal.value;
    const final = getEC4Infinities(step);
    const target = Achievement(87).isUnlocked ? getStepTarget(new Decimal(cur).toNumber(), 2e7, final) : 2e6;
    return {
      text: `刷無限次數至 ${safeFormat(target)}${target === 2e6 ? "：拿成就 r87" : ""}（目前 ${safeFormat(cur)}；大目標 ${safeFormat(final)} 次進 ${step.label}）`,
      spec: { cur, target: new Decimal(target), unit: "無限", mode: "linear" }
    };
  }

  function getEternityStep(final) {
    return getStepTarget(Currency.eternities.value.toNumber(), 5000, final);
  }

  function getEPStep() {
    return getStepTarget(player.records.thisReality.maxEP.clampMin(1).log10(), 50, getRealityEPExponent());
  }

  // 階段 3 要存很久的 IP：每多一個首位數字一步（2e9→3e9）；之前就存到過的不拆
  function getIPStep(cost) {
    const best = player.records.thisEternity.maxIP;
    if (best.gte(cost) || best.lt(1e8)) return new Decimal(cost);
    return Decimal.min(cost, best.dividedBy(Decimal.pow10(best.exponent)).floor().plus(1).times(Decimal.pow10(best.exponent)));
  }

  function getIPGoalText(name, cost) {
    const step = getIPStep(cost);
    const current = `目前 ${safeFormat(Currency.infinityPoints.value)}`;
    if (step.gte(cost)) return `${name}（需 ${safeFormat(cost)} IP，${current}）`;
    return `存到 ${safeFormat(step)} IP（${current}；大目標 ${safeFormat(cost)} IP ${name}）`;
  }

  // 階段 4：下一個要解鎖的 IC 或無限維度；反物質還差一成以上時，先看每 1e5 倍 IP 一步
  function getUnlockGoal(ic) {
    const { maxAM, maxIP } = player.records.thisEternity;
    if (ic.isUnlocked) {
      const minIP = getICMinIP(ic.id);
      if (Currency.infinityPoints.gte(minIP)) return { text: `進入並完成 IC${ic.id}`, spec: null };
      return {
        text: `推至 1e${minIP.exponent} IP 再打 IC${ic.id}（目前 e${Currency.infinityPoints.exponent}）`,
        spec: { cur: Currency.infinityPoints.value, target: minIP, unit: "IP", mode: "log" }
      };
    }
    const targets = [{ am: ic.unlockAM, name: `IC${ic.id}` }];
    if (!InfinityDimension(8).isUnlocked) {
      const next = InfinityDimensions.next();
      targets.push({ am: next.amRequirement, name: `ID${next.tier}` });
    }
    const ahead = targets.filter(x => x.am.gt(maxAM)).sort((a, b) => Decimal.cmp(a.am, b.am));
    const { am, name } = ahead[0] || targets[0];
    if (maxAM.clampMin(1).log10() < am.log10() * 0.9) {
      const step = getStepTarget(maxIP.clampMin(1).log10(), 5, 140);
      return {
        text: `推至 1e${step} IP（目前最高 ${safeFormat(maxIP)}；接著推到 e${am.exponent} AM 解鎖 ${name}）`,
        spec: { cur: maxIP, target: Decimal.pow10(step), unit: "IP", mode: "log" }
      };
    }
    return {
      text: `推至 e${am.exponent} AM 解鎖 ${name}（目前 IP ${safeFormat(Currency.infinityPoints.value)}）`,
      spec: { cur: Currency.antimatter.value, target: am, unit: "AM", mode: "log" }
    };
  }

  // 階段 6 前期（17 TT 以前）：下一個 TT 或下一次永恆要推到多少 IP，離得遠時每 50 個數量級一步
  function getEarlyEternityGoal(targetEP) {
    const { maxIP, maxAM } = player.records.thisEternity;
    const eternityIP = new Decimal(requiredIPForEP(targetEP));
    const ttIP = new Decimal(TimeTheoremPurchaseType.ip.cost);
    const isEternityNext = eternityIP.lte(ttIP);
    const goal = isEternityNext ? eternityIP : ttIP;
    const step = getStepTarget(maxIP.clampMin(1).log10(), 50, Math.ceil(goal.log10()));
    const action = isEternityNext ? `拿 ${targetEP} EP 永恆` : "多買 1 個 TT";
    const later = isEternityNext ? "" : `；到 1e${Math.ceil(eternityIP.log10())} IP 拿 ${targetEP} EP 永恆`;
    const title = step < goal.log10() ? `推至 1e${step} IP（接著到 1e${Math.ceil(goal.log10())} ${action}，` : `推至 1e${step} IP：${action}（`;
    const ttAM = new Decimal(TimeTheoremPurchaseType.am.cost).exponent;
    const nearTT = maxAM.exponent >= ttAM * 0.95 ? `；AM 到 e${ttAM} 也多 1 個 TT，目前 e${maxAM.exponent}` : "";
    return {
      text: `${title}目前 e${maxIP.exponent}，${totalTT()} TT${nearTT}${later}）`,
      spec: { cur: maxIP, target: Decimal.pow10(step), unit: "IP", mode: "log" }
    };
  }

  // 存很久的 EP 拆成約十步：每步取目標的十分之一，進位成 1、2、5 開頭的整數（1.95e16 → 2e15 一步）
  function getEPSaveStep(cost, current) {
    const tenth = cost.dividedBy(10);
    const base = Decimal.pow10(tenth.exponent);
    const unit = base.times([1, 2, 5, 10].find(x => base.times(x * 1.0001).gte(tenth)));
    return Decimal.min(cost, current.dividedBy(unit).floor().plus(1).times(unit));
  }

  // 130 TT 後腳本接下來會買的東西：順序和 spendEternityPoints 相同
  function getLateEPItem() {
    const saving = getLateSavingItem();
    if (saving) return saving;
    return [
      { name: "買 5 倍 EP", cost: EternityUpgrade.epMult.cost },
      { name: "多買 1 個 TT", cost: TimeTheoremPurchaseType.ep.cost },
      ...[1, 2, 3, 4].map(tier => ({ name: `買第 ${tier} 時間維度`, cost: TimeDimension(tier).cost }))
    ].reduce((x, y) => (y.cost.lt(x.cost) ? y : x));
  }

  // 17 TT 起推 TT：正在長推就顯示要推到哪；否則顯示正在存 EP 買什麼（取腳本接下來會買的東西裡最便宜的）
  function getEarlyEPGoal(finalText = "130 TT 進 EC1×1") {
    const tt = totalTT();
    const push = STATE.ttPush.goal;
    if (push) {
      const cur = push.unit === "AM" ? player.records.thisEternity.maxAM : player.records.thisEternity.maxIP;
      return {
        text: `長推至 1e${push.target} ${push.unit}：多買 1 個 TT（目前 e${cur.exponent}，${tt} TT；大目標 ${finalText}）`,
        spec: { cur, target: Decimal.pow10(push.target), unit: push.unit, mode: "log", seconds: push.seconds, label: "依這一輪速度" }
      };
    }
    const saving = tt < 130 ? getEPSavingGoal() : getLateEPItem();
    const items = tt < 130 ? [
      { name: "多買 1 個 TT", cost: TimeTheoremPurchaseType.ep.cost, share: getTTShare() },
      ...[1, 2, 3, 4].map(tier => ({ name: `買第 ${tier} 時間維度`, cost: TimeDimension(tier).cost, share: EP_SHARE_TD }))
    ].filter(x => x.cost.lte(saving.cost.times(x.share))) : [];
    const next = items.reduce((x, y) => (y.cost.lt(x.cost) ? y : x), { name: saving.name, cost: saving.cost, isMain: true });
    const cur = Currency.eternityPoints.value;
    const step = next.isMain ? getEPSaveStep(next.cost, cur) : next.cost;
    const isStep = step.lt(next.cost);
    const later = next.isMain ? "" : `；接著存 ${safeFormat(saving.cost)} EP ${saving.name}`;
    const action = isStep ? `；接著到 ${safeFormat(next.cost)} EP ${next.name}` : "";
    return {
      text: `存到 ${safeFormat(step)} EP${isStep ? "" : `：${next.name}`}（目前 ${safeFormat(cur)} EP，${tt} TT${action}${later}；大目標 ${finalText}）`,
      spec: { cur, target: step, unit: "EP", mode: "linear", ...estimateEPSeconds(step.minus(cur)) }
    };
  }

  // 進永恆挑戰前先存 EP：存夠或等滿 30 分鐘就進去（見 runECPlan）
  const isSavingForEC = step => step.type === "EC" && STATE.epReserveAt > 0 && STATE.epReserveFor !== step.label;
  function getECReserveGoal(step) {
    const cur = Currency.eternityPoints.value;
    const target = getECReserveEP(step);
    const { seconds } = estimateEPSeconds(target.minus(cur));
    if (isECReserveRequired(step)) {
      return {
        text: `${step.ecId === 10 ? "存 EP 解鎖" : "存 EP 買永恆升級 5，再進"} ${step.label}（目前 ${safeFormat(cur)} / ${safeFormat(target)}）`,
        spec: { cur, target, unit: "EP", mode: "linear", seconds }
      };
    }
    const waitLeft = Math.max(0, 1800 - (Date.now() - STATE.epReserveAt) / 1000);
    return {
      text: `進 ${step.label} 前先存 EP（目前 ${safeFormat(cur)} / ${safeFormat(target)}）`,
      spec: { cur, target, unit: "EP", mode: "linear", seconds: Math.min(waitLeft, seconds || waitLeft), label: "存夠或等滿 30 分鐘就進挑戰" }
    };
  }

  // EP 在永恆那一刻才入帳，所以估到「夠用的那一輪」結束為止。只看正式的輪次：
  // 拉滿研究 121 的 0.3 秒短永恆幾乎沒有 EP，算進去會把幾分鐘估成幾十天
  function estimateEPSeconds(missing) {
    const t = Time.thisEternityRealTime.totalSeconds;
    const pending = Player.canEternity ? gainedEternityPoints() : new Decimal(0);
    const runs = STATE.epRuns;
    const seconds = runs.reduce((sum, run) => sum + run.seconds, 0);
    const average = runs.length > 0 ? seconds / runs.length : STATE.epRate.at;
    const known = runs.length > 0
      ? runs.reduce((sum, run) => sum.plus(run.ep), new Decimal(0)).dividedBy(Math.max(seconds, 1))
      : new Decimal(STATE.epRate.rate);
    // 剛買到升級時，這一輪會比之前幾輪快很多
    const rate = t > 5 ? Decimal.max(known, pending.dividedBy(t)) : known;
    if (rate.lte(0)) return { seconds: 0, text: ETA_COLLECTING };
    const untilEnd = Math.max(average - t, 1);
    const expected = Decimal.max(pending, rate.times(Math.max(average, t)));
    const later = Decimal.max(missing.minus(expected), 0).dividedBy(rate).toNumber();
    const label = pending.gte(missing)
      ? `這一輪已可拿 ${safeFormat(pending)} EP，永恆後就夠`
      : `平均每分鐘 ${safeFormat(rate.times(60))} EP，這一輪目前可拿 ${safeFormat(pending)} EP`;
    return { seconds: untilEnd + later, label };
  }

  // 階段 5：腳本接下來真的會買的東西，取需要的 IP 最少的一項
  function getReplicantiGoal() {
    const { maxIP } = player.records.thisEternity;
    const items = [{ cost: new Decimal("1.8e308"), name: "首次永恆" }];
    const upgrades = [
      [ReplicantiUpgrade.chance, "複製子機率"],
      [ReplicantiUpgrade.interval, "複製子間隔"],
      [ReplicantiUpgrade.galaxies, "複製子星系上限"]
    ];
    for (const [upgrade, name] of upgrades) {
      if (upgrade.isCapped) continue;
      let cost = new Decimal(upgrade.cost);
      // IP 剛到、還沒買的那一刻先看下一級，目標文字才不會閃一下
      while (cost.lte(maxIP)) cost = cost.times(upgrade.costIncrease);
      items.push({ cost, name: `買${name}` });
    }
    for (let tier = 1; tier <= 8; tier++) {
      const cost = new Decimal(InfinityDimension(tier).cost);
      if (InfinityDimension(tier).baseAmount === 0 && cost.gt(maxIP)) items.push({ cost, name: `買 ID${tier}` });
    }
    const target = items.reduce((min, x) => Decimal.min(min, x.cost), items[0].cost);
    const names = items.filter(x => x.cost.eq(target)).map(x => x.name).join("、");
    const rg = Replicanti.galaxies;
    const needed = getNeededRG();
    const progress = [
      `目前 e${Currency.infinityPoints.exponent}`,
      `複製子 e${Math.floor(Replicanti.amount.clampMin(1).log10())}/308`,
      `RG ${rg.bought}/${rg.max}${needed > rg.bought ? `，等 ${needed} 個才坍縮` : ""}`
    ].join("，");
    const isLast = target.gte("1.8e308");
    return {
      text: `推至 ${isLast ? "1.8e308" : `1e${target.exponent}`} IP：${names}（${progress}${isLast ? "" : "；大目標首次永恆 e308"}）`,
      spec: {
        cur: maxIP, target, unit: "IP", mode: "log",
        minSeconds: needed > rg.bought ? getSecondsUntilRG(needed - rg.bought) : 0
      }
    };
  }

  // 第 2～30 次現實：前面加上這次的目標 RM，後面接原本各階段的小目標
  function getEarlyRealityGoal() {
    if (isSolvingR154()) {
      return `⚡ 挑戰成就 r154（5 秒內現實｜遊戲時間 ${Time.thisReality.totalSeconds.toFixed(2)}s / 5s）`;
    }
    const isPlanned = player.realities < REALITY_TARGET_RM.length;
    const nextPour = Teresa.isUnlocked ? TeresaUnlocks.all.filter(u => !u.isUnlocked).sort((x, y) => x.price - y.price)[0] : undefined;
    if (Teresa.isRunning) return `特蕾莎的現實：${isRealityAvailable() ? "推到反物質漲不動就完成" : "推到能現實"}`;
    const target = nextPour ? `特蕾莎：奉上 ${safeFormat(new Decimal(nextPour.price))} RM` : `${isPlanned ? "目標" : "至少"} ${getTargetRM()} RM`;
    const farm = isAfter1e9RM() && isLevelReality(getOwnGlyphs()) ? "，這次先刷古文字等級" : "";
    const head = `第 ${player.realities + 1} 次現實（${target}${farm}）`;
    if (STATE.coopScriptName !== "") return `${head}：自動機推進中`;
    if (isRealityAvailable()) return `${head}：推到漲不動就現實（目前可拿 ${safeFormat(MachineHandler.gainedRealityMachines)} RM）`;
    return `${head}：${getStageGoal()}`;
  }

  function computeNextGoal() {
    try {
      if (typeof Pelle !== "undefined" && Pelle.isDoomed) {
        if (!hasEternity()) {
          const base = !hasInfinity() ? "首次無限/衝擊1" : (!player.break ? "打破無限/裂痕1" : (!BreakInfinityUpgrade.galaxyBoost.isBought ? "5e11 IP/衝擊2" : "裂痕2/首次永恆"));
          return `🔥 佩勒 ${base}（遺物 ${safeFormat(Currency.remnants.value)}）`;
        }
        const ttNow = totalTT();
        if (ttNow < 143 && !allECsDone()) {
          return `🔥 佩勒永恆開局 ${ttNow}/143 TT（遺物 ${safeFormat(Currency.remnants.value)}）`;
        }
        const step = getNextCel7ECStep();
        if (step) {
          return `🔥 佩勒 ${step.label} [${step.glyph || "Infin"}｜需 ${step.tt} TT，目前 ${ttNow}]`;
        }
        const p5 = (typeof PelleRifts !== "undefined" && PelleRifts.paradox) ? (PelleRifts.paradox.percentage * 100).toFixed(1) : "0.0";
        return `🔥 佩勒膨脹終局（DT ${safeFormat(Currency.dilatedTime.value)}｜裂痕5 ${p5}%）`;
      }
      if (typeof Effarig !== "undefined" && Effarig.isRunning) {
        const st = Effarig.currentStage;
        if (st === 1) return `🦌 鹿頸長第 1 層（無限）：推至 1.8e308 AM 大坍縮（目前 e${Currency.antimatter.exponent}）`;
        if (st === 2) return `🦌 鹿頸長第 2 層（永恆）：ID+掛機+TS181 推至 1.8e308 IP（目前 e${Currency.infinityPoints.exponent}）`;
        return `🦌 鹿頸長第 3 層（現實）：進 EC10 釋放黑洞達成現實（目前 e${Currency.eternityPoints.exponent} EP）`;
      }
      if (typeof Enslaved !== "undefined" && Enslaved.isRunning) {
        const st = getNamelessPuzzleStatus();
        return `🕰 無名氏解謎 ${st.done}/${st.total}${st.next ? "｜下項：" + st.next : "（可衝刺通關！）"}`;
      }
      if (typeof V !== "undefined" && V.isRunning) {
        const vp = detectNextVAchievementPreset();
        const label = (GLYPH_PRESETS[vp] && GLYPH_PRESETS[vp].label) || vp;
        return `Ⓥ 挑戰中｜建議配裝：${label}`;
      }
      if (PlayerProgress.realityUnlocked()) {
        if (isSolvingR154()) {
          return `⚡ 挑戰成就 r154（5 秒內現實｜遊戲時間 ${Time.thisReality.totalSeconds.toFixed(2)}s / 5s）`;
        }
        if (typeof Laitela !== "undefined" && Laitela.isUnlocked) {
          const tier = Laitela.difficultyTier || 0;
          const sings = (typeof Currency !== "undefined" && Currency.singularities) ? Currency.singularities.value : 0;
          const dmMult = Laitela.darkMatterMult || 1;
          if (Laitela.isRunning) {
            const dimLeft = Laitela.maxAllowedDimension;
            return `⚫ 萊特拉現實 第 ${tier + 1} 層（可用維度 ${dimLeft}｜${dimLeft === 0 ? "單D膨脹衝 iU55" : "衝 1e4000 EP"}）`;
          }
          let hint = "推進奇點與虛數機器";
          if (typeof ImaginaryUpgrade !== "undefined") {
            if (!isIUUnlocked(17) && sings >= 50) hint = "iU42 自動凝聚≥20奇點";
            else if (!isIUUnlocked(21) && sings >= 1e5) hint = "iU51 關連續體買第8維";
            else if (!isIUUnlocked(24) && tier >= 8) hint = "iU54 太陽神黑洞 -1000x";
            else if (!isIUUnlocked(25) && tier >= 8) hint = "iU55 第9層單D膨脹";
            else if (tier < 8) hint = `攻克萊特拉第 ${tier + 1} 層`;
            else hint = "累積奇點與虛數升級解鎖佩勒";
          }
          return `⚫ Cel-6 萊特拉｜奇點 ${safeFormat(sings)}｜湮滅 ${safeFormat(dmMult)}x｜層數 ${tier}（${hint}）`;
        }
        if (typeof Ra !== "undefined" && Ra.isUnlocked) {
          const tL = Ra.pets && Ra.pets.teresa ? Ra.pets.teresa.level : 0;
          const eL = Ra.pets && Ra.pets.effarig ? Ra.pets.effarig.level : 0;
          const nL = Ra.pets && Ra.pets.enslaved ? Ra.pets.enslaved.level : 0;
          const vL = Ra.pets && Ra.pets.v ? Ra.pets.v.level : 0;
          const tp = getTargetRaPet();
          const remName = tp ? tp.name : (Ra.petWithRemembrance || "完成");
          const prefix = Ra.isRunning ? "☀️ 太陽神記憶現實中" : "☀️ Cel-5 太陽神";
          return `${prefix}｜T${tL} E${eL} N${nL} V${vL}｜追憶：${remName}（iM ${safeFormat(Currency.imaginaryMachines.value)}）`;
        }
        if (isBeforeEffarig() && player.realities > 0) return getEarlyRealityGoal();
        const effPlan = getDesiredEffarigPlan();
        if (effPlan) {
          return `🦌 Cel-2 鹿頸長：${effPlan.label}（RS ${safeFormat(new Decimal(Currency.relicShards.value))}｜PP ${safeFormat(new Decimal(Currency.perkPoints.value))}）`;
        }
        if (isRealityAvailable()) return `🌌 可執行現實！（第 ${player.realities + 1} 次，RM ${safeFormat(Currency.realityMachines.value)}）`;
        return `🌌 現實 #${player.realities + 1} 推進中（RM ${safeFormat(Currency.realityMachines.value)} | iM ${safeFormat(Currency.imaginaryMachines.value)}）`;
      }
      return getStageGoal();
    } catch {
      return "計算中…";
    }
  }

  // 首次無限到膨脹各階段的下一個目標，每次現實共用
  function getStageGoal() {
    try {
      if (player.realities === 0 && isReadyForReality()) {
        return "🎉 已滿足全部條件，自動進行首次現實";
      }
      if (STATE.activeAchTask) {
        return `🏆 補解成就：${STATE.activeAchTask}`;
      }

      // Phase 1: Pre-Infinity
      if (!hasInfinity()) {
        if (Player.canCrunch) return "執行首次大坍縮 → 獲得 1 IP";
        const boosts = DimBoost.purchasedBoosts;
        if (player.galaxies === 0) {
          if (boosts < 8) {
            const req = DimBoost.requirement;
            const cur = safeFormat(AntimatterDimension(req.tier).totalAmount);
            return `維度提升 ${boosts + 1}/8（需 ${req.amount} 個第 ${req.tier} 維，目前 ${cur}）`;
          }
          const gReq = Galaxy.requirement;
          const cur = safeFormat(AntimatterDimension(gReq.tier).totalAmount);
          return `反物質星系 1（需 ${gReq.amount} 個第 ${gReq.tier} 維，目前 ${cur}）`;
        }
        if (player.galaxies === 1) {
          if (boosts < 13) {
            const req = DimBoost.requirement;
            const cur = safeFormat(AntimatterDimension(req.tier).totalAmount);
            return `維度提升 ${boosts + 1}/13（需 ${req.amount} 個第 ${req.tier} 維，目前 ${cur}）`;
          }
          const gReq = Galaxy.requirement;
          const cur = safeFormat(AntimatterDimension(gReq.tier).totalAmount);
          return `反物質星系 2（需 ${gReq.amount} 個第 ${gReq.tier} 維，目前 ${cur}）`;
        }
        return `衝刺首次大坍縮 (目前 e${Currency.antimatter.exponent} / e308 AM)`;
      }

      // Phase 2: First Infinity -> Break Infinity
      if (!player.break) {
        if (!InfinityUpgrade.totalTimeMult.isBought) return "買無限升級 IU11 (1 IP) → 解鎖 C8 刷 IP";
        if (!InfinityUpgrade.galaxyBoost.isBought) {
          const next = [
            ["IU12 (買10倍率)", InfinityUpgrade.buy10Mult],
            ["IU21 (1/8維倍率)", InfinityUpgrade.dim18mult],
            ["IU22 (2/7維倍率)", InfinityUpgrade.dim27mult],
            ["IU31 (3/6維倍率)", InfinityUpgrade.dim36mult],
            ["IU32 (4/5維倍率)", InfinityUpgrade.dim45mult],
            ["IU41 (提升/星系需求-9)", InfinityUpgrade.resetBoost],
            ["IU42 (星系效果2倍)", InfinityUpgrade.galaxyBoost]
          ].find(([, u]) => !u.isBought);
          return next ? `C8 刷 IP → 買 ${next[0]} (${safeFormat(next[1].cost)} IP)` : "退出 C8";
        }
        const nextLate = [
          ["IU13 (本次無限時間倍率)", InfinityUpgrade.thisInfinityTimeMult],
          ["IU23 (未花費IP倍率)", InfinityUpgrade.unspentIPMult],
          ["IU33 (提升倍率)", InfinityUpgrade.dimboostMult],
          ["IU14 (初始1提升)", InfinityUpgrade.skipReset1],
          ["IU24 (初始2提升)", InfinityUpgrade.skipReset2],
          ["IU43 (自動生IP)", InfinityUpgrade.ipGen],
          ["IU34 (初始3提升)", InfinityUpgrade.skipReset3],
          ["IU44 (初始4提升+1星系)", InfinityUpgrade.skipResetGalaxy]
        ].find(([, u]) => !u.isBought);
        if (nextLate) {
          if (InfinityUpgrade.dimboostMult.isBought && !NormalChallenge(11).isCompleted) {
            return "完成普通挑戰 C11（拿 r47）";
          }
          return `購買 ${nextLate[0]} (${safeFormat(nextLate[1].cost)} IP)`;
        }
        if (InfinityUpgrade.ipMult.purchaseCount < 4) {
          return `買 IP 翻倍 ${InfinityUpgrade.ipMult.purchaseCount + 1}/4 (${safeFormat(InfinityUpgrade.ipMult.cost)} IP)`;
        }
        if (!NormalChallenge(12).isCompleted) return "完成普通挑戰 C12（解鎖自動大坍縮升級）";
        if (!Autobuyer.bigCrunch.hasMaxedInterval) {
          return `升滿大坍縮間隔至 0.1s (目前 ${Math.round(Autobuyer.bigCrunch.interval)}ms，需 ${safeFormat(Autobuyer.bigCrunch.cost)} IP)`;
        }
        return "點擊「打破無限」";
      }

      // Phase 3: Break Infinity -> 5e11 IP
      if (!BreakInfinityUpgrade.galaxyBoost.isBought) {
        const nextNC = getNextNCAfterBreak();
        if (nextNC > 0) {
          const left = [2,3,4,5,6,7,8,9,10,11,12].filter(i => !NormalChallenge(i).isCompleted).length;
          return `完成普通挑戰 C${nextNC}（剩餘 ${left} 個）`;
        }
        const preID1BIU = [
          ["BIU11 (總 AM 倍率)", BreakInfinityUpgrade.totalAMMult],
          ["BIU12 (本次 AM 倍率)", BreakInfinityUpgrade.currentAMMult],
          ["BIU21 (無限次數倍率)", BreakInfinityUpgrade.infinitiedMult],
          ["BIU22 (成就倍率)", BreakInfinityUpgrade.achievementMult],
          ["BIU23 (挑戰時間倍率)", BreakInfinityUpgrade.slowestChallengeMult],
          ["BIU31 (自動無限次數)", BreakInfinityUpgrade.infinitiedGen]
        ].find(([, u]) => !u.isBought);
        if (preID1BIU) return `購買 ${preID1BIU[0]}（需 ${safeFormat(preID1BIU[1].cost)} IP）`;
        if (!InfinityDimension(1).isUnlocked) {
          if (!BreakInfinityUpgrade.dimCostMult.isCapped && Decimal.lt(BreakInfinityUpgrade.dimCostMult.cost, 1e8)) {
            return `購買 BIU42 (維度成本倍率)（需 ${safeFormat(BreakInfinityUpgrade.dimCostMult.cost)} IP）`;
          }
          if (!BreakInfinityUpgrade.tickspeedCostMult.isCapped && Decimal.lt(BreakInfinityUpgrade.tickspeedCostMult.cost, 1e8)) {
            const curDec = Math.round(Number(Player.tickSpeedMultDecrease) || 10);
            return `購買 BIU41 (時間速度成本 ${curDec}x→${curDec - 1}x)（需 ${safeFormat(BreakInfinityUpgrade.tickspeedCostMult.cost)} IP）`;
          }
          if (Currency.infinityPoints.lt(1e8)) {
            return `存至 1.00e8 IP 準備解鎖 ID1（目前 ${safeFormat(Currency.infinityPoints.value)} IP）`;
          }
          return `長跑至 1e1100 AM 解鎖並購買 ID1（目前 e${Currency.antimatter.exponent}/1100，星系 ${player.galaxies}，提升 ${DimBoost.purchasedBoosts}）`;
        }
        if (!BreakInfinityUpgrade.autobuyMaxDimboosts.isBought) {
          return getIPGoalText("購買 BIU32 [批量維度提升]", BreakInfinityUpgrade.autobuyMaxDimboosts.cost);
        }
        if (!InfinityDimension(2).isUnlocked) {
          if (Currency.infinityPoints.lt(1e10)) {
            return getIPGoalText("準備解鎖 ID2", 1e10);
          }
          return `長跑至 1e1900 AM 解鎖並購買 ID2（目前 e${Currency.antimatter.exponent}/1900，星系 ${player.galaxies}，提升 ${DimBoost.purchasedBoosts}）`;
        }
        const midCands = [];
        if (!BreakInfinityUpgrade.dimCostMult.isCapped && Decimal.lt(BreakInfinityUpgrade.dimCostMult.cost, 5e11)) {
          const curDim = Math.round(Number(Player.dimensionMultDecrease) || 10);
          midCands.push({ name: `BIU42 (維度成本 ${curDim}x→${curDim - 1}x)`, cost: new Decimal(BreakInfinityUpgrade.dimCostMult.cost) });
        }
        if (!BreakInfinityUpgrade.tickspeedCostMult.isCapped && Decimal.lt(BreakInfinityUpgrade.tickspeedCostMult.cost, 5e11)) {
          const curTs = Math.round(Number(Player.tickSpeedMultDecrease) || 10);
          midCands.push({ name: `BIU41 (時間速度成本 ${curTs}x→${curTs - 1}x)`, cost: new Decimal(BreakInfinityUpgrade.tickspeedCostMult.cost) });
        }
        if (InfinityDimension(1).isUnlocked && Decimal.lt(InfinityDimension(1).cost, 5e11)) {
          midCands.push({ name: "ID1 倍率升級", cost: new Decimal(InfinityDimension(1).cost) });
        }
        if (Decimal.lt(InfinityUpgrade.ipMult.cost, 5e11)) {
          midCands.push({ name: "IP 翻倍 (2×)", cost: new Decimal(InfinityUpgrade.ipMult.cost) });
        }
        if (midCands.length > 0) {
          midCands.sort((a, b) => Decimal.cmp(a.cost, b.cost));
          return getIPGoalText(`購買 ${midCands[0].name}`, midCands[0].cost);
        }
        return getIPGoalText("購買 BIU13 [星系效果 +50%]", BreakInfinityUpgrade.galaxyBoost.cost);
      }

      // Phase 4: Infinity Challenges -> 1e140 IP
      if (!Replicanti.areUnlocked) {
        if (InfinityChallenge.isRunning) {
          const ic = InfinityChallenge.current;
          return `完成 IC${ic.id}（AM e${Currency.antimatter.exponent} / e${ic.goal.exponent}）`;
        }
        for (let id = 1; id <= 8; id++) {
          const ic = InfinityChallenge(id);
          if (!ic.isCompleted) {
            return getUnlockGoal(ic).text;
          }
        }
        return `累積至 1e140 IP 解鎖複製子（目前 e${Currency.infinityPoints.exponent}/140）`;
      }

      // Phase 5: Replicanti -> First Eternity
      if (!hasEternity()) {
        if (Player.canEternity) return "執行首次永恆 → 獲得 1 EP！";
        return getReplicantiGoal().text;
      }

      // Phase 6: Early Eternity (0 -> 130 TT)
      const tt = totalTT();
      if (tt < 130 && !allECsDone()) {
        if (tt >= 117 && Currency.eternities.lt(STATE.farmEternityTarget)) {
          return `刷永恆次數至 ${getEternityStep(STATE.farmEternityTarget)}（目前 ${safeFormat(Currency.eternities.value)}；大目標 ${STATE.farmEternityTarget} 次）`;
        }
        if (getEarlyTargetEP() > 0) return getEarlyEternityGoal(getEarlyTargetEP()).text;
        return getEarlyEPGoal().text;
      }

      // Phase 7-8: 60 ECs
      if (!allECsDone()) {
        const step = getNextECStep();
        if (!step) return "檢查所有永恆挑戰進度";
        if (EternityChallenge.isRunning) {
          const cur = EternityChallenge.current;
          return `完成 EC${cur.id}×${cur.completions + 1}（IP e${Currency.infinityPoints.exponent} / e${cur.currentGoal.exponent}）`;
        }
        if (tt < step.tt && isSlowTT()) return getLateTTGoal(step).text;
        if (tt < step.tt) return `累積至 ${getTTStep(step.tt)} TT（目前 ${tt} TT；大目標 ${step.tt} TT 進 ${step.label}）`;
        if (Currency.eternities.lt(getECEternities(step))) {
          return `刷永恆次數至 ${getEternityStep(getECEternities(step))}（目前 ${safeFormat(Currency.eternities.value)}；${step.label} 要 ${getECEternities(step)} 次）`;
        }
        if (isInfinityShort(step)) return getInfinityGoal(step).text;
        if (isSavingForEC(step)) return getECReserveGoal(step).text;
        const study = step.type === "EC" ? TimeStudy.eternityChallenge(step.ecId) : null;
        if (study && !EternityChallenge(step.ecId).isUnlocked && !study.wasRequirementPreviouslyMet) {
          return `推到能解鎖 ${step.label}（次要條件 ${safeFormat(study.requirementCurrent)} / ${safeFormat(study.requirementTotal)}）`;
        }
        return step.type === "EC" ? `解鎖並進入 ${step.label}` : `執行 TT 農樹：${step.label}`;
      }

      // Phase 9-10: Dilation -> Reality
      if (!PlayerProgress.dilationUnlocked()) {
        return `推進至 ${getTTStep(12900)} TT（目前 ${tt} TT；大目標 12,900 TT 解鎖時間膨脹）`;
      }
      if (getLongAchGoal()) return getLongAchGoal().text;
      if (!hasEnoughEPForReality()) {
        const nextTD = [5, 6, 7, 8].find(t => !TimeStudy.timeDimension(t).isBought);
        const extra = nextTD ? `，途中解鎖第 ${nextTD} 時間維度` : "";
        return `推至 1e${getEPStep()} EP（目前 e${Currency.eternityPoints.exponent}${extra}；大目標 1e${getRealityEPExponent()} EP${player.realities > 0 ? "，再現實" : " 和 r143，再首次現實"}）`;
      }
      if (!TimeStudy.reality.isBought) {
        const nextTD = [5, 6, 7, 8].find(t => !TimeStudy.timeDimension(t).isBought);
        if (nextTD) return `解鎖第 ${nextTD} 時間維度研究（TT ${tt}）`;
        const missing = getMissingPreRealityAchs();
        if (missing.length > 0) {
          return `缺成就無法買現實研究：r${missing.slice(0, 6).join(", r")}${missing.length > 6 ? "…" : ""} (r22/r35/r76 需新聞/真實時間)`;
        }
        return "購買「現實」研究";
      }
      return "拿 r143（連續 10 次永恆，每次 EP 都多 1.8e308 倍），完成後就能首次現實";
    } catch {
      return "計算中…";
    }
  }

  // ========== v2.8.2: Rolling-Average Goal ETA Estimator ==========
  function formatETADuration(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "計算中…";
    if (sec < 1) return "即將完成";
    if (sec < 60) return `約 ${Math.ceil(sec)} 秒`;
    if (sec < 3600) {
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return s > 0 ? `約 ${m} 分 ${s} 秒` : `約 ${m} 分`;
    }
    if (sec < 86400) {
      const h = Math.floor(sec / 3600);
      const m = Math.floor((sec % 3600) / 60);
      return m > 0 ? `約 ${h} 小時 ${m} 分` : `約 ${h} 小時`;
    }
    // 目標都拆成小步了，一步超過 1 天多半是剛換階段、最近的速度還不能用；一直這樣才可能是卡住
    return "還估不準，照最近速度會超過 1 天";
  }

  function getGoalProgressSpec() {
    try {
      const bestIPPS = (typeof Player !== "undefined" && Player.bestRunIPPM && Player.bestRunIPPM.gt(0))
        ? Player.bestRunIPPM.dividedBy(60)
        : null;

      if (typeof Pelle !== "undefined" && Pelle.isDoomed) {
        if (hasEternity()) {
          const ttNow = totalTT();
          if (ttNow < 143 && !allECsDone()) {
            return { cur: new Decimal(ttNow), target: new Decimal(143), unit: "TT", mode: "linear" };
          }
          const step = getNextCel7ECStep();
          if (step && ttNow < step.tt) {
            return { cur: new Decimal(ttNow), target: new Decimal(step.tt), unit: "TT", mode: "linear" };
          }
        }
        return null;
      }
      if (typeof Enslaved !== "undefined" && Enslaved.isRunning) return null;
      if (typeof V !== "undefined" && V.isRunning) return null;

      if (PlayerProgress.realityUnlocked()) {
        if (typeof Laitela !== "undefined" && Laitela.isRunning) {
          return { cur: Currency.eternityPoints.value, target: new Decimal("1e4000"), unit: "EP", mode: "log" };
        }
        // 第 2～30 次現實和首次現實前走同樣的階段，照同樣的小目標估時間；自動機推進時沒有明確的小目標，不估
        if (!isBeforeEffarig() || STATE.coopScriptName !== "" || isRealityAvailable()) return null;
      }
      if (isReadyForReality()) return null;
      if (STATE.activeAchTask) return null;

      // Phase 1: Pre-Infinity
      if (!hasInfinity()) {
        if (Player.canCrunch) return null;
        const boosts = DimBoost.purchasedBoosts;
        if (player.galaxies === 0) {
          if (boosts < 8) {
            const req = DimBoost.requirement;
            return { cur: AntimatterDimension(req.tier).totalAmount, target: new Decimal(req.amount), unit: "個", mode: "linear" };
          }
          const gReq = Galaxy.requirement;
          return { cur: AntimatterDimension(gReq.tier).totalAmount, target: new Decimal(gReq.amount), unit: "個", mode: "linear" };
        }
        if (player.galaxies === 1) {
          if (boosts < 13) {
            const req = DimBoost.requirement;
            return { cur: AntimatterDimension(req.tier).totalAmount, target: new Decimal(req.amount), unit: "個", mode: "linear" };
          }
          const gReq = Galaxy.requirement;
          return { cur: AntimatterDimension(gReq.tier).totalAmount, target: new Decimal(gReq.amount), unit: "個", mode: "linear" };
        }
        return { cur: Currency.antimatter.value, target: new Decimal("1.8e308"), unit: "AM", mode: "log" };
      }

      // Phase 2: First Infinity -> Break Infinity
      if (!player.break) {
        if (!InfinityUpgrade.totalTimeMult.isBought) {
          return { cur: Currency.infinityPoints.value, target: new Decimal(1), unit: "IP", mode: "linear", fallbackRate: bestIPPS };
        }
        if (!InfinityUpgrade.galaxyBoost.isBought) {
          const next = [
            InfinityUpgrade.buy10Mult, InfinityUpgrade.dim18mult, InfinityUpgrade.dim27mult,
            InfinityUpgrade.dim36mult, InfinityUpgrade.dim45mult, InfinityUpgrade.resetBoost,
            InfinityUpgrade.galaxyBoost
          ].find(u => !u.isBought);
          return next ? { cur: Currency.infinityPoints.value, target: new Decimal(next.cost), unit: "IP", mode: "linear", fallbackRate: bestIPPS } : null;
        }
        const nextLate = [
          InfinityUpgrade.thisInfinityTimeMult, InfinityUpgrade.unspentIPMult, InfinityUpgrade.dimboostMult,
          InfinityUpgrade.skipReset1, InfinityUpgrade.skipReset2, InfinityUpgrade.ipGen,
          InfinityUpgrade.skipReset3, InfinityUpgrade.skipResetGalaxy
        ].find(u => !u.isBought);
        if (nextLate) {
          if (InfinityUpgrade.dimboostMult.isBought && !NormalChallenge(11).isCompleted) return null;
          return { cur: Currency.infinityPoints.value, target: new Decimal(nextLate.cost), unit: "IP", mode: "linear", fallbackRate: bestIPPS };
        }
        if (InfinityUpgrade.ipMult.purchaseCount < 4) {
          return { cur: Currency.infinityPoints.value, target: new Decimal(InfinityUpgrade.ipMult.cost), unit: "IP", mode: "linear", fallbackRate: bestIPPS };
        }
        if (!NormalChallenge(12).isCompleted) return null;
        if (!Autobuyer.bigCrunch.hasMaxedInterval) {
          return { cur: Currency.infinityPoints.value, target: new Decimal(Autobuyer.bigCrunch.cost), unit: "IP", mode: "linear", fallbackRate: bestIPPS };
        }
        return null;
      }

      // Phase 3: Break Infinity -> 5e11 IP
      if (!BreakInfinityUpgrade.galaxyBoost.isBought) {
        if (getNextNCAfterBreak() > 0) return null;
        const preID1BIU = [
          BreakInfinityUpgrade.totalAMMult, BreakInfinityUpgrade.currentAMMult,
          BreakInfinityUpgrade.infinitiedMult, BreakInfinityUpgrade.achievementMult,
          BreakInfinityUpgrade.slowestChallengeMult, BreakInfinityUpgrade.infinitiedGen
        ].find(u => !u.isBought);
        if (preID1BIU) {
          return { cur: Currency.infinityPoints.value, target: new Decimal(preID1BIU.cost), unit: "IP", mode: "linear", fallbackRate: bestIPPS };
        }
        if (!InfinityDimension(1).isUnlocked) {
          if (!BreakInfinityUpgrade.dimCostMult.isCapped && Decimal.lt(BreakInfinityUpgrade.dimCostMult.cost, 1e8)) {
            return { cur: Currency.infinityPoints.value, target: new Decimal(BreakInfinityUpgrade.dimCostMult.cost), unit: "IP", mode: "linear", fallbackRate: bestIPPS };
          }
          if (!BreakInfinityUpgrade.tickspeedCostMult.isCapped && Decimal.lt(BreakInfinityUpgrade.tickspeedCostMult.cost, 1e8)) {
            return { cur: Currency.infinityPoints.value, target: new Decimal(BreakInfinityUpgrade.tickspeedCostMult.cost), unit: "IP", mode: "linear", fallbackRate: bestIPPS };
          }
          if (Currency.infinityPoints.lt(1e8)) {
            return { cur: Currency.infinityPoints.value, target: new Decimal(1e8), unit: "IP", mode: "linear", fallbackRate: bestIPPS };
          }
          return { cur: Currency.antimatter.value, target: new Decimal("1e1100"), unit: "AM", mode: "log" };
        }
        if (!BreakInfinityUpgrade.autobuyMaxDimboosts.isBought) {
          return { cur: Currency.infinityPoints.value, target: getIPStep(BreakInfinityUpgrade.autobuyMaxDimboosts.cost), unit: "IP", mode: "linear", fallbackRate: bestIPPS };
        }
        if (!InfinityDimension(2).isUnlocked) {
          if (Currency.infinityPoints.lt(1e10)) {
            return { cur: Currency.infinityPoints.value, target: getIPStep(1e10), unit: "IP", mode: "linear", fallbackRate: bestIPPS };
          }
          return { cur: Currency.antimatter.value, target: new Decimal("1e1900"), unit: "AM", mode: "log" };
        }
        const midCosts = [];
        if (!BreakInfinityUpgrade.dimCostMult.isCapped && Decimal.lt(BreakInfinityUpgrade.dimCostMult.cost, 5e11)) midCosts.push(new Decimal(BreakInfinityUpgrade.dimCostMult.cost));
        if (!BreakInfinityUpgrade.tickspeedCostMult.isCapped && Decimal.lt(BreakInfinityUpgrade.tickspeedCostMult.cost, 5e11)) midCosts.push(new Decimal(BreakInfinityUpgrade.tickspeedCostMult.cost));
        if (InfinityDimension(1).isUnlocked && Decimal.lt(InfinityDimension(1).cost, 5e11)) midCosts.push(new Decimal(InfinityDimension(1).cost));
        if (Decimal.lt(InfinityUpgrade.ipMult.cost, 5e11)) midCosts.push(new Decimal(InfinityUpgrade.ipMult.cost));
        if (midCosts.length > 0) {
          midCosts.sort((a, b) => Decimal.cmp(a, b));
          return { cur: Currency.infinityPoints.value, target: getIPStep(midCosts[0]), unit: "IP", mode: "linear", fallbackRate: bestIPPS };
        }
        return { cur: Currency.infinityPoints.value, target: getIPStep(BreakInfinityUpgrade.galaxyBoost.cost), unit: "IP", mode: "linear", fallbackRate: bestIPPS };
      }

      // Phase 4: Infinity Challenges -> 1e140 IP
      if (!Replicanti.areUnlocked) {
        if (InfinityChallenge.isRunning) {
          return { cur: Currency.antimatter.value, target: InfinityChallenge.current.goal, unit: "AM", mode: "log" };
        }
        for (let id = 1; id <= 8; id++) {
          const ic = InfinityChallenge(id);
          if (!ic.isCompleted) {
            return getUnlockGoal(ic).spec;
          }
        }
        return { cur: Currency.infinityPoints.value, target: new Decimal("1e140"), unit: "IP", mode: "log" };
      }

      // Phase 5: Replicanti -> First Eternity
      if (!hasEternity()) {
        if (Player.canEternity) return null;
        return getReplicantiGoal().spec;
      }

      // Phase 6: Early Eternity
      const tt = totalTT();
      if (tt < 130 && !allECsDone()) {
        if (tt >= 117 && Currency.eternities.lt(STATE.farmEternityTarget)) {
          return { cur: Currency.eternities.value, target: new Decimal(getEternityStep(STATE.farmEternityTarget)), unit: "永恆", mode: "linear" };
        }
        if (getEarlyTargetEP() > 0) return getEarlyEternityGoal(getEarlyTargetEP()).spec;
        return getEarlyEPGoal().spec;
      }

      // Phase 7-8: 60 ECs
      if (!allECsDone()) {
        const step = getNextECStep();
        if (!step) return null;
        if (EternityChallenge.isRunning) {
          return { cur: Currency.infinityPoints.value, target: EternityChallenge.current.currentGoal, unit: "IP", mode: "log" };
        }
        if (tt < step.tt && isSlowTT()) return getLateTTGoal(step).spec;
        if (tt < step.tt) {
          return { cur: new Decimal(tt), target: new Decimal(getTTStep(step.tt)), unit: "TT", mode: "linear" };
        }
        if (Currency.eternities.lt(getECEternities(step))) {
          return { cur: Currency.eternities.value, target: new Decimal(getEternityStep(getECEternities(step))), unit: "永恆", mode: "linear" };
        }
        if (isInfinityShort(step)) return getInfinityGoal(step).spec;
        if (isSavingForEC(step)) return getECReserveGoal(step).spec;
        return null;
      }

      // Phase 9-10: Dilation -> Reality
      if (!PlayerProgress.dilationUnlocked()) {
        return { cur: new Decimal(tt), target: new Decimal(getTTStep(12900)), unit: "TT", mode: "linear" };
      }
      if (getLongAchGoal()) return getLongAchGoal().spec;
      if (hasEnoughEPForReality()) return null;
      return { cur: player.records.thisReality.maxEP, target: Decimal.pow10(getEPStep()), unit: "EP", mode: "log" };
    } catch {
      return null;
    }
  }

  const ETA_COLLECTING = "還在統計，多跑幾輪才估得準";

  function formatHourlyRate(perSec, unit) {
    return `均速 ${safeFormat(new Decimal(perSec).times(3600))} ${unit}/小時`;
  }

  // IP、EP 與次數在坍縮／永恆那一刻才跳，只看 90 秒會估成好幾天。
  // 改用遊戲自己記的最近 10 輪；紀錄在存檔裡，重新載入也接得上
  function estimateByRuns(spec, cur, target, mode) {
    const isInfinity = spec.unit === "IP" || spec.unit === "無限";
    if (!isInfinity && spec.unit !== "EP" && spec.unit !== "永恆") return null;
    const { records } = player;
    const runs = (isInfinity ? records.recentInfinities : records.recentEternities)
      .filter(run => run[1] < Number.MAX_VALUE).reverse();
    // 刷永恆次數時一輪不到 1 秒，剛開始刷時前面幾輪還是長推的時間，只看最新的 3 輪
    if (spec.unit === "永恆") runs.splice(0, runs.length - 3);
    const elapsed = (isInfinity ? records.thisInfinity : records.thisEternity).realTime / 1000;
    if (runs.length < 3) return mode === "log" ? { text: ETA_COLLECTING } : null;
    const total = runs.reduce((sum, run) => sum + run[1] / 1000, 0);
    // 一輪只有幾秒時，90 秒視窗已經涵蓋很多輪
    if (total + elapsed < 90) return null;
    const average = total / runs.length;
    const isOverdue = elapsed > average * 1.5;

    if (mode === "linear") {
      const index = spec.unit === "IP" || spec.unit === "EP" ? 2 : 3;
      const rate = runs.reduce((sum, run) => sum.plus(run[index]), new Decimal(0)).dividedBy(total + (isOverdue ? elapsed : 0));
      if (rate.lte(0)) return { text: ETA_COLLECTING };
      const seconds = target.minus(cur).dividedBy(rate).toNumber() - (isOverdue ? 0 : elapsed);
      return { seconds, label: formatHourlyRate(rate, spec.unit) };
    }

    const log = x => new Decimal(x).clampMin(1).log10();
    const canReset = isInfinity ? Player.canCrunch : Player.canEternity;
    const pending = canReset ? log(isInfinity ? gainedInfinityPoints() : gainedEternityPoints()) : 0;
    const peak = Math.max(log(cur), ...runs.map(run => log(run[2])));
    // 這一輪已經超過之前的最高，或拖得比平常久，才把它算進去
    const includesCurrent = pending > peak || isOverdue;
    const best = Math.max(peak, pending);
    // 重置後從很低爬回來的那幾輪不算成長，從接近最高的第一輪算起
    const recent = runs.slice(runs.findIndex(run => log(run[2]) >= peak * 0.9));
    if (log(recent[0][2]) < peak * 0.9) return { text: ETA_COLLECTING };
    const span = recent.slice(1).reduce((sum, run) => sum + run[1] / 1000, 0) + (includesCurrent ? elapsed : 0);
    const rate = (best - log(recent[0][2])) / span;
    if (!(rate * 3600 > 0.01)) return { text: ETA_COLLECTING };
    const seconds = (target.log10() - best) / rate - (includesCurrent ? 0 : elapsed);
    return { seconds: Math.max(seconds, spec.minSeconds || 0), label: `最近幾輪平均每小時 +e${(rate * 3600).toFixed(1)}` };
  }

  // TT 要隔好幾輪才多一個，遊戲也沒有紀錄，所以自己記最近 6 小時。用遊玩時間當時鐘，停機不會算進去
  function recordTTHistory() {
    const history = STATE.ttHistory;
    const played = player.records.realTimePlayed / 1000;
    const tt = totalTT();
    const last = history[history.length - 1];
    if (last && (tt < last.tt || played < last.played)) history.length = 0;
    if (!last || history.length === 0 || (tt > last.tt && played - last.played >= 60)) history.push({ played, tt });
    while (history.length > 2 && played - history[0].played > 21600) history.shift();
  }

  function estimateTT(target) {
    const first = STATE.ttHistory[0];
    const span = first ? player.records.realTimePlayed / 1000 - first.played : 0;
    const gained = first ? totalTT() - first.tt : 0;
    if (STATE.ttHistory.length < 3 || span < 300 || gained <= 0) return { text: ETA_COLLECTING };
    const rate = gained / span;
    return { seconds: (target.toNumber() - totalTT()) / rate, label: formatHourlyRate(rate, "TT") };
  }

  // 打破無限後反物質越推越慢，沿用坍縮判斷的外推；超過 2 小時的多半要靠之後幾輪，外推不準
  function estimateAM(target) {
    const seconds = predictSecondsUntilAM(target.log10(), Time.thisInfinityRealTime.totalSeconds);
    return seconds < 7200 ? { seconds, label: "依本輪速度" } : { text: "反物質越推越慢，還估不準" };
  }

  function estimateSlowGoal(spec, cur, target, mode) {
    if (spec.seconds !== undefined) return spec;
    if (spec.unit === "TT") return estimateTT(target);
    if (spec.unit === "AM" && player.break) return estimateAM(target);
    return estimateByRuns(spec, cur, target, mode);
  }

  function updateGoalETA(goalText) {
    const eta = STATE.eta;
    if (!STATE.running) {
      eta.text = "已暫停";
      return eta.text;
    }
    const key = normalizeGoalKey(goalText);
    if (key !== eta.goalKey) {
      eta.goalKey = key;
      eta.samples = [];
      eta.lastSampleAt = 0;
      eta.smoothedSec = null;
      eta.text = "計算中…";
    }
    const spec = getGoalProgressSpec();
    if (!spec || !spec.target || !spec.cur) {
      eta.text = "—（依進度觸發）";
      return eta.text;
    }

    const cur = new Decimal(spec.cur);
    const target = new Decimal(spec.target);
    if (cur.gte(target)) {
      eta.text = "即將完成";
      return eta.text;
    }

    const curLog = cur.gt(1) ? cur.log10() : 0;
    const targetLog = target.gt(1) ? target.log10() : 0;
    const mode = (spec.mode === "linear" && targetLog - curLog >= 5) ? "log" : spec.mode;

    recordTTHistory();
    const slow = estimateSlowGoal(spec, cur, target, mode);
    if (slow) {
      eta.text = slow.text || (slow.seconds < 60 ? "快到了，看這一輪的結果" : `${formatETADuration(slow.seconds)}（${slow.label}）`);
      return eta.text;
    }

    const now = Date.now();
    let didSample = false;
    // Sample every 1 second; keep rolling 90-second average window
    if (eta.samples.length === 0 || now - eta.lastSampleAt >= 1000) {
      didSample = true;
      const prev = eta.samples[eta.samples.length - 1];
      // If currency dropped significantly due to buying another upgrade, restart window cleanly
      if (mode === "linear" && prev && cur.lt(prev.v.times(0.98))) {
        eta.samples = [];
        eta.smoothedSec = null;
      }
      const peakLog = (mode === "log" && prev) ? Math.max(prev.peakLog, curLog) : curLog;
      eta.samples.push({ t: now, v: cur, logV: curLog, peakLog });
      eta.lastSampleAt = now;
      const cutoff = now - 90000;
      while (eta.samples.length > 2 && eta.samples[0].t < cutoff) {
        eta.samples.shift();
      }
    }

    if (!didSample && eta.smoothedSec !== null) {
      return eta.text;
    }

    const oldest = eta.samples[0];
    const newest = eta.samples[eta.samples.length - 1];
    const dtSec = oldest ? (newest.t - oldest.t) / 1000 : 0;

    let rawEtaSec = null;
    let rateLabel = "";

    if (mode === "linear") {
      let measuredRate = null;
      if (dtSec >= 6) {
        const diff = newest.v.minus(oldest.v);
        if (diff.gt(0)) measuredRate = diff.dividedBy(dtSec);
      }
      let useRate = measuredRate;
      let prelim = false;
      if (!useRate && spec.fallbackRate && spec.fallbackRate.gt(0)) {
        useRate = spec.fallbackRate;
        prelim = true;
      }
      if (useRate && useRate.gt(0)) {
        rawEtaSec = target.minus(cur).dividedBy(useRate).toNumber();
        const perMin = useRate.times(60);
        rateLabel = `${prelim ? "暫估 " : "均速 "}${safeFormat(perMin)} ${spec.unit}/分`;
      }
    } else {
      if (dtSec >= 4) {
        const dLog = newest.peakLog - oldest.peakLog;
        if (dLog > 0.001) {
          const logPerSec = dLog / dtSec;
          rawEtaSec = (targetLog - newest.peakLog) / logPerSec;
          rateLabel = `均速 +e${(logPerSec * 60).toFixed(1)}/分`;
        }
      }
    }

    if (rawEtaSec !== null && Number.isFinite(rawEtaSec) && rawEtaSec >= 0) {
      eta.smoothedSec = eta.smoothedSec === null
        ? rawEtaSec
        : (eta.smoothedSec * 0.65 + rawEtaSec * 0.35);
      eta.text = `${formatETADuration(eta.smoothedSec)}${rateLabel ? "（" + rateLabel + "）" : ""}`;
    } else {
      eta.text = dtSec < 6 ? "統計平均速率中…" : "等待數值成長…";
    }
    return eta.text;
  }

  // ========== v2.3: Goal & Achievement Completion Logger ==========
  function normalizeGoalKey(goalText) {
    if (!goalText) return "";
    // Strip dynamic parenthetical progress counters so we only log real milestone transitions
    return goalText
      .replace(/（[^）]*）/g, "")
      .replace(/\([^)]*\)/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function trackGoalAndAchievements(currentGoalText) {
    // 1. Track newly unlocked Normal & Secret Achievements
    if (typeof Achievements !== "undefined" && Array.isArray(Achievements.all)) {
      const hasSecret = typeof SecretAchievements !== "undefined" && Array.isArray(SecretAchievements.all);
      if (!STATE.achTrackerInit) {
        for (const a of Achievements.all) {
          if (a && a.isUnlocked) STATE.seenNormalAchs.add(a.id);
        }
        if (hasSecret) {
          for (const sa of SecretAchievements.all) {
            if (sa && sa.isUnlocked) STATE.seenSecretAchs.add(sa.id);
          }
        }
        STATE.achTrackerInit = true;
      } else {
        for (const a of Achievements.all) {
          if (a && a.isUnlocked && !STATE.seenNormalAchs.has(a.id)) {
            STATE.seenNormalAchs.add(a.id);
            const nm = ACH_NORMAL_NAMES[String(a.id)] || (a.config && a.config.name) || "";
            logMsg(`🏆 達成成就 r${a.id}${nm ? " " + nm : ""}`);
          }
        }
        if (hasSecret) {
          for (const sa of SecretAchievements.all) {
            if (sa && sa.isUnlocked && !STATE.seenSecretAchs.has(sa.id)) {
              STATE.seenSecretAchs.add(sa.id);
              const nm = ACH_SECRET_NAMES[String(sa.id)] || (sa.config && sa.config.name) || "";
              logMsg(`🎉 秘密成就 S${sa.id}${nm ? " " + nm : ""}`);
            }
          }
        }
      }
    }

    // 2. Track goal milestone completion
    if (!currentGoalText || currentGoalText.startsWith("待機中") || currentGoalText.startsWith("計算中")) return;
    const key = normalizeGoalKey(currentGoalText);
    if (!key) return;
    // 17~130 TT 會在「存 EP」與「長推」之間切換，真的買到東西才算完成
    const isEarlyGoal = /^(存到|長推)/.test(STATE.lastGoalKey);
    const purchases = getEternityPurchaseCount();
    // 永恆挑戰失敗或中途退出時目標也會變，但不算完成
    const ec = /^完成 EC(\d+)×(\d+)/.exec(STATE.lastGoalKey);
    const isFailedEC = ec !== null && EternityChallenge(Number(ec[1])).completions < Number(ec[2]);
    if (STATE.lastGoalKey && key !== STATE.lastGoalKey && !isFailedEC && (!isEarlyGoal || purchases !== STATE.lastGoalPurchases)) {
      logMsg(`✅ 完成目標：${STATE.lastGoalKey}`);
    }
    if (key !== STATE.lastGoalKey) STATE.lastGoalPurchases = purchases;
    STATE.lastGoalKey = key;
  }

  function getEternityPurchaseCount() {
    const { amBought, ipBought, epBought } = player.timestudy;
    const dimensions = [1, 2, 3, 4].reduce((sum, tier) => sum + TimeDimension(tier).bought, 0);
    return amBought + ipBought + epBought + dimensions + player.epmultUpgrades + player.eternityUpgrades.size;
  }

  function ensureFastUpdateRate() {
    try {
      if (player && player.options && player.options.updateRate !== 33) {
        const prev = player.options.updateRate;
        player.options.updateRate = 33;
        if (typeof GameOptions !== "undefined" && typeof GameOptions.refreshUpdateRate === "function") {
          GameOptions.refreshUpdateRate();
        }
        logMsg(`⚡ 已自動將遊戲更新頻率由 ${prev}ms 調整為 33ms（30 ticks/秒）`);
      }
    } catch (_) {}
  }

  // ========== 主線分派（首次現實前與每次現實內共用） ==========
  function runMainProgression() {
    const rebuildingInfinity = hasInfinity() &&
      (!player.break || !BreakInfinityUpgrade.galaxyBoost.isBought || !Replicanti.areUnlocked);
    if (rebuildingInfinity && hasEternity() && !EternityChallenge.isRunning) {
      // 永恆次數還少時每輪要重建無限進度，這段期間也要買時間維度、TT、永恆升級與研究
      spendEternityPoints();
      if (!allECsDone() && totalTT() < 130) ensureEarlyEternityTree();
    }

    if (!hasInfinity() && player.realities > 0) {
      // 第 2 次現實起從 C8 開局（攻略 11.4）：沒有星系也推得到無限，比一般開局快，也順便解開 RU22
      if (!NormalChallenge(8).isRunning) NormalChallenge(8).start();
      runFirstInfinityToBreak();
    } else if (!hasInfinity()) {
      runPreInfinity();
    } else if (!player.break) {
      runFirstInfinityToBreak();
    } else if (!BreakInfinityUpgrade.galaxyBoost.isBought) {
      // 只有還沒買齊無限升級時才需要重建流程；買齊後用階段 3 的短局刷 IP 快很多
      const needsRebuild = hasEternity() && !InfinityUpgrade.skipResetGalaxy.isBought;
      if (needsRebuild && !NormalChallenge.isRunning) rebuildInfinityAfterEternity();
      else runBreakInfinity();
    } else if (!Replicanti.areUnlocked) {
      runInfinityChallenges();
    } else if (!hasEternity()) {
      runReplicantiToEternity();
    } else if (totalTT() < 130 && !allECsDone()) {
      runEarlyEternity();
    } else if (!allECsDone()) {
      runECPlan();
    } else {
      runDilationToReality();
    }
  }

  // ========== Main Loop ==========
  function botTick() {
    if (!STATE.running) return;
    if (!isGameReady()) return;
    try {
      setGameTickTask("");
      syncRunState();
      disableConfirmations();
      ensureFastUpdateRate();
      unlockSlowAutobuyers();
      const etSig = `${Currency.eternities.value.toString()}_${player.realities}`;
      if (STATE.lastEternitySig !== etSig) {
        STATE.lastEternitySig = etSig;
        STATE.bestGalaxies = player.galaxies;
      } else if (player.galaxies > STATE.bestGalaxies) {
        STATE.bestGalaxies = player.galaxies;
      }
      if (trySolveInstantAchievements()) { updatePanelUI(); return; }
      trackGoalAndAchievements(computeNextGoal());

      if (PlayerProgress.realityUnlocked()) {
        runPostReality();
        updatePanelUI();
        return;
      }

      if (isReadyForReality()) {
        setPhase("🎉 達成首次現實！", `已滿足首次現實條件（1e${getRealityEPExponent()} EP、現實研究${player.realities > 0 ? "" : "、r143"}）`);
        if (player.realities === 0) configureEternityAutobuyers(); // 拿 r143 時全部關掉的自動購買器打開
        runPostReality();
        updatePanelUI();
        return;
      }

      if (trySolveActiveAchievement()) {
        const progress = STATE.activeAchTask.startsWith("r131 ") ? `：${safeFormat(getBankedInfinitiesAfterEternity())} / ${safeFormat(new Decimal(2e9))}，約 5～6 小時` : "";
        setPhase("🏆 自動補解成就", `${STATE.activeAchTask}${progress}`);
        updatePanelUI();
        return;
      }

      runMainProgression();
    } catch (err) {
      logMsg(`錯誤: ${err && err.message ? err.message : err}`);
    }
    updatePanelUI();
  }

  // ========== Floating UI ==========
  let uiRefs = null;
  function buildUI() {
    if (document.getElementById("ad-auto-panel")) return;
    const panel = document.createElement("div");
    panel.id = "ad-auto-panel";
    panel.style.cssText = [
      "position:fixed", "top:12px", "right:12px", "z-index:999999",
      "width:290px", "background:rgba(15,23,42,0.94)", "color:#e2e8f0",
      "border:1px solid #38bdf8", "border-radius:10px",
      "font-family:system-ui,-apple-system,sans-serif", "font-size:12px",
      "box-shadow:0 8px 24px rgba(0,0,0,0.45)", "user-select:none"
    ].join(";");

    panel.innerHTML = `
      <div id="ad-auto-hdr" style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:#0f172a;border-bottom:1px solid #334155;border-radius:10px 10px 0 0;cursor:move;">
        <span style="font-weight:700;color:#38bdf8;">⚡ AD 全流程自動 v2.24</span>
        <button id="ad-auto-min" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:14px;padding:0 4px;">─</button>
      </div>
      <div id="ad-auto-body" style="padding:10px;display:flex;flex-direction:column;gap:8px;">
        <button id="ad-auto-toggle" style="padding:8px;border:none;border-radius:6px;font-weight:700;font-size:13px;cursor:pointer;background:#10b981;color:#052e16;">▶ 啟動開荒自動</button>
        <div style="background:#1e293b;padding:7px 9px;border-radius:6px;line-height:1.45;">
          <div id="ad-auto-phase" style="font-weight:700;color:#fbbf24;">階段：待機中</div>
          <div id="ad-auto-detail" style="color:#cbd5e1;font-size:11px;margin-top:2px;word-break:break-word;">點擊「啟動開荒自動」開始</div>
          <div id="ad-auto-goal" style="color:#67e8f9;font-size:11px;font-weight:600;margin-top:5px;padding:4px 6px;background:rgba(14,116,144,0.22);border-left:2px solid #22d3ee;border-radius:3px;word-break:break-word;">🎯 下個目標：偵測中…</div>
          <div id="ad-auto-eta" style="color:#a7f3d0;font-size:10.5px;margin-top:3px;padding:2px 6px;background:rgba(16,185,129,0.12);border-left:2px solid #10b981;border-radius:3px;word-break:break-word;">⏱ 預估完成：待機中</div>
          <div id="ad-auto-stats" style="color:#94a3b8;font-size:11px;margin-top:5px;border-top:1px solid #334155;padding-top:4px;"></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;font-size:11px;color:#cbd5e1;">
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" id="ad-auto-noconf" checked /> 自動關閉遊戲確認彈窗
          </label>
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" id="ad-auto-glyph" checked /> 自動配裝古文字（鹿頸長 / 無名氏 / V / 太陽神 / 萊特拉）
          </label>
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" id="ad-auto-filter" checked /> 🧪 自動調整符文過濾器（都符合才繼續）
          </label>
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" id="ad-auto-coop" checked /> 🤝 自動機協作模式（解鎖後由內建自動機跑主線）
          </label>
        </div>
        <button id="ad-auto-import-ninja" style="padding:5px 8px;border:1px solid #38bdf8;border-radius:5px;font-weight:600;font-size:11px;cursor:pointer;background:#0c4a6e;color:#e0f2fe;">📥 一鍵匯入 Ninja 自動機腳本與常數</button>
        <div style="display:flex;flex-wrap:wrap;gap:4px;" id="ad-auto-presets">
          <button data-preset="default" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#e2e8f0;cursor:pointer;">自動陣型</button>
          <button data-preset="rm" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#67e8f9;cursor:pointer;">刷RM</button>
          <button data-preset="gl" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#86efac;cursor:pointer;">刷GL</button>
          <button data-preset="teresa" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#f9a8d4;cursor:pointer;">特蕾莎</button>
          <button data-preset="ppFast" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#fde047;cursor:pointer;">速刷PP</button>
          <button data-preset="relicShards" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#fdba74;cursor:pointer;">刷RS</button>
          <button data-preset="effarig" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#f87171;cursor:pointer;">鹿頸長</button>
          <button data-preset="nameless" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#fcd34d;cursor:pointer;">無名氏</button>
          <button data-preset="glyphKnight" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#a5b4fc;cursor:pointer;">V1騎士</button>
          <button data-preset="antiStellar" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#a5b4fc;cursor:pointer;">V2反星</button>
          <button data-preset="se7en" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#a5b4fc;cursor:pointer;">V3致命7</button>
          <button data-preset="youngBoy" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#a5b4fc;cursor:pointer;">V4菜練</button>
          <button data-preset="eternalSunshine" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#a5b4fc;cursor:pointer;">V5曙光</button>
          <button data-preset="matterception" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#a5b4fc;cursor:pointer;">V6感知</button>
          <button data-preset="raMemory" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#fb923c;cursor:pointer;">C5記憶</button>
          <button data-preset="cel6Sing" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#c084fc;cursor:pointer;">C6奇點</button>
          <button data-preset="cel6Reality" style="flex:1 0 22%;padding:3px 4px;font-size:10px;border:1px solid #334155;border-radius:4px;background:#1e293b;color:#e879f9;cursor:pointer;">C6現實</button>
        </div>
        <div id="ad-auto-log" style="background:#020617;padding:6px;border-radius:6px;font-size:10px;color:#94a3b8;max-height:118px;overflow-y:auto;line-height:1.35;"></div>
      </div>
    `;
    document.body.appendChild(panel);

    const hdr = document.getElementById("ad-auto-hdr");
    const body = document.getElementById("ad-auto-body");
    const minBtn = document.getElementById("ad-auto-min");
    const toggleBtn = document.getElementById("ad-auto-toggle");
    const noConf = document.getElementById("ad-auto-noconf");

    minBtn.onclick = () => {
      const collapsed = body.style.display === "none";
      body.style.display = collapsed ? "flex" : "none";
      minBtn.textContent = collapsed ? "─" : "＋";
    };

    toggleBtn.onclick = () => {
      setRunning(!STATE.running);
      logMsg(STATE.running ? "已啟動開荒自動化" : "已暫停");
      updatePanelUI();
    };

    // 勾選框：畫面先套用已還原的值，變更時立即保存
    const bindCheckbox = (el, key, onChange) => {
      if (!el) return;
      el.checked = STATE[key];
      el.onchange = () => {
        STATE[key] = el.checked;
        if (onChange) onChange();
        saveSettings();
      };
    };
    bindCheckbox(noConf, "autoDisableConfirm");
    bindCheckbox(document.getElementById("ad-auto-glyph"), "autoLoadoutEnabled");
    bindCheckbox(document.getElementById("ad-auto-filter"), "autoGlyphFilter", () => { STATE.lastFilterKey = ""; });
    bindCheckbox(document.getElementById("ad-auto-coop"), "automatorCoop");
    const importNinjaBtn = document.getElementById("ad-auto-import-ninja");
    if (importNinjaBtn) {
      importNinjaBtn.onclick = () => {
        importNinjaAutomatorBundle();
        updatePanelUI();
      };
    }
    const presetBar = document.getElementById("ad-auto-presets");
    if (presetBar) {
      presetBar.querySelectorAll("button[data-preset]").forEach(btn => {
        btn.onclick = () => {
          STATE.lastFilterKey = "";
          equipPresetLoadout(btn.dataset.preset, true);
          syncAutoGlyphFilter(btn.dataset.preset);
          updatePanelUI();
        };
      });
    }

    // Drag support
    let dragging = false, ox = 0, oy = 0;
    hdr.onmousedown = e => {
      if (e.target === minBtn) return;
      dragging = true;
      const rect = panel.getBoundingClientRect();
      ox = e.clientX - rect.left;
      oy = e.clientY - rect.top;
    };
    window.addEventListener("mousemove", e => {
      if (!dragging) return;
      panel.style.left = `${Math.max(0, e.clientX - ox)}px`;
      panel.style.top = `${Math.max(0, e.clientY - oy)}px`;
      panel.style.right = "auto";
    });
    window.addEventListener("mouseup", () => { dragging = false; });

    uiRefs = {
      toggleBtn,
      phase: document.getElementById("ad-auto-phase"),
      detail: document.getElementById("ad-auto-detail"),
      goal: document.getElementById("ad-auto-goal"),
      eta: document.getElementById("ad-auto-eta"),
      stats: document.getElementById("ad-auto-stats"),
      log: document.getElementById("ad-auto-log")
    };
    updatePanelUI();
  }

  function updatePanelUI() {
    if (!uiRefs) return;
    uiRefs.toggleBtn.textContent = STATE.running ? "⏸ 暫停開荒自動" : "▶ 啟動開荒自動";
    uiRefs.toggleBtn.style.background = STATE.running ? "#ef4444" : "#10b981";
    uiRefs.toggleBtn.style.color = STATE.running ? "#ffffff" : "#052e16";
    uiRefs.phase.textContent = STATE.phase;
    uiRefs.detail.textContent = STATE.detail;
    if (typeof window.player !== "undefined") {
      STATE.nextGoal = computeNextGoal();
      trackGoalAndAchievements(STATE.nextGoal);
      const etaStr = updateGoalETA(STATE.nextGoal);
      if (uiRefs.goal) uiRefs.goal.textContent = `🎯 下個目標：${STATE.nextGoal}`;
      if (uiRefs.eta) uiRefs.eta.textContent = `⏱ 預估完成：${etaStr}`;
      uiRefs.stats.textContent = `AM ${safeFormat(Currency.antimatter.value)} | IP ${safeFormat(Currency.infinityPoints.value)} | EP ${safeFormat(Currency.eternityPoints.value)} | TT ${totalTT()}`;
    }
    uiRefs.log.innerHTML = STATE.logs.map(l => `<div>${l}</div>`).join("");
  }

  // Expose debug handle for testing
  window.__AD_AUTO__ = {
    state: STATE,
    start: () => { setRunning(true); updatePanelUI(); },
    stop: () => { setRunning(false); updatePanelUI(); },
    tickOnce: botTick,
    equipPresetLoadout,
    getGlyphCode,
    scoreGlyphForType,
    solveNamelessPuzzle,
    getNamelessPuzzleStatus,
    detectNextVAchievementPreset,
    findAutomatorScriptByKeywords,
    importNinjaAutomatorBundle,
    getDesiredCoopScript,
    syncCel4AutomatorConstants,
    runAutomatorCoopTick,
    GLYPH_FX_LOCAL_IDX,
    hasRequiredGlyphsForPreset,
    syncAutoGlyphFilter,
    resolveEffectivePresetKey,
    getTargetRaPet,
    maintainRa,
    getTargetAnnihilationGain,
    maintainLaitela,
    formatETADuration,
    getGoalProgressSpec,
    updateGoalETA,
    isR154PowerGlyph,
    isR154SetReady,
    shouldAttemptR154,
    startR154Attempt,
    needsEffarigPPFarm,
    isPPFastSetReady,
    isEffarig1SetReady,
    isEffarig2SetReady,
    getDesiredEffarigPlan,
    enterEffarigReality,
    runEffarigReality
  };

  function getTickIntervalMs() {
    try {
      if (STATE.running && (STATE.ncRegrindActive || STATE.activeAchTask !== "" || isSolvingR154() || (typeof Effarig !== "undefined" && Effarig.isRunning) || (typeof NormalChallenge !== "undefined" && NormalChallenge.isRunning) || (typeof InfinityChallenge !== "undefined" && InfinityChallenge.isRunning))) {
        return 40;
      }
      // 階段 3 一輪無限只有 1~3 秒，120ms 的反應時間會拖慢將近一半
      if (STATE.running && player.break && !hasEternity() && Currency.infinityPoints.lt(5e11)) return 40;
    } catch (_) {}
    return 120;
  }

  function runTickLoop() {
    botTick();
    STATE.tickTimer = setTimeout(runTickLoop, getTickIntervalMs());
  }

  function init() {
    loadSettings();
    if (STATE.running) logMsg("已還原上次的執行狀態，自動繼續");
    buildUI();
    if (!STATE.tickTimer) {
      STATE.tickTimer = setTimeout(runTickLoop, 120);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
