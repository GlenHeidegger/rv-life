/* ========================================
   RV 生活家 · App Logic
   ======================================== */

// ===== 数据 =====
const posts = [
    { id: 1, avatar: null, nickname: "房车老张", time: "2小时前", location: "青海湖景区",
      content: "今天的青海湖美得不像话！清晨的湖面像镜子一样，房车停在水边，开门就是风景。",
      images: ["https://picsum.photos/seed/p1a/600/400","https://picsum.photos/seed/p1b/600/400"],
      likes: 328, comments: 56, liked: false },
    { id: 2, avatar: null, nickname: "旅行家小李", time: "5小时前", location: "三亚市",
      content: "在三亚湾营地过夜第三天了，水质清澈，傍晚能看见日落。营地设施齐全，强烈推荐带泳衣！",
      images: ["https://picsum.photos/seed/p2a/600/400","https://picsum.photos/seed/p2b/600/400","https://picsum.photos/seed/p2c/600/400"],
      likes: 215, comments: 42, liked: false },
    { id: 3, avatar: null, nickname: "RV生活家", time: "昨天", location: "成都市",
      content: "刚从川藏线回来，分享几个经验：\n1. 高海拔地区提前备氧气瓶\n2. 限高杆一定要注意！\n3. 部分路段没信号，下载离线地图\n\n川藏线绝对是人生必走路线！",
      images: ["https://picsum.photos/seed/p3a/600/400"],
      likes: 892, comments: 134, liked: true },
    { id: 4, avatar: null, nickname: "山野露营家", time: "昨天", location: "杭州市",
      content: "周末带家人去莫干山附近找了个小众营地，人少景美，小朋友玩得很开心。",
      images: ["https://picsum.photos/seed/p4a/600/400","https://picsum.photos/seed/p4b/600/400","https://picsum.photos/seed/p4c/600/400","https://picsum.photos/seed/p4d/600/400"],
      likes: 176, comments: 28, liked: false },
    { id: 5, avatar: null, nickname: "在路上的人", time: "2天前", location: "西安市",
      content: "西安周边有几个不错的房车停靠点，大雁塔附近有个停车场可以过夜。古城墙下的房车生活，别有一番风味。",
      images: [], likes: 94, comments: 15, liked: false },
    { id: 6, avatar: null, nickname: "北极星号船长", time: "2天前", location: "乌鲁木齐市",
      content: "独库公路自驾完成！全程561公里。沿途从险峻雪山到巴音布鲁克草原，再到库车大峡谷，值得每一位房车爱好者来挑战！",
      images: ["https://picsum.photos/seed/p6a/600/400","https://picsum.photos/seed/p6b/600/400"],
      likes: 1203, comments: 218, liked: true },
    { id: 7, avatar: null, nickname: "阳光房车族", time: "3天前", location: "拉萨市",
      content: "在拉萨河畔的营地驻扎了一周，每天早上推开窗就能看到布达拉宫。准备了红景天和氧气罐，整体还好。",
      images: ["https://picsum.photos/seed/p7a/600/400"],
      likes: 567, comments: 89, liked: false },
    { id: 8, avatar: null, nickname: "小露同学", time: "4天前", location: "昆明市",
      content: "昆明滇池边的房车营地，春天可以看海鸥！附近还有湿地公园可以散步，非常适合家庭出游。",
      images: ["https://picsum.photos/seed/p8a/600/400","https://picsum.photos/seed/p8b/600/400"],
      likes: 243, comments: 37, liked: false }
];

const camps = [
    { id: 1, name: "青海湖房车营地", location: "青海省青海湖景区东入口", distance: "12.5", price: "198", rating: "4.8",
      facilities: ["水电桩","排污","淋浴","WiFi","餐饮"], available: true,
      description: "位于青海湖景区东入口，营地紧邻湖边，可近距离观赏青海湖日出。配套设施完善。" },
    { id: 2, name: "三亚湾海滨房车营地", location: "海南省三亚市三亚湾路", distance: "8.3", price: "268", rating: "4.6",
      facilities: ["水电桩","排污","淋浴","WiFi","泳池","烧烤区"], available: true,
      description: "三亚湾一线海景营地，出门即是沙滩。配有无边泳池和户外烧烤区。" },
    { id: 3, name: "玉龙雪山脚下营地", location: "云南省丽江市玉龙县白沙镇", distance: "35.2", price: "158", rating: "4.9",
      facilities: ["水电桩","排污","淋浴"], available: true,
      description: "坐落在玉龙雪山脚下，海拔3100米，可远眺雪山全景。" },
    { id: 4, name: "西安曲江房车营地", location: "陕西省西安市曲江新区", distance: "5.7", price: "128", rating: "4.3",
      facilities: ["水电桩","排污","淋浴","WiFi"], available: true,
      description: "紧邻大雁塔和大唐不夜城，交通便利。" },
    { id: 5, name: "拉萨河畔房车营地", location: "西藏自治区拉萨市慈觉林村", distance: "42.0", price: "188", rating: "4.7",
      facilities: ["水电桩","排污","淋浴","WiFi"], available: false,
      description: "拉萨河畔的高原营地，可远眺布达拉宫，海拔3650米。" },
    { id: 6, name: "杭州西溪房车营地", location: "浙江省杭州市西湖区西溪湿地", distance: "15.8", price: "168", rating: "4.5",
      facilities: ["水电桩","排污","淋浴","WiFi","自行车租赁"], available: true,
      description: "位于西溪国家湿地公园内，环境清幽，四季皆宜。" },
    { id: 7, name: "新疆天山房车营地", location: "新疆维吾尔自治区伊犁州", distance: "68.3", price: "138", rating: "4.4",
      facilities: ["水电桩","排污","淋浴"], available: true,
      description: "天山脚下的大草原营地，夏季花开，冬季可滑雪。" }
];

