/* ============================================================
   原型风格 · 公用右侧功能说明面板交互 (func-panel.js)
   ------------------------------------------------------------
   - 提供 toggleFuncPanel() 供面板收起 / 展开按钮调用；
   - 依赖 asset/func-panel.css 与页面内 .func-panel 结构。
   ============================================================ */
(function () {
    'use strict';
    window.toggleFuncPanel = function () {
        document.body.classList.toggle('fp-collapsed');
    };
})();
