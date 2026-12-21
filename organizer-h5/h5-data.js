/* ============================================================
   主办方移动端 H5 · 公用示例数据（h5-data.js）
   ------------------------------------------------------------
   - 「会议列表.html」与「报名核验记录.html」共用这一份数据；
   - 通过 localStorage（key: xxhy_h5_verify_v1）共享核验状态与核验记录，
     在会议列表页完成扫码核验后，报名核验记录页可看到最新核验结果；
   - 两个页面需在本页内联脚本之前引入：<script src="h5-data.js"></script>
   ============================================================ */
var H5_STORE_KEY = 'xxhy_h5_verify_v1';

/* ── 已发布会议（示例数据） ── */
var MEETINGS = [
    {
        id: 'm1', name: '艺海国际商贸会议', cover: '../asset/covers/cover-1.svg',
        date: '2026.12.18 09:00 - 17:30', place: '艺海国际会议中心 · 主会议',
        publishedAt: '2026-12-08', status: 'published'
    },
    {
        id: 'm2', name: '第三届艺海数字资产研讨会', cover: '../asset/covers/cover-2.svg',
        date: '2026.12.26 14:00 - 17:30', place: '艺海滨江宴会厅',
        publishedAt: '2026-12-15', status: 'published'
    },
    {
        id: 'm3', name: '艺海科创交流会', cover: '../asset/covers/cover-3.svg',
        date: '2026.12.30 09:30 - 12:00', place: '艺海科创中心报告厅',
        publishedAt: '2026-12-19', status: 'published'
    }
];

/* ── 参会者二维码 / 报名数据（按会议） ──
   status: approved 已通过 | pending 待审核 | rejected 已驳回
   verified / verifyTime: 入场核验状态与核验时间 */
var ATTENDEES = {
    m1: [
        { id: 'a1', name: '陈志远', company: '星河智能科技有限公司', position: '市场总监', count: 3, code: 'BM20261216003', phone: '13812342210', submitTime: '2026-12-16 09:42', status: 'approved', reviewTime: '2026-12-16 10:05', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'a2', name: '林雅琪', company: '安和医疗科技有限公司', position: '产品经理', count: 2, code: 'BM20261216004', phone: '13956787765', submitTime: '2026-12-16 09:15', status: 'approved', reviewTime: '2026-12-16 10:12', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'a3', name: '王建国', company: '恒泰金融服务有限公司', position: '运营经理', count: 2, code: 'BM20261215001', phone: '13688223301', submitTime: '2026-12-15 16:08', status: 'approved', reviewTime: '2026-12-15 16:20', rejectReason: '', verified: true, verifyTime: '2026-12-18 09:12' },
        { id: 'a4', name: '孙丽娜', company: '云帆会展服务有限公司', position: '项目经理', count: 4, code: 'BM20261214002', phone: '13177889900', submitTime: '2026-12-14 11:12', status: 'approved', reviewTime: '2026-12-14 11:45', rejectReason: '', verified: true, verifyTime: '2026-12-18 09:26' },
        { id: 'a5', name: '刘思雨', company: '博远教育集团', position: '培训主管', count: 5, code: 'BM20261215005', phone: '13566120084', submitTime: '2026-12-15 14:30', status: 'pending', reviewTime: '', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'a6', name: '赵子涵', company: '自由职业', position: '独立设计师', count: 1, code: 'BM20261216007', phone: '13799001128', submitTime: '2026-12-16 08:50', status: 'pending', reviewTime: '', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'a7', name: '周文博', company: '个人', position: '制造业从业者', count: 1, code: 'BM20261214006', phone: '13012345678', submitTime: '2026-12-14 19:26', status: 'rejected', reviewTime: '2026-12-15 10:02', rejectReason: '报名信息不完整，请补充所属公司与职位后重新提交。', verified: false, verifyTime: '' },
        { id: 'a8', name: '吴晓彤', company: '浙东师范大学', position: '会展专业学生', count: 1, code: 'BM20261213008', phone: '15822114477', submitTime: '2026-12-13 15:40', status: 'pending', reviewTime: '', rejectReason: '', verified: false, verifyTime: '' }
    ],
    m2: [
        { id: 'b1', name: '周启明', company: '云链数字科技有限公司', position: '技术总监', count: 2, code: 'BM20261220011', phone: '13868012233', submitTime: '2026-12-20 09:18', status: 'approved', reviewTime: '2026-12-20 09:40', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'b2', name: '苏婉清', company: '恒信知识产权事务所', position: '合伙人', count: 1, code: 'BM20261220012', phone: '13957016688', submitTime: '2026-12-20 10:02', status: 'approved', reviewTime: '2026-12-20 10:20', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'b3', name: '罗建华', company: '华信会计师事务所', position: '高级经理', count: 1, code: 'BM20261220013', phone: '13606531199', submitTime: '2026-12-20 10:35', status: 'approved', reviewTime: '2026-12-20 10:50', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'b4', name: '叶知秋', company: '浙东数字金融研究院', position: '研究员', count: 1, code: 'BM20261220016', phone: '15857120066', submitTime: '2026-12-20 11:10', status: 'approved', reviewTime: '2026-12-20 11:26', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'b5', name: '唐可欣', company: '星图文化传媒', position: '品牌经理', count: 1, code: 'BM20261220014', phone: '13758214455', submitTime: '2026-12-20 11:45', status: 'pending', reviewTime: '', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'b6', name: '高天宇', company: '个人', position: '自由投资人', count: 1, code: 'BM20261220015', phone: '13588117722', submitTime: '2026-12-19 18:20', status: 'rejected', reviewTime: '2026-12-20 09:05', rejectReason: '报名信息与本次会议主题不符，未通过审核。', verified: false, verifyTime: '' }
    ],
    m3: [
        { id: 'c1', name: '沈梦瑶', company: '启航智能科技', position: '产品总监', count: 2, code: 'BM20261222021', phone: '13805716699', submitTime: '2026-12-22 09:05', status: 'approved', reviewTime: '2026-12-22 09:30', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'c2', name: '顾晨', company: '蓝海资本', position: '投资经理', count: 1, code: 'BM20261222022', phone: '13967125588', submitTime: '2026-12-22 09:42', status: 'approved', reviewTime: '2026-12-22 10:00', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'c3', name: '白晓峰', company: '浙东理工大学', position: '副教授', count: 1, code: 'BM20261222023', phone: '13606628877', submitTime: '2026-12-22 10:12', status: 'pending', reviewTime: '', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'c4', name: '方琳', company: '艺海科技', position: '活动运营', count: 1, code: 'BM20261222024', phone: '15757109900', submitTime: '2026-12-22 10:40', status: 'approved', reviewTime: '2026-12-22 11:02', rejectReason: '', verified: false, verifyTime: '' }
    ]
};