const friends = [
    { id: 1, name: "房车老张", desc: "依维柯C型 · 京A·RV666", online: true, lastMsg: "明天青海湖见！", lastTime: "10:32", unread: 2 },
    { id: 2, name: "旅行家小李", desc: "全顺B型 · 粤B·RV88", online: true, lastMsg: "三亚的营地我已经订好了", lastTime: "昨天", unread: 0 },
    { id: 3, name: "RV生活家", desc: "梦旅房车 · 川A·RV007", online: false, lastMsg: "独库公路的照片我发你", lastTime: "周一", unread: 1 },
    { id: 4, name: "山野露营家", desc: "大通C型 · 浙A·RV520", online: true, lastMsg: "好的，周六西溪见", lastTime: "12/22", unread: 0 },
    { id: 5, name: "在路上的人", desc: "依维柯C型 · 陕A·RV318", online: false, lastMsg: "西安周边我熟，带你去", lastTime: "12/20", unread: 0 },
    { id: 6, name: "北极星号船长", desc: "五十铃D-MAX · 新A·RV168", online: false, lastMsg: "独库公路全程561公里！", lastTime: "12/18", unread: 0 },
    { id: 7, name: "阳光房车族", desc: "全顺B型 · 藏A·RV886", online: true, lastMsg: "拉萨河畔的日出绝了", lastTime: "12/15", unread: 0 },
    { id: 8, name: "小露同学", desc: "大通C型 · 云A·RV2024", online: false, lastMsg: "昆明冬天舒服得很", lastTime: "12/10", unread: 0 },
    { id: 9, name: "沙漠之鹰", desc: "曼恩房车 · 新B·RV007", online: true, lastMsg: "新疆的羊肉串绝了", lastTime: "12/08", unread: 0 },
    { id: 10, name: "海岸线", desc: "依维柯C型 · 琼A·RV369", online: false, lastMsg: "海南环岛开始了", lastTime: "12/01", unread: 0 }
];

// 聊天记录（模拟）
const chatHistory = {
    1: [
        { from: 'them', text: '明天去青海湖吗？', time: '10:20' },
        { from: 'them', text: '我早上6点出发', time: '10:21' },
        { from: 'me', text: '好！我也一起去', time: '10:28' },
        { from: 'them', text: '明天青海湖见！', time: '10:32' }
    ],
    2: [
        { from: 'them', text: '三亚湾营地不错吧？', time: '昨天' },
        { from: 'me', text: '设施很全，孩子玩疯了', time: '昨天' },
        { from: 'them', text: '三亚的营地我已经订好了', time: '昨天' }
    ],
    3: [
        { from: 'them', text: '独库公路的照片我发你', time: '周一' }
    ],
    4: [
        { from: 'me', text: '周六西溪营地见？', time: '12/22' },
        { from: 'them', text: '好的，周六西溪见', time: '12/22' }
    ]
};

const forecastData = [
    { day: "今天", icon: "fas fa-sun", text: "晴", high: 26, low: 14 },
    { day: "明天", icon: "fas fa-cloud-sun", text: "多云", high: 24, low: 13 },
    { day: "周一", icon: "fas fa-cloud", text: "阴", high: 22, low: 12 },
    { day: "周二", icon: "fas fa-cloud-rain", text: "小雨", high: 20, low: 11 },
    { day: "周三", icon: "fas fa-sun", text: "晴", high: 25, low: 13 },
    { day: "周四", icon: "fas fa-cloud-sun", text: "多云", high: 27, low: 15 },
    { day: "周五", icon: "fas fa-sun", text: "晴", high: 28, low: 16 }
];

const alertData = [
    { level: "yellow", levelText: "黄色预警", type: "大风预警",
      area: "新疆北部、甘肃西部、内蒙古中西部",
      time: "今日10:00 至 明日18:00",
      description: "阵风可达8到9级，请注意加固车顶行李，避开广告牌密集区域。" },
    { level: "blue", levelText: "蓝色预警", type: "低温预警",
      area: "青海、西藏北部、四川西北部",
      time: "今日08:00 至 后日08:00",
      description: "最低气温将下降6到8度，房车水箱和管道请注意防冻。" }
];

const cityWeatherDB = {
    "北京": { temp: 2, icon: "fas fa-cloud", text: "多云", wind: "北风3级" },
    "上海": { temp: 16, icon: "fas fa-cloud-sun", text: "晴转多云", wind: "东南风2级" },
    "广州": { temp: 22, icon: "fas fa-sun", text: "晴", wind: "北风2级" },
    "成都": { temp: 12, icon: "fas fa-cloud", text: "阴", wind: "微风" },
    "昆明": { temp: 18, icon: "fas fa-sun", text: "晴", wind: "西南风2级" },
    "三亚": { temp: 28, icon: "fas fa-sun", text: "晴", wind: "海风3级" },
    "西安": { temp: 5, icon: "fas fa-cloud-sun", text: "多云", wind: "北风2级" },
    "乌鲁木齐": { temp: -8, icon: "fas fa-snowflake", text: "晴", wind: "西北风4级" },
    "拉萨": { temp: 8, icon: "fas fa-sun", text: "晴", wind: "微风" },
    "杭州": { temp: 15, icon: "fas fa-cloud-sun", text: "晴转多云", wind: "东北风2级" },
    "兰州": { temp: 0, icon: "fas fa-cloud", text: "阴", wind: "北风3级" },
    "西宁": { temp: -2, icon: "fas fa-sun", text: "晴", wind: "微风" },
    "呼和浩特": { temp: -5, icon: "fas fa-cloud-sun", text: "多云", wind: "西北风3级" },
    "哈尔滨": { temp: -12, icon: "fas fa-snowflake", text: "晴", wind: "北风4级" },
    "武汉": { temp: 14, icon: "fas fa-cloud-sun", text: "多云", wind: "东南风2级" },
    "重庆": { temp: 15, icon: "fas fa-cloud", text: "阴天", wind: "微风" },
    "桂林": { temp: 20, icon: "fas fa-sun", text: "晴", wind: "北风1级" },
    "大理": { temp: 17, icon: "fas fa-sun", text: "晴", wind: "西南风2级" },
    "敦煌": { temp: -3, icon: "fas fa-sun", text: "晴", wind: "北风3级" },
    "喀什": { temp: 5, icon: "fas fa-cloud-sun", text: "多云", wind: "东北风2级" }
};

const tips = [
    "长途行驶前请检查轮胎气压（包括备胎）、刹车系统和水电连接，确保一切正常后再出发。",
    "房车限高是关键！C型房车一般不超过3.5米，出发前务必确认路线中桥梁隧道的限高。",
    "冬季出行记得排空房车水管中的存水，或者添加防冻液，避免水管冻裂。",
    "选择营地时注意查看水电桩的位置，避免停车后线缆长度不够。",
    "房车行驶时，所有物品要固定好，避免急刹车时发生危险。"
];

// ===== 工具函数 =====
function $(s) { return document.querySelector(s); }
function $$(s) { return document.querySelectorAll(s); }

// ===== Tab 切换 =====
const tabTitles = ["地图", "首页", "车友", "社区", "我的"];

