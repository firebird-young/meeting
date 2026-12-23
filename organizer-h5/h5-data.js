/* ============================================================
   主办方小程序 · 公用示例数据（h5-data.js）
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
   verified / verifyTime: 入场核验状态与核验时间
   count: 报名人数（含随行），与 people 数组长度一致
   people: 每位参会人填写的信息（姓名/年龄/所属公司/职位/行业/公司介绍/个人介绍），
           与 guest/报名.html「选几人填几人」的表单字段保持一致 */
var ATTENDEES = {
    m1: [
        { id: 'a1', name: '陈志远', company: '星河智能科技有限公司', position: '市场总监', count: 3, code: 'BM20261216003', phone: '13812342210', submitTime: '2026-12-16 09:42', status: 'approved', reviewTime: '2026-12-16 10:05', rejectReason: '', verified: false, verifyTime: '',
          people: [
            { name: '陈志远', age: '36', company: '星河智能科技有限公司', position: '市场总监', industry: '互联网/科技', companyIntro: '专注智能硬件与物联网解决方案', selfIntro: '负责市场战略与渠道合作' },
            { name: '林峰', age: '32', company: '星河智能科技有限公司', position: '销售经理', industry: '互联网/科技', companyIntro: '', selfIntro: '负责华东区大客户拓展' },
            { name: '许静', age: '28', company: '星河智能科技有限公司', position: '市场专员', industry: '互联网/科技', companyIntro: '', selfIntro: '负责活动执行与品牌推广' }
          ] },
        { id: 'a2', name: '林雅琪', company: '安和医疗科技有限公司', position: '产品经理', count: 2, code: 'BM20261216004', phone: '13956787765', submitTime: '2026-12-16 09:15', status: 'approved', reviewTime: '2026-12-16 10:12', rejectReason: '', verified: false, verifyTime: '',
          people: [
            { name: '林雅琪', age: '31', company: '安和医疗科技有限公司', position: '产品经理', industry: '医疗健康', companyIntro: '提供智慧医疗信息化服务', selfIntro: '负责医疗产品规划' },
            { name: '郑浩', age: '34', company: '安和医疗科技有限公司', position: '研发主管', industry: '医疗健康', companyIntro: '', selfIntro: '负责系统架构与研发' }
          ] },
        { id: 'a3', name: '王建国', company: '恒泰金融服务有限公司', position: '运营经理', count: 2, code: 'BM20261215001', phone: '13688223301', submitTime: '2026-12-15 16:08', status: 'approved', reviewTime: '2026-12-15 16:20', rejectReason: '', verified: true, verifyTime: '2026-12-18 09:12',
          people: [
            { name: '王建国', age: '42', company: '恒泰金融服务有限公司', position: '运营经理', industry: '金融', companyIntro: '综合金融服务与资产管理', selfIntro: '负责运营管理与机构合作' },
            { name: '刘敏', age: '35', company: '恒泰金融服务有限公司', position: '风控经理', industry: '金融', companyIntro: '', selfIntro: '负责合规与风险控制' }
          ] },
        { id: 'a4', name: '孙丽娜', company: '云帆会展服务有限公司', position: '项目经理', count: 4, code: 'BM20261214002', phone: '13177889900', submitTime: '2026-12-14 11:12', status: 'approved', reviewTime: '2026-12-14 11:45', rejectReason: '', verified: true, verifyTime: '2026-12-18 09:26',
          people: [
            { name: '孙丽娜', age: '33', company: '云帆会展服务有限公司', position: '项目经理', industry: '会展服务', companyIntro: '大型会议与展览全流程服务', selfIntro: '负责项目统筹与现场执行' },
            { name: '周凯', age: '30', company: '云帆会展服务有限公司', position: '执行经理', industry: '会展服务', companyIntro: '', selfIntro: '负责现场搭建与供应商协调' },
            { name: '吴桐', age: '27', company: '云帆会展服务有限公司', position: '策划专员', industry: '会展服务', companyIntro: '', selfIntro: '负责会议策划与物料设计' },
            { name: '何倩', age: '29', company: '云帆会展服务有限公司', position: '会务专员', industry: '会展服务', companyIntro: '', selfIntro: '负责嘉宾接待与签到引导' }
          ] },
        { id: 'a5', name: '刘思雨', company: '博远教育集团', position: '培训主管', count: 5, code: 'BM20261215005', phone: '13566120084', submitTime: '2026-12-15 14:30', status: 'pending', reviewTime: '', rejectReason: '', verified: false, verifyTime: '',
          people: [
            { name: '刘思雨', age: '32', company: '博远教育集团', position: '培训主管', industry: '教育', companyIntro: '职业教育与企业培训服务', selfIntro: '负责培训体系搭建' },
            { name: '马超', age: '29', company: '博远教育集团', position: '讲师', industry: '教育', companyIntro: '', selfIntro: '负责课程交付' },
            { name: '钱蕾', age: '27', company: '博远教育集团', position: '课程顾问', industry: '教育', companyIntro: '', selfIntro: '负责企业客户对接' },
            { name: '徐明', age: '35', company: '博远教育集团', position: '教务经理', industry: '教育', companyIntro: '', selfIntro: '负责教务运营' },
            { name: '黄薇', age: '26', company: '博远教育集团', position: '运营专员', industry: '教育', companyIntro: '', selfIntro: '负责学员服务' }
          ] },
        { id: 'a6', name: '赵子涵', company: '自由职业', position: '独立设计师', count: 1, code: 'BM20261216007', phone: '13799001128', submitTime: '2026-12-16 08:50', status: 'pending', reviewTime: '', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'a7', name: '周文博', company: '个人', position: '制造业从业者', count: 1, code: 'BM20261214006', phone: '13012345678', submitTime: '2026-12-14 19:26', status: 'rejected', reviewTime: '2026-12-15 10:02', rejectReason: '报名信息不完整，请补充所属公司与职位后重新提交。', verified: false, verifyTime: '' },
        { id: 'a8', name: '吴晓彤', company: '浙东师范大学', position: '会展专业学生', count: 1, code: 'BM20261213008', phone: '15822114477', submitTime: '2026-12-13 15:40', status: 'pending', reviewTime: '', rejectReason: '', verified: false, verifyTime: '' }
    ],
    m2: [
        { id: 'b1', name: '周启明', company: '云链数字科技有限公司', position: '技术总监', count: 2, code: 'BM20261220011', phone: '13868012233', submitTime: '2026-12-20 09:18', status: 'approved', reviewTime: '2026-12-20 09:40', rejectReason: '', verified: false, verifyTime: '',
          people: [
            { name: '周启明', age: '38', company: '云链数字科技有限公司', position: '技术总监', industry: '互联网/科技', companyIntro: '数字资产与区块链技术服务', selfIntro: '负责技术架构与研发管理' },
            { name: '沈越', age: '31', company: '云链数字科技有限公司', position: '产品经理', industry: '互联网/科技', companyIntro: '', selfIntro: '负责产品设计与需求分析' }
          ] },
        { id: 'b2', name: '苏婉清', company: '恒信知识产权事务所', position: '合伙人', count: 1, code: 'BM20261220012', phone: '13957016688', submitTime: '2026-12-20 10:02', status: 'approved', reviewTime: '2026-12-20 10:20', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'b3', name: '罗建华', company: '华信会计师事务所', position: '高级经理', count: 1, code: 'BM20261220013', phone: '13606531199', submitTime: '2026-12-20 10:35', status: 'approved', reviewTime: '2026-12-20 10:50', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'b4', name: '叶知秋', company: '浙东数字金融研究院', position: '研究员', count: 1, code: 'BM20261220016', phone: '15857120066', submitTime: '2026-12-20 11:10', status: 'approved', reviewTime: '2026-12-20 11:26', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'b5', name: '唐可欣', company: '星图文化传媒', position: '品牌经理', count: 1, code: 'BM20261220014', phone: '13758214455', submitTime: '2026-12-20 11:45', status: 'pending', reviewTime: '', rejectReason: '', verified: false, verifyTime: '' },
        { id: 'b6', name: '高天宇', company: '个人', position: '自由投资人', count: 1, code: 'BM20261220015', phone: '13588117722', submitTime: '2026-12-19 18:20', status: 'rejected', reviewTime: '2026-12-20 09:05', rejectReason: '报名信息与本次会议主题不符，未通过审核。', verified: false, verifyTime: '' }
    ],
    m3: [
        { id: 'c1', name: '沈梦瑶', company: '启航智能科技', position: '产品总监', count: 2, code: 'BM20261222021', phone: '13805716699', submitTime: '2026-12-22 09:05', status: 'approved', reviewTime: '2026-12-22 09:30', rejectReason: '', verified: false, verifyTime: '',
          people: [
            { name: '沈梦瑶', age: '34', company: '启航智能科技', position: '产品总监', industry: '互联网/科技', companyIntro: '智能硬件与创新产品开发', selfIntro: '负责产品规划与用户体验' },
            { name: '蒋楠', age: '29', company: '启航智能科技', position: '运营经理', industry: '互联网/科技', companyIntro: '', selfIntro: '负责市场运营与渠道建设' }
          ] },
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

/* ============================================================
   以下数据供「会议详情.html」「工作人员.html」使用
   ============================================================ */

/* ── 参会嘉宾（参考参会用户端会议详情的嘉宾示例） ── */
var H5_GUESTS = [
    { id: 'g1', name: '张伟', title: '产品总监 · 艺海科技', photo: '../asset/avatars/avatar-1.svg' },
    { id: 'g2', name: '李娜', title: '市场总监 · 星辰传媒', photo: '' },
    { id: 'g3', name: '王强', title: '技术专家 · 领航科技', photo: '' },
    { id: 'g4', name: '赵敏', title: '教授 · 复旦大学', photo: '../asset/avatars/avatar-2.svg' },
    { id: 'g5', name: '陈晨', title: '运营负责人 · 艺海科技', photo: '' },
    { id: 'g6', name: '刘洋', title: '主编 · 会展观察', photo: '' }
];

/* ── 各会议议程（结构同 guest/会议详情.html 的 AGENDAS） ── */
var MEETING_AGENDAS = {
    m1: [
        {
            id: 'm1a1',
            name: '艺海国际商贸会议主论坛',
            start: '2026-12-18T09:00',
            end: '2026-12-18T12:00',
            place: '艺海国际会议中心 · 主会议',
            cover: '../asset/covers/cover-1.svg',
            subs: [
                { name: '开幕致辞', time: '2026-12-18T09:00', guests: ['g5'] },
                { name: '主旨演讲：全球商贸数字化趋势', time: '2026-12-18T09:40', guests: ['g1', 'g4'] },
                { name: '圆桌对话：供应链协同新实践', time: '2026-12-18T11:00', guests: ['g2', 'g3', 'g6'] }
            ],
            introHtml: '<p><strong>议程环节介绍：</strong>主论坛围绕数字商贸、智慧供应链与跨境合作展开，邀请行业专家与企业代表分享趋势与实践。</p>',
            materials: [
                { name: '主论坛议程安排.pdf', size: 2457600, ext: 'pdf' },
                { name: '商贸峰会主题演讲.pptx', size: 8650752, ext: 'pptx' }
            ],
            guests: ['g1', 'g2', 'g3', 'g4', 'g6']
        },
        {
            id: 'm1a2',
            name: '数字贸易与跨境合作专题论坛',
            start: '2026-12-18T14:00',
            end: '2026-12-18T17:30',
            place: '艺海国际会议中心 · 分会议厅 A',
            cover: '../asset/covers/cover-2.svg',
            subs: [
                { name: '专题分享：跨境结算新路径', time: '2026-12-18T14:10', guests: ['g3'] },
                { name: '项目路演与合作对接', time: '2026-12-18T15:30', guests: ['g1', 'g5'] }
            ],
            introHtml: '<p>聚焦数字贸易与跨境合作，通过案例分享与项目对接促成企业间协作。</p>',
            guests: ['g1', 'g3', 'g5']
        }
    ],
    m2: [
        {
            id: 'm2a1',
            name: '数字资产合规与发展圆桌',
            start: '2026-12-26T14:00',
            end: '2026-12-26T15:30',
            place: '艺海滨江宴会厅',
            cover: '../asset/covers/cover-2.svg',
            subs: [
                { name: '主题分享：数字资产合规框架', time: '2026-12-26T14:10', guests: ['g4'] },
                { name: '圆桌对话：行业实践与风控', time: '2026-12-26T14:50', guests: ['g1', 'g3', 'g6'] }
            ],
            introHtml: '<p><strong>议程环节介绍：</strong>围绕数字资产的合规边界、确权机制与风险防控展开研讨。</p>',
            materials: [
                { name: '数字资产研讨会资料.pdf', size: 3145728, ext: 'pdf' }
            ],
            guests: ['g1', 'g3', 'g4', 'g6']
        },
        {
            id: 'm2a2',
            name: '数字资产技术应用工作坊',
            start: '2026-12-26T15:45',
            end: '2026-12-26T17:30',
            place: '艺海滨江宴会厅 · 交流区',
            cover: '../asset/covers/cover-4.svg',
            subs: [
                { name: '案例拆解', time: '2026-12-26T16:00', guests: ['g3'] },
                { name: '互动交流与答疑', time: '2026-12-26T17:00', guests: ['g5'] }
            ],
            introHtml: '',
            guests: ['g3', 'g5']
        }
    ],
    m3: [
        {
            id: 'm3a1',
            name: '科创项目路演与投资对接',
            start: '2026-12-30T09:30',
            end: '2026-12-30T12:00',
            place: '艺海科创中心报告厅',
            cover: '../asset/covers/cover-3.svg',
            subs: [
                { name: '开场介绍', time: '2026-12-30T09:30', guests: ['g5'] },
                { name: '科创项目路演', time: '2026-12-30T09:50', guests: ['g1', 'g2'] },
                { name: '投资机构对接', time: '2026-12-30T11:00', guests: ['g2', 'g6'] }
            ],
            introHtml: '<p><strong>议程环节介绍：</strong>精选科技创新项目进行路演，并安排投资机构现场对接交流。</p>',
            materials: [
                { name: '科创项目路演手册.pdf', size: 1887436, ext: 'pdf' }
            ],
            guests: ['g1', 'g2', 'g5', 'g6']
        }
    ]
};

/* ── 工作人员（与 organizer/工作人员管理.html 的 STAFF 一致） ── */
var H5_STAFF = [
    { id: 's1', name: '王芳', gender: '女', phone: '13600001111', remark: '负责主会议入口签到与证件核验' },
    { id: 's2', name: '李强', gender: '男', phone: '13800002222', remark: '负责会议动线引导与座位指引' },
    { id: 's3', name: '周敏', gender: '女', phone: '13900003333', remark: '负责嘉宾接待与物料发放' },
    { id: 's4', name: '吴磊', gender: '男', phone: '13700004444', remark: '负责音响、灯光及大屏设备保障' },
    { id: 's5', name: '徐静', gender: '女', phone: '13500005555', remark: '负责分会议签到与入场核验' },
    { id: 's6', name: '孙涛', gender: '男', phone: '13300006666', remark: '负责现场秩序维护与应急处置' }
];

/* ── 工作分组（与 organizer/工作人员管理.html 的 GROUPS 一致） ── */
var H5_GROUPS = [
    { id: 'wg1', name: '签到核验组', content: '负责主会议入口签到、证件核验及签到数据汇总。', members: ['s1', 's5'] },
    { id: 'wg2', name: '接待引导组', content: '负责嘉宾接待、动线引导与座位安排，处理现场咨询。', members: ['s2', 's3'] },
    { id: 'wg3', name: '现场保障组', content: '负责音响、灯光、大屏设备保障与现场秩序应急。', members: ['s4', 's6'] }
];
