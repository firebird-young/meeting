/* ============================================================
   会议详情 · 用户侧公用左侧菜单栏 (venue-sidebar.js)
   ------------------------------------------------------------
   - 会议详情的各个子页面共用这一份脚本，页面只需：
       1) <head> 中 <link rel="stylesheet" href="../asset/venue-sidebar.css">
       2) 内容区放容器 <div id="venueSidebar" class="venue-sidebar-slot"></div>
       3) </body> 前 <script src="../asset/venue-sidebar.js"><\/script>
   - 自动按当前文件名高亮对应菜单项；
   - 菜单项统一在下方 VENUE / MENU 中维护（新增页面只改这里）；
   - 标记 todo: true 的条目为“子页面待制作”，点击弹出占位提示，
     页面做好后去掉 todo 即按 href 正常跳转。
   - 注意：本菜单是给实际用户看的会议内导航，与外层开发用
     「会议功能目录」(admin-sidebar) 是两套独立菜单。
   ============================================================ */
(function () {
    'use strict';

    /* ↓↓↓ 当前会议信息（展示在用户菜单顶部）↓↓↓ */
    var VENUE = {
        name: '艺海国际会议中心 · 主会议',
        cover: '../asset/covers/cover-1.svg'
    };

    /* ↓↓↓ 版本权限：会议主页配置需基础版，默认体验版不可用 ↓↓↓ */
    var PLAN_KEY = 'xxhy_plan_version';
    function isBasicPlan() {
        try { return localStorage.getItem(PLAN_KEY) === 'basic'; } catch (err) { return false; }
    }

    /* ↓↓↓ 会议详情菜单（分组 + 条目，children 为二级子版块）↓↓↓ */
    var MENU = [
        {
            items: [
                { name: '会议概览', href: '会议概览.html', icon: 'overview' }
            ]
        },
        {
            title: '会议配置向导',
            items: [
                { name: '会议主页配置', href: '会议主页配置.html', icon: 'home', requiresBasic: true },
                {
                    name: '活动流程配置', href: '活动流程配置.html', icon: 'flow', todo: true,
                    children: [
                        { name: '议程管理', href: '议程管理.html' }
                    ]
                },
                {
                    name: '人员管理', href: '人员管理.html', icon: 'users', todo: true,
                    children: [
                        { name: '嘉宾管理', href: '嘉宾管理.html' },
                        { name: '工作人员管理', href: '工作人员管理.html' },
                        { name: '报名管理', href: '报名管理.html' }
                    ]
                }
            ]
        }
    ];
    /* ↑↑↑ MENU 配置到此为止 ↑↑↑ */

    var ICON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">';
    var ICONS = {
        overview: ICON_SVG + '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
        home: ICON_SVG + '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></svg>',
        flow: ICON_SVG + '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.5 6h7M7 8.2l4 7.6M17 8.2l-4 7.6"/></svg>',
        users: ICON_SVG + '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
    };

    function currentFile() {
        return decodeURIComponent(location.pathname.split('/').pop() || '').toLowerCase();
    }

    function fileName(href) {
        return (href || '').split('/').pop().toLowerCase();
    }

    /* 独立轻提示：不依赖页面自身的 toast */
    var toastTimer = null;
    function vsToast(msg) {
        var el = document.getElementById('vsToast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'vsToast';
            el.className = 'vs-toast';
            el.setAttribute('role', 'status');
            el.setAttribute('aria-live', 'polite');
            el.innerHTML = '<span class="vs-t-ico">✓</span><span id="vsToastText"></span>';
            document.body.appendChild(el);
        }
        document.getElementById('vsToastText').textContent = msg;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2200);
    }

    function linkHtml(it, cls, cur, basic) {
        var active = fileName(it.href) === cur ? ' active' : '';
        if (it.requiresBasic && !basic) {
            return '<a class="' + cls + ' is-locked" href="javascript:;" data-plan-lock="' + it.name + '" aria-disabled="true" title="升级基础版后可使用">'
                + (it.icon && ICONS[it.icon] ? ICONS[it.icon] : '')
                + '<span>' + it.name + '</span><span class="vs-plan">基础版</span></a>';
        }
        var attrs = it.todo
            ? ' href="javascript:;" data-todo="' + it.name + '"'
            : ' href="' + it.href + '"';
        return '<a class="' + cls + active + '"' + attrs + '>'
            + (it.icon && ICONS[it.icon] ? ICONS[it.icon] : '')
            + '<span>' + it.name + '</span></a>';
    }

    function render() {
        var mount = document.getElementById('venueSidebar');
        if (!mount) return;
        var cur = currentFile();
        var basic = isBasicPlan();

        var html = '<aside class="venue-sidenav" aria-label="会议菜单">'
            + '<div class="vs-venue">'
            + '<span class="vs-venue-thumb"><img src="' + VENUE.cover + '" alt="会议封面"></span>'
            + '<div class="vs-venue-info">'
            + '<div class="vs-venue-name">' + VENUE.name + '</div>'
            + '</div>'
            + '</div>'
            + '<nav class="vs-menu">';

        MENU.forEach(function (g) {
            if (g.title) html += '<div class="vs-group-title">' + g.title + '</div>';
            g.items.forEach(function (it) {
                html += linkHtml(it, 'vs-item', cur, basic);
                (it.children || []).forEach(function (ch) {
                    html += linkHtml(ch, 'vs-sub', cur, basic);
                });
            });
        });
        html += '</nav></aside>';
        mount.innerHTML = html;

        mount.querySelectorAll('[data-todo]').forEach(function (a) {
            a.addEventListener('click', function (e) {
                e.preventDefault();
                vsToast('原型演示：' + a.getAttribute('data-todo') + '页面待制作');
            });
        });
        mount.querySelectorAll('[data-plan-lock]').forEach(function (a) {
            a.addEventListener('click', function (e) {
                e.preventDefault();
                vsToast('「' + a.getAttribute('data-plan-lock') + '」需升级基础版后使用');
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', render);
    } else {
        render();
    }
    window.addEventListener('pageshow', render);
    window.addEventListener('storage', function (e) {
        if (e.key === PLAN_KEY) render();
    });
})();