function switchTab(index) {
    $$('.nav-item').forEach(function(item, i) {
        item.classList.toggle('active', i === index);
    });
    $$('.page').forEach(function(page, i) {
        page.classList.toggle('active', i === index);
    });
    $('#topBarTitle').textContent = tabTitles[index];
    window.scrollTo(0, 0);

    // 地图页延迟初始化
    if (index === 0) {
        setTimeout(function() {
            initMap();
            // 再延时 invalidateSize 确保渲染
            setTimeout(function() { if (map) map.invalidateSize(); }, 300);
        }, 200);
    }
}

// ===== 语音播报 =====
let driveMode = false;
let speechQueue = [];
let isSpeaking = false;
let lastAnnounceTime = 0;
let lastAnnounceText = '';

function speak(text, priority) {
    if (!driveMode) return;
    const now = Date.now();
    if (now - lastAnnounceTime < 5000 && text === lastAnnounceText) return;
    lastAnnounceTime = now;
    lastAnnounceText = text;

    if (priority === 'high') {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    } else {
        speechQueue.push(text);
        if (!isSpeaking) processQueue();
    }
}

function processQueue() {
    if (speechQueue.length === 0) { isSpeaking = false; return; }
    isSpeaking = true;
    const text = speechQueue.shift();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN';
    u.rate = 1.0;
    u.volume = 0.9;
    u.onend = function() { setTimeout(processQueue, 800); };
    window.speechSynthesis.speak(u);
}

function toggleDriveMode() {
    driveMode = !driveMode;
    const btn = $('#driveModeBtn');
    btn.classList.toggle('active', driveMode);

    if (driveMode) {
        showVoiceToast('🚐', '驾驶模式已开启\n将语音播报天气和预警');
        setTimeout(function() {
            var msg = "当前有" + alertData.length + "条灾害预警。";
            alertData.forEach(function(a) { msg += a.type + "，" + a.levelText + "，影响" + a.area + "。"; });
            speak(msg, 'high');
        }, 1500);
    } else {
        showVoiceToast('🔇', '驾驶模式已关闭');
        window.speechSynthesis.cancel();
        speechQueue = [];
        isSpeaking = false;
    }
}

function showVoiceToast(icon, text) {
    var toast = $('#voiceToast');
    toast.innerHTML = '<i>' + icon + '</i><span>' + text + '</span>';
    toast.style.display = 'block';
    setTimeout(function() { toast.style.display = 'none'; }, 2500);
}

// ===== 语音控制 =====
function initVoiceControl() {
    var btn = $('#voiceControlBtn');
    if (!btn) return;

    btn.addEventListener('click', function() {
        var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) {
            showVoiceToast('⚠️', '请使用 Chrome 浏览器');
            return;
        }

        var recognition = new SR();
        recognition.lang = 'zh-CN';
        recognition.continuous = false;
        recognition.interimResults = false;

        btn.classList.add('listening');
        showVoiceToast('🎤', '正在聆听...');

        recognition.start();

        recognition.onresult = function(e) {
            var cmd = e.results[0][0].transcript.trim();
            btn.classList.remove('listening');
            showVoiceToast('🎯', '识别到：' + cmd);
            handleVoice(cmd);
        };

        recognition.onerror = function() {
            btn.classList.remove('listening');
            showVoiceToast('❌', '没听清，请再试一次');
        };

        recognition.onend = function() { btn.classList.remove('listening'); };
    });
}

function handleVoice(cmd) {
    if (cmd.match(/天气|weather|预报/)) {
        switchTab(0);
        setTimeout(function() { speak('已打开工具页，当前温度24度，晴转多云，适合出行', 'normal'); }, 300);
    } else if (cmd.match(/社区|帖子|朋友圈|动态/)) {
        switchTab(1);
        setTimeout(function() { speak('已打开朋友圈', 'normal'); }, 300);
    } else if (cmd.match(/营地|住宿|停车/)) {
        switchTab(0);
        setTimeout(function() { speak('已打开工具页，可在营地查找中搜索', 'normal'); }, 300);
    } else if (cmd.match(/导航|路线/)) {
        switchTab(0);
        setTimeout(function() { speak('导航功能开发中，请使用高德地图', 'normal'); }, 300);
    } else if (cmd.match(/首页|回家/)) {
        switchTab(1);
        setTimeout(function() { speak('已返回首页', 'normal'); }, 300);
    } else if (cmd.match(/车友|朋友/)) {
        switchTab(2);
        setTimeout(function() { speak('已打开车友列表', 'normal'); }, 300);
    } else if (cmd.match(/预警|警报|警告/)) {
        switchTab(0);
        setTimeout(function() {
            if (alertData.length > 0) {
                var msg = "当前有" + alertData.length + "条灾害预警。";
                alertData.forEach(function(a) { msg += a.type + "。"; });
                speak(msg, 'high');
            } else { speak('当前无灾害预警', 'normal'); }
        }, 300);
    } else if (cmd.match(/我的|个人/)) {
        switchTab(4);
        setTimeout(function() { speak('已打开个人中心', 'normal'); }, 300);
    } else {
        showVoiceToast('🤔', '没听懂，试试说：\n天气 / 社区 / 营地\n车友 / 预警 / 我的');
    }
}

// ===== 渲染帖子 Feed =====
function renderPosts() {
    var container = $('#feedList');
    if (!container) return;
    var html = '';
    posts.forEach(function(post) {
        var gc = post.images.length === 1 ? 'single' : (post.images.length === 2 ? 'double' : (post.images.length === 3 ? 'triple' : 'many'));
        if (post.images.length === 0) gc = '';

        var imgs = '';
        if (post.images.length > 0) {
            imgs = '<div class="post-images ' + gc + '">';
            post.images.forEach(function(img) {
                imgs += '<img src="' + img + '" alt="" loading="lazy" onerror="this.style.background=\'#f0f0f0\'">';
            });
            imgs += '</div>';
        }

        html += '<div class="post-card" onclick="openPostDetail(' + post.id + ')">' +
            '<div class="post-header">' +
                '<div class="post-avatar"><i class="fas fa-user"></i></div>' +
                '<div class="post-meta">' +
                    '<div class="post-nickname">' + post.nickname + '</div>' +
                    '<div class="post-time">' + post.time + '</div>' +
                    '<div class="post-location"><i class="fas fa-map-marker-alt"></i>' + post.location + '</div>' +
                '</div>' +
            '</div>' +
            '<div class="post-text">' + post.content.replace(/\n/g, '<br>') + '</div>' +
            imgs +
            '<div class="post-actions">' +
                '<div class="post-action ' + (post.liked ? 'liked' : '') + '" onclick="event.stopPropagation();toggleLike(' + post.id + ')">' +
                    '<i class="' + (post.liked ? 'fas' : 'far') + ' fa-heart"></i><span>' + post.likes + '</span></div>' +
                '<div class="post-action" onclick="event.stopPropagation();showVoiceToast(\'💬\',\'评论开发中\')">' +
                    '<i class="far fa-comment"></i><span>' + post.comments + '</span></div>' +
                '<div class="post-action" onclick="event.stopPropagation();showVoiceToast(\'↗️\',\'分享开发中\')">' +
                    '<i class="far fa-share-square"></i><span>分享</span></div>' +
            '</div></div>';
    });
    container.innerHTML = html;
}