/* ── 初始核验记录（最新在前） ── */
var SEED_RECORDS = [
    { name: '孙丽娜', count: 4, meetingId: 'm1', meetingName: '艺海国际商贸会议', time: '2026-12-18 09:26' },
    { name: '王建国', count: 2, meetingId: 'm1', meetingName: '艺海国际商贸会议', time: '2026-12-18 09:12' }
];

/* ── 本地保存的核验状态 ── */
function h5LoadStored() {
    try {
        var raw = localStorage.getItem(H5_STORE_KEY);
        if (!raw) return null;
        var data = JSON.parse(raw);
        if (!data || typeof data !== 'object') return null;
        return data;
    } catch (err) {
        return null;
    }
}

/* 将本地保存的核验状态应用到 ATTENDEES，返回保存的核验记录（无保存返回 null） */
function h5RestoreStored() {
    var data = h5LoadStored();
    if (!data) return null;
    var verified = data.verified && typeof data.verified === 'object' ? data.verified : {};
    for (var mid in ATTENDEES) {
        if (!Object.prototype.hasOwnProperty.call(ATTENDEES, mid)) continue;
        var map = verified[mid] && typeof verified[mid] === 'object' ? verified[mid] : {};
        var list = ATTENDEES[mid];
        for (var i = 0; i < list.length; i++) {
            var has = Object.prototype.hasOwnProperty.call(map, list[i].id);
            if (has) {
                list[i].verified = true;
                list[i].verifyTime = typeof map[list[i].id] === 'string' ? map[list[i].id] : '';
            } else {
                list[i].verified = false;
                list[i].verifyTime = '';
            }
        }
    }
    return Array.isArray(data.records) ? data.records : null;
}

/* 保存当前所有会议的核验状态与核验记录 */
function h5SaveStored(records) {
    try {
        var verified = {};
        for (var mid in ATTENDEES) {
            if (!Object.prototype.hasOwnProperty.call(ATTENDEES, mid)) continue;
            var list = ATTENDEES[mid];
            for (var i = 0; i < list.length; i++) {
                if (!list[i].verified) continue;
                if (!verified[mid]) verified[mid] = {};
                verified[mid][list[i].id] = list[i].verifyTime || '';
            }
        }
        localStorage.setItem(H5_STORE_KEY, JSON.stringify({
            verified: verified,
            records: Array.isArray(records) ? records : []
        }));
    } catch (err) {}
}
