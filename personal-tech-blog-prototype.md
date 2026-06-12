
<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>日常手记｜个人博客原型入口</title>
  <style>
    :root { --bg: oklch(98% 0.004 95); --surface: oklch(100% 0.002 95); --fg: oklch(20% 0.018 70); --muted: oklch(48% 0.012 70); --border: oklch(90% 0.006 95); --accent: oklch(52% 0.10 28); --accent-2: oklch(58% 0.18 255); --ok: oklch(58% 0.14 150); --warn: oklch(68% 0.14 70); --font-display: 'Iowan Old Style', 'Charter', Georgia, serif; --font-body: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif; --font-mono: 'SFMono-Regular', ui-monospace, Menlo, monospace; }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { margin: 0; min-height: 100vh; background: radial-gradient(circle at 12% 8%, color-mix(in oklch, var(--accent) 12%, transparent), transparent 30rem), linear-gradient(180deg, var(--bg), color-mix(in oklch, var(--bg), white 70%)); color: var(--fg); font-family: var(--font-body); -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
    a { color: inherit; text-decoration: none; }
    .shell { width: min(1180px, calc(100vw - 40px)); margin: 0 auto; }
    .topbar { position: sticky; top: 0; z-index: 10; display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 22px 0; background: color-mix(in oklch, var(--bg) 84%, transparent); backdrop-filter: blur(18px); border-bottom: 1px solid color-mix(in oklch, var(--border), transparent 45%); }
    .brand { display: flex; align-items: center; gap: 12px; font-weight: 750; letter-spacing: -0.02em; }
    .mark { width: 34px; height: 34px; display: grid; place-items: center; border: 1px solid var(--fg); font-family: var(--font-display); font-size: 20px; }
    .nav { display: flex; gap: 10px; flex-wrap: wrap; justify-content: flex-end; }
    .nav a, .button { min-height: 42px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--border); background: color-mix(in oklch, var(--surface), transparent 4%); padding: 0 16px; border-radius: 999px; font-size: 14px; font-weight: 650; transition: transform .18s ease, border-color .18s ease, background .18s ease; }
    .nav a:hover, .button:hover { transform: translateY(-1px); border-color: color-mix(in oklch, var(--fg), transparent 55%); }
    main { padding: clamp(44px, 8vw, 96px) 0 64px; }
    .hero { display: grid; grid-template-columns: minmax(0, 1.08fr) minmax(300px, .72fr); gap: clamp(28px, 5vw, 72px); align-items: end; }
    .kicker { font: 700 12px/1 var(--font-mono); letter-spacing: .18em; text-transform: uppercase; color: var(--accent); }
    h1 { margin: 18px 0 18px; max-width: 12ch; font: 500 clamp(58px, 9vw, 116px)/.88 var(--font-display); letter-spacing: -0.055em; text-wrap: balance; }
    .lead { max-width: 58ch; margin: 0; color: var(--muted); font-size: clamp(18px, 2.1vw, 23px); line-height: 1.55; text-wrap: pretty; }
    .hero-panel { border: 1px solid var(--border); background: color-mix(in oklch, var(--surface), transparent 8%); padding: 24px; display: grid; gap: 18px; box-shadow: 0 24px 60px rgb(20 20 20 / .05); }
    .panel-row { display: grid; grid-template-columns: 82px 1fr; gap: 18px; padding-top: 18px; border-top: 1px solid var(--border); }
    .panel-row:first-child { border-top: 0; padding-top: 0; }
    .meta { font: 700 12px/1.4 var(--font-mono); letter-spacing: .08em; color: var(--muted); text-transform: uppercase; }
    .panel-row strong { display: block; margin-bottom: 6px; font-size: 17px; letter-spacing: -0.02em; }
    .panel-row p { margin: 0; color: var(--muted); line-height: 1.55; }
    .screens { margin-top: clamp(46px, 7vw, 92px); display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
    .screen-card { min-height: 360px; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid var(--border); background: var(--surface); padding: 24px; transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease; }
    .screen-card:hover { transform: translateY(-4px); border-color: color-mix(in oklch, var(--accent), var(--border) 45%); box-shadow: 0 28px 70px rgb(30 20 12 / .08); }
    .screen-card h2 { margin: 16px 0 12px; font: 500 clamp(30px, 4vw, 48px)/.95 var(--font-display); letter-spacing: -0.04em; }
    .screen-card p { margin: 0; color: var(--muted); line-height: 1.6; }
    .screen-card .number { font: 700 12px/1 var(--font-mono); color: var(--accent); letter-spacing: .16em; }
    .screen-card .button { align-self: flex-start; margin-top: 30px; background: var(--fg); color: var(--surface); border-color: var(--fg); }
    .screen-card:nth-child(2) { background: color-mix(in oklch, var(--accent-2) 5%, var(--surface)); }
    .screen-card:nth-child(3) { background: color-mix(in oklch, var(--accent) 6%, var(--surface)); }
    .note { margin: 48px 0 0; padding: 18px 0 0; border-top: 1px solid var(--border); display: flex; justify-content: space-between; gap: 20px; color: var(--muted); font-size: 14px; }
    @media (max-width: 860px) { .topbar { align-items: flex-start; flex-direction: column; } .hero, .screens { grid-template-columns: 1fr; } .hero-panel { padding: 20px; } .screen-card { min-height: 280px; } }
    @media (max-width: 480px) { .shell { width: min(100% - 24px, 1180px); } .nav { width: 100%; } .nav a { flex: 1; padding: 0 10px; } h1 { font-size: 54px; } .panel-row { grid-template-columns: 1fr; gap: 8px; } .note { flex-direction: column; } }
  </style>
</head>
<body>
  <header class="shell topbar"><a class="brand" href="index.html" aria-label="日常手记入口"><span class="mark">断</span><span>日常手记</span></a><nav class="nav" aria-label="站点导航"><a href="home.html">首页</a><a href="article.html">文章页</a><a href="about.html">关于页</a></nav></header>
  <main class="shell">
    <section class="hero" aria-labelledby="site-title"><div><div class="kicker">Everyday notes · Personal blog</div><h1 id="site-title">把普通日子写得有迹可循。</h1><p class="lead">一个更松弛的个人博客原型：记录日常、阅读、散步、做饭、旅行和偶尔的工作碎片。它不急着证明专业性，更像一本可以长期翻回来的私人杂志。</p></div><aside class="hero-panel" aria-label="原型范围"><div class="panel-row"><span class="meta">Scope</span><div><strong>三页信息日常</strong><p>首页负责发现内容，文章页负责沉浸阅读，关于页负责建立作者可信度与订阅关系。</p></div></div><div class="panel-row"><span class="meta">System</span><div><strong>纸面感 + 日常温度</strong><p>保留杂志式留白和清晰排版，但把语气从“工程现场”改成生活观察、私人记录与长期写作。</p></div></div><div class="panel-row"><span class="meta">Ready</span><div><strong>响应式与可交互</strong><p>搜索、分类筛选、阅读进度、复制链接、订阅校验均已在对应页面实现。</p></div></div></aside></section>
    <section class="screens" aria-label="页面入口"><a class="screen-card" href="home.html"><div><span class="number">01 / HOME</span><h2>日常首页</h2><p>像翻一本私人周刊：最近写下的日子、分类筛选、搜索输入，以及一小段正在关心的主题。</p></div><span class="button">打开首页</span></a><a class="screen-card" href="article.html"><div><span class="number">02 / ARTICLE</span><h2>札记阅读页</h2><p>长文窄栏、章节导航、拉引用语、照片占位、阅读进度与复制链接动作。</p></div><span class="button">阅读文章</span></a><a class="screen-card" href="about.html"><div><span class="number">03 / ABOUT</span><h2>关于作者页</h2><p>说明写作者的日常视角、常写栏目、随身清单与邮件订阅。</p></div><span class="button">查看关于</span></a></section>
    <footer class="note"><span>原型品牌名：日常手记</span><span>响应式目标：360px 到 1920px</span></footer>
  </main>
</body>
</html>