function toggleLike(id) {
    var p = posts.find(function(x) { return x.id === id; });
    if (p) { p.liked = !p.liked; p.likes += p.liked ? 1 : -1; renderPosts(); }
}

function openPostDetail(id) {
    var post = posts.find(function(x) { return x.id === id; });
    if (!post) return;

    var imgs = '';
    if (post.images.length > 0) {
        var gc = post.images.length === 1 ? 'single' : (post.images.length === 2 ? 'double' : (post.images.length === 3 ? 'triple' : 'many'));
        imgs = '<div class="post-detail-images ' + gc + '">';
        post.images.forEach(function(img) { imgs += '<img src="' + img + '" alt="" onerror="this.style.background=\'#f0f0f0\'">'; });
        imgs += '</div>';
    }

    $('#postDetailBody').innerHTML =
        '<div class="post-detail-header">' +
            '<div class="post-detail-avatar"><i class="fas fa-user"></i></div>' +
            '<div class="post-meta">' +
                '<div class="post-nickname">' + post.nickname + '</div>' +
                '<div class="post-time">' + post.time + ' · ' + post.location + '</div>' +
            '</div>' +
        '</div>' +
        '<div class="post-text" style="font-size:15px;line-height:1.8;">' + post.content.replace(/\n/g, '<br>') + '</div>' +
        imgs +
        '<div class="post-detail-actions">' +
            '<div class="post-action ' + (post.liked ? 'liked' : '') + '" onclick="toggleLike(' + post.id + ');openPostDetail(' + post.id + ')">' +
                '<i class="' + (post.liked ? 'fas' : 'far') + ' fa-heart"></i><span>' + post.likes + ' 赞</span></div>' +
            '<div class="post-action"><i class="far fa-comment"></i><span>' + post.comments + ' 评论</span></div>' +
            '<div class="post-action"><i class="far fa-share-square"></i><span>分享</span></div>' +
        '</div>';

    $('#postDetailModal').style.display = 'flex';
}

function closePostDetail() { $('#postDetailModal').style.display = 'none'; }

// ===== 渲染营地 =====
function renderCamps() {
    var container = $('#toolsCampList');
    if (!container) return;
    var html = '';
    camps.slice(0, 3).forEach(function(camp) {
        html += '<div class="camp-card" onclick="openCampDetail(' + camp.id + ')">' +
            '<div class="camp-card-top">' +
                '<i class="fas fa-image" style="opacity:0.2"></i>' +
                '<div class="camp-tags">' + camp.facilities.slice(0,3).map(function(f){return '<span class="camp-tag">'+f+'</span>';}).join('') + '</div>' +
                '<div class="camp-rating"><i class="fas fa-star"></i> ' + camp.rating + '</div>' +
            '</div>' +
            '<div class="camp-card-info">' +
                '<div class="camp-card-name">' + camp.name + '</div>' +
                '<div class="camp-card-loc"><i class="fas fa-map-marker-alt"></i>' + camp.location + ' · 距您' + camp.distance + 'km</div>' +
                '<div class="camp-card-bottom">' +
                    '<div class="camp-card-price">¥' + camp.price + '<span>/晚</span></div>' +
                    '<div class="camp-card-status ' + (camp.available ? 'status-available' : 'status-full') + '">' + (camp.available ? '可预订' : '已满房') + '</div>' +
                '</div>' +
            '</div></div>';
    });
    container.innerHTML = html;
}

function openCampDetail(id) {
    var camp = camps.find(function(c) { return c.id === id; });
    if (!camp) return;

    $('#campDetailBody').innerHTML =
        '<div class="camp-detail-img"><i class="fas fa-image" style="opacity:0.2"></i></div>' +
        '<div class="camp-detail-name">' + camp.name + '</div>' +
        '<div class="camp-detail-loc"><i class="fas fa-map-marker-alt"></i>' + camp.location + ' · 距您' + camp.distance + 'km</div>' +
        '<div style="display:flex;align-items:center;gap:6px;margin-bottom:12px;">' +
            '<span style="color:#D4896A;font-weight:700;font-size:18px;"><i class="fas fa-star"></i> ' + camp.rating + '</span>' +
            '<span style="font-size:13px;color:#B8A99A;">用户评分</span>' +
        '</div>' +
        '<div class="camp-detail-section">' +
            '<div class="camp-detail-section-title">营地介绍</div>' +
            '<p style="font-size:14px;color:#7A6B5E;line-height:1.8;">' + camp.description + '</p>' +
        '</div>' +
        '<div class="camp-detail-section">' +
            '<div class="camp-detail-section-title">设施服务</div>' +
            '<div class="camp-facility-tags">' + camp.facilities.map(function(f){return '<span class="camp-facility-tag"><i class="fas fa-check"></i> ' + f + '</span>';}).join('') + '</div>' +
        '</div>' +
        '<div class="camp-detail-price">¥' + camp.price + '<span>/晚</span></div>' +
        '<button class="camp-book-btn" ' + (camp.available ? '' : 'disabled style="background:#ccc;cursor:not-allowed;"') + ' onclick="showVoiceToast(\'📞\',\'预订功能开发中\')">' + (camp.available ? '立即预订' : '暂不可预订') + '</button>';

    $('#campDetailModal').style.display = 'flex';
}

function closeCampDetail() { $('#campDetailModal').style.display = 'none'; }

// ===== 聊天功能 =====
var currentChatId = null;

function openChat(id) {
    currentChatId = id;
    var f = friends.find(function(x){return x.id===id;});
    if (!f) return;
    // 清除未读
    f.unread = 0;
    renderFriends();
    // 设置标题
    $('#chatTitle').textContent = f.name;
    // 渲染聊天记录
    renderChatMessages(id);
    // 显示弹窗
    $('#chatModal').style.display = 'flex';
    // 聚焦输入框
    setTimeout(function(){ $('#chatInput').focus(); }, 300);
}

function closeChat() {
    $('#chatModal').style.display = 'none';
    currentChatId = null;
}

