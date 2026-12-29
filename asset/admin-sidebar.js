/* ============================================================
   原型风格 · 模块公用左侧目录栏  (admin-sidebar.js)
   ------------------------------------------------------------
   - 全模块共享这一份文件，各页面只做一行 <script> 引用；
   - 自动在页面左侧生成目录栏，并按当前文件名高亮菜单项；
   - 菜单项统一在下方 MENU 中维护（新增/删除只改这里）；
   - 依赖同目录 admin-sidebar.css 的样式。
   ============================================================ */
(function () {
    'use strict';

    /* ↓↓↓ 目录栏标题（展示在目录最上方，可按模块修改）↓↓↓ */
    var SIDEBAR_TITLE = '会议功能目录';

    /* ↓↓↓ 在此维护模块菜单（分组 + 条目，href 相对本文件所在目录）↓↓↓ */
    var MENU = [
        {
            group: '主办方后台',
            items: [
                { name: '主办方登录', href: '../organizer/登录.html' },
                { name: '会议管理',   href: '../organizer/会议管理.html' },
                { name: '新建会议',   href: '../organizer/新建会议.html' },
                { name: '会议配置',   href: '../organizer/会议概览.html' },
                { name: '会议主页配置', href: '../organizer/会议主页配置.html' },
                { name: '议程管理',   href: '../organizer/议程管理.html' },
                { name: '嘉宾管理',   href: '../organizer/嘉宾管理.html' },
                { name: '工作人员管理', href: '../organizer/工作人员管理.html' },
                { name: '报名管理',   href: '../organizer/报名管理.html' },
                { name: 'AI数据助手', href: '../organizer/AI数据助手.html' }
            ]
        },
        {
            group: '平台运营',
            items: [
                { name: '主办方管理', href: '../admin/主办方管理.html' },
                { name: '会议管理',   href: '../admin/会议管理.html' },
                { name: '报名管理',   href: '../admin/报名管理.html' },
                { name: '行业管理',   href: '../admin/行业管理.html' },
                { name: '系统配置',   href: '../admin/系统配置.html' }
            ]
        },
        {
            group: '主办方小程序',
            items: [
                { name: '主办方登录', href: '../organizer-h5/登录.html' },
                { name: '会议列表', href: '../organizer-h5/会议列表.html' },
                { name: '会议详情', href: '../organizer-h5/会议详情.html' },
                { name: '报名签到记录', href: '../organizer-h5/报名核验记录.html' },
                { name: '工作人员', href: '../organizer-h5/工作人员.html' },
                { name: '会议现场', href: '../organizer-h5/会议现场.html' },
                { name: '会议现场（版本2）', href: '../organizer-h5/会议现场-版本2.html' },
                { name: '我的', href: '../organizer-h5/我的.html' }
            ]
        },
        {
            group: '参会用户端',
            items: [
                { name: '会议详情',   href: '../guest/会议详情.html' },
                { name: '会议报名',   href: '../guest/报名.html' },
                { name: '会议现场',   href: '../guest/会议现场.html' }
            ]
        }
    ];
    /* ↑↑↑ MENU 配置到此为止 ↑↑↑ */

    function normalize(s) {
        return decodeURIComponent(s || '').toLowerCase();
    }

    function currentInfo() {
        var segs = location.pathname.split('/');
        return { file: normalize(segs.pop()), dir: normalize(segs.pop()) };
    }

    function render() {
        var cur = currentInfo();
        var html = '<aside class="admin-sidenav">'
            + '<div class="sn-brand"><span class="sn-dot"></span>' + SIDEBAR_TITLE + '</div>';

        MENU.forEach(function (g) {
            html += '<div class="sn-group"><div class="sn-group-title">' + g.group + '</div>';
            g.items.forEach(function (it) {
                var parts = it.href.split('/');
                var targetFile = normalize(parts.pop());
                var targetDir = normalize(parts.pop());
                var active = (targetFile === cur.file && targetDir === cur.dir) ? ' active' : '';
                html += '<a class="sn-item' + active + '" href="' + it.href + '">'
                    + '<span>' + it.name + '</span></a>';
            });
            html += '</div>';
        });
        html += '</aside>';

        document.body.insertAdjacentHTML('afterbegin', html);
        document.body.classList.add('has-sidenav');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', render);
    } else {
        render();
    }

    /* ── 顶部导航二级菜单：悬停显示，点击切换，点击外部/Esc 关闭 ── */
    function closeNavDrops(except) {
        var drops = document.querySelectorAll('.tb-nav-drop');
        for (var i = 0; i < drops.length; i++) {
            if (drops[i] !== except) drops[i].classList.remove('open');
        }
    }
    document.addEventListener('click', function (e) {
        var toggle = e.target.closest ? e.target.closest('.tb-nav-drop-toggle') : null;
        if (toggle) {
            e.preventDefault();
            var drop = toggle.closest('.tb-nav-drop');
            var willOpen = !drop.classList.contains('open');
            closeNavDrops(drop);
            drop.classList.toggle('open', willOpen);
            return;
        }
        if (!e.target.closest || !e.target.closest('.tb-nav-drop')) closeNavDrops(null);
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeNavDrops(null);
    });
})();
