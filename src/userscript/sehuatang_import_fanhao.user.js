// ==UserScript==
// @name         色花堂一键入库(番号融合版) + 元数据补充
// @namespace    sehuatang-import-fanhao
// @version      2.0.5
// @updateURL    https://raw.githubusercontent.com/Anyi-lab/sehuatang-emby-deliverable/main/src/userscript/sehuatang_import_fanhao.user.js
// @downloadURL  https://raw.githubusercontent.com/Anyi-lab/sehuatang-emby-deliverable/main/src/userscript/sehuatang_import_fanhao.user.js
// @source       https://github.com/Anyi-lab/sehuatang-emby-deliverable
// @description  色花堂链接级一键入库(逐条磁力/ed2k)。每条链接手工选择类型: "番号"=影片(推→等→清小文件→strm→MDC刮削→Emby刷新→预热; MDC失败/不完整由油猴📤补充); "非番号"=剧集(推→等→重命名thread_xxx_S01E01..→SmartStrm生成strm→油猴📤补充元数据→Emby刷新+预热, 即使1个视频也是剧集)。左上角磁力导航面板列出全部链接可点击快速滚动定位。v1.6.3: 修复手机版磁力被 <wbr>/<br> 等空元素拆成多段文本节点导致的漏识别(全文本拼接兜底+iframe兜底); v1.7.0: 新增手动输入磁力/ed2k链接入库对话框(导航面板✏️按钮, 支持多条, 提交到当前thread); v1.8.0: 新增元数据补充——提取帖子标题/简介/图片, 由本机浏览器下载图片后上传服务器生成 Emby 海报与简介 (导航面板📤按钮); v1.8.1: 元数据图片抓取优化——只抓静态图片(jpg/png等, 排除gif/webp/svg/ico), 懒加载取真实地址(data-original/data-src), 像素尺寸过滤(太小的表情/图标/头像不抓, 超高清原图不抓); v1.8.2: 描述同步新流程(去MySQL, 剧集文件名 thread_xxx_S01E01, MDC失败/剧集均待油猴补充元数据); v1.8.3: API_BASE 改 http(未配https), 悬浮面板新增📋一键跳转任务监控页按钮; v1.8.4: 手机版图片识别兼容——Discuz 附件真实地址 file/zoomfile 属性、选择器抓不到时全量图片兜底、iframe 内正文跨框架收集、相对路径补全域名; v1.8.7: 简介提取终极兜底——按"含磁力/ed2k 链接的文本节点"定位正文容器(色花堂正文必含下载链接, 不受模板类名影响), 简介提取失败时面板显示具体原因。 v1.9.0: 图片改为用户手工选择(候选图网格点选, 支持动图gif/webp/avif, 最多9张), 已选支持📌海报/↑↓调序/✕移除, 上传保留原图格式(mime)不再强制jpg, 移动端触控优化。 v1.9.1: 候选图排除小尺寸表情/图标(像素<200或未加载时CSS尺寸<100x80), 恢复表情/笑脸区域跳过。 v1.9.2: 标题清洗——去掉发布者/来源前缀标记(自转/115ED2K等, 保留【Omar盘点】类系列名), 去掉体积/配额后缀【1.87G/25P+18V/1配额】, 去掉尾部分区与论坛后缀(- 综合讨论区 - 98堂[原色花堂])。 v1.9.5: 磁力导航面板每条磁力新增📋复制按钮(复制完整干净链接含&dn), 标签优先显示文件名; v1.9.6: 取消正文磁力链接旁"🎬入库"按钮(避免页面出现两个入库), 改为磁力导航面板每条磁力🚀一键入库(点🚀选类型: 番号/非番号); // ==UserScript==; v1.9.10: 磁力规则参考 JAV-FORUM——支持 32位 base32 磁力hash(原仅40位hex), ed2k 要求文件名非空(空文件名ed2k拒绝); v1.11.0: 新增批量入库(导航面板⚡按钮)——一次提交本页全部(或勾选)磁力/ed2k: 按行类型分组调 /api/import/batch(每组超100条自动分批), 支持👁dry-run预览、提交后并发轮询进度、面板关闭后头部保留进度徽章, 不再逐条点🚀逐条等, 顺带修掉面板/弹层内的磁力文本被 collectLinks 误收进导航列表; v1.11.1: 悬浮导航面板默认落位改到画面左上角(标题栏仍可拖动, 拖走后仅本次会话生效); v1.12.0: 面板头部重排为两行(标题行 + 工具条), 工具条四个按钮带文字均分宽, 标题不再被挤成两行、按钮不再顶出边界; 拖动后的落位用 GM 存储记住(刷新/翻页仍在原地, 越界自动收回画面内), 双击标题行复位到左上角; v1.13.0: 导航面板每条链接显示 115 库存徽章 ✅在库/❓不在库/⚠️未校验 (打开帖子页自动反查一次, 服务端缓存+分片, MCP 掉线一律显示"未校验"绝不当成"不在库"); v1.14.0: 库存反查带上帖子上下文(title/thread_id/contexts) —— 裸磁链(无 &dn=)也能从页面文本抠出番号, 不再一片⚠️; 服务端台账新增"番号→已入库"索引, 番号命中的 0 请求直答(MCP 掉线也答得出); 跨条查重防呆: 同一段文本供出≥2 条磁链(合集帖公共标题)则该番号作废, 宁缺勿错; 响应新增 src 字段说明番号来源, 控制台一行交代"115 请求数 + 番号来源分账" 【v1.14.1】库存反查: 当结果靠页面文本判定(或一条都没抠出番号)时, 控制台额外打印送给服务端的页面文本(由近到远), 用来核对抠出的番号是否为真。 【v1.15.0】批量入库面板每行直接显示库存徽章 ✅在库/❓不在库/⚠️未校验(与左上角面板同一套绘制入口, 打开弹窗时自己补查一次), 开弹窗时一眼看清哪条已在库,不用关掉弹窗回面板对照。 【v1.15.1】批量弹窗的「仅未提交」换成「仅未在库」——刚打开面板时 batchTasks 是空的, 旧按钮点下去等于全选(废按钮); 现在按库存结论跳过 ✅在库 的行, 拿不准的一律算未在库; 计数行同时写出「✅在库 N」, 库存还没查回全时标一句「(查库存中…)」。 【v1.15.2】新增「杂项(手动刮)」分类: MDC 刮不到、没有番号、只能靠 📤 手动补元数据的片子(欧美站点未收录/Coser 自拍/FC2 无番号等)统一落到 Emby「杂项」库, 不再因为找不到番号而整条卡住。服务端配套: 补元数据时若 MDC 没产出目录, 自动在 已刮削/杂项/<片商.YY.MM.DD 或 番号>/ 建目录并硬链接 strm, 继续写海报/简介/nfo 并刷新 Emby。此分类不进 MDC 队列, 推送后直接等您点 📤。 【v1.15.3】分类下拉新增「自存」(#self): 想把帖子直接归到 Emby「自存」库时选它。链路全复用现成的 —— 115 落 /sehuatang/自存/thread_x, 本地 strm 落 待看/自存/thread_x, MDC 早已 watch 待看/自存 刮进 已刮削/自存, Emby 库「自存」也已存在, 只多了一个分类 key。【v1.15.4】分类下拉新增「无码」(#uc), 落 Emby「无码」库。
// @description  【v2.0.0 融合「Discuz 番号提取 v1.2.0」】左上角面板新增 🔢 番号: 在帖子正文里抠番号(自动剥离引用/BBCode, 合并全角·下划线·空格写法, 跨楼层跨分页去重), 每行可把该帖的磁力/ed2k 一键入库(类型+刮削分类照旧), 也可导出「番号 ↔ 链接」对照 CSV; 磁力导航列表的每一条也会显示同帖抠出的番号, 一眼看清哪条资源是什么番号。原番号脚本的独立悬浮球已并入本面板(🖍 高亮、⚙ 规则设置、跨页累计、过滤 #link 均在面板内)。【v2.0.1】整页只有一个番号时, 番号收到标题栏徽章上(可点开面板), 磁力行不再逐行重复 —— 之前 12 条同番号帖子每条都挂一遍"IPZZ-393", 文件名被挤成"磁…"; 面板宽度 336px, 文件名优先拿到空间。【v2.0.2】上一版把番号收进标题栏后, 多番号页的逐行徽章自己又被压成"IPZ…"——改成: 覆盖 ≥60% 链接的"主导番号"放标题栏, 行内只标非主导的那个, 徽章不再可收缩(flex:none)。【v2.0.3】行内徽章只标"这一帖独有"的番号(覆盖 <60% 链接): 每帖都夹带的模板番号(签名档/推荐块里的 IPX-177)不再挂到 12 行上; 正文剔除列表补上 .sign/.ad/.recommend/.relate 等常见广告与签名容器。【v2.0.4】标题栏新增 📋 一键复制全部磁链: 本页所有磁力/ed2k 一行一条, 保留 &dn 文件名, 顺序与导航列表一致。【v2.0.5】番号面板改按帖子出现顺序(第一个→最后一个)排列, 不再按次数打乱; 想按次数可在 ⚙ 规则里勾"按出现次数排序"; 跨页累计时按页码升序再按页内顺序。
// @author       QwenPaw
// @match        *://sehuatang.net/*
// @match        *://sehuatang.org/*
// @match        *://sehuatang.net/*
// @match        *://sehuatang.org/*
// @match        *://www.sehuatang.org/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @connect      127.0.0.1
// @connect      localhost
// @connect      sehuatang.net
// @connect      *.sehuatang.net
// @connect      *
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    // ===== 可配置 =====
    const API_BASE = 'http://127.0.0.1:5081'; // 本机 import-api (WSL localhost 转发, 未配 https)
    const POLL_MS = 6000;                          // 状态轮询间隔
    const MAX_LABEL = 44;                          // 导航/按钮标签截断长度
    // 刮削分类下拉(v1.11.0 抽成常量): 单条弹层/手动输入/批量入库三处共用, 避免选项各写一份漂移
    const CAT_OPTIONS = '<option value="av">AV(默认)</option>' +
        '<option value="fc2">FC2</option>' +
        '<option value="sw">丝袜</option>' +
        '<option value="cn">国产自拍</option>' +
        '<option value="ea">欧美</option>' +
        '<option value="lf">里番</option>' +
        '<option value="uc">无码</option>' +
        '<option value="misc">杂项(手动刮)</option>' +
        '<option value="self">自存</option>';
    // ==================

    function getThreadId() {
        let m = location.pathname.match(/thread-(\d+)/);
        if (m) return m[1];
        m = location.search.match(/[?&]tid=(\d+)/);
        if (m) return m[1];
        return null;
    }

    // ===== 链接规范化(用于去重 + 提交) =====
    // 磁链: btih hash 统一小写; ed2k: hash 统一小写 + 结尾统一 (| 结尾, 去掉可选 /)
    function normLink(s) {
        if (!s) return null;
        s = s.trim()
            .replace(/&amp;/g, '&')
            .replace(/&nbsp;/g, ' ')
            .replace(/[\u200b\u200c\u200d\ufeff]/g, '');
        if (s.startsWith('magnet:')) {
            const m = s.match(/^magnet:\?xt=urn:btih:([a-zA-Z0-9]{32,40})/);
            return m ? 'magnet:?xt=urn:btih:' + m[1].toLowerCase() : null;
        }
        if (s.startsWith('ed2k://')) {
            const m = s.match(/^ed2k:\/\/\|file\|([^|]+)\|(\d+)\|([0-9a-fA-F]{32,40})\|\/?/);
            return m ? 'ed2k://|file|' + m[1] + '|' + m[2] + '|' + m[3].toLowerCase() + '|' : null;
        }
        return null;
    }

    // ===== UI 容器判定 (v1.11.0) =====
    // 面板/弹层里渲染的磁力文本(以及服务端回显的结果行)不能被 collectLinks 当成页面链接二次收集,
    // 否则每开一次批量面板就会把自己喂进导航列表(面板里的 link 文本 → 新的一行 → DOM 变化 → 再扫描)。
    // 原代码只排除 #sht-import-wrap(已废弃的旧容器), 这里统一成白名单式排除。
    const UI_SELECTOR = '#sht-nav,#sht-mask,#sht-toast,#sht-import-wrap,#sht-fh-modal';
    function inUi(el) {
        try { return !!(el && el.closest && el.closest(UI_SELECTOR)); } catch (e) { return false; }
    }

    // ===== 收集链接与锚点 =====
    let items = [];
    const seenNorm = new Set();
    let elOrder = new Map(); // 元素 -> 文档序编号(用于按文章出现顺序排列)

    function docOrderOf(el) {
        if (!el || el.nodeType !== 1) return 1e9;
        const o = elOrder.get(el);
        return o === undefined ? 1e9 : o;
    }

    function labelFrom(s) {
        if (!s) return '链接';
        let t = s.replace(/\s+/g, ' ').trim();
        if (t.startsWith('magnet:')) {
            const dn = t.match(/[?&]dn=([^&\s🎬]+)/);
            if (dn) {
                const fn = decodeURIComponent(dn[1]);
                return fn.length > MAX_LABEL ? fn.slice(0, MAX_LABEL) + '…' : fn;
            }
            const bt = t.match(/btih:([a-zA-Z0-9]{32,40})/);
            return bt ? '磁力 …' + bt[1].slice(-8) : '磁力链接';
        }
        if (t.startsWith('ed2k://')) {
            const m = t.match(/ed2k:\/\/\|file\|([^|]*)\|/);
            const fn = m ? m[1] : 'ed2k链接';
            return fn.length > MAX_LABEL ? fn.slice(0, MAX_LABEL) + '…' : fn;
        }
        return t.length > MAX_LABEL ? t.slice(0, MAX_LABEL) + '…' : t;
    }

    function addItem(norm, el, raw) {
        if (!norm) return;
        // raw 存原始完整文本(清洗掉 🎬/入库 杂质, 保留 &dn 后缀)
        const clean = String(raw || norm).replace(/\s*🎬?\s*入库/g, '').trim();
        if (seenNorm.has(norm)) {
            // 重复链接(磁链/ed2k 均去重): 若新位置在文档中更靠前, 更新为更早的出现位置
            const it = items.find(i => i.norm === norm);
            if (it && el && docOrderOf(el) < docOrderOf(it.el)) {
                it.el = el;
                it.raw = clean || norm;
                it.label = labelFrom(clean || norm);
            }
            return;
        }
        seenNorm.add(norm);
        items.push({ norm: norm, el: el || null, label: labelFrom(clean || norm), raw: clean || norm });
    }

    function collectLinks() {
        items = [];
        seenNorm.clear();

        // 给 body 内所有元素编号(文档序), 用于按文章出现顺序排列磁链/ed2k
        elOrder = new Map();
        let oi = 0;
        try {
            const ew = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
            let en;
            while ((en = ew.nextNode())) elOrder.set(en, oi++);
        } catch (e) {}

        document.querySelectorAll('a[href]').forEach(a => {
            if (inUi(a)) return;                       // 面板/弹层内的链接不算页面磁力 (v1.11.0)
            const n = normLink(a.getAttribute('href') || '');
            if (n) addItem(n, a, a.textContent || n);
        });

        document.querySelectorAll('input[type="text"], input[type="hidden"], textarea').forEach(el => {
            if (inUi(el)) return;                      // 手动/批量弹层输入框里的磁力不算页面磁力 (v1.11.0)
            const n = normLink(el.value || '');
            if (n) addItem(n, el, n);
        });

        document.querySelectorAll('.blockcode li, code, pre').forEach(el => {
            if (inUi(el)) return;                      // (v1.11.0) 同上, 面板内代码块不收集
            const n = normLink(el.textContent || '');
            if (n) addItem(n, el, el.textContent || n);
        });

        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                const t = node.nodeValue || '';
                if (!t) return NodeFilter.FILTER_REJECT;
                if (inUi(node.parentNode)) {
                    return NodeFilter.FILTER_REJECT;
                }
                return /magnet:\S+|ed2k:\/\/\|file\|/.test(t) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
            }
        });
        let node;
        while ((node = walker.nextNode())) {
            const v = node.nodeValue || '';
            const re = /magnet:\S+|ed2k:\/\/\|file\|[^|\n]+\|\d+\|[0-9a-fA-F]{32,40}\|\/?/g;
            let mm;
            while ((mm = re.exec(v)) !== null) {
                const n = normLink(mm[0]);
                if (!n) continue;
                const p = node.parentNode;
                if (p && p.nodeType === 1) addItem(n, p, mm[0]);
            }
        }

        try {
            const bodyText = document.body.textContent || '';
            if (bodyText && bodyText.length < 3000000) {
                const re = /magnet:\?xt=urn:btih:[a-zA-Z0-9]{32,40}|ed2k:\/\/\|file\|[^|\n]+\|\d+\|[0-9a-fA-F]{32,40}\|\/?/g;
                let off = 0, curNode = null;
                const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
                curNode = tw.nextNode();
                const advanceTo = (targetOff) => {
                    while (curNode) {
                        const len = (curNode.nodeValue || '').length;
                        if (off + len > targetOff) return curNode;
                        off += len;
                        curNode = tw.nextNode();
                    }
                    return null;
                };
                let m;
                while ((m = re.exec(bodyText)) !== null) {
                    const norm = normLink(m[0]);
                    if (!norm || seenNorm.has(norm)) continue;
                    let el = null;
                    try {
                        const tn = advanceTo(m.index);
                        if (inUi(tn && tn.parentNode)) continue;   // 命中面板/弹层内的文本, 跳过 (v1.11.0)
                        if (tn && tn.parentNode && tn.parentNode.nodeType === 1 &&
                            !tn.parentNode.closest('script, style')) {
                            el = tn.parentNode;
                        }
                    } catch (e) {}
                    addItem(norm, el, m[0]);
                }
            }
        } catch (e) {}

        document.querySelectorAll('iframe').forEach(ifr => {
            try {
                const doc = ifr.contentDocument;
                if (!doc || !doc.body) return;
                const t = doc.body.textContent || '';
                if (!t || t.length > 3000000) return;
                const re = /magnet:\?xt=urn:btih:[a-zA-Z0-9]{32,40}|ed2k:\/\/\|file\|[^|\n]+\|\d+\|[0-9a-fA-F]{32,40}\|\/?/g;
                let m;
                while ((m = re.exec(t)) !== null) {
                    const norm = normLink(m[0]);
                    if (norm) addItem(norm, ifr, m[0]);
                }
            } catch (e) {}
        });

        // 按文档出现顺序排序(磁链/ed2k 混合排列, 不分组)
        items.sort((a, b) => docOrderOf(a.el) - docOrderOf(b.el));
        return items;
    }

    // ===== API =====
    function api(method, path, body) {
        return new Promise((resolve, reject) => {
            GM_xmlhttpRequest({
                method: method,
                url: API_BASE + path,
                data: body ? JSON.stringify(body) : undefined,
                headers: { 'Content-Type': 'application/json' },
                timeout: 120000,
                onload: (res) => {
                    try { resolve(JSON.parse(res.responseText)); }
                    catch (e) { reject(new Error('响应解析失败: ' + String(res.responseText).slice(0, 120))); }
                },
                onerror: (res) => reject(new Error('网络错误: ' + (res.error || '无法连接 ' + API_BASE))),
                ontimeout: () => reject(new Error('请求超时'))
            });
        });
    }

    function stepLabel(s) {
        const st = s.status || '', step = s.step || '';
        if (st === 'done') return '✅ 完成';
        if (st === 'failed') return '❌ 失败';
        if (st === 'queued') return '排队中';
        if (step === 'push') return '🚀 推送115';
        if (step === 'wait') return '⏳ 等待下载';
        if (step === 'scrape') return '🪄 刮削中';
        if (step === 'strm' || step === 'nfo') return '🔗 生成strm/刮削';
        if (step === 'scan') return '📡 Emby扫库';
        return '处理中';
    }

    // ===== 提交入库(单条/全部/手动) + 轮询 =====
    async function submitImport(links, kind, btn, onFinal, category) {
        if (btn) { btn.disabled = true; btn.textContent = '提交中…'; }
        try {
            const body = {
                thread_id: getThreadId(),
                magnet: links.join('\n'),
                title: document.title,
                thread_url: location.href,
                kind: kind || undefined,
                category: category || undefined
            };
            const r = await api('POST', '/api/import', body);
            if (!r.task_id) throw new Error(r.error || '未返回 task_id');

            let final = null;
            for (let i = 0; i < 120; i++) {
                if (btn) btn.textContent = stepLabel({ status: 'queued', step: '' });
                await new Promise(res => setTimeout(res, POLL_MS));
                const s = await api('GET', '/api/import/status?task_id=' + r.task_id);
                if (s.status === 'done' || s.status === 'failed') { final = s; break; }
                if (btn) btn.textContent = stepLabel(s);
            }

            if (!final) {
                if (btn) { btn.textContent = '⏳ 进行中'; btn.disabled = false; }
                toast('12分钟内未结束, 可到 ' + API_BASE + '/tasks 查看', true);
                if (onFinal) onFinal(null);
                return;
            }
            if (final.status === 'done') {
                if (btn) { btn.textContent = '✅ 已入库'; btn.classList.add('sht-done'); }
                toast('入库完成: ' + (final.msg || '') + ' — 可点左上角📤上传元数据', false);
            } else {
                if (btn) { btn.textContent = '❌ 失败'; btn.classList.add('sht-fail'); btn.disabled = false; }
                toast('入库失败: ' + (final.msg || '未知错误'), true);
            }
            if (onFinal) onFinal(final);
        } catch (e) {
            if (btn) { btn.textContent = '❌ 失败'; btn.classList.add('sht-fail'); btn.disabled = false; }
            toast('请求失败: ' + e.message, true);
            if (onFinal) onFinal(null);
        }
    }

    // ===== 迷你 toast =====
    let toastBox = null;
    function toast(msg, isErr) {
        if (!toastBox) {
            toastBox = document.createElement('div');
            toastBox.id = 'sht-toast';
            document.head.appendChild(document.createElement('style')).textContent =
                '#sht-toast{position:fixed;top:16px;right:16px;z-index:2147483647;max-width:380px;background:rgba(15,23,42,.95);color:#e2e8f0;font-size:13px;line-height:1.5;padding:10px 14px;border-radius:8px;box-shadow:0 4px 16px rgba(0,0,0,.4);word-break:break-all;opacity:0;transform:translateY(-8px);transition:all .25s}';
            document.body.appendChild(toastBox);
        }
        toastBox.textContent = (isErr ? '❌ ' : '✅ ') + msg;
        toastBox.style.opacity = '1';
        toastBox.style.transform = 'translateY(0)';
        clearTimeout(toastBox._t);
        toastBox._t = setTimeout(() => { toastBox.style.opacity = '0'; toastBox.style.transform = 'translateY(-8px)'; }, 5000);
    }

    // ===== 高亮跳转 =====
    function flashTo(el) {
        if (!el) return;
        let target = el;
        while (target && target !== document.body && target.offsetParent === null) {
            target = target.parentNode;
        }
        if (!target || target === document.body) target = el;

        try { target.scrollIntoView({ behavior: 'auto', block: 'center' }); } catch (e) {}

        const imgs = [...document.images].filter(img => !img.complete);
        const wait = imgs.length
            ? Promise.all(imgs.map(img => new Promise(res => {
                img.addEventListener('load', res, { once: true });
                img.addEventListener('error', res, { once: true });
                setTimeout(res, 2500);
              })))
            : Promise.resolve();

        wait.then(() => {
            setTimeout(() => {
                const rect = target.getBoundingClientRect();
                const top = rect.top + (window.pageYOffset || document.documentElement.scrollTop || 0)
                    - window.innerHeight / 2 + rect.height / 2;
                window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
                setTimeout(() => {
                    const r2 = target.getBoundingClientRect();
                    const t2 = r2.top + (window.pageYOffset || document.documentElement.scrollTop || 0)
                        - window.innerHeight / 2 + r2.height / 2;
                    window.scrollTo({ top: Math.max(0, t2), behavior: 'smooth' });
                }, 120);
                target.style.outline = '3px solid #ffd166';
                target.style.outlineOffset = '2px';
                target.style.transition = 'outline .3s';
                setTimeout(() => { target.style.outline = ''; }, 2200);
            }, 50);
        });
    }

    // ===== 链接可见文本清洗: 只去掉 "🎬 入库" 等粘贴杂质, 保留完整链接(含 &dn= 后缀) =====
    // v1.9.4: 改为文本节点级清洗, 绝不整体替换父容器 textContent (避免拍平链接/图片/按钮结构)
    function cleanLinkText(el) {
        if (!el || el.nodeType !== 1) return;
        const href = (el.getAttribute && el.getAttribute('href')) || '';
        // a 链接: href 里的杂质也一并清掉(保留完整参数含 &dn)
        if (href && (href.startsWith('magnet:') || /^ed2k:\/\//.test(href))) {
            const h = href.replace(/\s*🎬?\s*入库/g, '').trim();
            if (h && h !== href) el.setAttribute('href', h);
            // 仅当 a 只有一个文本子节点时直接改文本; 复杂子结构交给文本节点级清洗
            if (el.childNodes.length === 1 && el.firstChild.nodeType === 3) {
                const t = (el.firstChild.nodeValue || '').replace(/\s*🎬?\s*入库/g, '').trim();
                if (t && t !== el.firstChild.nodeValue) el.firstChild.nodeValue = t;
            }
            return;
        }
        // 纯文本/容器: 只清洗其直接文本子节点, 不替换容器整体文本
        el.childNodes.forEach(cn => {
            if (cn.nodeType === 3) {
                const t = (cn.nodeValue || '').replace(/\s*🎬?\s*入库/g, '').trim();
                if (t && t !== cn.nodeValue) cn.nodeValue = t;
            }
        });
    }

    // ===== 全页面清洗: 只改文本节点, 保留所有 DOM 结构 =====
    function cleanPageMagnetTexts() {
        try {
            // 1) a 磁力/ed2k 链接: 清 href + 单一文本子节点
            document.querySelectorAll('a[href^="magnet:"], a[href^="ed2k://"]').forEach(a => {
                cleanLinkText(a);
            });
            // 2) 文本节点级清洗: 凡含磁力/ed2k 特征或含 🎬入库 杂质的文本节点, 逐节点清洗
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
                acceptNode(node) {
                    const t = node.nodeValue || '';
                    if (!t) return NodeFilter.FILTER_REJECT;
                    const p = node.parentNode;
                    if (inUi(p)) return NodeFilter.FILTER_REJECT;   // 面板/弹层内的文本不清洗 (v1.11.0)
                    if (p && p.tagName === 'SCRIPT') return NodeFilter.FILTER_REJECT;
                    if (p && p.classList && p.classList.contains('sht-link-btn')) return NodeFilter.FILTER_REJECT;
                    // 命中: 磁力/ed2k 特征 | 🎬入库 按钮杂质
                    if (/magnet:\?xt=urn:btih:|ed2k:\/\/\|file\|/.test(t)) return NodeFilter.FILTER_ACCEPT;
                    if (/🎬/.test(t) && /入库/.test(t)) return NodeFilter.FILTER_ACCEPT;
                    return NodeFilter.FILTER_REJECT;
                }
            });
            const nodes = [];
            let n;
            while ((n = walker.nextNode())) nodes.push(n);
            nodes.forEach(node => {
                let t = node.nodeValue || '';
                let c = t.replace(/\s*🎬\s*入库/g, '');            // 删 🎬入库 按钮杂质
                if (/magnet:\?xt=urn:btih:|ed2k:\/\/\|file\|/.test(c)) {
                    c = c.replace(/\s*入库/g, '');                 // 磁力/ed2k 段里的 入库 杂质
                }
                if (c !== t) node.nodeValue = c;
            });
        } catch (e) {}
    }

    // ===== 链接清洗(不再在正文插入按钮, 入库统一走悬浮导航面板) =====
    let lastNavKey = '';
    function attachButtons() {
        items.forEach((it) => {
            const el = it.el;
            if (!el || el.nodeType !== 1) return;
            cleanLinkText(el);
        });
    }

    // ===== 单条入库类型选择弹层 =====
    let pop = null;
    function openKindPanel(it, btn, ev) {
        if (pop) pop.remove();
        pop = document.createElement('div');
        pop.className = 'sht-pop';
        const rect = (ev.target || btn).getBoundingClientRect();
        pop.innerHTML =
            '<div class="sht-pop-title">选择资源类型</div>' +
            '<button class="sht-pop-kind" data-kind="fanhao">番号(电影)</button>' +
            '<button class="sht-pop-kind" data-kind="non_fanhao">非番号(剧集)</button>' +
            '<div class="sht-pop-cat">' +
            '  <label>刮削分类</label>' +
            '  <select class="sht-pop-cat-select">' + CAT_OPTIONS + '</select>' +
            '</div>' +
            '<div class="sht-pop-sub">' + it.label + '</div>';
        document.body.appendChild(pop);
        const pw = pop.offsetWidth || 200;
        let left = rect.left;
        let top = rect.bottom + 6;
        if (left + pw > window.innerWidth - 8) left = window.innerWidth - pw - 8;
        if (top + pop.offsetHeight > window.innerHeight - 8) top = rect.top - pop.offsetHeight - 6;
        pop.style.left = left + 'px';
        pop.style.top = top + 'px';
        pop.querySelectorAll('.sht-pop-kind').forEach(k => {
            k.addEventListener('click', () => {
                const kind = k.dataset.kind;
                const category = pop.querySelector('.sht-pop-cat-select').value;
                pop.remove(); pop = null;
                submitImport([it.norm], kind, btn, null, category);
            });
        });
        setTimeout(() => {
            document.addEventListener('click', function h(e) {
                if (pop && !pop.contains(e.target)) { pop.remove(); pop = null; }
                document.removeEventListener('click', h);
            });
        }, 0);
    }

    // ===== 手动输入磁力/ed2k 入库对话框 (v1.7.0) =====
    function parseManualLinks(text) {
        if (!text) return [];
        const seen = new Set(), out = [];
        const re = /magnet:\?xt=urn:btih:[a-zA-Z0-9]{32,40}|ed2k:\/\/\|file\|[^|\n]+\|\d+\|[0-9a-fA-F]{32,40}\|\/?/g;
        let m;
        while ((m = re.exec(text)) !== null) {
            const n = normLink(m[0]);
            if (n && !seen.has(n)) { seen.add(n); out.push(n); }
        }
        return out;
    }

    let manualMask = null;
    function openManualDialog() {
        closeOverlays('manual');          // 关掉批量/元数据弹层, 避免两个面板叠在一起 (v1.11.0)
        if (manualMask) return;
        manualMask = document.createElement('div');
        manualMask.id = 'sht-mask';
        manualMask.innerHTML =
            '<div id="sht-modal">' +
            '  <div id="sht-modal-title">✏️ 手动输入链接入库<span id="sht-modal-tid"></span><button id="sht-modal-close" title="关闭">✕</button></div>' +
            '  <div id="sht-modal-sub">粘贴磁力(<b>magnet:</b>)或电驴(<b>ed2k://</b>)链接，支持多条；提交后入库到<strong>当前主题 thread</strong> 目录下</div>' +
            '  <textarea id="sht-modal-input" rows="5" placeholder="magnet:?xt=urn:btih:...&#10;ed2k://|file|名称|大小|hash|/"></textarea>' +
            '  <div id="sht-modal-detect"></div>' +
            '  <div><span class="sht-modal-kind-label">资源类型：</span>' +
            '    <button class="sht-modal-kind active" data-kind="fanhao">番号(电影)</button>' +
            '    <button class="sht-modal-kind" data-kind="non_fanhao">非番号(剧集)</button>' +
            '  </div>' +
            '  <div><span class="sht-modal-kind-label">刮削分类：</span>' +
            '    <select id="sht-modal-category">' + CAT_OPTIONS + '</select>' +
            '  </div>' +
            '  <div id="sht-modal-status"></div>' +
            '  <div class="sht-modal-actions">' +
            '    <button id="sht-modal-cancel">取消</button>' +
            '    <button id="sht-modal-ok">🚀 提交入库</button>' +
            '  </div>' +
            '</div>';
        document.body.appendChild(manualMask);

        const tidEl = manualMask.querySelector('#sht-modal-tid');
        tidEl.textContent = 'thread: ' + (getThreadId() || '?');

        const input = manualMask.querySelector('#sht-modal-input');
        const detect = manualMask.querySelector('#sht-modal-detect');
        const statusEl = manualMask.querySelector('#sht-modal-status');
        const okBtn = manualMask.querySelector('#sht-modal-ok');
        let kind = 'fanhao';

        const updateDetect = () => {
            const links = parseManualLinks(input.value);
            if (!links.length) {
                detect.textContent = input.value.trim() ? '⚠️ 未识别到有效磁力/ed2k 链接' : '';
                detect.className = input.value.trim() ? 'err' : '';
            } else {
                detect.textContent = '✅ 识别到 ' + links.length + ' 条链接' +
                    (links.length <= 3 ? ': ' + links.map(l => l.slice(0, 48) + (l.length > 48 ? '…' : '')).join(' | ') : '');
                detect.className = 'ok';
            }
        };
        input.addEventListener('input', updateDetect);
        updateDetect();

        manualMask.querySelectorAll('.sht-modal-kind').forEach(k => {
            k.addEventListener('click', () => {
                manualMask.querySelectorAll('.sht-modal-kind').forEach(x => x.classList.remove('active'));
                k.classList.add('active');
                kind = k.dataset.kind;
            });
        });

        const close = () => { if (manualMask) { manualMask.remove(); manualMask = null; } };
        manualMask.querySelector('#sht-modal-close').addEventListener('click', close);
        manualMask.querySelector('#sht-modal-cancel').addEventListener('click', close);
        manualMask.addEventListener('click', (e) => { if (e.target === manualMask) close(); });

        okBtn.addEventListener('click', async () => {
            if (okBtn.disabled) return;
            const links = parseManualLinks(input.value);
            if (!links.length) {
                statusEl.textContent = '⚠️ 未识别到有效磁力/ed2k 链接，请检查输入';
                return;
            }
            okBtn.disabled = true;
            statusEl.textContent = '';
            await submitImport(links, kind, statusEl, (final) => {
                if (final && final.status === 'done') {
                    close();
                } else if (final) {
                    statusEl.textContent = '❌ 入库失败: ' + (final.msg || '未知错误');
                    okBtn.disabled = false;
                } else {
                    okBtn.disabled = false;
                }
            }, manualMask.querySelector('#sht-modal-category').value);
            if (!manualMask) return;
            okBtn.disabled = false;
        });

        setTimeout(() => input.focus(), 50);
    }

    // ===== 批量入库 (v1.11.0) =====
    // 痛点: 一个帖子几十条磁力, 逐条点 🚀 要重复"选类型 → 等服务端 6 秒轮询 → 再点下一条"。
    // 后端早有 POST /api/import/batch(一次提交整批, 逐条建任务), 前端一直没用上 —— 这里补上入口。
    // 设计: kind 是整批共用的 → 前端按行类型分组, 每组超过 BATCH_MAX 再自动切片;
    //      提交后并发轮询所有 task_id(不再逐条阻塞等待), 面板关掉后进度留在导航头部徽章上。
    const BATCH_MAX = 100;         // 与后端 BATCH_MAX_ITEMS 默认值一致(超了后端直接报错, 前端先分批)
    const BATCH_POLL_CONC = 6;     // 每轮同时查询的任务数上限(几十条一起查会打满浏览器连接)
    let batchMask = null;          // 批量面板根节点
    let batchRows = [];            // [{it, pick, kind, ov, res, rowEl}] ov=行内改过类型(不再跟随顶部默认)
    let batchRender = null;        // 面板开着时由 openBatchPanel 注册的行重绘函数(页面变化后调用)
    let batchCountPaint = null;    // v1.15.1: 计数行重绘入口 —— 库存结果回来时要更新"✅在库 N"
    let batchTasks = [];           // 本次批量建的任务 [{task_id, norm, label, kind, status, msg}]
    let batchPollTimer = null;
    const taskByNorm = new Map();  // norm -> task (导航行末尾显示 🕒/✅/❌)

    function taskStatusText(t) {
        if (!t) return '';
        if (t.status === 'done') return '✅ 已入库';
        if (t.status === 'failed') return '❌ 失败';
        return '🕒 ' + t.task_id;
    }

    // 关掉所有悬浮层(批量/手动输入/元数据/番号/单条类型弹层), 同一时间只留一个, 避免叠一起时 z-index 混乱
    // except: 'manual' | 'meta' | 'batch' | 'fh' 时保留对应弹层(用户重复点同一个按钮时不清掉自己)
    function closeOverlays(except) {
        if (pop) { pop.remove(); pop = null; }
        if (manualMask && except !== 'manual') { manualMask.remove(); manualMask = null; }
        if (metaMask && except !== 'meta') { metaMask.remove(); metaMask = null; }
        if (batchMask && except !== 'batch') { batchMask.remove(); batchMask = null; batchRender = null; batchCountPaint = null; }
        if (fhMask && except !== 'fh') { fhMask.remove(); fhMask = null; fhListEl = null; fhStatusEl = null; fhCountEl = null; }
    }

    function batchDefaultKind() {
        const el = batchMask && batchMask.querySelector('input[name="sht-batch-kind"]:checked');
        return (el && el.value === 'non_fanhao') ? 'non_fanhao' : 'fanhao';
    }
    function batchDefaultCategory() {
        const el = batchMask && batchMask.querySelector('#sht-batch-category');
        return (el && el.value) || 'av';
    }

    // 纯函数(离线可测): 勾选行 → 按 kind 分组 → 每组按 BATCH_MAX 切片
    function batchGroups(rows) {
        const groups = [];
        ['fanhao', 'non_fanhao'].forEach(kind => {
            const picked = rows.filter(r => r.pick && r.kind === kind);
            for (let i = 0; i < picked.length; i += BATCH_MAX) {
                groups.push({ kind: kind, rows: picked.slice(i, i + BATCH_MAX) });
            }
        });
        return groups;
    }

    // 页面 DOM 变化后, 把面板里的行重新对齐到新收集出来的 items(按 norm 保留勾选/类型/结果)
    function remapBatchRows() {
        const prev = new Map(batchRows.map(r => [r.it.norm, r]));
        const submitted = new Set(batchTasks.map(t => t.norm));
        const dflt = batchMask ? batchDefaultKind() : 'fanhao';
        batchRows = items.map(it => {
            const old = prev.get(it.norm);
            if (old) { old.it = it; old.rowEl = null; return old; }
            return { it: it, pick: !submitted.has(it.norm), kind: dflt, ov: false,
                     res: taskStatusText(taskByNorm.get(it.norm)), rowEl: null };
        });
    }

    function navBadgeEl() { return nav && nav.querySelector('#sht-nav-badge'); }

    function refreshBatchBadge(finished) {
        const st = batchTasks;
        const badge = navBadgeEl();
        if (!st.length) { if (badge) badge.textContent = ''; return; }
        const done = st.filter(t => t.status === 'done').length;
        const fail = st.filter(t => t.status === 'failed').length;
        if (badge) {
            badge.textContent = '⚡' + done + '/' + st.length + (fail ? ' ✗' + fail : '');
            badge.title = '批量入库进度(点开查看): 完成 ' + done + ' / 失败 ' + fail + ' / 共 ' + st.length;
        }
        if (finished) {
            toast('批量入库结束: ' + done + ' 条完成' + (fail ? ', ' + fail + ' 条失败' : '') +
                  ' — 详情 ' + API_BASE + '/tasks', !!fail);
        }
    }

    function pollOneTask(t) {
        return api('GET', '/api/import/status?task_id=' + t.task_id).then(s => {
            const prev = (taskByNorm.get(t.norm) || {}).status;
            t.status = s.status || 'running';
            t.msg = s.msg || '';
            t.step = s.step || '';
            taskByNorm.set(t.norm, t);
            // v1.13.0: 入库成功 → 库存徽章立刻翻牌 (服务端也在 save_task(done) 时失效了自己的缓存)
            if (t.status === 'done' && prev !== 'done') invRefetchNorm(t.norm);
        }).catch(() => {});   // 单条查询失败不打断整轮, 下一轮再查
    }

    function stopBatchPolling() {
        if (batchPollTimer) { clearInterval(batchPollTimer); batchPollTimer = null; }
    }

    // 并发轮询: 只查还没结束的任务, 每轮最多 BATCH_POLL_CONC 个并发
    function startBatchPolling() {
        if (!batchTasks.length || batchPollTimer) return;
        const tick = async () => {
            const pend = batchTasks.filter(t => t.status !== 'done' && t.status !== 'failed');
            if (!pend.length) {
                stopBatchPolling();
                refreshBatchBadge(true);
                if (nav) renderNavList(true);
                return;
            }
            let idx = 0;
            const workers = Array.from({ length: Math.min(BATCH_POLL_CONC, pend.length) }, async () => {
                while (idx < pend.length) await pollOneTask(pend[idx++]);
            });
            await Promise.all(workers);
            refreshBatchBadge(false);
            if (nav) renderNavList(true);
            if (batchMask && batchRender) batchRender();
        };
        batchPollTimer = setInterval(tick, POLL_MS);
        tick();
    }

    function openBatchPanel() {
        closeOverlays();
        const submitted = new Set(batchTasks.map(t => t.norm));
        batchRows = items.map(it => ({
            it: it, pick: !submitted.has(it.norm), kind: 'fanhao', ov: false,
            res: taskStatusText(taskByNorm.get(it.norm)), rowEl: null
        }));
        batchMask = document.createElement('div');
        batchMask.id = 'sht-mask';
        batchMask.innerHTML =
            '<div id="sht-batch-modal">' +
            '  <div id="sht-modal-title">⚡ 批量入库<span id="sht-batch-tid"></span><button id="sht-batch-close" title="关闭">✕</button></div>' +
            '  <div id="sht-modal-sub">一次提交本页全部(或勾选)的磁力/ed2k。<strong>默认类型整批共用</strong>, 想单独走另一种就在行内点「番/剧」; 提交后服务端逐条建任务并按队列执行, <strong>可以关掉本面板继续浏览</strong>。</div>' +
            '  <div id="sht-batch-bar">' +
            '    <span class="sht-batch-lbl">默认类型</span>' +
            '    <button class="sht-batch-kind active" data-kind="fanhao">番号(电影)</button>' +
            '    <button class="sht-batch-kind" data-kind="non_fanhao">非番号(剧集)</button>' +
            '    <span class="sht-batch-lbl">分类</span>' +
            '    <select id="sht-batch-category">' + CAT_OPTIONS + '</select>' +
            '  </div>' +
            '  <div id="sht-batch-tools">' +
            '    <span id="sht-batch-count"></span>' +
            '    <button class="sht-batch-mini" data-act="all">全选</button>' +
            '    <button class="sht-batch-mini" data-act="none">全不选</button>' +
            '    <button class="sht-batch-mini" data-act="invert">反选</button>' +
            '    <button class="sht-batch-mini" data-act="notin" title="只勾选 115 里还没有的: 跳过 ✅在库 的行">仅未在库</button>' +
            '  </div>' +
            '  <div id="sht-batch-list"></div>' +
            '  <div id="sht-batch-status"></div>' +
            '  <div class="sht-modal-actions">' +
            '    <button id="sht-batch-cancel">关闭</button>' +
            '    <button id="sht-batch-preview">👁 预览</button>' +
            '    <button id="sht-batch-ok">🚀 批量入库</button>' +
            '  </div>' +
            '</div>';
        document.body.appendChild(batchMask);

        const tidEl = batchMask.querySelector('#sht-batch-tid');
        tidEl.textContent = 'thread: ' + (getThreadId() || '?') + ' / 共 ' + items.length + ' 条';
        const listBox = batchMask.querySelector('#sht-batch-list');
        const countEl = batchMask.querySelector('#sht-batch-count');
        const statusEl = batchMask.querySelector('#sht-batch-status');
        const okBtn = batchMask.querySelector('#sht-batch-ok');
        const previewBtn = batchMask.querySelector('#sht-batch-preview');

        const updateCount = () => {
            const picked = batchRows.filter(r => r.pick);
            const f = picked.filter(r => r.kind === 'fanhao').length;
            // v1.15.1: 把"✅在库 几条"直接写进计数行 —— 点「仅未在库」时才知道自己跳过了什么;
            // 查库存还没回来时标一句, 免得把"暂时 0 条在库"当成事实。
            const inLib = batchRows.filter(r => invIsIn(r.it.norm)).length;
            const known = batchRows.filter(r => invCache.has(r.it.norm)).length;
            countEl.textContent = '共 ' + batchRows.length + ' 条, 已选 ' + picked.length +
                (picked.length ? '(番号 ' + f + ' / 剧集 ' + (picked.length - f) + ')' : '') +
                ' | ✅在库 ' + inLib + (known < batchRows.length ? ' (查库存中…)' : '');
        };

        const renderRows = () => {
            listBox.innerHTML = '';
            if (!batchRows.length) {
                listBox.innerHTML = '<div class="sht-batch-empty">⚠️ 本页没识别到磁力/ed2k 链接</div>';
                return;
            }
            batchRows.forEach((r, idx) => {
                const row = document.createElement('div');
                row.className = 'sht-batch-row' + (r.pick ? '' : ' off') +
                    (r.res && r.res.indexOf('✅') === 0 ? ' done' : '') +
                    (r.res && r.res.indexOf('❌') === 0 ? ' fail' : '');
                row.innerHTML =
                    '<input type="checkbox" class="sht-batch-ck">' +
                    '<span class="sht-batch-idx">' + (idx + 1) + '</span>' +
                    '<span class="sht-batch-label" title="点击滚动定位到正文链接"></span>' +
                    '<span class="sht-batch-inv" title=""></span>' +
                    '<button class="sht-batch-kbtn" data-kind="fanhao" title="本行按番号(电影)入库">番</button>' +
                    '<button class="sht-batch-kbtn" data-kind="non_fanhao" title="本行按非番号(剧集)入库">剧</button>' +
                    '<span class="sht-batch-res"></span>';
                const ck = row.querySelector('.sht-batch-ck');
                ck.checked = r.pick;
                const labelEl = row.querySelector('.sht-batch-label');
                labelEl.textContent = r.it.label;
                labelEl.addEventListener('click', () => flashTo(r.it.el));
                // 完整链接只放进 title 属性(不是文本节点), 这样 collectLinks 的文本扫描/清洗都不会碰它
                row.title = r.it.raw || r.it.norm;
                ck.addEventListener('change', () => {
                    r.pick = ck.checked;
                    if (!r.pick) r.ov = true;   // 手动取消勾选后不再跟随顶部默认类型(避免语义被覆盖)
                    row.classList.toggle('off', !r.pick);
                    updateCount();
                });
                const paintKind = () => {
                    row.querySelectorAll('.sht-batch-kbtn').forEach(b => {
                        b.classList.toggle('active', b.dataset.kind === r.kind);
                    });
                };
                row.querySelectorAll('.sht-batch-kbtn').forEach(b => {
                    b.addEventListener('click', (e) => {
                        e.stopPropagation();
                        r.kind = b.dataset.kind;
                        r.ov = true;
                        r.pick = true;
                        ck.checked = true;
                        row.classList.remove('off');
                        paintKind();
                        updateCount();
                    });
                });
                const resEl = row.querySelector('.sht-batch-res');
                resEl.textContent = r.res || '';
                resEl.className = 'sht-batch-res' + (r.res && r.res.indexOf('✅') === 0 ? ' ok'
                    : (r.res && r.res.indexOf('❌') === 0 ? ' bad' : ''));
                paintKind();
                r.rowEl = row;
                r.ck = ck;
                // v1.15.0: 建行时就先用缓存里的库存结论画一次徽章 (没查过的等 invQuery 回来再补)
                invPaint(row.querySelector('.sht-batch-inv'), r.it.norm, 'sht-batch-inv');
                listBox.appendChild(row);
            });
        };

        // 服务端已建的这批任务, 把每行状态刷成 🕒/✅/❌
        const syncRows = () => {
            batchRows.forEach(r => {
                const t = taskByNorm.get(r.it.norm);
                if (!t || !r.rowEl) return;
                const resEl = r.rowEl.querySelector('.sht-batch-res');
                if (!resEl) return;
                resEl.textContent = taskStatusText(t);
                resEl.className = 'sht-batch-res' + (t.status === 'done' ? ' ok' : (t.status === 'failed' ? ' bad' : ''));
                if (t.status === 'done') r.ck.checked = false;
            });
        };

        const renderProgress = () => {
            if (!batchTasks.length) return;
            const done = batchTasks.filter(t => t.status === 'done').length;
            const fail = batchTasks.filter(t => t.status === 'failed').length;
            const run = batchTasks.length - done - fail;
            statusEl.className = fail ? 'sht-batch-status bad' : (run ? '' : 'sht-batch-status ok');
            statusEl.textContent = '⚡ 本次批量共 ' + batchTasks.length + ' 条: 完成 ' + done +
                ', 失败 ' + fail + ', 进行 ' + run +
                (run ? '(服务端按队列串行处理, 可关掉面板继续浏览)' : ' —— 已全部结束');
        };

        batchRender = () => { renderRows(); updateCount(); syncRows(); renderProgress(); };
        batchCountPaint = updateCount;      // v1.15.1: 库存结果回来时只刷新计数行, 不重建行(保住滚动位置)

        renderRows();
        updateCount();
        renderProgress();

        // v1.15.0: 弹窗里也要有库存结论 —— 先用缓存画一遍, 没查过的(过期/首开)补一次请求,
        // 结果回来时 invQuery 内部会调 invRender, 弹窗行跟着一起翻。
        invRender();
        invQuery(batchRows.map(r => r.it.norm));

        // 顶部默认类型/分类
        batchMask.querySelectorAll('.sht-batch-kind').forEach(k => {
            k.addEventListener('click', () => {
                batchMask.querySelectorAll('.sht-batch-kind').forEach(x => x.classList.remove('active'));
                k.classList.add('active');
                const kind = k.dataset.kind;
                // 只覆盖没有行内改过类型的行
                batchRows.forEach(r => { if (!r.ov) r.kind = kind; });
                renderRows();
                updateCount();
            });
        });
        // 恢复上次选的分类(没有则默认 av)
        try {
            const lastCat = GM_getValue('shtBatchCategory', 'av');
            if (lastCat) batchMask.querySelector('#sht-batch-category').value = lastCat;
        } catch (e) {}
        batchMask.querySelector('#sht-batch-category').addEventListener('change', (e) => {
            try { GM_setValue('shtBatchCategory', e.target.value); } catch (err) {}
        });

        // 快捷选择
        batchMask.querySelectorAll('.sht-batch-mini').forEach(b => {
            b.addEventListener('click', () => {
                const act = b.dataset.act;
                if (act === 'all') batchRows.forEach(r => { r.pick = true; });
                else if (act === 'none') batchRows.forEach(r => { r.pick = false; });
                else if (act === 'invert') batchRows.forEach(r => { r.pick = !r.pick; });
                // v1.15.1: 原来是"仅未提交"(按本次会话的 batchTasks 过滤) —— 刚打开面板时
                // batchTasks 是空的, 点下去等价于全选, 等于一个没用的按钮。改成按库存结论过滤:
                // 只勾"115 里还没有的"(❓不在库 / ⚠️未校验 / 结果还没回来), 跳过 ✅在库。
                else if (act === 'notin') batchRows.forEach(r => { r.pick = !invIsIn(r.it.norm); });
                renderRows();
                updateCount();
            });
        });

        const close = () => { if (batchMask) { batchMask.remove(); batchMask = null; batchRender = null; batchCountPaint = null; } };
        batchMask.querySelector('#sht-batch-close').addEventListener('click', close);
        batchMask.querySelector('#sht-batch-cancel').addEventListener('click', close);
        batchMask.addEventListener('click', (e) => { if (e.target === batchMask) close(); });

        // 预览(dry_run) / 提交
        const doSubmit = async (dryRun) => {
            const groups = batchGroups(batchRows);
            const total = groups.reduce((s, g) => s + g.rows.length, 0);
            if (!total) {
                statusEl.className = 'sht-batch-status bad';
                statusEl.textContent = '⚠️ 没有勾选任何链接';
                return;
            }
            okBtn.disabled = previewBtn.disabled = true;
            statusEl.className = '';
            statusEl.textContent = '⏳ ' + (dryRun ? '预览中' : '提交中') + ': ' + total + ' 条 / ' + groups.length + ' 批' +
                (total > BATCH_MAX ? '(超过单批 ' + BATCH_MAX + ' 条, 已自动分批提交)' : '') + '…';
            let okCount = 0, badCount = 0, skipCount = 0;
            const errs = [];
            for (const g of groups) {
                try {
                    const r = await api('POST', '/api/import/batch', {
                        links: g.rows.map(x => x.it.norm),
                        kind: g.kind,
                        category: batchDefaultCategory(),
                        thread_id: getThreadId() || undefined,
                        title: document.title,
                        thread_url: location.href,
                        dry_run: !!dryRun
                    });
                    if (r.error) throw new Error(r.error);
                    // 结果对号入座: 优先按 norm 匹配, 兜底按行号(服务端 items[].line 是提交顺序)
                    const byNorm = new Map();
                    (r.items || []).forEach(x => {
                        const n = normLink(x.magnet);
                        if (n) byNorm.set(n, x);
                    });
                    const byLine = new Map();
                    (r.items || []).forEach(x => byLine.set(x.line, x));
                    (r.errors || []).forEach(e => {
                        errs.push('第 ' + (e.line || '?') + ' 条: ' + (e.error || '无效'));
                    });
                    skipCount += r.skipped || 0;
                    g.rows.forEach((rr, i) => {
                        const x = byNorm.get(rr.it.norm) || byLine.get(i + 1) || {};
                        if (dryRun) {
                            if (x.ok === false || x.error) { rr.res = '❌ ' + (x.error || '不支持'); badCount++; }
                            else { rr.res = '👁 可提交'; okCount++; }
                        } else if (x.ok && x.task_id) {
                            rr.res = '✅ ' + x.task_id;
                            rr.pick = false;
                            okCount++;
                            const t = { task_id: x.task_id, norm: rr.it.norm, label: rr.it.label,
                                        kind: g.kind, status: 'queued', msg: '', step: '' };
                            batchTasks.push(t);
                            taskByNorm.set(rr.it.norm, t);
                        } else {
                            rr.res = '❌ ' + (x.error || '未建任务');
                            badCount++;
                        }
                    });
                } catch (e) {
                    g.rows.forEach(rr => { rr.res = '❌ ' + e.message; badCount++; });
                    errs.push(e.message);
                }
            }
            okBtn.disabled = previewBtn.disabled = false;
            renderRows();
            updateCount();
            if (dryRun) {
                statusEl.className = errs.length ? 'sht-batch-status bad' : 'sht-batch-status ok';
                statusEl.textContent = '👁 预览: ' + okCount + ' 条将被提交' +
                    (badCount ? ', ' + badCount + ' 条无效' : '') +
                    (skipCount ? ', ' + skipCount + ' 条被服务端跳过(重复等)' : '') +
                    (errs.length ? ' —— ' + errs.slice(0, 3).join(' / ') : '');
                return;
            }
            syncRows();
            startBatchPolling();
            refreshBatchBadge(false);
            if (nav) renderNavList(true);
            renderProgress();
            if (errs.length) {
                statusEl.textContent = '🚀 已提交 ' + okCount + ' 条' + (badCount ? ', ' + badCount + ' 条未建任务' : '') +
                    ' —— 忽略的: ' + errs.slice(0, 2).join(' / ');
            }
        };
        okBtn.addEventListener('click', () => { if (!okBtn.disabled) doSubmit(false); });
        previewBtn.addEventListener('click', () => { if (!previewBtn.disabled) doSubmit(true); });
    }

    // ===== 元数据补充 (v1.8.0): 提取帖子信息 + 下载图片 + 上传服务器 =====
    // v1.8.4: 手机版兼容——Discuz 附件真实地址在 file/zoomfile 属性(PC 是 data-original);
    // 选择器抓不到时兜底全量图片; 帖子正文在 iframe 内时跨 iframe 收集; 相对路径补全域名
    function resolveUrl(u) {
        if (!u) return '';
        try { return new URL(u, location.href).href; } catch (e) { return u; }
    }

    // v1.9.2: 标题清洗 - 去掉发布者/来源前缀标记(自转/115ED2K等黑名单, 可多个连续),
    // 体积/配额后缀【1.87G/25P+18V/1配额】, 以及尾部分区与论坛后缀(- 综合讨论区 - 98堂[原色花堂])
    // 保留标题中间有意义内容(含【Omar盘点】这类系列名标记)
    function cleanThreadTitle(raw) {
        if (!raw) return '';
        let t = String(raw).trim();
        // 1) 尾部: 论坛/站点名 (Discuz / 98堂[原色花堂] / 色花堂 / sehuatang...)
        t = t.replace(/-\s*Powered\s+by\s+Discuz!.*$/i, '');
        t = t.replace(/-\s*(?:98堂|色花堂|原色花堂|sehuatang(?:\.net|\.org)?)\s*[^\]]*\]?\s*$/i, '');
        // 2) 尾部: 分区名 (综合讨论区 / 自拍分享区 / 中文字幕区 等, 以 区/版/频道 结尾)
        t = t.replace(/\s*-\s*[^\-]{1,30}?(?:讨论区|分享区|自拍区|字幕区|中字区|资源区|下载区|综合区|原创区|转帖区|求片区|回收站|频道|板块)\s*$/i, '');
        // 3) 尾部: 体积/配额信息 【1.87G/25P+18V/1配额】【3.2G/10P】【2V】 等
        t = t.replace(/\s*【[^】]*?(?:\d+(?:\.\d+)?\s*(?:G|GB|MB|KB|P|V|张|图|集|部)|配额|P\+|V\+)[^】]*?】\s*$/i, '');
        // 4) 开头: 连续删除黑名单发布者/来源标记 【自转】【115ED2K】...
        const MARK_RE = /^【[^】]{1,16}】/;
        const BAD_MARK = /^(自转|转载|转帖|转贴|原创|自译|自购|搬运|补档|重发|推荐|整理|收集|115ED2K|115|ED2K|磁力|合集)$/i;
        for (;;) {
            const mm = t.match(MARK_RE);
            if (!mm) break;
            const inner = mm[0].slice(1, -1).trim();
            if (!BAD_MARK.test(inner)) break;
            t = t.slice(mm[0].length).trim();
        }
        // 5) 清理空白
        return t.replace(/\s+/g, ' ').trim();
    }

    function collectMeta() {
        let title = '';
        // 1) 桌面版主题标题
        const t1 = document.querySelector('#thread_subject');
        if (t1) title = (t1.textContent || '').trim();
        // 2) 通用 h1/.ts/.xst (部分模板/手机版)
        if (!title) {
            const h1 = document.querySelector('h1.ts, .ts, .xst, h1');
            if (h1) title = (h1.textContent || '').trim();
        }
        // 3) og:title (部分模板)
        if (!title) {
            const og = document.querySelector('meta[property="og:title"]');
            if (og) title = (og.content || '').trim();
        }
        // 4) document.title: 只剥离站点后缀, 不再按第一个分隔符截断 (修复标题含 - 被截断)
        if (!title) {
            let t = document.title || '';
            t = t.replace(/-\s*Powered\s+by\s+Discuz!.*$/i, '');
            t = t.replace(/-\s*色花堂.*$/i, '');
            t = t.replace(/-\s*(手机版|移动版|触屏版).*$/i, '');
            title = t.trim();
        }

        let desc = '';
        // 正文容器: 桌面 td.t_f/.pcb, 手机版 postmessage_xxx 等
        let post = document.querySelector('#postlist .t_f, td.t_f, .pcb .t_f, #postlist .pcb, .postmessage, [id^="postmessage_"]');
        if (!post) {
            // 手机版正文可能在 iframe 内 (与图片收集一致)
            try {
                document.querySelectorAll('iframe').forEach(ifr => {
                    let doc = null;
                    try { doc = ifr.contentDocument; } catch (e) {}
                    if (doc && !post) {
                        post = doc.querySelector('[id^="postmessage_"], .t_f, td.t_f, .pcb .t_f, .postmessage');
                    }
                });
            } catch (e) {}
        }
        if (!post) {
            // 最终兜底: 找 class/id 含 t_f/postmessage 的候选里文本最长者 (正文最长)
            try {
                const cands = [...document.querySelectorAll('[id^="postmessage_"], [class*="t_f"], [class*="postmessage"]')];
                post = cands.sort((a, b) => (b.textContent || '').length - (a.textContent || '').length)[0] || null;
            } catch (e) { post = null; }
        }
        if (!post) {
            // v1.8.7 终极兜底: 色花堂正文必含磁力/ed2k 链接, 用含链接的文本节点定位正文容器
            try {
                const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
                while (walker.nextNode()) {
                    const nv = walker.currentNode.nodeValue || '';
                    if (/magnet:\S+|ed2k:\/\/\|file\|/.test(nv)) {
                        let el = walker.currentNode.parentElement;
                        // 向上找正文特征容器 (class/id 含 t_f/message/content/pcb/post), 找不到就用文本直接父元素
                        while (el && el !== document.body &&
                               !/(t_f|message|content|pcb|post)/i.test((el.className || '') + ' ' + (el.id || ''))) {
                            el = el.parentElement;
                        }
                        post = (el && el !== document.body) ? el : walker.currentNode.parentElement;
                        break;
                    }
                }
            } catch (e) { post = post || null; }
        }
        let descEmptyReason = '';
        if (post) {
            desc = post.innerText || post.textContent || '';
            desc = desc
                .replace(/magnet:\?xt=urn:btih:[a-zA-Z0-9]{32,40}[\s\S]*?(?=\n|$)/g, ' ')
                .replace(/ed2k:\/\/\|file\|[^|\n]+\|\d+\|[0-9a-fA-F]{32,40}\|\/?/g, ' ')
                .replace(/https?:\/\/\S+/g, ' ')
                .replace(/[ \t]+/g, ' ')
                .replace(/\n{3,}/g, '\n\n')
                .trim()
                .slice(0, 800);
            if (!desc) descEmptyReason = '正文容器已找到但清理后为空';
        } else {
            descEmptyReason = '未找到正文容器(所有选择器+磁力定位均未命中)';
        }

        const imgs = [];
        const seen = new Set();
        const sel = '#postlist img, .pcb img, td.t_f img, .t_f img, .postmessage img';
        let nodes = [];
        try { nodes = [...document.querySelectorAll(sel)]; } catch (e) { nodes = []; }
        if (!nodes.length) {
            // 手机版/模板结构不同: 兜底全量图片 (后续用格式/尺寸/位置过滤)
            try { nodes = [...document.images]; } catch (e) { nodes = []; }
        }
        // 同域 iframe 兜底 (手机版正文可能渲染在 iframe 内)
        try {
            document.querySelectorAll('iframe').forEach(ifr => {
                let doc = null;
                try { doc = ifr.contentDocument; } catch (e) {}
                if (doc) {
                    const extra = doc.querySelectorAll('img');
                    extra.forEach(x => { if (!nodes.includes(x)) nodes.push(x); });
                }
            });
        } catch (e) {}

        nodes.forEach((img) => {
            if (imgs.length >= 30) return; // 候选图上限 (用户手工挑选, 放宽数量)
            // 跳过明确装饰区域(头像/签名/表情/图标/广告等)
            if (img.closest('.avatar, .signatures, .emoji, em, .smiley, .pls, .authi, .qq, .ad, .adv')) return;
            // 真实地址优先: Discuz 附件 file/zoomfile + 懒加载 data-* + 常规 (v1.8.4 手机版)
            const src = resolveUrl(
                img.getAttribute('file') || img.getAttribute('zoomfile') ||
                img.getAttribute('data-file') || img.getAttribute('data-url') ||
                img.getAttribute('data-original') || img.getAttribute('data-src') ||
                img.getAttribute('data-lazy-src') || img.currentSrc || img.src || '');
            if (!src) return;
            // 不抓 base64 占位图
            if (src.startsWith('data:')) return;
            // 只排除矢量/图标格式 (动图 gif/webp/avif 保留, 交给用户选择)
            if (/\.(svg|ico)(\?|#|$)/i.test(src)) return;
            // 小尺寸过滤: 排除表情包/小图标 (像素尺寸; 未加载时用 CSS 渲染尺寸粗过滤)
            const nw = img.naturalWidth || img.width || 0;
            const nh = img.naturalHeight || img.height || 0;
            if (nw > 0 && nw < 200) return;
            if (nh > 0 && nh < 150) return;
            if (nw === 0) {
                const cw = img.clientWidth || 0, ch = img.clientHeight || 0;
                if (cw > 0 && (cw < 100 || ch < 80)) return;
            }
            if (seen.has(src)) return;
            seen.add(src);
            imgs.push({ src: src, poster: false });
        });
        // v1.9.2: 统一清洗标题(去标记/配额/分区/论坛后缀)
        title = cleanThreadTitle(title);
        return { title: title, desc: desc, descEmptyReason: descEmptyReason, images: imgs };
    }

    // v1.8.5: 手机端兼容 - blob 失败降级 arraybuffer, 显式 base64 转换
    // v1.9.0: 按 URL 推断图片 mime, 动图(gif/webp/avif)保留原格式, 不再一律转 jpeg
    function mimeForUrl(url) {
        const m = (url || '').match(/\.(gif|jpe?g|png|webp|bmp|avif)(\?|#|$)/i);
        if (m) {
            const ext = m[1].toLowerCase();
            return (ext === 'jpg' || ext === 'jpeg') ? 'image/jpeg' : 'image/' + ext;
        }
        return 'image/jpeg';
    }
    function dataUrlMime(dataUrl) {
        const m = String(dataUrl || '').match(/^data:([^;,]+)/);
        return m ? m[1] : 'image/jpeg';
    }
    function bufToBase64(buf, mime) {
        let bin = '';
        const CH = 0x8000;
        const u8 = new Uint8Array(buf);
        for (let i = 0; i < u8.byteLength; i += CH) {
            bin += String.fromCharCode.apply(null, u8.subarray(i, Math.min(i + CH, u8.byteLength)));
        }
        return 'data:' + (mime || 'image/jpeg') + ';base64,' + btoa(bin);
    }

    function downloadImgBase64(url) {
        return new Promise((resolve, reject) => {
            const mime = mimeForUrl(url);
            GM_xmlhttpRequest({
                method: 'GET',
                url: url,
                responseType: 'blob',
                headers: { 'Referer': location.origin + '/' },
                timeout: 30000,
                onload: (res) => {
                    try {
                        if (res.status >= 400) return reject(new Error('HTTP ' + res.status));
                        const blob = res.response;
                        // 优先 blob (桌面端 FileReader; readAsDataURL 自带正确 mime)
                        if (blob && typeof blob.size === 'number' && blob.size > 0) {
                            if (blob.size > 10 * 1024 * 1024) return reject(new Error('图片>10MB跳过'));
                            const fr = new FileReader();
                            fr.onload = () => resolve({ data: fr.result, mime: dataUrlMime(fr.result) });
                            fr.onerror = () => reject(new Error('Blob读取失败'));
                            fr.readAsDataURL(blob);
                            return;
                        }
                        // 降级: 手机端可能不支持 blob responseType, 响应是 ArrayBuffer
                        let ab = res.response;
                        if (!ab || typeof ab.byteLength !== 'number' || !ab.byteLength) {
                            // 文本响应(CF 拦截页/防盗链提示/HTML 错误页)
                            if (typeof res.responseText === 'string' && res.responseText) {
                                if (/^\s*</.test(res.responseText.slice(0, 200))) return reject(new Error('非图片响应(拦截页/防盗链)'));
                                return reject(new Error('响应非二进制'));
                            }
                            return reject(new Error('空响应'));
                        }
                        if (ab.byteLength > 10 * 1024 * 1024) return reject(new Error('图片>10MB跳过'));
                        resolve({ data: bufToBase64(ab, mime), mime: mime });
                    } catch (e) { reject(e); }
                },
                onerror: (res) => reject(new Error('下载失败: ' + (res.error || '网络错误'))),
                ontimeout: () => reject(new Error('下载超时'))
            });
        });
    }

    let metaMask = null;
    function openMetaPanel() {
        closeOverlays('meta');            // 关掉批量/手动输入弹层, 避免两个面板叠在一起 (v1.11.0)
        if (metaMask) return;
        const meta = collectMeta();
        metaMask = document.createElement('div');
        metaMask.id = 'sht-mask';
        metaMask.innerHTML =
            '<div id="sht-meta-modal">' +
            '  <div id="sht-modal-title">📤 上传元数据<span id="sht-meta-tid"></span><button id="sht-meta-close" title="关闭">✕</button></div>' +
            '  <div id="sht-modal-sub">提取帖子标题/简介/图片，由<strong>本机浏览器</strong>下载图片后上传服务器，生成 Emby 海报与简介（剧集自动匹配 emby_tv 目录）。图片为<strong>手工选择</strong>，支持动图与排序</div>' +
            '  <div class="sht-meta-label">标题</div><input id="sht-meta-title-input" type="text">' +
            '  <div class="sht-meta-label">简介（前500字自动提取，可编辑）</div><textarea id="sht-meta-desc-input" rows="3"></textarea>' +
            '  <div class="sht-meta-label">图片（点击候选图选择/取消，可多选，最多9张，支持动图）</div>' +
            '  <div id="sht-meta-picker"></div>' +
            '  <div class="sht-meta-label">已选图片（📌设为海报，↑↓调序，✕移除）</div>' +
            '  <div id="sht-meta-chosen"></div>' +
            '  <div id="sht-meta-status"></div>' +
            '  <div class="sht-modal-actions">' +
            '    <button id="sht-meta-cancel">取消</button>' +
            '    <button id="sht-meta-ok">🚀 上传元数据</button>' +
            '  </div>' +
            '</div>';
        document.body.appendChild(metaMask);

        const tid = getThreadId() || '';
        metaMask.querySelector('#sht-meta-tid').textContent = 'thread: ' + (tid || '?');
        const titleInput = metaMask.querySelector('#sht-meta-title-input');
        const descInput = metaMask.querySelector('#sht-meta-desc-input');
        const pickerBox = metaMask.querySelector('#sht-meta-picker');
        const chosenBox = metaMask.querySelector('#sht-meta-chosen');
        const statusEl = metaMask.querySelector('#sht-meta-status');
        const okBtn = metaMask.querySelector('#sht-meta-ok');
        titleInput.value = meta.title;
        descInput.value = meta.desc;
        if (!meta.desc && meta.descEmptyReason) {
            statusEl.textContent = '⚠️ 简介未提取: ' + meta.descEmptyReason + '（可手动填写）';
            statusEl.className = '';
        }

        const MAX_PICK = 9;
        const metaImgs = meta.images.map((im) => ({ src: im.src, poster: false, b64: null }));
        const picked = []; // 已选图片 (按上传顺序, 与 metaImgs 元素同引用)

        // 候选图网格: 点击选中/取消
        const renderPicker = () => {
            pickerBox.innerHTML = '';
            if (!metaImgs.length) {
                pickerBox.innerHTML = '<div class="sht-meta-empty">⚠️ 未找到候选图片，可只上传标题/简介</div>';
                return;
            }
            metaImgs.forEach((im) => {
                const cell = document.createElement('div');
                const on = picked.indexOf(im) >= 0;
                cell.className = 'sht-meta-pick' + (on ? ' sel' : '');
                cell.innerHTML = '<img src="' + im.src + '" loading="lazy"><span class="sht-meta-pick-tick">✓</span>';
                cell.addEventListener('click', () => {
                    const i = picked.indexOf(im);
                    if (i >= 0) {
                        picked.splice(i, 1);
                        im.poster = false;
                        if (picked.length && !picked.some(x => x.poster)) picked[0].poster = true; // 海报被删则第一张顶上
                    } else {
                        if (picked.length >= MAX_PICK) {
                            statusEl.textContent = '⚠️ 最多选择 ' + MAX_PICK + ' 张图片';
                            return;
                        }
                        if (!picked.length) im.poster = true; // 第一张默认海报
                        picked.push(im);
                    }
                    renderPicker();
                    renderChosen();
                });
                pickerBox.appendChild(cell);
            });
        };

        // 已选列表: 📌海报 / ↑↓调序 / ✕移除
        const renderChosen = () => {
            chosenBox.innerHTML = '';
            if (!picked.length) {
                chosenBox.innerHTML = '<div class="sht-meta-empty">尚未选择图片，点上方候选图添加</div>';
                return;
            }
            picked.forEach((im, idx) => {
                const row = document.createElement('div');
                row.className = 'sht-meta-crow' + (im.poster ? ' poster' : '');
                row.innerHTML =
                    '<span class="sht-meta-cidx">' + (idx + 1) + '</span>' +
                    '<img class="sht-meta-cimg" src="' + im.src + '" loading="lazy">' +
                    '<div class="sht-meta-cbtns">' +
                    '  <button class="sht-meta-cbtn" data-act="poster" title="设为海报">' + (im.poster ? '⭐' : '📌') + '</button>' +
                    '  <button class="sht-meta-cbtn" data-act="up" title="上移">↑</button>' +
                    '  <button class="sht-meta-cbtn" data-act="down" title="下移">↓</button>' +
                    '  <button class="sht-meta-cbtn" data-act="del" title="移除">✕</button>' +
                    '</div>';
                row.querySelector('[data-act="poster"]').addEventListener('click', (e) => {
                    e.stopPropagation();
                    picked.forEach(x => x.poster = false);
                    im.poster = true;
                    renderChosen();
                });
                row.querySelector('[data-act="up"]').addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (idx > 0) { picked.splice(idx - 1, 0, picked.splice(idx, 1)[0]); renderChosen(); }
                });
                row.querySelector('[data-act="down"]').addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (idx < picked.length - 1) { picked.splice(idx + 1, 0, picked.splice(idx, 1)[0]); renderChosen(); }
                });
                row.querySelector('[data-act="del"]').addEventListener('click', (e) => {
                    e.stopPropagation();
                    picked.splice(idx, 1);
                    im.poster = false;
                    if (picked.length && !picked.some(x => x.poster)) picked[0].poster = true;
                    renderPicker();
                    renderChosen();
                });
                chosenBox.appendChild(row);
            });
        };
        renderPicker();
        renderChosen();

        const close = () => { if (metaMask) { metaMask.remove(); metaMask = null; } };
        metaMask.querySelector('#sht-meta-close').addEventListener('click', close);
        metaMask.querySelector('#sht-meta-cancel').addEventListener('click', close);
        metaMask.addEventListener('click', (e) => { if (e.target === metaMask) close(); });

        okBtn.addEventListener('click', async () => {
            if (okBtn.disabled) return;
            if (!tid) { statusEl.textContent = '⚠️ 未识别到 thread_id，无法定位媒体目录'; return; }
            okBtn.disabled = true;
            statusEl.textContent = '⏳ 正在下载图片… (' + picked.length + ' 张)';
            const results = await Promise.allSettled(picked.map(im => downloadImgBase64(im.src)));
            const images = [];
            const fails = [];
            results.forEach((r, idx) => {
                if (r.status === 'fulfilled' && r.value && r.value.data) {
                    const mime = r.value.mime || 'image/jpeg';
                    const ext = (mime.split('/')[1] === 'jpeg') ? 'jpg' : (mime.split('/')[1] || 'jpg');
                    images.push({ name: (picked[idx].poster ? 'poster' : 'img' + idx) + '.' + ext, data: r.value.data, poster: picked[idx].poster });
                } else {
                    fails.push('图' + (idx + 1) + ': ' + ((r.reason && r.reason.message) || r.reason || '失败'));
                }
            });
            if (!images.length) {
                statusEl.textContent = '⚠️ 没有图片上传成功: ' + fails.slice(0, 3).join('；') + '；仍可只传标题/简介';
            } else if (fails.length) {
                statusEl.textContent = '⏳ 已下载 ' + images.length + '/' + picked.length + ' 张图（失败: ' + fails.join('；') + '）';
            }
            statusEl.textContent = '⏳ 正在上传到服务器… (' + images.length + ' 张图)';
            const payload = {
                thread_id: tid,
                title: titleInput.value.trim(),
                desc: descInput.value.trim(),
                images: images
            };
            try {
                const r = await api('POST', '/api/metadata', payload);
                if (!r.ok) throw new Error(r.error || '服务器未返回 ok');
                statusEl.textContent = '✅ 已上传: ' + (r.files || []).join(', ') + (r.refreshed ? '，已触发 Emby 刷新' : '');
                statusEl.className = 'sht-done';
                setTimeout(close, 2500);
            } catch (e) {
                statusEl.textContent = '❌ 上传失败: ' + e.message;
                okBtn.disabled = false;
            }
        });

        setTimeout(() => titleInput.focus(), 50);
    }

    // ===== 悬浮导航面板 =====
    let nav = null, navList = null, navCollapsed = false, navResizeBound = false;

    // 落位持久化 (v1.12.0): 拖动后记住 left/top, 双击标题栏复位到左上角
    const NAV_POS_KEY = 'shtNavPos';
    const NAV_HOME = { left: 16, top: 16 };
    function applyNavPos(pos) {
        if (!nav || !pos) return;
        const w = nav.offsetWidth || 280;
        const maxLeft = Math.max(0, window.innerWidth - w);
        const maxTop = Math.max(0, window.innerHeight - 40);
        nav.style.left = Math.min(Math.max(0, Number(pos.left) || 0), maxLeft) + 'px';
        nav.style.top = Math.min(Math.max(0, Number(pos.top) || 0), maxTop) + 'px';
        nav.style.right = 'auto';
        nav.style.bottom = 'auto';
    }
    function restoreNavPos() {
        let pos = null;
        try { pos = JSON.parse(GM_getValue(NAV_POS_KEY, '') || 'null'); } catch (e) { pos = null; }
        applyNavPos(pos);
    }
    function saveNavPos() {
        if (!nav) return;
        const num = (v, fb) => { const n = parseFloat(v); return isFinite(n) ? n : fb; };
        const left = num(nav.style.left, nav.offsetLeft);
        const top = num(nav.style.top, nav.offsetTop);
        try { GM_setValue(NAV_POS_KEY, JSON.stringify({ left: left, top: top })); } catch (e) {}
    }
    function resetNavPos() {
        try { GM_setValue(NAV_POS_KEY, ''); } catch (e) {}
        nav.style.left = NAV_HOME.left + 'px';
        nav.style.top = NAV_HOME.top + 'px';
        nav.style.right = 'auto';
        nav.style.bottom = 'auto';
        toast('面板已复位到左上角');
    }

    function buildNav() {
        if (nav) { nav.remove(); }
        nav = document.createElement('div');
        nav.id = 'sht-nav';
        nav.innerHTML =
            '<div id="sht-nav-head">' +
            '  <div id="sht-nav-headrow">' +
            '    <span id="sht-nav-title">📌 磁力导航</span>' +
            '    <span id="sht-nav-count"></span>' +
            '    <button id="sht-nav-code" title="本页帖子抠出的番号(点击打开番号面板)"></button>' +
            '    <span id="sht-nav-badge" title="批量入库进度(点击查看)"></span>' +
            '    <button id="sht-nav-copyall" title="一键复制本页全部磁链/ed2k（一行一条，保留 &amp;dn 文件名）">📋</button>' +
            '    <button id="sht-nav-fold" title="折叠/展开 (双击标题栏复位到左上角)">—</button>' +
            '  </div>' +
            '  <div id="sht-nav-toolbar">' +
            '    <button id="sht-nav-batch" title="批量入库: 一次提交本页全部(或勾选)磁力/ed2k">⚡ 批量</button>' +
            '    <button id="sht-nav-tasks" title="打开任务监控页">📋 任务</button>' +
            '    <button id="sht-nav-fh" title="番号提取: 从正文抠番号, 排重/跨页累计/导出, 并按番号入库">🔢 番号</button>' +
            '    <button id="sht-nav-meta" title="上传元数据(海报/简介)">📤 元数据</button>' +
            '    <button id="sht-nav-manual" title="手动输入磁力/ed2k 链接入库">✏️ 手动</button>' +
            '  </div>' +
            '</div>' +
            '<div id="sht-nav-body">' +
            '  <div id="sht-nav-list"></div>' +
            '</div>';
        document.body.appendChild(nav);
        navList = nav.querySelector('#sht-nav-list');
        restoreNavPos();

        nav.querySelector('#sht-nav-tasks').addEventListener('click', (e) => {
            e.stopPropagation();
            window.open(API_BASE + '/tasks', '_blank');
        });

        // ⚡ 批量入库 (v1.11.0): 一次提交本页全部/勾选磁力
        nav.querySelector('#sht-nav-batch').addEventListener('click', (e) => {
            e.stopPropagation();
            openBatchPanel();
        });
        nav.querySelector('#sht-nav-badge').addEventListener('click', (e) => {
            e.stopPropagation();
            openBatchPanel();
        });

        nav.querySelector('#sht-nav-meta').addEventListener('click', (e) => {
            e.stopPropagation();
            openMetaPanel();
        });

        // 🔢 番号提取 (v2.0.0): 打开番号面板; 每次打开自动重扫本页一次(本地文本处理, 不发请求)
        nav.querySelector('#sht-nav-fh').addEventListener('click', (e) => {
            e.stopPropagation();
            fhOpenPanel();
        });

        // 标题栏那颗"整帖番号"徽章也能点开番号面板 (v2.0.1)
        nav.querySelector('#sht-nav-code').addEventListener('click', (e) => {
            e.stopPropagation();
            fhOpenPanel();
        });

        nav.querySelector('#sht-nav-manual').addEventListener('click', (e) => {
            e.stopPropagation();
            openManualDialog();
        });

        // 📋 一键复制全部磁链 (v2.0.4): 本页收集到的全部磁力/ed2k, 一行一条
        nav.querySelector('#sht-nav-copyall').addEventListener('click', (e) => {
            e.stopPropagation();
            copyAllLinks();
        });

        nav.querySelector('#sht-nav-fold').addEventListener('click', (e) => {
            e.stopPropagation();
            navCollapsed = !navCollapsed;
            nav.querySelector('#sht-nav-body').style.display = navCollapsed ? 'none' : 'block';
            nav.querySelector('#sht-nav-fold').textContent = navCollapsed ? '+' : '—';
        });

        // v1.12.0: 窗口变小/放大后, 把面板收回可视范围(不改变用户存的位置, 只做边界收敛)
        if (!navResizeBound) {
            navResizeBound = true;
            window.addEventListener('resize', () => {
                if (nav) applyNavPos({ left: parseFloat(nav.style.left) || nav.offsetLeft, top: parseFloat(nav.style.top) || nav.offsetTop });
            });
        }

        // ===== 拖拽移动悬浮窗 (按住标题栏拖动) =====
        const head = nav.querySelector('#sht-nav-head');
        let drag = null;
        head.addEventListener('pointerdown', (e) => {
            if (e.target.closest('button')) return;   // 按钮区域不触发拖拽
            if (e.target.closest('#sht-nav-toolbar')) return;  // 工具条整片不拖拽
            e.preventDefault();
            const r = nav.getBoundingClientRect();
            drag = { sx: e.clientX, sy: e.clientY, ox: r.left, oy: r.top, moved: false };
            nav.style.left = drag.ox + 'px';
            nav.style.top = drag.oy + 'px';
            nav.style.right = 'auto';
            nav.style.bottom = 'auto';
            try { head.setPointerCapture && head.setPointerCapture(e.pointerId); } catch (err) {}
            head.classList.add('dragging');
        });
        head.addEventListener('pointermove', (e) => {
            if (!drag) return;
            const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
            if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true;
            nav.style.left = (drag.ox + dx) + 'px';
            nav.style.top = (drag.oy + dy) + 'px';
            nav.style.right = 'auto';
            nav.style.bottom = 'auto';
        });
        const endDrag = (e) => {
            if (!drag) return;
            const moved = drag.moved;
            drag = null;
            head.classList.remove('dragging');
            try { if (head.releasePointerCapture && e.pointerId) head.releasePointerCapture(e.pointerId); } catch (err) {}
            if (moved) saveNavPos();   // v1.12.0: 记住落位, 刷新后仍在原地
        };
        head.addEventListener('pointerup', endDrag);
        head.addEventListener('pointercancel', endDrag);

        // 双击标题行 → 复位到左上角默认落位
        nav.querySelector('#sht-nav-headrow').addEventListener('dblclick', (e) => {
            e.stopPropagation();
            resetNavPos();
        });

        renderNavList();
    }

    function renderNavList(force) {
        const key = items.map(i => i.norm).join('|');
        if (!force && key === lastNavKey) return;
        lastNavKey = key;

        // v2.0.2: 主导番号(覆盖 ≥60% 链接)放标题栏, 行内只标"别的番号" —— 一帖一个番号时文件名和徽章
        // 不会再互相挤(实测 12 条同番号帖子: 先是文件名变"磁…", 收窄徽章后又变成"IPZ…")。
        const stats = fhCodeStats();
        const dom = stats.dominant;
        const headChip = nav && nav.querySelector('#sht-nav-code');
        if (headChip) {
            headChip.textContent = dom ? fhPretty(dom.raw) : '';
            headChip.title = dom
                ? '本页主导番号: ' + fhPretty(dom.raw) + '（' + dom.n + '/' + stats.total + ' 条链接，点击打开番号面板）'
                : (stats.total ? '本页有 ' + stats.counts.size + ' 个番号, 见每行徽章（点击打开番号面板）'
                               : '本页还没抠出番号（点击打开番号面板）');
        }

        navList.innerHTML = '';
        items.forEach((it, idx) => {
            const row = document.createElement('div');
            row.className = 'sht-nav-item';
            row.dataset.idx = idx;                                 // v1.13.0: 库存徽章按索引回填
            row.innerHTML = '<span class="sht-nav-idx">' + (idx + 1) + '</span><span class="sht-nav-label"></span><span class="sht-nav-fh"></span><span class="sht-nav-inv"></span><span class="sht-nav-st"></span><span class="sht-nav-import" title="入库此链接 (可先选类型)">🚀</span><span class="sht-nav-copy" title="复制完整磁力链接">📋</span><span class="sht-nav-go">↘</span>';
            row.querySelector('.sht-nav-label').textContent = it.label;
            row.title = it.raw || it.norm;
            // v2.0.3: 行内只标"这一帖独有"的番号 —— 覆盖 ≥60% 链接的一律不标
            // (既包括主导番号, 也包括每帖都夹带的模板番号, 比如签名档/推荐块里的 IPX-177)
            const fhCodes = fhLinkMap.get(it.norm) || [];
            const pick = fhCodes.find(c => !stats.suppressed.has(fhNorm(c)));
            if (pick) {
                const fhEl = row.querySelector('.sht-nav-fh');
                fhEl.textContent = fhPretty(pick);
                fhEl.title = '该帖抠出的番号: ' + fhCodes.map(fhPretty).join(' / ') + (dom ? '（本页主导 ' + fhPretty(dom.raw) + ' 已显示在标题栏）' : '');
            }
            // v1.11.0: 批量入库建过任务的行, 在末尾显示 🕒/✅/❌ (点 🚀 可看任务详情, 不再重复提交)
            const t = taskByNorm.get(it.norm);
            if (t) {
                const st = row.querySelector('.sht-nav-st');
                st.textContent = t.status === 'done' ? '✅' : (t.status === 'failed' ? '❌' : '🕒');
                st.title = '批量任务 ' + t.task_id + (t.msg ? ': ' + t.msg : '');
            }
            row.querySelector('.sht-nav-copy').addEventListener('click', (e) => {
                e.stopPropagation();
                copyMagnet(it.raw || it.norm);
            });
            row.querySelector('.sht-nav-import').addEventListener('click', (e) => {
                e.stopPropagation();
                const cur = taskByNorm.get(it.norm);
                if (cur && cur.status === 'done') { toast('这条已入库: ' + cur.task_id, true); return; }
                if (cur && cur.status !== 'failed') { toast('这条已在队列里: ' + cur.task_id + ' (' + stepLabel(cur) + ')', true); return; }
                openKindPanel(it, row.querySelector('.sht-nav-import'), e);
            });
            row.addEventListener('click', () => {
                flashTo(it.el);
            });
            navList.appendChild(row);
        });
        nav.querySelector('#sht-nav-count').textContent = '(' + items.length + ')';
        invRender();          // v1.13.0: 先用缓存里的结果把已有的徽章画上
        invQuery(items.map(i => i.norm));   // 内部按缓存过滤: 已查过的一个请求都不发
    }

    // ===== 库存徽章 (v1.13.0, 2026-09-21): 这条磁链的东西在我 115 里有没有 =====
    // 服务端 POST /api/import/lookup 一次带走整页磁链, 返回三态:
    //   in 在库 / out 不在库 / unknown 未校验 (MCP 掉线·超时 / 限频窗口内 / 链接里没番号)
    // ⚠️ unknown 绝不渲染成"不在库" —— MCP 一掉线全页显示"不在库"会让人重复入库。
    // ⚠️ 只在 renderNavList 里 norm 列表真的变了之后查一次; 监听整个 DOM 变化 = 滚一次几十个请求。
    const INV_ON = true;        // 总开关: 嫌吵/出问题临时置 false 即可 (不用改服务端)
    const INV_TTL_MS = 10 * 60 * 1000;      // in/out 的缓存寿命
    const INV_TTL_UNK_MS = 60 * 1000;       // unknown 只压 1 分钟: MCP 掉线/限频是瞬时的,
                                            // 压 10 分钟会让这一页一直停在"未校验"不自己恢复
    const INV_MAX = 40;         // 与服务端 INV_MAX_LINKS 对齐
    const CTX_LEVELS = 5;       // 页面上下文往上爬几层 DOM (就近在最前, 与服务端"唯一候选"配合)
                                // 色花堂的磁链在 div.blockcode>ol>li 里, 番号在同一帖的 td.t_f 里
                                // —— li→ol→blockcode→t_f 已经是第 4 层, 所以至少要 4, 留 5 更稳
    const CTX_MAX = 200;        // 每层文本截断 (与服务端 _inv_clean_ctxs 的 max_len 对齐)
    const invCache = new Map(); // norm -> { item, ts }
    function invExpired(rec, now) {
        const ttl = (rec.item && rec.item.state === 'unknown') ? INV_TTL_UNK_MS : INV_TTL_MS;
        return (now - rec.ts) > ttl;
    }
    const INV_TXT = { in: '✅在库', out: '❓不在库', unknown: '⚠️未校验' };
    const INV_WHY = {
        no_fanhao: '链接里和页面文本里都没解析出番号, 无从反查',
        mcp_down: '115 MCP 无响应(掉线/超时), 本次未校验',
        ratelimit: '115 处于限频窗口, 本次未校验'
    };

    function invTitle(r) {
        const fh = r.fanhao ? ('番号 ' + r.fanhao) : '番号未解析出';
        if (r.state === 'in') {
            const where = r.checked === 'ledger'
                ? '入库台账: 这条磁链曾入库成功'
                : (r.checked === 'ledger_fanhao'
                    ? '入库台账: 这个番号已入库 (按番号匹配, 可能是另一条磁链推的)'
                    : '115 全盘搜索命中');
            const n = r.count
                ? ('命中 ' + r.count + ' 项' + (r.video ? (', 其中视频 ' + r.video + ' 个') : '') +
                   (r.dir ? ', 含同名目录' : ''))
                : '';
            return '✅ 在库 —— ' + where + '\n' + fh + (n ? '\n' + n : '');
        }
        if (r.state === 'out') {
            // 说清"搜不到"不等于"确定没有": 搜索是模糊匹配, 也可能文件被改名/挪走
            return '❓ 不在库 —— 115 搜索 ' + (r.fanhao || '') + ' 干净返回 0 条\n' + fh +
                   '\n(仅表示当前搜不到, 不等于确定没有)';
        }
        return '⚠️ 未校验 —— ' + (INV_WHY[r.reason] || r.reason || '未知原因') +
               (r.fanhao ? ('\n' + fh) : '') + '\n(点 🚀 仍可正常入库)';
    }

    // 这条在库存结论里已经是"在库"了吗 —— 徽章口径的唯一判断入口 (v1.15.1),
    // 供「仅未在库」和计数行共用。拿不准(没查/未校验)一律算"不在库", 宁可多勾也不要漏勾。
    function invIsIn(norm) {
        const rec = invCache.get(norm);
        return !!(rec && rec.item && rec.item.state === 'in');
    }

    // 画一个徽章到指定元素 (v1.15.0): 面板行与批量弹窗行共用同一个口径 ——
    // 两处各描一遍必然会描出两个说法 (面板说在库、弹窗说未校验), 所以只留这一个入口。
    function invPaint(el, norm, baseCls, now) {
        if (!el) return;
        const rec = invCache.get(norm);
        if (rec && invExpired(rec, now || Date.now())) { invCache.delete(norm); }
        const cur = invCache.get(norm);
        el.className = baseCls;                 // 顺手清掉上一次的三态 class
        if (!cur || !cur.item || !INV_TXT[cur.item.state]) {
            el.textContent = '';
            el.removeAttribute('title');
            return;
        }
        el.textContent = INV_TXT[cur.item.state];
        el.classList.add(cur.item.state === 'in' ? 'inv-in'
                       : (cur.item.state === 'out' ? 'inv-out' : 'inv-unk'));
        el.title = invTitle(cur.item);
    }

    function invRender() {
        const now = Date.now();
        if (navList) {
            navList.querySelectorAll('.sht-nav-item').forEach(row => {
                const it = items[Number(row.dataset.idx)];
                if (it) invPaint(row.querySelector('.sht-nav-inv'), it.norm, 'sht-nav-inv', now);
            });
        }
        // v1.15.0: 批量弹窗里的行也画上同一套徽章 —— 不必关闭弹窗回面板对照
        if (batchMask) {
            batchRows.forEach(r => {
                if (r.rowEl && r.it) {
                    invPaint(r.rowEl.querySelector('.sht-batch-inv'), r.it.norm, 'sht-batch-inv', now);
                }
            });
            // v1.15.1: 计数行里的"✅在库 N"跟着一起更新 (结果是一批批回来的)
            if (batchCountPaint) batchCountPaint();
        }
    }

    // 只查缓存里没有的; > 40 条按片串行发 (服务端自己还有并发/分片/限频护栏)
    // ===== 页面上下文 (v1.14.0, B 方案): 裸磁链没有 &dn=, 服务端抠不出番号 =====
    // 从这条磁链所在的 DOM 位置往外爬, 就近 → 逐层放宽, 交给服务端"只认唯一候选"。
    // 为什么必须剔掉自己: 磁链原文里的 btih hex 会被番号正则当成噪声, 混进候选就选不出唯一解。
    function contextFor(it) {
        const out = [];
        const el = (it && it.el) || null;
        if (!el || (el.isConnected === false)) return out;
        const self = String((it && it.raw) || '').replace(/\s+/g, ' ').trim();
        let node = el;
        for (let i = 0; i < CTX_LEVELS && node && node !== document.body; i++, node = node.parentElement) {
            let t = (node.innerText || node.textContent || '').replace(/\s+/g, ' ').trim();
            if (self) t = t.split(self).join(' ');
            t = t.replace(/\s+/g, ' ').trim();
            if (t) out.push(t.slice(0, CTX_MAX));
        }
        // 页面级标题: 只在"本页只有这一条链接"时才敢带上 (12 条磁力共用一个标题必然串味,
        // 服务端会按"同一段文本供出 ≥2 条磁链"把它整个作废)
        if (items.length === 1) {
            const sub = document.querySelector('#thread_subject') || document.querySelector('h1.ts');
            const t2 = String((sub && (sub.innerText || sub.textContent)) || document.title || '')
                .replace(/\s+/g, ' ').trim();
            if (t2) out.push(t2.slice(0, CTX_MAX));
        }
        return out;
    }

    function invQuery(norms) {
        if (!INV_ON || !norms || !norms.length) return Promise.resolve();        const byNorm = new Map(items.map(i => [i.norm, i]));
        // 顺手把过期项摘掉 (invRender 也做, 但那条路径不保证先跑), unknown 1 分钟就过期,
        // 所以 MCP 掉线/限频之后重渲染一次就能自己恢复, 不会永远停在"未校验"
        const want = norms.filter(n => {
            const rec = invCache.get(n);
            if (rec && invExpired(rec, Date.now())) invCache.delete(n);
            return !invCache.has(n);
        });
        if (!want.length) return Promise.resolve();
        const run = (list) => {
            if (!list.length) return Promise.resolve();
            const chunk = list.slice(0, INV_MAX), rest = list.slice(INV_MAX);
            // 送 raw 而不是 norm: norm 丢掉了 &dn= 文件名, 服务端少了"从文件名抠番号"这条回退
            const links = chunk.map(n => ((byNorm.get(n) || {}).raw || n));
            const ctxs = chunk.map(n => contextFor(byNorm.get(n) || {}));
            // v1.14.0: 查库存和入库用同一份帖子上下文 —— 裸磁链的番号只能从页面文本抠。
            // single 必须显式传: 41 条以上的帖子分片后第二片只剩 1 条, 服务端按长度猜
            // 就会把整页标题套到它头上。
            return api('POST', '/api/import/lookup', {
                links: links,
                title: document.title,
                thread_id: getThreadId() || undefined,
                thread_url: location.href,
                contexts: ctxs,
                single: items.length === 1
            })
                .then(res => {
                    const arr = (res && res.items) || [];
                    // unknown 也缓存, 但只有 1 分钟寿命 (见 INV_TTL_UNK_MS): 不缓存的话
                    // 徽章永远画不出来 (invRender 只从缓存取数), 缓存太久又不会自愈。
                    chunk.forEach((n, i) => {
                        if (arr[i]) invCache.set(n, { item: arr[i], ts: Date.now() });
                    });
                    invRender();
                    // 每轮都打一行: 番号来源分账 (magnet=链接自带 / ctx=页面上下文 / title=页面标题 /
                    // ledger=台账 hash / ''=没抠出来)。核对"抠出来的是不是真番号"就看这里。
                    const bySrc = {};
                    arr.forEach(i => {
                        const s = (i && i.src) || '(无)';
                        (bySrc[s] = bySrc[s] || []).push((i && i.fanhao) || '-');
                    });
                    console.log('[sht] 库存反查: %d 条 | 115 请求 %d 次 | %dms | %o | 番号来源 %o',
                                arr.length, (res && res.req_115) || 0, (res && res.elapsed_ms) || 0,
                                (res && res.counts) || {}, bySrc);
                    // v1.14.1 诊断: 只要有人是靠"页面文本"判出来的(或一个都没抠出来), 就把送出去的
                    // 页面文本原样打出来 (由近到远的 DOM 层), 用来核对"抠出来的到底是不是真番号",
                    // 以及"是真没有番号, 还是我们爬错了层"。平时这行不出现。
                    if (ctxs && arr.length && (arr.some(i => (i && i.src) === 'ctx' || (i && i.src) === 'title') ||
                                 arr.every(i => !(i && i.fanhao)))) {
                        const probe = [];
                        for (let i = 0; i < Math.min(3, arr.length); i++) {
                            probe.push({ 番号: (arr[i] && arr[i].fanhao) || '-',
                                         来源: (arr[i] && arr[i].src) || '(无)',
                                         页面文本: (ctxs[i] || []) });
                        }
                        console.log('[sht] 诊断 · 送给服务端的页面文本 (由近到远): %o', probe);
                    }
                    return run(rest);
                })
                .catch(e => {
                    // 本地服务不通 / 报错 → 本次不画徽章。徽章是增强项, 不画 = 不暗示"不在库"。
                    console.warn('[sht] 库存反查失败, 本次不显示徽章:', (e && e.message) || e);
                });
        };
        return run(want);
    }

    // 某条入库成功后: 丢掉该条的缓存并只重查这一条 (徽章从 ❓/⚠️ 翻成 ✅)
    function invRefetchNorm(norm) {
        if (!INV_ON || !norm) return;
        invCache.delete(norm);
        invQuery([norm]);
    }

    // ===== 复制完整磁力(含 &dn 后缀, 无杂质) =====
    function copyMagnet(text) {
        if (!text) return;
        const clean = String(text).replace(/\s*🎬?\s*入库/g, '').trim();
        const done = () => toast('✅ 已复制磁力链接');
        const fallback = (txt) => {
            const ta = document.createElement('textarea');
            ta.value = txt;
            ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            let ok = false;
            try { ok = document.execCommand('copy'); } catch (e) {}
            document.body.removeChild(ta);
            if (ok) done(); else toast('复制失败, 请手动复制', true);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(clean).then(done, () => fallback(clean));
        } else {
            fallback(clean);
        }
    }

    // ===== 📋 一键复制全部磁链 (v2.0.4) =====
    // 与逐条复制同一口径: 保留原始完整链接(含 &dn= 文件名), 一行一条, 顺序就是导航列表顺序
    function allLinksText() {
        return (items || [])
            .map(it => String((it && (it.raw || it.norm)) || '').replace(/\s*🎬?\s*入库/g, '').trim())
            .filter(Boolean)
            .join('\n');
    }
    function copyAllLinks() {
        const text = allLinksText();
        if (!text) { toast('本页没收集到磁力/ed2k', true); return; }
        const n = text.split('\n').length;
        fhCopyText(text, '已复制 ' + n + ' 条磁力/ed2k 链接');
    }

    /* ==================================================================
     * ===== 🔢 番号提取 (v2.0.0 融合自 "Discuz 番号提取 v1.2.0") =====
     * 原脚本能力(抠番号 / 归一化排重 / 跨楼层跨分页累计 / 复制 / CSV / 页面高亮 / 规则设置)全部保留,
     * 但不再单开一个悬浮球, 而是接进本脚本的磁力流水线:
     *   ① 磁力导航列表里每条链接旁显示同一帖抠出的番号 —— 哪条资源是什么番号, 一眼可见
     *   ② 番号面板每行可一键把该帖的磁力/ed2k 提交入库(类型 + 刮削分类照旧)
     *   ③ 导出 CSV 直接是「番号 ↔ 磁力/ed2k」配对表, 可用于回填/核对
     * 数据存在 GM 里(按 thread 分键), 翻页重扫是幂等的(同一页整页覆盖, 不会重复累加)。
     * ================================================================== */

    // ---------- 规则与配置 ----------
    const FH_CFG_KEY = 'shtFhCfg';
    const FH_DEFAULT_CFG = {
        useSpace: false,     // "HT 500" 这种空格写法
        useLoose: false,     // "ABC1234" 这种无分隔连写
        useSerial: false,    // 纯数字长串(10 位以上, 多半是资源 ID/时间戳)
        crossPage: false,    // 面板是否汇总其它分页扫过的记录(默认只看当前页)
        ignoreZero: false,   // ABC-0123 与 ABC-123 视为同一条
        sortByCount: false,  // 面板排序: 默认按帖子出现顺序(第一个→最后一个); true 则次数多的在前
        minLen: 3,
        custom: '',
        highlight: false
    };
    function fhJson(raw, dft) {
        try { const v = JSON.parse(raw || ''); return (v && typeof v === 'object') ? v : dft; } catch (e) { return dft; }
    }
    let fhCfg = Object.assign({}, FH_DEFAULT_CFG, fhJson(GM_getValue(FH_CFG_KEY, ''), {}));
    function fhSaveCfg() { try { GM_setValue(FH_CFG_KEY, JSON.stringify(fhCfg)); } catch (e) {} }

    const FH_RULE_RE = {
        // FC2 系番号带数字前缀(FC2-PPV-1234567), 通用"字母-数字"规则认不出来(会被截成 PPV-1234567),
        // 所以单独排在第一条先吃掉整串, 免得归一化后对不上库里的番号
        fc2:    /(?<![A-Za-z0-9])(?:FC2[-_－＿]?PPV|FC2)[-_－＿][0-9]{5,8}(?![0-9])/gi,
        multi:  /(?<![A-Za-z0-9])[A-Za-z]{1,8}[-_－＿][0-9]{2,6}[-_－＿][0-9]{1,6}(?![0-9])/g,
        hyphen: /(?<![A-Za-z0-9])[A-Za-z]{1,8}[-_－＿][0-9]{2,8}(?![0-9])/g,
        space:  /(?<![A-Za-z0-9])[A-Za-z]{2,6}\s{1,2}[0-9]{2,6}(?![0-9])/g,
        serial: /(?<![0-9])[0-9]{10,20}(?![0-9])/g,
        loose:  /(?<![A-Za-z0-9])[A-Za-z]{2,5}[0-9]{3,5}(?![0-9])/g
    };
    const FH_RULE_ORDER = ['fc2', 'multi', 'hyphen', 'space', 'serial', 'loose'];

    function fhRules() {
        const out = [];
        if (fhCfg.custom) { try { out.push(['custom', new RegExp(fhCfg.custom, 'g')]); } catch (e) {} }
        for (const name of FH_RULE_ORDER) {
            if (name === 'space' && !fhCfg.useSpace) continue;
            if (name === 'loose' && !fhCfg.useLoose) continue;
            if (name === 'serial' && !fhCfg.useSerial) continue;
            const base = FH_RULE_RE[name];
            out.push([name, new RegExp(base.source, 'g' + (base.ignoreCase ? 'i' : ''))]);
        }
        return out;
    }

    // 全角字母/数字 → 半角(1:1 换字符, 位置不变, 所以能直接拿 index 做高亮)
    function fhHalf(s) {
        return String(s == null ? '' : s).replace(/[Ａ-Ｚａ-ｚ０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
    }
    // 排重键: 半角化 → 去掉横线/下划线/空格/点 → 大写
    function fhNorm(raw) {
        let s = fhHalf(raw).replace(/[-‐‑‒–—―－_＿\s.·]+/g, '').toUpperCase();
        if (fhCfg.ignoreZero) s = s.replace(/^0+([0-9])/, '$1').replace(/([A-Z])0+([0-9])/g, '$1$2');
        return s;
    }

    // 抠番号前先把磁力/ed2k 原文抹成等长空白: 40 位 btih 之类的噪声不会被当番号, 且文本长度/位置不变
    const FH_RE_MAGNET = /magnet:\?xt=urn:btih:[A-Za-z0-9]{32,40}[^\s"'<>]*/g;
    const FH_RE_ED2K = /ed2k:\/\/\|file\|[^|\n]+\|[0-9]+\|[0-9a-fA-F]{32,40}\|\/?/g;
    function fhBlankLinks(t) {
        const sp = (m) => new Array(m.length + 1).join(' ');
        return String(t).replace(FH_RE_MAGNET, sp).replace(FH_RE_ED2K, sp);
    }

    // 按优先级提取, 已命中区间屏蔽: DM-2024-001 不会再被拆出一个 DM-2024
    function fhExtractSpans(text) {
        const src = fhHalf(text);
        if (!src) return [];
        const t = fhBlankLinks(src);
        const spans = [], out = [];
        for (const [name, re] of fhRules()) {
            re.lastIndex = 0;
            let m;
            while ((m = re.exec(t)) !== null) {
                if (!m[0]) { re.lastIndex++; continue; }
                const s = m.index, e = s + m[0].length;
                let dup = false;
                for (let i = 0; i < spans.length; i++) {
                    if (s < spans[i][1] && e > spans[i][0]) { dup = true; break; }
                }
                if (dup) continue;
                spans.push([s, e]);
                out.push({ start: s, end: e, raw: m[0].trim(), rule: name });
            }
        }
        return out;
    }
    function fhExtract(text) { return fhExtractSpans(text).map(h => [h.raw, h.rule]); }

    // ---------- 帖子结构与正文 ----------
    const FH_DROP = '.quote, blockquote, .blockquote, .attach, .signature, .postsign, .postfoot,' +
                    '.postactions, .pstatus, .ratelog, .comment, .tip, .hiddencontent, .sign, .postadd,' +
                    '.ad, .adv, .ad_content, .ads, .recommend, .related, .relate, .cm, .attachlist,' +
                    '.showhide, .modact, .notice, .announce,' +
                    'script, style, iframe, textarea';

    function fhPostNodes(doc) {
        const sels = ['div[id^="post_"]', 'table[id^="pid"]', 'td.t_f', '.t_f',
                      '[id^="postmessage_"]', '.plc', '.postmessage', '.message'];
        for (const sel of sels) {
            let list = [];
            try { list = Array.from(doc.querySelectorAll(sel)); } catch (e) { continue; }
            list = list.filter(el => !inUi(el));
            if (!list.length) continue;
            // 同一批里被别的节点包住的不要(内层重复计数)
            list = list.filter(el => !list.some(o => o !== el && o.contains(el)));
            if (list.length) return list;
        }
        return [];
    }

    function fhFloorOf(node, idx, pageNo, perPage) {
        const head = node.querySelector('.authi, .pi, .posthead, .postinfo, .pls') || node;
        const ht = (head.textContent || '').slice(0, 400);
        let m = ht.match(/第\s*([0-9]{1,5})\s*[楼樓]/) || ht.match(/([0-9]{1,5})\s*[楼樓]/);
        if (m) return +m[1];
        const numEl = node.querySelector('[id^="postnum"], .postnum');
        if (numEl) {
            const mm = (numEl.textContent || '').match(/([0-9]{1,5})/);
            if (mm) return +mm[1];
        }
        m = ht.match(/#\s*([0-9]{1,5})/);
        if (m) return +m[1];
        return (pageNo - 1) * perPage + idx + 1;
    }

    function fhAuthorOf(node) {
        const a = node.querySelector('a.xw1, .authi a, .username, .postauthor');
        return a ? (a.textContent || '').trim().slice(0, 20) : '';
    }

    function fhBodyOf(node) {
        const msg = (node.matches && node.matches('[id^="postmessage_"], .t_f, .postmessage, .message'))
            ? node
            : (node.querySelector('[id^="postmessage_"]')
               || node.querySelector('.t_f, .postmessage, .message')
               || node);
        let clone;
        try { clone = msg.cloneNode(true); } catch (e) { clone = msg; }
        try { clone.querySelectorAll(FH_DROP).forEach(el => el.remove()); } catch (e) {}
        let text = clone.textContent || '';
        // BBCode 引用块 / 图片附件 / 隐藏内容整段丢掉, 残留标签只去壳留字
        text = text.replace(/\[quote(?:=[^\]]*)?\][\s\S]*?\[\/quote\]/gi, ' ');
        text = text.replace(/\[(img|attach|hide|flash|video|media|sound)[^\]]*\][\s\S]*?\[\/\1\]/gi, ' ');
        text = text.replace(/\[[\/]?[a-z]{1,12}(?:=[^\]]*)?\]/gi, ' ');
        text = text.replace(/[\u200b\u00a0]/g, ' ');
        return text.replace(/[ \t]{2,}/g, ' ').replace(/\n{2,}/g, '\n');
    }

    // 一个帖子里的磁力/ed2k(用于「按番号入库」和 CSV 配对)
    function fhLinksIn(node) {
        const out = [], seen = new Set();
        const push = (raw) => {
            const n = normLink(raw);
            if (!n || seen.has(n)) return;
            seen.add(n);
            out.push(String(raw).trim());
        };
        try {
            node.querySelectorAll('a[href]').forEach(a => { if (!inUi(a)) push(a.getAttribute('href') || ''); });
        } catch (e) {}
        const t = node.textContent || '';
        if (t && t.length < 3000000) {
            const re = new RegExp(FH_RE_MAGNET.source + '|' + FH_RE_ED2K.source, 'g');
            let m;
            while ((m = re.exec(t)) !== null) push(m[0]);
        }
        return out.slice(0, 12);
    }

    function fhPageNo() {
        const m = location.pathname.match(/thread-[0-9]+-([0-9]+)-/);
        if (m) return +m[1];
        let p = 0;
        try { p = parseInt(new URL(location.href).searchParams.get('page') || '', 10) || 0; } catch (e) {}
        return p || 1;
    }

    function fhScanPage() {
        const pageNo = fhPageNo();
        const posts = [];
        const collect = (list) => {
            const perPage = list.length || 20;
            list.forEach((node, i) => {
                const text = fhBodyOf(node);
                if (!text) return;
                posts.push({
                    floor: fhFloorOf(node, i, pageNo, perPage),
                    author: fhAuthorOf(node),
                    hits: fhExtract(text),
                    links: fhLinksIn(node),
                    node: node
                });
            });
        };
        const nodes = fhPostNodes(document);
        if (nodes.length) {
            collect(nodes);
        } else {
            // 手机版/特殊模板: 正文可能渲染在同源 iframe 里
            document.querySelectorAll('iframe').forEach(ifr => {
                try {
                    const doc = ifr.contentDocument;
                    if (!doc || !doc.body) return;
                    collect(fhPostNodes(doc));
                } catch (e) {}
            });
        }
        return { posts: posts, pageNo: pageNo };
    }

    // ---------- 主题级存储 ----------
    const fhStore = { data: null };
    function fhStoreKey() { return 'shtFh_' + (getThreadId() || 'nothread'); }
    function fhLoad() {
        if (fhStore.data) return fhStore.data;
        const raw = GM_getValue(fhStoreKey(), '');
        let d = null;
        try { d = raw ? JSON.parse(raw) : null; } catch (e) { d = null; }
        if (!d || typeof d !== 'object' || !d.pages || typeof d.pages !== 'object') d = { pages: {}, order: {}, updated: 0 };
        if (!d.order || typeof d.order !== 'object') d.order = {};   // v2.0.5: 旧数据补上顺序表
        fhStore.data = d;
        return d;
    }
    function fhSave() {
        try { GM_setValue(fhStoreKey(), JSON.stringify(fhStore.data)); } catch (e) { toast('番号记录保存失败(GM 存储写不进去)', true); }
    }

    // 按页写入: 同一分页重复扫描整页覆盖(幂等), 不会重复累加
    // v2.0.5: 同时记下本页番号的"首次出现顺序", 面板按帖子顺序(第一个→最后一个)展示, 不再按次数打乱
    function fhMerge(pageNo, posts) {
        const store = fhLoad();
        if (!store.order || typeof store.order !== 'object') store.order = {};
        const bucket = {};
        const order = [];
        for (const p of posts) {
            // 同一帖里抠出多个番号 = 合集帖: 那几条链接未必都属于其中某一个, 打标记在面板里提醒
            const postCodes = [];
            for (const h of p.hits) {
                const k0 = fhNorm(h[0]);
                if (k0 && postCodes.indexOf(k0) < 0) postCodes.push(k0);
            }
            const multi = postCodes.length > 1;
            for (const [raw, rule] of p.hits) {
                const key = fhNorm(raw);
                if (!key || key.length < fhCfg.minLen) continue;
                let rec = bucket[key];
                if (!rec) {
                    rec = bucket[key] = { k: key, count: 0, variants: {}, rule: rule, floors: [] };
                    order.push(key);          // 首次出现就记序, 后续重复不改
                }
                rec.count++;
                rec.variants[raw] = (rec.variants[raw] || 0) + 1;
                let fl = rec.floors.find(f => f.f === p.floor);
                if (!fl) { fl = { f: p.floor, links: [], multi: multi }; rec.floors.push(fl); }
                else if (multi) fl.multi = true;
                p.links.forEach(raw2 => {
                    if (fl.links.length >= 10) return;
                    const n2 = normLink(raw2);
                    if (n2 && !fl.links.some(x => normLink(x) === n2)) fl.links.push(raw2);
                });
            }
        }
        store.pages[String(pageNo)] = bucket;
        store.order[String(pageNo)] = order;
        store.updated = Date.now();
        fhSave();
        return { bucket: bucket, unique: Object.keys(bucket).length };
    }

    // 文档顺序索引: 当前页只看本页顺序; 跨页累计按页码升序拼接(第 1 页的番号排在前面)
    function fhOrderIndex() {
        const store = fhLoad();
        const order = store.order || {};
        const map = new Map();
        let n = 0;
        const pages = fhCfg.crossPage
            ? Object.keys(order).map(Number).filter(x => !isNaN(x)).sort((a, b) => a - b)
            : [fhPageNo()];
        pages.forEach(pg => {
            const list = order[String(pg)] || [];
            list.forEach(k => { if (!map.has(k)) map.set(k, n++); });
        });
        return map;
    }

    function fhAggregate(store) {
        store = store || fhLoad();
        const out = {};
        for (const pg of Object.keys(store.pages)) {
            const bucket = store.pages[pg] || {};
            for (const key of Object.keys(bucket)) {
                const rec = bucket[key];
                let t = out[key];
                if (!t) t = out[key] = { k: key, count: 0, variants: {}, rule: rec.rule, locs: [], pages: [], links: [], amb: false, _lf: [] };
                t.count += rec.count;
                const vs = rec.variants || {};
                for (const v of Object.keys(vs)) t.variants[v] = (t.variants[v] || 0) + vs[v];
                (rec.floors || []).forEach(fl => {
                    const loc = 'p' + pg + '#' + fl.f;
                    if (t.locs.length < 40 && t.locs.indexOf(loc) < 0) t.locs.push(loc);
                    if ((fl.links || []).length) t._lf.push(!!fl.multi);   // 带链接的楼层: 是不是合集帖
                    (fl.links || []).forEach(raw => {
                        if (t.links.length >= 30) return;
                        const n = normLink(raw);
                        if (n && !t.links.some(x => normLink(x) === n)) t.links.push(raw);
                    });
                });
                if (t.pages.indexOf(+pg) < 0) t.pages.push(+pg);
            }
        }
        // 合集标记只认"链接全部来自多番号帖": 只要还有干净的单番号帖供链接, 就不打扰用户
        Object.keys(out).forEach(k => {
            const t = out[k];
            t.amb = t._lf.length > 0 && t._lf.every(Boolean);
            delete t._lf;
        });
        return out;
    }

    // 面板展示口径: 默认只看当前页; 勾「跨页累计」才汇总所有扫过的分页
    // v2.0.5: 默认按帖子出现顺序(第一个→最后一个); 想要"次数多的在前"就在 ⚙ 里勾"按出现次数排序"
    function fhSortRecords(rows) {
        if (fhCfg.sortByCount) {
            return rows.sort((a, b) => b.count - a.count || String(a.k).localeCompare(String(b.k)));
        }
        const ord = fhOrderIndex();
        const rank = (r) => (ord.has(r.k) ? ord.get(r.k) : 1e9);
        return rows.sort((a, b) => (rank(a) - rank(b)) || String(a.k).localeCompare(String(b.k)));
    }

    function fhScoped() {
        if (fhCfg.crossPage) {
            return fhSortRecords(Object.values(fhAggregate()));
        }
        const pg = fhPageNo();
        const bucket = fhLoad().pages[String(pg)] || {};
        return fhSortRecords(Object.keys(bucket).map(key => {
            const rec = bucket[key];
            const links = [];
            (rec.floors || []).forEach(fl => {
                (fl.links || []).forEach(raw => {
                    const n = normLink(raw);
                    if (links.length < 30 && n && !links.some(x => normLink(x) === n)) links.push(raw);
                });
            });
            return {
                k: key, count: rec.count, variants: Object.assign({}, rec.variants),
                rule: rec.rule, links: links,
                // 合集标记: 带链接的楼层全是多番号帖才标(干净的单番号帖供链接就不标)
                amb: (() => {
                    const lf = (rec.floors || []).filter(fl => (fl.links || []).length > 0);
                    return lf.length > 0 && lf.every(fl => !!fl.multi);
                })(),
                locs: (rec.floors || []).map(fl => 'p' + pg + '#' + fl.f),
                pages: [pg]
            };
        }));
    }

    // 展示用写法: 全角连字符/下划线拉回半角, 别让面板里出现 "ABP－123" 这种
    function fhPretty(s) {
        return String(s == null ? '' : s).replace(/[－]/g, '-').replace(/[＿]/g, '_').trim();
    }

    // 展示写法: 有连字符的优先, 其次短的
    function fhDisplay(rec) {
        let best = null;
        for (const raw of Object.keys(rec.variants || {})) {
            if (!best) { best = raw; continue; }
            const ch = raw.indexOf('-') >= 0, bh = best.indexOf('-') >= 0;
            if (ch && !bh) { best = raw; continue; }
            if (ch === bh && raw.length < best.length) best = raw;
        }
        return fhPretty(best || rec.k);
    }

    // 磁力行徽章: normLink(磁力/ed2k) -> 该帖抠出的番号
    let fhLinkMap = new Map();
    let fhLastPosts = null;

    // 本页番号统计: 每个番号覆盖多少条链接; 覆盖 ≥60% 的那个算"主导番号"——
    // 主导番号放标题栏徽章, 行内不再重复(重复会把文件名和徽章一起挤成"磁…"/"IPZ…")
    function fhCodeStats() {
        const counts = new Map();   // 标准键 -> { raw, n }
        let total = 0;
        (items || []).forEach(it => {
            const arr = fhLinkMap.get(it.norm);
            if (!arr || !arr.length) return;
            total++;
            arr.forEach(c => {
                const k = fhNorm(c);
                if (!k) return;
                const cur = counts.get(k) || { raw: c, n: 0 };
                // 同一番号的多种写法: 留带连字符的、更短的那个当显示值
                const ch = c.indexOf('-') >= 0, bh = cur.raw.indexOf('-') >= 0;
                if ((ch && !bh) || (ch === bh && c.length < cur.raw.length)) cur.raw = c;
                cur.n++;
                counts.set(k, cur);
            });
        });
        let dominant = null;
        const suppressed = new Set();   // 覆盖 ≥60% 链接的番号: 页级模板/主导番号, 都不该出现在行内徽章里
        counts.forEach((v, k) => {
            if (!total) return;
            if (v.n >= total * 0.6) {
                suppressed.add(k);
                if (!dominant || v.n > dominant.n) dominant = { key: k, raw: v.raw, n: v.n };
            }
        });
        return { counts: counts, total: total, dominant: dominant, suppressed: suppressed };
    }

    function fhRebuildLinkMap(posts) {
        const m = new Map();
        for (const p of posts || []) {
            // 同一番号在一帖里可能有多种写法(SSIS-123 / SSIS_123): 按标准键归并, 只留最好看的那个当显示值
            const codes = [];
            for (const h of p.hits) {
                const raw = String(h[0] || '').trim();
                if (!raw) continue;
                const key = fhNorm(raw);
                if (!key) continue;
                const cur = codes.find(c => c.key === key);
                if (!cur) { codes.push({ key: key, raw: raw }); continue; }
                const ch = raw.indexOf('-') >= 0, bh = cur.raw.indexOf('-') >= 0;
                if ((ch && !bh) || (ch === bh && raw.length < cur.raw.length)) cur.raw = raw;
            }
            if (!codes.length) continue;
            for (const l of p.links) {
                const n = normLink(l);
                if (!n) continue;
                const arr = m.get(n) || [];
                codes.forEach(c => {
                    if (arr.length < 3 && arr.every(x => fhNorm(x) !== c.key)) arr.push(c.raw);
                });
                m.set(n, arr);
            }
        }
        fhLinkMap = m;
    }

    // ---------- 复制 / 状态 ----------
    function fhCopyText(text, okMsg) {
        const done = () => toast(okMsg || '已复制');
        const fallback = () => {
            const ta = document.createElement('textarea');
            ta.value = String(text);
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            let ok = false;
            try { ok = document.execCommand('copy'); } catch (e) {}
            document.body.removeChild(ta);
            if (ok) done(); else toast('复制失败, 请手动选中列表', true);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(String(text)).then(done, fallback);
        } else {
            fallback();
        }
    }

    // ---------- 页面高亮 ----------
    function fhClearMarks() {
        let n = 0;
        document.querySelectorAll('mark.sht-fh-mark').forEach(m => {
            const p = m.parentNode;
            if (!p) return;
            p.replaceChild(document.createTextNode(m.textContent || ''), m);
            try { p.normalize(); } catch (e) {}
            n++;
        });
        return n;
    }
    function fhMarkNode(textNode) {
        const text = textNode.nodeValue || '';
        if (!text || !/[A-Za-z]/.test(text)) return 0;
        const spans = fhExtractSpans(text);
        if (!spans.length) return 0;
        spans.sort((a, b) => a.start - b.start);
        const frag = document.createDocumentFragment();
        let pos = 0, n = 0;
        for (const sp of spans) {
            if (sp.start < pos) continue;
            if (sp.start > pos) frag.appendChild(document.createTextNode(text.slice(pos, sp.start)));
            const mk = document.createElement('mark');
            mk.className = 'sht-fh-mark';
            mk.textContent = text.slice(sp.start, sp.end);
            frag.appendChild(mk);
            pos = sp.end;
            n++;
        }
        if (!n) return 0;
        if (pos < text.length) frag.appendChild(document.createTextNode(text.slice(pos)));
        textNode.parentNode.replaceChild(frag, textNode);
        return n;
    }
    function fhHighlight(on) {
        fhCfg.highlight = !!on;
        fhSaveCfg();
        if (!on) { fhStatus('已取消页面高亮(' + fhClearMarks() + ' 处)'); return; }
        const nodes = fhPostNodes(document);
        if (!nodes.length) { fhStatus('当前页没找到帖子容器, 无法高亮'); return; }
        let n = 0;
        nodes.forEach(node => {
            const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, {
                acceptNode(t) {
                    const v = t.nodeValue || '';
                    if (!v.trim()) return NodeFilter.FILTER_REJECT;
                    const p = t.parentNode;
                    // 和抠番号同一套排除规则: 引用/签名/附件/已高亮区域都不标(否则会标出列表里没有的番号)
                    if (p && p.closest && p.closest(FH_DROP + ', .sht-fh-mark')) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    if (inUi(p)) return NodeFilter.FILTER_REJECT;
                    return NodeFilter.FILTER_ACCEPT;
                }
            });
            const targets = [];
            let t;
            while ((t = walker.nextNode())) targets.push(t);
            targets.forEach(tn => { n += fhMarkNode(tn); });
        });
        fhStatus('已高亮 ' + n + ' 处番号');
    }

    // ---------- 面板 ----------
    let fhMask = null, fhListEl = null, fhStatusEl = null, fhCountEl = null;
    let fhFilter = '';

    function fhStatus(msg, ok) {
        if (!fhStatusEl) return;
        fhStatusEl.textContent = msg || '';
        fhStatusEl.className = ok ? 'ok' : '';
    }

    function fhScanAndRender(silent) {
        const res = fhScanPage();
        fhLastPosts = res.posts;
        fhRebuildLinkMap(res.posts);
        const merged = fhMerge(res.pageNo, res.posts);
        const hits = res.posts.reduce((n, p) => n + p.hits.length, 0);
        fhRender();
        if (nav) renderNavList(true);   // 让导航行上的番号徽章跟着刷新
        const msg = '本页 ' + res.posts.length + ' 帖 · 命中 ' + hits + ' 处 · 去重后 ' + merged.unique + ' 个番号';
        if (!silent) fhStatus(msg, true);
        return merged;
    }

    function fhCopyAll() {
        const recs = fhScoped();
        if (!recs.length) { fhStatus('还没有番号, 先点「🔄 扫描本页」'); return; }
        fhCopyText(recs.map(r => fhDisplay(r)).join('\n'), '已复制 ' + recs.length + ' 个番号');
    }

    function fhFmtLoc(loc) {
        const m = String(loc).match(/^p([0-9]+)#([0-9]+)$/);
        return m ? (m[1] + '页' + m[2] + '楼') : String(loc);
    }

    function fhExportCsv() {
        const recs = fhScoped();
        if (!recs.length) { fhStatus('没有可导出的番号'); return; }
        const head = ['序号', '番号', '标准键', '出现次数', '写法数', '变体写法', '位置', '磁力/ed2k链接'];
        const rows = recs.map((r, i) => [
            i + 1, fhDisplay(r), r.k, r.count,
            Object.keys(r.variants || {}).length,
            Object.keys(r.variants || {}).join(' | '),
            r.locs.map(fhFmtLoc).join(' '),
            (r.links || []).join(' ')
        ]);
        const esc = v => '"' + String(v).replace(/"/g, '""') + '"';
        const csv = '\ufeff' + [head].concat(rows).map(r => r.map(esc).join(',')).join('\r\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = '番号清单_' + (getThreadId() || 'thread') + '.csv';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
        fhStatus('已导出 ' + recs.length + ' 个番号(含链接配对)');
    }

    function fhLocate(rec) {
        const pg = fhPageNo();
        const floors = (rec.locs || [])
            .map(l => { const m = String(l).match(/^p([0-9]+)#([0-9]+)$/); return m ? { p: +m[1], f: +m[2] } : null; })
            .filter(Boolean);
        const here = floors.filter(x => x.p === pg).map(x => x.f);
        if (!here.length) {
            const other = floors[0];
            toast('当前页没有这条番号' + (other ? '(在 ' + other.p + ' 页 ' + other.f + ' 楼)' : ''), true);
            return;
        }
        const post = (fhLastPosts || []).find(p => here.indexOf(p.floor) >= 0);
        if (post && post.node) flashTo(post.node);
        else toast('没找到对应楼层节点, 先点「🔄 扫描本页」再试', true);
    }

    // 按番号入库: 把这个番号所在帖子的磁力/ed2k 一次性提交(类型 + 分类沿用原有弹层)
    function fhImportByRec(rec, anchorEl) {
        const links = (rec.links || []).slice();
        if (!links.length) { toast('这条番号所在的帖子里没抓到磁力/ed2k', true); return; }
        if (pop) { pop.remove(); pop = null; }
        pop = document.createElement('div');
        pop.className = 'sht-pop';
        pop.innerHTML =
            '<div class="sht-pop-title">按番号入库</div>' +
            '<button class="sht-pop-kind" data-kind="fanhao">番号(电影)</button>' +
            '<button class="sht-pop-kind" data-kind="non_fanhao">非番号(剧集)</button>' +
            '<div class="sht-pop-cat"><label>刮削分类</label><select class="sht-pop-cat-select">' + CAT_OPTIONS + '</select></div>' +
            '<div class="sht-pop-sub multi"></div>';
        pop.querySelector('.sht-pop-sub').textContent =
            fhDisplay(rec) + ' · ' + links.length + ' 条链接\n' +
            links.slice(0, 4).map(l => l.length > 52 ? l.slice(0, 52) + '…' : l).join('\n') +
            (links.length > 4 ? '\n… 还有 ' + (links.length - 4) + ' 条' : '');
        if (rec.amb) {
            const warn = document.createElement('div');
            warn.className = 'sht-pop-warn';
            warn.textContent = '⚠️ 这一帖里抠出多个番号, 下面 ' + links.length + ' 条链接未必都属于 ' + fhDisplay(rec);
            pop.insertBefore(warn, pop.querySelector('.sht-pop-sub'));
        }
        document.body.appendChild(pop);
        const r = (anchorEl && anchorEl.getBoundingClientRect) ? anchorEl.getBoundingClientRect() : { left: 20, top: 20, bottom: 40 };
        const pw = pop.offsetWidth || 220;
        let left = r.left, top = r.bottom + 6;
        if (left + pw > window.innerWidth - 8) left = Math.max(8, window.innerWidth - pw - 8);
        if (top + pop.offsetHeight > window.innerHeight - 8) top = Math.max(8, r.top - pop.offsetHeight - 6);
        pop.style.left = left + 'px';
        pop.style.top = top + 'px';
        pop.querySelectorAll('.sht-pop-kind').forEach(k => {
            k.addEventListener('click', () => {
                const kind = k.dataset.kind;
                const category = pop.querySelector('.sht-pop-cat-select').value;
                if (pop) { pop.remove(); pop = null; }
                fhStatus('⏳ 已提交 ' + links.length + ' 条链接入库, 等待服务端处理…');
                submitImport(links, kind, null, (final) => {
                    if (!final) { fhStatus('⚠️ 提交后没等到结果, 去 ' + API_BASE + '/tasks 看', true); return; }
                    if (final.status === 'done') fhStatus('✅ ' + fhDisplay(rec) + ' 入库完成: ' + (final.msg || ''), true);
                    else fhStatus('❌ ' + fhDisplay(rec) + ' 入库失败: ' + (final.msg || '未知错误'));
                }, category);
            });
        });
        setTimeout(() => {
            document.addEventListener('click', function h(e) {
                if (pop && !pop.contains(e.target)) { pop.remove(); pop = null; }
                document.removeEventListener('click', h);
            });
        }, 0);
    }

    function fhBtn(txt, title) {
        const b = document.createElement('button');
        b.className = 'sht-fh-btn';
        b.textContent = txt;
        b.title = title || '';
        return b;
    }

    function fhRender() {
        if (!fhListEl) return;
        const all = fhScoped();
        const maxCount = all.reduce((n, r) => Math.max(n, r.count), 1);
        const q = String(fhFilter || '').trim().toLowerCase();
        const rows = all.filter(r => {
            if (q === '#link' || q === '#l') return (r.links || []).length > 0;
            if (!q) return true;
            return fhDisplay(r).toLowerCase().indexOf(q) >= 0 || String(r.k).toLowerCase().indexOf(q) >= 0;
        });
        if (fhCountEl) {
            const pages = Object.keys(fhLoad().pages).length;
            fhCountEl.textContent = '共 ' + all.length + ' 个番号' +
                (rows.length !== all.length ? ' · 筛出 ' + rows.length : '') +
                (fhCfg.crossPage ? ' · 跨页累计 ' + pages + ' 页' : ' · 本页(第 ' + fhPageNo() + ' 页)');
        }
        fhListEl.innerHTML = '';
        if (!rows.length) {
            fhListEl.innerHTML = '<div class="sht-fh-empty">' +
                (all.length ? '没有匹配的番号' : '点「🔄 扫描本页」从当前帖抠番号') + '</div>';
            return;
        }
        const frag = document.createDocumentFragment();
        rows.forEach((r, i) => {
            const row = document.createElement('div');
            row.className = 'sht-fh-row';
            row.title = '写法：' + Object.keys(r.variants || {}).join(' / ') +
                        '\n位置：' + r.locs.map(fhFmtLoc).join(' ') +
                        (r.links.length ? '\n可入库链接 ' + r.links.length + ' 条' : '\n这帖里没抓到磁力/ed2k');

            const idx = document.createElement('span');
            idx.className = 'sht-fh-idx';
            idx.textContent = String(i + 1);

            const code = document.createElement('span');
            code.className = 'sht-fh-code';
            code.textContent = fhDisplay(r);

            const badge = document.createElement('span');
            badge.className = 'sht-fh-badge' + (r.count >= maxCount * 0.6 && maxCount > 1 ? ' hot' : '');
            const varN = Object.keys(r.variants || {}).length;
            badge.textContent = '×' + r.count + (varN > 1 ? ' ·' + varN + '写法' : '');

            const lk = document.createElement('span');
            lk.className = 'sht-fh-link' + (r.links.length ? '' : ' off');
            lk.textContent = '🔗' + r.links.length;
            lk.title = r.links.length ? '该帖有 ' + r.links.length + ' 条磁力/ed2k, 点 🚀 可一键入库' : '该帖没有磁力/ed2k';

            // 合集帖: 一帖多个番号, 链接归属不确定, 标签 + 提交前警告
            let ambEl = null;
            if (r.amb && r.links.length) {
                ambEl = document.createElement('span');
                ambEl.className = 'sht-fh-amb';
                ambEl.textContent = '⚠️合集';
                ambEl.title = '这帖里抠出不止一个番号，' + r.links.length + ' 条链接未必都属于它，🚀 前请确认';
            }

            const copyB = fhBtn('📋', '复制这个番号');
            copyB.addEventListener('click', (e) => { e.stopPropagation(); fhCopyText(fhDisplay(r), '已复制 ' + fhDisplay(r)); });

            const goB = fhBtn('↘', '定位到本页对应楼层');
            goB.addEventListener('click', (e) => { e.stopPropagation(); fhLocate(r); });

            const impB = fhBtn('🚀', '把该帖的磁力/ed2k 按这个番号入库');
            impB.disabled = !r.links.length;
            impB.style.opacity = r.links.length ? '1' : '.35';
            impB.addEventListener('click', (e) => { e.stopPropagation(); fhImportByRec(r, impB); });

            row.append(idx, code, badge);
            if (ambEl) row.append(ambEl);
            row.append(lk, copyB, goB, impB);
            row.addEventListener('click', () => fhCopyText(fhDisplay(r), '已复制 ' + fhDisplay(r)));
            frag.appendChild(row);
        });
        fhListEl.appendChild(frag);
    }

    function fhOpenPanel() {
        if (fhMask) { fhMask.remove(); fhMask = null; fhListEl = null; fhStatusEl = null; fhCountEl = null; }
        closeOverlays('fh');
        fhMask = document.createElement('div');
        fhMask.id = 'sht-mask';
        fhMask.innerHTML =
            '<div id="sht-fh-modal">' +
            '  <div id="sht-modal-title">🔢 番号提取<span id="sht-fh-tid"></span><button id="sht-fh-close" title="关闭">✕</button></div>' +
            '  <div id="sht-modal-sub">从帖子正文抠番号：自动剥离引用/BBCode，合并全角·下划线·空格写法，跨楼层跨分页去重。每行可把该帖磁力/ed2k <strong>按番号一键入库</strong>，也可导出「番号 ↔ 链接」对照 CSV。</div>' +
            '  <div id="sht-fh-bar">' +
            '    <button id="sht-fh-scan" class="sht-fh-act">🔄 扫描本页</button>' +
            '    <button id="sht-fh-copy" class="sht-fh-act">📋 复制全部</button>' +
            '    <button id="sht-fh-csv" class="sht-fh-act">⬇ 导出CSV</button>' +
            '    <button id="sht-fh-highlight" class="sht-fh-act">🖍 高亮</button>' +
            '    <button id="sht-fh-clear" class="sht-fh-act">🗑 清空本页</button>' +
            '    <button id="sht-fh-settoggle" class="sht-fh-act">⚙ 规则</button>' +
            '  </div>' +
            '  <div id="sht-fh-set">' +
            '    <label><input type="checkbox" data-fh="useSpace"> 空格写法 HT 500</label>' +
            '    <label><input type="checkbox" data-fh="useLoose"> 连写 ABC1234</label>' +
            '    <label><input type="checkbox" data-fh="useSerial"> 纯数字长串(多为ID)</label>' +
            '    <label><input type="checkbox" data-fh="crossPage"> 跨页累计</label>' +
            '    <label><input type="checkbox" data-fh="ignoreZero"> 忽略前导零</label>' +
            '    <label><input type="checkbox" data-fh="highlight"> 页面高亮</label>' +
            '    <label><input type="checkbox" data-fh="sortByCount"> 按出现次数排序</label>' +
            '    <label>最小长度 <input type="number" min="1" max="10" data-fh="minLen"></label>' +
            '    <label>自定义正则 <input type="text" data-fh="custom" placeholder="留空则用预设"></label>' +
            '  </div>' +
            '  <input id="sht-fh-filter" type="text" placeholder="过滤番号；输入 #link 只看有磁力/ed2k 的">' +
            '  <div id="sht-fh-count"></div>' +
            '  <div id="sht-fh-list"></div>' +
            '  <div id="sht-fh-status"></div>' +
            '</div>';
        document.body.appendChild(fhMask);

        fhMask.querySelector('#sht-fh-tid').textContent = 'thread: ' + (getThreadId() || '?');
        fhListEl = fhMask.querySelector('#sht-fh-list');
        fhStatusEl = fhMask.querySelector('#sht-fh-status');
        fhCountEl = fhMask.querySelector('#sht-fh-count');

        const close = () => {
            if (!fhMask) return;
            fhMask.remove();
            fhMask = null; fhListEl = null; fhStatusEl = null; fhCountEl = null;
        };
        fhMask.querySelector('#sht-fh-close').addEventListener('click', close);
        fhMask.addEventListener('click', (e) => { if (e.target === fhMask) close(); });
        document.addEventListener('keydown', function esc(e) {
            if (e.key === 'Escape' && fhMask) { close(); document.removeEventListener('keydown', esc); }
        });

        fhMask.querySelector('#sht-fh-scan').addEventListener('click', () => fhScanAndRender());
        fhMask.querySelector('#sht-fh-copy').addEventListener('click', () => fhCopyAll());
        fhMask.querySelector('#sht-fh-csv').addEventListener('click', () => fhExportCsv());
        fhMask.querySelector('#sht-fh-highlight').addEventListener('click', () => fhHighlight(!fhCfg.highlight));
        fhMask.querySelector('#sht-fh-clear').addEventListener('click', () => {
            const pg = String(fhPageNo());
            const store = fhLoad();
            if (store.pages[pg]) { delete store.pages[pg]; fhSave(); }
            fhRender();
            fhStatus('已清空本页记录, 翻回该页重新扫描即可恢复');
        });
        fhMask.querySelector('#sht-fh-settoggle').addEventListener('click', () => {
            fhMask.querySelector('#sht-fh-set').classList.toggle('on');
        });

        const setBox = fhMask.querySelector('#sht-fh-set');
        setBox.querySelectorAll('input').forEach(inp => {
            const key = inp.dataset.fh;
            if (inp.type === 'checkbox') inp.checked = !!fhCfg[key];
            else inp.value = fhCfg[key];
            inp.addEventListener('change', () => {
                if (inp.type === 'checkbox') fhCfg[key] = inp.checked;
                else if (inp.type === 'number') fhCfg[key] = Math.max(1, parseInt(inp.value, 10) || 1);
                else fhCfg[key] = inp.value.trim();
                fhSaveCfg();
                if (key === 'highlight') { fhHighlight(fhCfg.highlight); return; }
                if (key === 'sortByCount') { fhRender(); return; }   // 只换排序, 不必重扫
                fhScanAndRender();
            });
        });

        const filterEl = fhMask.querySelector('#sht-fh-filter');
        filterEl.value = fhFilter;
        filterEl.addEventListener('input', () => { fhFilter = filterEl.value; fhRender(); });

        fhRender();
        try { fhScanAndRender(); } catch (e) { fhStatus('扫描失败: ' + ((e && e.message) || e)); }
    }

    // 页面加载后静默扫一遍: 让磁力导航行上的番号徽章立刻可用(纯本地文本处理, 不发请求)
    function fhBoot() {
        try {
            const res = fhScanPage();
            fhLastPosts = res.posts;
            fhRebuildLinkMap(res.posts);
            fhMerge(res.pageNo, res.posts);
            if (nav) renderNavList(true);
        } catch (e) {
            console.warn('[sht] 番号自动扫描失败:', (e && e.message) || e);
        }
        if (fhCfg.highlight) { try { fhHighlight(true); } catch (e) {} }
    }

    // ===== 样式 =====
    function injectStyle() {
        const s = document.createElement('style');
        s.textContent = `
#sht-nav{position:fixed;left:16px;top:16px;z-index:2147483647;width:336px;max-height:70vh;display:flex;flex-direction:column;background:rgba(15,23,42,.94);border:1px solid #334155;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.5);font-family:'Segoe UI',system-ui,sans-serif;overflow:hidden}
#sht-nav-head{display:flex;flex-direction:column;gap:6px;padding:8px 10px;background:linear-gradient(135deg,#e63946,#d90429);color:#fff;font-size:13px;font-weight:700;cursor:grab;user-select:none;touch-action:none}
#sht-nav-head:active{cursor:grabbing}
#sht-nav-head.dragging{cursor:grabbing}
#sht-nav-headrow{display:flex;align-items:center;gap:6px;min-width:0}
#sht-nav-title{flex:none;white-space:nowrap}
#sht-nav-count{flex:none;opacity:.85;font-weight:400}
#sht-nav-toolbar{display:flex;gap:6px}
#sht-nav-toolbar button{flex:1 1 0;min-width:0;padding:3px 0;border:none;border-radius:6px;background:rgba(255,255,255,.18);color:#fff;font-size:11px;font-weight:600;font-family:inherit;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#sht-nav-toolbar button:hover{background:rgba(255,255,255,.38)}
#sht-nav-toolbar button:active{background:rgba(255,255,255,.5)}
#sht-nav-fold{margin-left:auto;flex:none;padding:1px 8px;border:none;border-radius:6px;background:rgba(255,255,255,.2);color:#fff;font-size:13px;line-height:1.35;cursor:pointer}
#sht-nav-fold:hover{background:rgba(255,255,255,.38)}
#sht-nav-body{overflow-y:auto;max-height:calc(70vh - 78px)}
#sht-nav-list{padding:4px}
.sht-nav-item{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;color:#e2e8f0;font-size:12px;cursor:pointer}
.sht-nav-item:hover{background:#1e293b}
.sht-nav-idx{flex:none;min-width:20px;text-align:center;background:#e63946;color:#fff;border-radius:4px;font-size:11px;font-weight:700;padding:1px 4px}
.sht-nav-label{flex:1 1 96px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sht-nav-go{color:#64748b}
.sht-nav-import,.sht-nav-copy{flex:none;padding:0 4px;font-size:13px;cursor:pointer;border-radius:4px;min-width:26px;text-align:center}
.sht-nav-copy{color:#94a3b8}
.sht-nav-import{color:#4ade80}
.sht-nav-copy:hover{background:#334155;color:#fff}
.sht-nav-import:hover{background:#16a34a;color:#fff}
.sht-nav-import.sht-done{color:#2dc653;font-weight:700}
.sht-nav-import.sht-fail{color:#f87171}
.sht-link-btn{display:inline-block;margin:0 4px 2px 6px;padding:2px 10px;border:none;border-radius:12px;background:linear-gradient(135deg,#e63946,#d90429);color:#fff;font-size:12px;font-weight:600;cursor:pointer;vertical-align:middle;line-height:1.6;box-shadow:0 2px 6px rgba(217,4,41,.4)}
.sht-link-btn:hover{transform:translateY(-1px)}
.sht-link-btn:disabled{cursor:wait;opacity:.85}
.sht-link-btn.sht-done{background:linear-gradient(135deg,#2dc653,#1a7431)}
.sht-link-btn.sht-fail{background:linear-gradient(135deg,#6c757d,#343a40)}
.sht-pop{position:fixed;z-index:2147483648;width:200px;background:rgba(15,23,42,.97);border:1px solid #475569;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.5);padding:10px;font-family:'Segoe UI',system-ui,sans-serif}
.sht-pop-title{color:#e2e8f0;font-size:12px;font-weight:700;margin-bottom:8px}
.sht-pop-kind{display:block;width:100%;margin:4px 0;padding:6px 8px;border:none;border-radius:6px;background:#1e293b;color:#e2e8f0;font-size:12px;cursor:pointer;text-align:left}
.sht-pop-kind:hover{background:#e63946}
.sht-pop-cat{margin:8px 0 2px;padding-top:6px;border-top:1px dashed #334155}
.sht-pop-cat label{display:block;color:#94a3b8;font-size:11px;margin-bottom:4px}
.sht-pop-cat-select{width:100%;padding:5px 6px;border:none;border-radius:6px;background:#1e293b;color:#e2e8f0;font-size:12px;cursor:pointer}
.sht-pop-sub{color:#94a3b8;font-size:11px;margin-top:6px;word-break:break-all;max-height:60px;overflow:hidden}
#sht-mask{position:fixed;inset:0;z-index:2147483649;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px}
#sht-modal,#sht-meta-modal,#sht-batch-modal{width:min(560px,92vw);max-height:82vh;overflow:auto;background:#0f172a;border:1px solid #334155;border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.6);padding:14px 16px;font-family:'Segoe UI',system-ui,sans-serif;display:flex;flex-direction:column;gap:10px}
#sht-batch-modal{width:min(680px,94vw)}
#sht-modal-title{display:flex;align-items:center;gap:8px;color:#f8fafc;font-size:14px;font-weight:700}
#sht-meta-tid,#sht-modal-tid,#sht-batch-tid{margin-left:auto;color:#94a3b8;font-size:12px;font-weight:400}
#sht-meta-close,#sht-modal-close,#sht-batch-close{padding:1px 8px;border:none;border-radius:6px;background:#1e293b;color:#94a3b8;font-size:14px;cursor:pointer}
#sht-meta-close:hover,#sht-modal-close:hover,#sht-batch-close:hover{background:#e63946;color:#fff}
#sht-modal-sub{color:#94a3b8;font-size:12px;line-height:1.5}
#sht-modal-input,#sht-meta-title-input,#sht-meta-desc-input{width:100%;box-sizing:border-box;background:#1e293b;border:1px solid #334155;border-radius:8px;color:#e2e8f0;font-size:13px;line-height:1.5;padding:8px 10px;resize:vertical;outline:none}
#sht-modal-input{min-height:96px}
#sht-meta-desc-input{min-height:64px}
#sht-modal-input:focus,#sht-meta-title-input:focus,#sht-meta-desc-input:focus{border-color:#e63946}
#sht-modal-detect{color:#64748b;font-size:12px;min-height:16px;word-break:break-all}
#sht-modal-detect.ok{color:#2dc653}
#sht-modal-detect.err{color:#ef4444}
.sht-meta-label{color:#94a3b8;font-size:12px;font-weight:600}
#sht-meta-picker{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px;max-height:300px;overflow-y:auto;padding:6px;border:1px solid #1e293b;border-radius:10px;background:#0b1220}
.sht-meta-pick{position:relative;aspect-ratio:1/1;border-radius:8px;overflow:hidden;cursor:pointer;border:2px solid #334155;background:#1e293b;opacity:.72;transition:opacity .15s,border-color .15s}
.sht-meta-pick img{width:100%;height:100%;object-fit:cover;display:block}
.sht-meta-pick:active{transform:scale(.96)}
.sht-meta-pick.sel{border-color:#e63946;opacity:1;box-shadow:0 0 0 2px rgba(230,57,70,.35)}
.sht-meta-pick-tick{position:absolute;top:4px;right:4px;width:22px;height:22px;border-radius:50%;background:#e63946;color:#fff;font-size:14px;font-weight:700;display:none;align-items:center;justify-content:center}
.sht-meta-pick.sel .sht-meta-pick-tick{display:flex}
#sht-meta-chosen{display:flex;flex-direction:column;gap:6px}
.sht-meta-crow{display:flex;align-items:center;gap:8px;background:#1e293b;border:1px solid #334155;border-radius:10px;padding:6px 8px}
.sht-meta-crow.poster{border-color:#e63946;box-shadow:0 0 0 1px rgba(230,57,70,.4)}
.sht-meta-cidx{flex:none;min-width:22px;text-align:center;background:#e63946;color:#fff;border-radius:5px;font-size:11px;font-weight:700;padding:2px 0}
.sht-meta-cimg{width:48px;height:48px;object-fit:cover;border-radius:6px;flex:none;background:#0f172a}
.sht-meta-cbtns{display:flex;gap:6px;margin-left:auto}
.sht-meta-cbtn{min-width:34px;min-height:34px;padding:4px 8px;border:none;border-radius:8px;background:#0f172a;color:#e2e8f0;font-size:15px;line-height:1;cursor:pointer;touch-action:manipulation}
.sht-meta-cbtn:active{background:#e63946}
.sht-meta-empty{color:#64748b;font-size:12px;padding:8px;text-align:center}
@media (max-width:640px){
  #sht-meta-picker{grid-template-columns:repeat(auto-fill,minmax(70px,1fr));max-height:40vh}
  .sht-meta-cbtn{min-width:42px;min-height:42px;font-size:17px}
  .sht-meta-cimg{width:44px;height:44px}
  .sht-meta-pick-tick{width:26px;height:26px;font-size:16px}
}
#sht-meta-status{color:#e2e8f0;font-size:12px;min-height:18px;word-break:break-all}
#sht-meta-status.sht-done{color:#2dc653;font-weight:600}
.sht-modal-kind-label{color:#94a3b8;font-size:12px}
.sht-modal-kind{display:inline-block;padding:5px 12px;border:1px solid #334155;border-radius:8px;background:#1e293b;color:#e2e8f0;font-size:12px;cursor:pointer;margin-right:8px}
.sht-modal-kind:hover,.sht-batch-kind:hover{border-color:#e63946}
.sht-modal-kind.active,.sht-batch-kind.active{background:#e63946;border-color:#e63946;color:#fff;font-weight:600}
#sht-modal-category,#sht-batch-category{padding:5px 10px;border:1px solid #334155;border-radius:8px;background:#1e293b;color:#e2e8f0;font-size:12px;cursor:pointer}
#sht-modal-status{color:#e2e8f0;font-size:12px;min-height:18px;word-break:break-all}
#sht-modal-status.sht-done{color:#2dc653;font-weight:600}
#sht-modal-status.sht-fail{color:#ef4444}
.sht-modal-actions{display:flex;justify-content:flex-end;gap:8px}
#sht-meta-cancel,#sht-meta-ok,#sht-modal-cancel,#sht-modal-ok,#sht-batch-cancel,#sht-batch-preview,#sht-batch-ok{padding:7px 16px;border:none;border-radius:8px;font-size:13px;cursor:pointer}
#sht-meta-cancel,#sht-modal-cancel,#sht-batch-cancel,#sht-batch-preview{background:#1e293b;color:#94a3b8}
#sht-meta-cancel:hover,#sht-modal-cancel:hover,#sht-batch-cancel:hover,#sht-batch-preview:hover{background:#334155;color:#e2e8f0}
#sht-meta-ok,#sht-modal-ok,#sht-batch-ok{background:linear-gradient(135deg,#e63946,#d90429);color:#fff;font-weight:600}
#sht-meta-ok:hover,#sht-modal-ok:hover,#sht-batch-ok:hover{filter:brightness(1.1)}
#sht-meta-ok:disabled,#sht-modal-ok:disabled,#sht-batch-ok:disabled,#sht-batch-preview:disabled{cursor:wait;opacity:.75}
/* ===== 批量入库 (v1.11.0) ===== */
#sht-nav-badge{flex:none;color:#fff;font-size:11px;font-weight:700;background:rgba(0,0,0,.28);border-radius:8px;padding:1px 6px;cursor:pointer;white-space:nowrap}
#sht-nav-badge:empty{display:none}
.sht-nav-st{flex:none;font-size:11px;min-width:0;cursor:help}
/* ===== 库存徽章 (v1.13.0): 115 里有没有这条 ===== */
.sht-nav-inv{flex:none;font-size:11px;white-space:nowrap;cursor:help}
.sht-nav-inv:empty{display:none}
.sht-nav-inv.inv-in{color:#4ade80}
.sht-nav-inv.inv-out{color:#64748b}
.sht-nav-inv.inv-unk{color:#fbbf24}
/* v1.15.0: 批量弹窗行内同一套徽章 (在弹窗里就能看清哪条已在库, 不用回面板对照) */
.sht-batch-inv{flex:none;font-size:11px;white-space:nowrap;cursor:help}
.sht-batch-inv:empty{display:none}
.sht-batch-inv.inv-in{color:#4ade80}
.sht-batch-inv.inv-out{color:#64748b}
.sht-batch-inv.inv-unk{color:#fbbf24}
#sht-batch-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 10px;background:#0b1220;border:1px solid #1e293b;border-radius:10px}
.sht-batch-lbl{color:#94a3b8;font-size:12px}
.sht-batch-kind{display:inline-block;padding:5px 12px;border:1px solid #334155;border-radius:8px;background:#1e293b;color:#e2e8f0;font-size:12px;cursor:pointer}
#sht-batch-tools{display:flex;align-items:center;gap:6px;flex-wrap:wrap;color:#94a3b8;font-size:12px}
#sht-batch-count{margin-right:auto}
.sht-batch-mini{padding:3px 10px;border:1px solid #334155;border-radius:7px;background:#1e293b;color:#cbd5e1;font-size:12px;cursor:pointer}
.sht-batch-mini:hover{border-color:#e63946;color:#fff}
#sht-batch-list{max-height:46vh;overflow-y:auto;border:1px solid #1e293b;border-radius:10px;background:#0b1220;padding:4px}
.sht-batch-row{display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:6px;color:#e2e8f0;font-size:12px}
.sht-batch-row:hover{background:#1e293b}
.sht-batch-row.off{opacity:.45}
.sht-batch-row.done .sht-batch-label{color:#2dc653}
.sht-batch-row.fail .sht-batch-label{color:#f87171}
.sht-batch-ck{flex:none;width:15px;height:15px;cursor:pointer;accent-color:#e63946}
.sht-batch-idx{flex:none;min-width:22px;text-align:center;background:#334155;color:#e2e8f0;border-radius:4px;font-size:11px;font-weight:700;padding:1px 4px}
.sht-batch-label{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}
.sht-batch-label:hover{color:#fff;text-decoration:underline}
.sht-batch-kbtn{flex:none;width:24px;padding:1px 0;border:1px solid #334155;border-radius:5px;background:#1e293b;color:#94a3b8;font-size:11px;cursor:pointer}
.sht-batch-kbtn:hover{border-color:#e63946;color:#fff}
.sht-batch-kbtn.active{background:#e63946;border-color:#e63946;color:#fff;font-weight:700}
.sht-batch-res{flex:none;min-width:74px;text-align:right;font-size:11px;color:#94a3b8;word-break:break-all}
.sht-batch-res.ok{color:#2dc653;font-weight:600}
.sht-batch-res.bad{color:#ef4444}
.sht-batch-empty{color:#64748b;font-size:12px;padding:14px;text-align:center}
#sht-batch-status{color:#e2e8f0;font-size:12px;min-height:18px;word-break:break-all}
#sht-batch-status.ok{color:#2dc653;font-weight:600}
#sht-batch-status.bad{color:#ef4444}
@media (max-width:640px){
  .sht-batch-res{min-width:0}
  .sht-batch-inv{font-size:10px}
  #sht-batch-list{max-height:38vh}
}
/* ===== 🔢 番号提取面板 (v2.0.0, 融合自 Discuz 番号提取) ===== */
#sht-fh-modal{width:min(600px,94vw);max-height:84vh;overflow:auto;background:#0f172a;border:1px solid #334155;border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.6);padding:14px 16px;font-family:'Segoe UI',system-ui,sans-serif;display:flex;flex-direction:column;gap:10px}
#sht-fh-tid{margin-left:auto;color:#94a3b8;font-size:12px;font-weight:400}
#sht-fh-close{padding:1px 8px;border:none;border-radius:6px;background:#1e293b;color:#94a3b8;font-size:14px;cursor:pointer}
#sht-fh-close:hover{background:#e63946;color:#fff}
#sht-fh-bar{display:flex;flex-wrap:wrap;gap:6px}
.sht-fh-act{flex:1 1 0;min-width:82px;padding:6px 8px;border:1px solid #334155;border-radius:8px;background:#1e293b;color:#e2e8f0;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap;font-family:inherit}
.sht-fh-act:hover{border-color:#e63946;color:#fff}
#sht-fh-set{display:none;flex-wrap:wrap;gap:6px 14px;padding:8px 10px;background:#0b1220;border:1px solid #1e293b;border-radius:10px}
#sht-fh-set.on{display:flex}
#sht-fh-set label{display:flex;align-items:center;gap:4px;color:#cbd5e1;font-size:12px;cursor:pointer}
#sht-fh-set input[type=checkbox]{accent-color:#e63946}
#sht-fh-set input[type=number],#sht-fh-set input[type=text]{background:#0f172a;border:1px solid #334155;border-radius:6px;color:#e2e8f0;padding:2px 6px;font-size:12px}
#sht-fh-set input[type=number]{width:56px}
#sht-fh-set input[type=text]{width:170px}
#sht-fh-filter{width:100%;box-sizing:border-box;background:#1e293b;border:1px solid #334155;border-radius:8px;color:#e2e8f0;font-size:13px;padding:7px 10px;outline:none}
#sht-fh-filter:focus{border-color:#e63946}
#sht-fh-count{color:#94a3b8;font-size:12px}
#sht-fh-list{max-height:44vh;overflow-y:auto;border:1px solid #1e293b;border-radius:10px;background:#0b1220;padding:4px}
.sht-fh-row{display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:6px;color:#e2e8f0;font-size:12px;cursor:pointer}
.sht-fh-row:hover{background:#1e293b}
.sht-fh-idx{flex:none;min-width:22px;text-align:center;background:#334155;color:#e2e8f0;border-radius:4px;font-size:11px;font-weight:700;padding:1px 4px}
.sht-fh-code{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:ui-monospace,Consolas,monospace;font-weight:700;color:#9fd0ff}
.sht-fh-badge{flex:none;font-size:11px;color:#94a3b8;background:rgba(255,255,255,.06);border-radius:6px;padding:1px 6px;white-space:nowrap}
.sht-fh-badge.hot{color:#ffd479;background:rgba(255,180,60,.16)}
.sht-fh-amb{flex:none;font-size:10px;color:#fbbf24;background:rgba(251,191,36,.14);border-radius:5px;padding:0 4px;white-space:nowrap}
.sht-pop-warn{color:#fbbf24;font-size:11px;line-height:1.45;background:rgba(251,191,36,.1);border:1px solid rgba(251,191,36,.35);border-radius:6px;padding:4px 6px;margin-top:6px}
.sht-fh-link{flex:none;font-size:11px;color:#4ade80;white-space:nowrap}
.sht-fh-link.off{color:#475569}
.sht-fh-btn{flex:none;min-width:26px;padding:1px 4px;border:none;border-radius:5px;background:#1e293b;color:#cbd5e1;font-size:13px;line-height:1.5;cursor:pointer;font-family:inherit}
.sht-fh-btn:hover{background:#334155;color:#fff}
.sht-fh-empty{color:#64748b;font-size:12px;padding:14px;text-align:center}
#sht-fh-status{color:#e2e8f0;font-size:12px;min-height:18px;word-break:break-all}
#sht-fh-status.ok{color:#2dc653;font-weight:600}
.sht-nav-fh{flex:none;font-size:10px;color:#9fd0ff;background:rgba(59,124,255,.16);border-radius:5px;padding:0 4px;max-width:72px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* 标题栏上的"整帖番号"小徽章: 整页只有一个番号时放这里, 不再逐行重复(逐行重复会把文件名挤成"磁…") */
#sht-nav-code{flex:none;max-width:104px;padding:0 6px;border:none;border-radius:6px;background:rgba(255,255,255,.2);color:#fff;font-size:11px;font-weight:700;font-family:inherit;letter-spacing:.3px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#sht-nav-code:hover{background:rgba(255,255,255,.38)}
#sht-nav-code:empty{display:none}
/* v2.0.4: 标题栏「一键复制全部磁链」按钮 */
#sht-nav-copyall{margin-left:auto;flex:none;padding:1px 7px;border:none;border-radius:6px;background:rgba(255,255,255,.2);color:#fff;font-size:12px;line-height:1.35;cursor:pointer}
#sht-nav-copyall:hover{background:rgba(255,255,255,.38)}
#sht-nav-copyall:active{background:rgba(255,255,255,.5)}
#sht-nav-fold{margin-left:4px}
.sht-nav-fh:empty{display:none}
.sht-pop-sub.multi{white-space:pre-line;max-height:96px;overflow:auto;line-height:1.5}
mark.sht-fh-mark{background:rgba(80,150,255,.35);color:inherit;border-radius:3px;padding:0 1px}
@media (max-width:640px){
  #sht-fh-list{max-height:36vh}
  .sht-fh-act{flex:1 1 44%}
  .sht-fh-code{font-size:12px}
}
`;
        document.head.appendChild(s);
    }

    // ===== 扫描 + 挂载 =====
    const tid = getThreadId();
    if (!tid) return;

    injectStyle();

    function refresh() {
        cleanPageMagnetTexts();
        collectLinks();
        attachButtons();
        // v1.11.0: 批量面板开着时页面 DOM 一变(items 数组整体重建), 面板里的行要跟着重新对齐,
        // 否则行还指向已失效的旧 item 对象(标签/滚动定位就不准了)
        if (batchMask) {
            remapBatchRows();
            if (batchRender) batchRender();
        }
        if (navList) renderNavList();
        else buildNav();
        const c = document.querySelector('#sht-nav-count');
        if (c) c.textContent = '(' + items.length + ')';
    }

    refresh();
    fhBoot();          // v2.0.0: 静默抠一遍番号, 让磁力行上的番号徽章立刻可用

    let debounceT = null;
    const mo = new MutationObserver(() => {
        clearTimeout(debounceT);
        debounceT = setTimeout(refresh, 400);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // ===== 油猴右键菜单 (v2.0.0): 番号相关的三个高频动作 =====
    if (typeof GM_registerMenuCommand === 'function') {
        try {
            GM_registerMenuCommand('番号：打开面板并扫描本页', () => fhOpenPanel());
            GM_registerMenuCommand('番号：复制全部(当前口径)', () => fhCopyAll());
            GM_registerMenuCommand('番号：导出CSV(含链接配对)', () => fhExportCsv());
        } catch (e) {}
    }

    // 供自动化/控制台调用(不影响正常使用)
    window.__SHT_FH__ = {
        cfg: fhCfg, rules: fhRules, extract: fhExtract, extractSpans: fhExtractSpans,
        norm: fhNorm, scanPage: fhScanPage, merge: fhMerge, aggregate: fhAggregate,
        scoped: fhScoped, display: fhDisplay, store: fhLoad, save: fhSave,
        open: fhOpenPanel, scanAndRender: fhScanAndRender, highlight: fhHighlight,
        copyAll: fhCopyAll, exportCsv: fhExportCsv, pageNo: fhPageNo,
        allLinks: allLinksText, copyAllLinks: copyAllLinks
    };
})();