function renderChatMessages(id) {
    var body = $('#chatBody');
    if (!body) return;
    var history = chatHistory[id] || [];
    var f = friends.find(function(x){return x.id===id;});
    if (!f) return;
    var html = '<div class="chat-msg-time">' + f.name + '</div>';
    history.forEach(function(m){
        html += '<div class="chat-msg ' + (m.from==='me'?'sent':'received') + '">' +
            m.text +
            '</div>';
    });
    body.innerHTML = html;
    body.scrollTop = body.scrollHeight;
}

function sendChat() {
    var input = $('#chatInput');
    if (!input) return;
    var text = input.value.trim();
    if (!text) return;
    if (!currentChatId) return;
    // 初始化聊天记录
    if (!chatHistory[currentChatId]) chatHistory[currentChatId] = [];
    // 加自己的消息
    var now = new Date();
    var timeStr = now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0');
    chatHistory[currentChatId].push({ from: 'me', text: text, time: timeStr });
    // 更新好友的最后消息
    var f = friends.find(function(x){return x.id===currentChatId;});
    if (f) {
        f.lastMsg = text;
        f.lastTime = timeStr;
    }
    // 清空输入
    input.value = '';
    // 重新渲染
    renderChatMessages(currentChatId);
    renderFriends();
    // 模拟回复（1-2秒后）
    var replies = [
        "好的，收到！", "没问题！", "明天见！", "路上小心！", "营地见！",
        "哈哈有意思", "我也这么想", "行，出发！", "注意安全！", "👍"
    ];
    setTimeout(function(){
        if (!currentChatId) return;
        var reply = replies[Math.floor(Math.random()*replies.length)];
        var t = new Date();
        var rt = t.getHours().toString().padStart(2,'0') + ':' + t.getMinutes().toString().padStart(2,'0');
        chatHistory[currentChatId].push({ from: 'them', text: reply, time: rt });
        var ff = friends.find(function(x){return x.id===currentChatId;});
        if (ff) {
            ff.lastMsg = reply;
            ff.lastTime = rt;
        }
        renderChatMessages(currentChatId);
        renderFriends();
    }, 1000 + Math.random()*1000);
}

// ===== 渲染车友 =====
function renderFriends() {
    var container = $('#friendsList');
    if (!container) return;
    var html = '';
    friends.forEach(function(f) {
        html += '<div class="friend-item" onclick="openChat(' + f.id + ')">' +
            '<div class="friend-avatar"><i class="fas fa-user"></i></div>' +
            '<div class="friend-info">' +
                '<div class="friend-name">' + f.name + '</div>' +
                '<div class="friend-msg-preview">' +
                    '<div class="friend-msg-text' + (f.unread > 0 ? ' unread' : '') + '">' +
                        (f.unread > 0 ? '<i class="fas fa-circle" style="font-size:6px;color:#D4896A;margin-right:4px;vertical-align:middle"></i>' : '') +
                        f.lastMsg +
                    '</div>' +
                    '<div class="friend-msg-time">' + f.lastTime + '</div>' +
                '</div>' +
            '</div>' +
            (f.unread > 0 ? '<div class="friend-unread-badge">' + f.unread + '</div>' : '') +
            '<div class="friend-status ' + (f.online ? '' : 'offline') + '"></div>' +
        '</div>';
    });
    container.innerHTML = html;
}

// ===== 渲染社区 =====
function renderCommunity() {
    var container = $('#communityFeed');
    if (!container) return;
    // 复用帖子数据但换个顺序
    var shuffled = posts.slice().reverse();
    var html = '';
    shuffled.forEach(function(post) {
        var gc = post.images.length === 1 ? 'single' : (post.images.length === 2 ? 'double' : (post.images.length === 3 ? 'triple' : 'many'));
        if (post.images.length === 0) gc = '';
        var imgs = '';
        if (post.images.length > 0) {
            imgs = '<div class="post-images ' + gc + '">';
            post.images.forEach(function(img) { imgs += '<img src="' + img + '" alt="" loading="lazy" onerror="this.style.background=\'#f0f0f0\'">'; });
            imgs += '</div>';
        }
        html += '<div class="post-card" onclick="openPostDetail(' + post.id + ')">' +
            '<div class="post-header">' +
                '<div class="post-avatar"><i class="fas fa-user"></i></div>' +
                '<div class="post-meta">' +
                    '<div class="post-nickname">' + post.nickname + '</div>' +
                    '<div class="post-time">' + post.time + '</div>' +
                    '<div class="post-location"><i class="fas fa-map-marker-alt"></i>' + post.location + '</div>' +
                '</div>' +
            '</div>' +
            '<div class="post-text">' + post.content.replace(/\n/g, '<br>') + '</div>' +
            imgs +
            '<div class="post-actions">' +
                '<div class="post-action ' + (post.liked ? 'liked' : '') + '" onclick="event.stopPropagation();toggleLike(' + post.id + ')">' +
                    '<i class="' + (post.liked ? 'fas' : 'far') + ' fa-heart"></i><span>' + post.likes + '</span></div>' +
                '<div class="post-action"><i class="far fa-comment"></i><span>' + post.comments + '</span></div>' +
                '<div class="post-action"><i class="far fa-share-square"></i><span>分享</span></div>' +
            '</div></div>';
    });
    container.innerHTML = html;
}

// ===== 小贴士 =====
function setRandomTip() {
    var tip = tips[Math.floor(Math.random() * tips.length)];
    var el = document.querySelector('.tip-content');
    if (el) el.textContent = tip;
}

// ===== 渲染两列瀑布流 Feed（首页） =====
function renderMasonryFeed() {
    var container = $('#masonryFeed');
    if (!container) return;
    var html = '';
    posts.forEach(function(post) {
        var firstImg = post.images.length > 0 ? post.images[0] : null;
        var imgHeight = firstImg ? (Math.floor(Math.random() * 120) + 160) : 0; // 模拟瀑布流高度差

        html += '<div class="masonry-card" onclick="openPostDetail(' + post.id + ')">' +
            (firstImg
                ? '<div class="masonry-card-img" style="height:' + imgHeight + 'px">' +
                    '<img src="' + firstImg + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">' +
                  '</div>'
                : '<div class="masonry-card-img" style="height:120px"><i class="fas fa-image" style="opacity:0.3"></i></div>') +
            '<div class="masonry-card-body">' +
                '<div class="masonry-card-user">' +
                    '<div class="masonry-card-avatar"><i class="fas fa-user"></i></div>' +
                    '<span class="masonry-card-name">' + post.nickname + '</span>' +
                '</div>' +
                '<div class="masonry-card-text">' + post.content.replace(/\n/g, ' ') + '</div>' +
                '<div class="masonry-card-loc"><i class="fas fa-map-marker-alt"></i>' + post.location + '</div>' +
                '<div class="masonry-card-actions">' +
                    '<div class="masonry-card-action ' + (post.liked ? 'liked' : '') + '" onclick="event.stopPropagation();toggleLike(' + post.id + ')">' +
                        '<i class="' + (post.liked ? 'fas' : 'far') + ' fa-heart"></i> ' + post.likes + '</div>' +
                    '<div class="masonry-card-action">' +
                        '<i class="far fa-comment"></i> ' + post.comments + '</div>' +
                '</div>' +
            '</div></div>';
    });
    container.innerHTML = html;
}

// ===== 补给地图数据 =====
// 分类：play=游玩吃喝 | supply=驻车补给 | social=车友社交 | repair=维修救援医疗
const catLabelMap = {
    play: "游玩·吃喝",
    supply: "驻车补给",
    repair: "维修·救援"
};
const stations = [
    // —— 游玩·吃喝 ——
    { id: 1, name: "青海湖二郎剑景区", cat: "play", type: ["scenic"], lat: 36.6397, lng: 100.5963, note: "早上6点去不要门票，人少景美，湖边可以直接接水。", reporter: "房车老张", time: "3天前", likes: 24 },
    { id: 2, name: "独库公路乔尔玛段", cat: "play", type: ["route", "scenic"], lat: 43.3017, lng: 84.7245, note: "6月到10月开放。沿途每隔50公里有临时补给点，带足水和食物。", reporter: "北极星号船长", time: "1周前", likes: 56 },
    { id: 3, name: "三亚湾海鲜大排档", cat: "play", type: ["food"], lat: 18.2536, lng: 109.5082, note: "本地人常去的那家，晚上7点后人最多，海鲜新鲜不宰客。", reporter: "旅行家小李", time: "2天前", likes: 38 },
    // —— 驻车补给 ——
    { id: 4, name: "拉萨河畔营地", cat: "supply", type: ["water", "power", "dump"], lat: 29.6483, lng: 91.1019, note: "营地水电桩齐全，排污免费。海拔3650米，注意高反。", reporter: "阳光房车族", time: "5天前", likes: 42 },
    { id: 5, name: "西安曲江服务区", cat: "supply", type: ["water", "fuel"], lat: 34.2153, lng: 108.9941, note: "大型服务区，加水方便。加油站就在旁边。", reporter: "在路上的人", time: "1周前", likes: 18 },
    { id: 6, name: "杭州西溪湿地停车场", cat: "supply", type: ["power"], lat: 30.2672, lng: 120.0824, note: "湿地内停车场有充电桩，环境很好，适合过夜。", reporter: "山野露营家", time: "4天前", likes: 15 },
    { id: 7, name: "敦煌服务区", cat: "supply", type: ["water", "fuel", "power"], lat: 40.0461, lng: 94.6614, note: "沙漠公路上的补给站，夏天非常热，记得早出发。", reporter: "RV生活家", time: "2周前", likes: 31 },
    // —— 车友社交 ——
    { id: 8, name: "房车车友聚会·莫干山", cat: "social", type: ["meetup"], lat: 30.8789, lng: 119.8597, note: "每月最后一个周末车友聚会，自带食材烧烤，免费参加！", reporter: "山野露营家", time: "1周前", likes: 67 },
    // —— 维修·救援·医疗 ——
    { id: 9, name: "西宁房车维修站", cat: "repair", type: ["repair"], lat: 36.6171, lng: 101.7782, note: "专门修房车，零件齐全。老板自己也是房车爱好者，价格公道。", reporter: "房车老张", time: "2周前", likes: 29 },
    { id: 10, name: "格尔木市人民医院", cat: "repair", type: ["medical", "rescue"], lat: 36.4014, lng: 94.9043, note: "进藏前建议在这做个体检，高原反应急救设备齐全。", reporter: "阳光房车族", time: "3周前", likes: 45 }
];

const stationTypeMap = {
    // 游玩·吃喝
    scenic:  { icon: "fa-camera",        color: "#E84C3D", label: "景点" },
    food:    { icon: "fa-utensils",      color: "#F5A623", label: "美食" },
    route:   { icon: "fa-route",         color: "#9B59B6", label: "路线" },
    // 驻车补给
    water:   { icon: "fa-tint",          color: "#3B8BEB", label: "加水" },
    power:   { icon: "fa-charging-station", color: "#F39C12", label: "加电" },
    dump:    { icon: "fa-trash-alt",     color: "#7ED321", label: "排污" },
    fuel:    { icon: "fa-gas-pump",       color: "#E84C3D", label: "补油" },
    // 车友社交
    meetup:  { icon: "fa-users",         color: "#E84393", label: "车友会面" },
    // 维修·救援·医疗
    repair:  { icon: "fa-wrench",        color: "#636E72", label: "维修" },
    rescue:  { icon: "fa-ambulance",     color: "#D63031", label: "救援" },
    medical: { icon: "fa-hospital",      color: "#00B894", label: "医疗" }
};

let map = null;
let markers = [];
let currentFilter = 'all';

// ===== 地图初始化 =====
function initMap() {
    if (map) { map.invalidateSize(); return; }
    // ===== 强制修复容器尺寸（不依赖CSS） =====
    var pageMap = document.getElementById('page-map');
    var mapContainer = document.getElementById('mapContainer');
    var mapDiv = document.getElementById('map');
    var vh = window.innerHeight;
    var fixHeight = vh - 70;
    if (pageMap) { pageMap.style.height = fixHeight + 'px'; pageMap.style.position = 'relative'; pageMap.style.overflow = 'hidden'; pageMap.style.display = 'block'; }
    if (mapContainer) { mapContainer.style.position = 'absolute'; mapContainer.style.top = '0'; mapContainer.style.left = '0'; mapContainer.style.right = '0'; mapContainer.style.bottom = '0'; mapContainer.style.width = '100%'; mapContainer.style.height = '100%'; mapContainer.style.zIndex = '0'; }
    if (mapDiv) { mapDiv.style.width = '100%'; mapDiv.style.height = '100%'; mapDiv.style.background = '#D8E8E0'; }
    // ===== 强制修复浮层位置（不依赖CSS） =====
    var alertBanner = document.querySelector('.map-alert-banner');
    var weatherCard = document.querySelector('.map-weather-card');
    var filterBar = document.querySelector('.map-filter-bar');
    if (alertBanner) { alertBanner.style.position = 'absolute'; alertBanner.style.top = '56px'; alertBanner.style.left = '12px'; alertBanner.style.right = '12px'; alertBanner.style.zIndex = '1500'; alertBanner.style.maxWidth = '406px'; }
    if (weatherCard) { weatherCard.style.position = 'absolute'; weatherCard.style.top = '116px'; weatherCard.style.left = '12px'; weatherCard.style.right = '12px'; weatherCard.style.zIndex = '1400'; weatherCard.style.maxWidth = '406px'; }
    if (filterBar) { filterBar.style.position = 'absolute'; filterBar.style.top = '210px'; filterBar.style.left = '12px'; filterBar.style.right = '12px'; filterBar.style.zIndex = '1100'; }
    // ===== Leaflet 瓦片修复 =====
    setTimeout(function() {
        var tiles = document.querySelectorAll('.leaflet-tile-pane, .leaflet-tile-pane img');
        tiles.forEach(function(t) { t.style.visibility = 'visible'; });
    }, 500);
    // ===== 初始化地图 =====
    function doInit() {
        var w = mapDiv ? mapDiv.offsetWidth : 0;
        var h = mapDiv ? mapDiv.offsetHeight : 0;
        if (w > 0 && h > 0) {
            map = L.map('map', { zoomControl: false }).setView([35.0, 105.0], 4);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 18
            }).addTo(map);
            L.control.zoom({ position: 'bottomright' }).addTo(map);
            renderMarkers();
            setTimeout(function() { if (map) map.invalidateSize(); }, 300);
        }
    }
    doInit();
    setTimeout(doInit, 200);
    setTimeout(doInit, 500);
    setTimeout(doInit, 1000);
    setTimeout(doInit, 2000);
    setTimeout(function() { if (!map) doInit(); if (!map) console.warn('Map init failed after 3s'); }, 3000);
}
    setTimeout(function() {
        if (!map) doInit();
        if (!map) console.warn('Map init failed after 3s');
    }, 3000);
}

// ===== 自定义图标 =====
function makeMarkerIcon(type) {
    var info = stationTypeMap[type] || stationTypeMap.water;
    var html = '<div style="background:' + info.color + ';width:36px;height:36px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">' +
        '<i class="fas ' + info.icon + '" style="transform:rotate(45deg);color:#fff;font-size:14px;"></i>' +
        '</div>';
    return L.divIcon({ html: html, className: '', iconSize: [36, 36], iconAnchor: [18, 36], popupAnchor: [0, -36] });
}

function makeMultiTypeIcon(types) {
    var bg = '#8B7355';
    var icons = types.map(function(t) {
        var info = stationTypeMap[t];
        return '<i class="fas ' + info.icon + '" style="color:' + info.color + ';font-size:12px;margin:0 1px;"></i>';
    }).join('');
    var html = '<div style="background:' + bg + ';width:40px;height:40px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">' +
        '<div style="transform:rotate(45deg);color:#fff;font-size:11px;">' + icons + '</div>' +
        '</div>';
    return L.divIcon({ html: html, className: '', iconSize: [40, 40], iconAnchor: [20, 40], popupAnchor: [0, -40] });
}

// ===== 渲染标记 =====
function renderMarkers() {
    markers.forEach(function(m) { map.removeLayer(m); });
    markers = [];

    stations.forEach(function(s) {
        if (currentFilter !== 'all' && s.cat !== currentFilter) return;
        var icon = s.type.length > 1 ? makeMultiTypeIcon(s.type) : makeMarkerIcon(s.type[0]);
        var marker = L.marker([s.lat, s.lng], { icon: icon })
            .addTo(map)
            .bindPopup(createStationPopup(s));
        marker.on('click', function() { openStationDetail(s.id); });
        markers.push(marker);
    });
}

function createStationPopup(s) {
    var typeLabels = s.type.map(function(t) { return stationTypeMap[t].label; }).join(' · ');
    return '<div style="min-width:180px;">' +
        '<div style="font-weight:700;font-size:15px;margin-bottom:4px;">' + s.name + '</div>' +
        '<div style="font-size:12px;color:#7A6B5E;margin-bottom:6px;">' + typeLabels + '</div>' +
        '<div style="font-size:13px;color:#5A4D40;line-height:1.5;">' + s.note.substring(0, 60) + (s.note.length > 60 ? '...' : '') + '</div>' +
        '<div style="font-size:11px;color:#B8A99A;margin-top:6px;">' + s.reporter + ' · ' + s.time + '</div>' +
        '</div>';
}

// ===== 筛选 =====
function filterByCat(cat, el) {
    currentFilter = cat;
    $$('.map-filter-item').forEach(function(item) { item.classList.remove('active'); });
    if (el) el.classList.add('active');
    renderMarkers();
}

// ===== 补给点详情 =====
function openStationDetail(id) {
    var s = stations.find(function(x) { return x.id === id; });
    if (!s) return;

    // 找到该分类下的其他上报人（模拟：同一位置附近其他用户也提过这个点）
    var relatedUsers = stations.filter(function(x) {
        return x.cat === s.cat && x.id !== s.id;
    }).slice(0, 3);

    var typeLabels = s.type.map(function(t) {
        var info = stationTypeMap[t];
        return '<span class="station-tag" style="background:' + info.color + '20;color:' + info.color + ';">' +
            '<i class="fas ' + info.icon + '"></i> ' + info.label + '</span>';
    }).join('');

    var relatedHtml = '';
    if (relatedUsers.length > 0) {
        relatedHtml = '<div class="station-related">' +
            '<div class="station-related-title"><i class="fas fa-user-friends"></i> 相关车友</div>' +
            relatedUsers.map(function(u) {
                return '<div class="station-related-user" onclick="event.stopPropagation();openStationDetail(' + u.id + ')">' +
                    '<div class="station-related-avatar"><i class="fas fa-user"></i></div>' +
                    '<div class="station-related-info">' +
                        '<div class="station-related-name">' + u.reporter + '</div>' +
                        '<div class="station-related-note">' + u.name + '</div>' +
                    '</div>' +
                    '<i class="fas fa-chevron-right"></i>' +
                '</div>';
            }).join('') +
        '</div>';
    }

    $('#stationDetailBody').innerHTML =
        '<div class="station-detail-types">' + typeLabels + '</div>' +
        '<div class="station-detail-cat"><i class="fas fa-tag"></i> ' + catLabelMap[s.cat] + '</div>' +
        '<div class="station-detail-name">' + s.name + '</div>' +
        '<div class="station-detail-meta">' +
            '<span><i class="fas fa-user"></i> ' + s.reporter + '</span>' +
            '<span><i class="fas fa-clock"></i> ' + s.time + '</span>' +
            '<span><i class="fas fa-thumbs-up"></i> ' + s.likes + '</span>' +
        '</div>' +
        '<div class="station-detail-note">' + s.note + '</div>' +
        relatedHtml +
        '<div class="station-detail-actions">' +
            '<button class="station-action-btn" onclick="likeStation(' + s.id + ')"><i class="fas fa-thumbs-up"></i> 有用</button>' +
            '<button class="station-action-btn" onclick="chatWithUser(\'' + s.reporter + '\')"><i class="fas fa-comment"></i> 聊天</button>' +
            '<button class="station-action-btn" onclick="navigateToStation(' + s.lat + ',' + s.lng + ')"><i class="fas fa-location-arrow"></i> 导航</button>' +
        '</div>';

    $('#stationDetailModal').style.display = 'flex';
}

function closeStationDetail() { $('#stationDetailModal').style.display = 'none'; }

function showAlertDetail() {
    var html = alertData.map(function(a) {
        return '<div class="alert-detail-item alert-' + a.level + '">' +
            '<div class="alert-detail-header">' +
                '<span class="alert-detail-badge">' + a.levelText + '</span>' +
                '<span class="alert-detail-type">' + a.type + '</span>' +
            '</div>' +
            '<div class="alert-detail-area"><i class="fas fa-map-marker-alt"></i> ' + a.area + '</div>' +
            '<div class="alert-detail-time"><i class="fas fa-clock"></i> ' + a.time + '</div>' +
            '<div class="alert-detail-desc">' + a.description + '</div>' +
        '</div>';
    }).join('');
    $('#alertDetailBody').innerHTML = html;
    $('#alertDetailModal').style.display = 'flex';
}

function closeAlertDetail() { $('#alertDetailModal').style.display = 'none'; }

function likeStation(id) {
    var s = stations.find(function(x) { return x.id === id; });
    if (s) { s.likes++; openStationDetail(id); showVoiceToast('👍', '感谢反馈！'); }
}

function chatWithUser(name) {
    showVoiceToast('💬', '正在联系 ' + name + '...');
    setTimeout(function() {
        $('#stationDetailModal').style.display = 'none';
        switchTab(3);
    }, 800);
}

function navigateToStation(lat, lng) {
    showVoiceToast('🧭', '正在打开导航...');
    window.open('https://uri.amap.com/marker?position=' + lng + ',' + lat + '&name=补给点&mode=car&policy=1&callnative=1');
}

// ===== 上报补给点 =====
// 分类切换时更新可选项
function updateTypeOptions() {
    var cat = document.querySelector('input[name="stationCat"]:checked');
    if (!cat) return;
    var catTypes = {
        play: [
            {v:'scenic', l:'景点', i:'fa-camera'},
            {v:'food', l:'美食', i:'fa-utensils'},
            {v:'route', l:'游玩路线', i:'fa-route'}
        ],
        supply: [
            {v:'water', l:'加水', i:'fa-tint'},
            {v:'power', l:'加电', i:'fa-charging-station'},
            {v:'dump', l:'排污', i:'fa-trash-alt'},
            {v:'fuel', l:'补油', i:'fa-gas-pump'}
        ],
        repair: [
            {v:'repair', l:'维修站', i:'fa-wrench'},
            {v:'rescue', l:'道路救援', i:'fa-ambulance'},
            {v:'medical', l:'医疗点', i:'fa-hospital'}
        ]
    };
    var types = catTypes[cat.value] || [];
    var group = $('#stationTypeGroup');
    group.innerHTML = types.map(function(t) {
        return '<label class="station-type-check"><input type="checkbox" value="' + t.v + '"> <i class="fas ' + t.i + '"></i> ' + t.l + '</label>';
    }).join('');
}

function openAddStationModal() {
    $('#addStationModal').style.display = 'flex';
    // 默认选中第一个分类
    var first = document.querySelector('#addStationModal input[name="stationCat"]');
    if (first) { first.checked = true; updateTypeOptions(); }
}

function closeAddStationModal() {
    $('#addStationModal').style.display = 'none';
}

function submitStation() {
    var name = $('#stationName').value.trim();
    var note = $('#stationNote').value.trim();
    var reporter = $('#stationReporter').value.trim();
    var checkboxes = document.querySelectorAll('#addStationModal input[type=checkbox]');
    var types = [];
    checkboxes.forEach(function(cb) { if (cb.checked) types.push(cb.value); });

    if (!name) { showVoiceToast('⚠️', '请填写补给点名称'); return; }
    if (types.length === 0) { showVoiceToast('⚠️', '请至少选择一种类型'); return; }
    if (!reporter) { showVoiceToast('⚠️', '请填写你的昵称'); return; }

    // 模拟：在地图中心附近随机偏移一个坐标
    var center = map.getCenter();
    var catRadio = document.querySelector('#addStationModal input[name="stationCat"]:checked');
    var cat = catRadio ? catRadio.value : 'supply';

    var newStation = {
        id: stations.length + 1,
        name: name,
        cat: cat,
        type: types,
        lat: center.lat + (Math.random() - 0.5) * 0.5,
        lng: center.lng + (Math.random() - 0.5) * 0.5,
        note: note || '暂无备注',
        reporter: reporter,
        time: "刚刚",
        likes: 0
    };
    stations.push(newStation);

    renderMarkers();
    closeAddStationModal();

    // 清空表单
    $('#stationName').value = '';
    $('#stationNote').value = '';
    $('#stationReporter').value = '';
    document.querySelectorAll('#addStationModal input[type=checkbox]').forEach(function(cb) { cb.checked = false; });
    document.querySelectorAll('#addStationModal input[name=stationCat]').forEach(function(r) { r.checked = false; });

    showVoiceToast('✅', '上报成功！感谢分享');

    // 定位到新点位
    setTimeout(function() {
        map.setView([newStation.lat, newStation.lng], 12);
    }, 500);
}

// ===== 初始化 =====
function init() {
    renderMasonryFeed();
    renderCamps();
    renderFriends();
    renderCommunity();
    setRandomTip();
    initVoiceControl();

    // 驾驶模式按钮
    $('#driveModeBtn').addEventListener('click', toggleDriveMode);

    // 地图初始化（页面默认显示地图页，需要手动触发）
    initMap();

    // 分类切换
    document.querySelectorAll('#addStationModal input[name="stationCat"]').forEach(function(r) {
        r.addEventListener('change', updateTypeOptions);
    });

    // 社区Tabs
    $$('.comm-tab').forEach(function(tab) {
        tab.addEventListener('click', function() {
            $$('.comm-tab').forEach(function(t) { t.classList.remove('active'); });
            this.classList.add('active');
            renderCommunity();
        });
    });
}

document.addEventListener('DOMContentLoaded', init);

document.body.addEventListener('touchmove', function(e) {
    if (e.target.closest('.modal-content')) return;
}, { passive: true });
