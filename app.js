(() => {
  const i18n = {
    en: {
      "nav.features": "Features",
      "nav.arch": "Architecture",
      "nav.start": "Quick Start",
      "nav.eco": "Ecosystem",
      "hero.badge": "Pure Rust · WebRTC · Wayland / XWayland / X11",
      "hero.title": 'Cast Linux windows,<br /><span class="gradient-text">not whole desktops.</span>',
      "hero.sub": "<strong>wlcast</strong> streams individual remote Wayland, XWayland, and X11 application windows directly onto your local desktop as native floating windows — over a single SEI-synchronized WebRTC H.264 stream with zero libwebrtc bloat.",
      "hero.ctaStart": "Get Started",
      "hero.ctaReleases": "Download Releases",
      "hero.ctaArch": "Read Architecture →",
      "demo.tabVideo": "Live Video Demo",
      "demo.tabSandbox": "Interactive Sandbox",
      "demo.pause": "Pause",
      "demo.play": "Play",
      "demo.caption": "Click any window to inspect SlackShelf Atlas slot ↔ native window sync",
      "demo.server": "Headless Wayland + SlackShelf Atlas",
      "demo.client": "Native Floating Windows",
      "feat.eyebrow": "WHY WLCAST",
      "feat.title": "Built from first principles for seamless multi-window streaming",
      "feat.1.title": "True Rootless Windows",
      "feat.1.desc": "Each remote Wayland, XWayland, or X11 window becomes a real native OS window with proper CSD decoration negotiation, popups, tooltips, cursor shapes, IME, clipboard images, and file drag-and-drop.",
      "feat.2.title": "Single-Stream Atlas + SEI Sync",
      "feat.2.desc": "All windows pack into one <code>SlackShelfAtlas</code> video track (64px slack, 16px guard padding). Each H.264 Access Unit embeds its exact <code>layout_epoch</code> in a custom SEI NALU so crops never tear on resize.",
      "feat.3.title": "Pure Rust WebRTC (str0m)",
      "feat.3.desc": "Sans-I/O WebRTC via <code>str0m</code> with zero C++ libwebrtc dependency. Supports NVENC &amp; OpenH264 encoding, VideoToolbox &amp; Media Foundation hardware decode, and HTTPS + Bearer token signaling.",
      "feat.4.title": "Headless Zero-GUI Core",
      "feat.4.desc": "<code>wlcast-core</code> decouples transport, protocol state, and decoding from any windowing library. <code>VideoOutputMode::EncodedAnnexB</code> hands raw <code>Arc&lt;[u8]&gt;</code> NALUs straight to native GPU decoders.",
      "feat.5.title": "UniFFI Swift &amp; Kotlin Bindings",
      "feat.5.desc": "<code>wlcast-ffi</code> exposes <code>WlcastClient</code> and <code>WlcastEventHandler</code> with pre-matched <code>FfiLayoutSnapshot</code> callbacks and built-in <code>uniffi-bindgen</code> for Apple, Android, and desktop apps.",
      "feat.6.title": "GPU / CPU Dual Renderer CLI",
      "feat.6.desc": "The bundled <code>wlcast</code> CLI runs on Windows, macOS, and Linux with zero-copy <code>wgpu</code> YUV-to-RGB shaders and automatic fallback to <code>softbuffer</code> CPU rendering on headless or VM displays.",
      "arch.eyebrow": "WORKSPACE ARCHITECTURE",
      "arch.title": "Clean layered crates from wire protocol to native apps",
      "arch.cli": "Cross-platform desktop CLI built on <code>wlcast-core</code> + <code>winit</code> + <code>wgpu</code>/<code>softbuffer</code>.",
      "arch.ffi": "Zero-GUI <code>rlib</code>/<code>cdylib</code>/<code>staticlib</code> bindings with <code>WlcastClient</code>, <code>WlcastEventHandler</code>, and <code>uniffi-bindgen</code>.",
      "arch.server": "Headless Wayland / XWayland / X11 / Demo compositor, NVENC &amp; OpenH264 encoder, HTTPS signaling.",
      "arch.core": "WebRTC transport, optional <code>audio</code> feature, <code>EncodedAnnexB</code> / <code>RawPcmu</code> passthrough, and <code>SessionState</code>.",
      "arch.atlas": "<code>SlackShelfAtlas</code> shelf packer with 64px slack, 16px guard padding, 5s TTL retention, and epoch bumping.",
      "arch.proto": "Binary <code>S2C</code>/<code>C2S</code> (<code>postcard</code>), bulk chunk assembler, and H.264 SEI <code>layout_epoch</code> RBSP codec.",
      "qs.eyebrow": "QUICK START",
      "qs.title": "Up and streaming in under a minute",
      "qs.tabRun": "Server &amp; CLI",
      "qs.tabFfi": "UniFFI Bindings",
      "qs.tabTest": "Test &amp; Verify",
      "qs.copy": "Copy",
      "qs.copied": "Copied!",
      "eco.eyebrow": "ECOSYSTEM",
      "eco.title": "One Rust engine, native apps everywhere",
      "eco.live": "Live",
      "eco.next": "Planned",
      "eco.coreDesc": "Core Rust workspace: server, protocol, atlas, headless <code>wlcast-core</code>, UniFFI <code>wlcast-ffi</code>, and desktop CLI.",
      "eco.appleDesc": "Native macOS, iOS &amp; iPadOS client in Swift + Metal + VideoToolbox, consuming zero-copy H.264 via <code>wlcast-ffi</code>.",
      "eco.androidDesc": "Native Android &amp; tablet client in Kotlin + MediaCodec Surface decoding over <code>wlcast-ffi</code>.",
      "eco.winDesc": "Native Windows 11 client with WinUI 3 + Direct3D 11 + Media Foundation hardware decode."
    },
    zh: {
      "nav.features": "核心特性",
      "nav.arch": "架构分层",
      "nav.start": "快速上手",
      "nav.eco": "多端生态",
      "hero.badge": "纯 Rust · WebRTC · Wayland / XWayland / X11",
      "hero.title": '只投一扇窗，<br /><span class="gradient-text">不搬整张桌面。</span>',
      "hero.sub": "<strong>wlcast</strong> 用纯 Rust WebRTC 将远端 Linux 的 Wayland / XWayland / X11 独立应用窗口直接投射到本地桌面，像原生浮窗一样丝滑交互——单路 SEI 帧同步 H.264 视频流，零 libwebrtc 依赖。",
      "hero.ctaStart": "快速上手",
      "hero.ctaReleases": "下载预编译版",
      "hero.ctaArch": "阅读架构文档 →",
      "demo.tabVideo": "动态演示视频",
      "demo.tabSandbox": "交互式沙盒",
      "demo.pause": "暂停",
      "demo.play": "播放",
      "demo.caption": "点击任意窗口，观察 SlackShelf Atlas 槽位与本地原生浮窗的帧同步关系",
      "demo.server": "无头 Wayland 合成器 + SlackShelf Atlas",
      "demo.client": "本地原生浮窗（macOS / Win / iOS / Android）",
      "feat.eyebrow": "为什么选择 WLCAST",
      "feat.title": "从第一性原理打造的无界多窗流式引擎",
      "feat.1.title": "真正无根多窗体验",
      "feat.1.desc": "每个远端 Wayland / XWayland / X11 窗口都映射为本地原生 OS 窗口，完整支持 CSD 标题栏协商、弹出菜单、指针光标、输入法、剪贴板图片与文件拖拽。",
      "feat.2.title": "单流 Atlas + SEI 帧级同步",
      "feat.2.desc": "所有窗口动态拼装进单路 <code>SlackShelfAtlas</code> 视频流（64px 冗余 + 16px 隔离边），每帧 H.264 均嵌入自定义 SEI <code>layout_epoch</code>，拖动缩放零撕裂。",
      "feat.3.title": "纯 Rust WebRTC（str0m）",
      "feat.3.desc": "基于 Sans-I/O <code>str0m</code>，彻底告别庞大 C++ libwebrtc。支持 NVENC / OpenH264 编码、VideoToolbox / Media Foundation 硬解与 HTTPS + Bearer 鉴权。",
      "feat.4.title": "零 GUI 无头核心引擎",
      "feat.4.desc": "<code>wlcast-core</code> 将传输、协议状态机与解码彻底解耦，<code>VideoOutputMode::EncodedAnnexB</code> 零拷贝 <code>Arc&lt;[u8]&gt;</code> 直通各平台原生硬解管线。",
      "feat.5.title": "UniFFI 原生跨端绑定",
      "feat.5.desc": "<code>wlcast-ffi</code> 暴露 <code>WlcastClient</code> 与 <code>WlcastEventHandler</code>，回调自带按 epoch 匹配好的 <code>FfiLayoutSnapshot</code>，一键生成 Swift / Kotlin 绑定。",
      "feat.6.title": "GPU / CPU 双后端 CLI",
      "feat.6.desc": "内置跨平台 <code>wlcast</code> CLI，默认 <code>wgpu</code> 零拷贝 YUV 着色器渲染，无 GPU 或虚拟机环境自动回退 <code>softbuffer</code> 软渲染。",
      "arch.eyebrow": "WORKSPACE 分层架构",
      "arch.title": "从底层线协议到全平台原生 App 的清晰分层",
      "arch.cli": "基于 <code>wlcast-core</code> + <code>winit</code> + <code>wgpu</code>/<code>softbuffer</code> 的轻量跨平台桌面 CLI。",
      "arch.ffi": "零 GUI <code>rlib</code>/<code>cdylib</code>/<code>staticlib</code> 绑定层，提供 <code>WlcastClient</code> 与 <code>uniffi-bindgen</code>。",
      "arch.server": "无头 Wayland / XWayland / X11 / Demo 服务端、NVENC &amp; OpenH264 编码与 HTTPS 信令。",
      "arch.core": "WebRTC 传输、可选 <code>audio</code> 特性、<code>EncodedAnnexB</code>/<code>RawPcmu</code> 透传与 <code>SessionState</code> 状态机。",
      "arch.atlas": "<code>SlackShelfAtlas</code> 图集分配器：64px slack、16px guard、5s 隐藏槽位保留与 epoch 递增。",
      "arch.proto": "二进制 <code>S2C</code>/<code>C2S</code>（<code>postcard</code>）、大块分片重组与 H.264 SEI <code>layout_epoch</code> RBSP 编解码。",
      "qs.eyebrow": "快速上手",
      "qs.title": "一分钟跑起服务端与客户端",
      "qs.tabRun": "启动服务端与 CLI",
      "qs.tabFfi": "生成 UniFFI 绑定",
      "qs.tabTest": "测试与校验",
      "qs.copy": "复制",
      "qs.copied": "已复制！",
      "eco.eyebrow": "生态蓝图",
      "eco.title": "一套 Rust 核心，全平台原生体验",
      "eco.live": "已上线",
      "eco.next": "规划中",
      "eco.coreDesc": "Rust 核心工作区：服务端、协议、图集、无头 <code>wlcast-core</code>、UniFFI <code>wlcast-ffi</code> 与桌面 CLI。",
      "eco.appleDesc": "Swift + Metal + VideoToolbox 打造的 macOS / iOS / iPadOS 原生客户端，经 <code>wlcast-ffi</code> 零拷贝硬解。",
      "eco.androidDesc": "Kotlin + MediaCodec Surface 硬解打造的 Android 手机与平板原生客户端。",
      "eco.winDesc": "WinUI 3 + Direct3D 11 + Media Foundation 硬解打造的 Windows 11 原生客户端。"
    }
  };

  let lang = "en";
  const langBtn = document.getElementById("lang-toggle");

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    langBtn.textContent = lang === "zh" ? "EN" : "中文";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (i18n[lang][key]) {
        el.innerHTML = i18n[lang][key];
      }
    });
  }

  langBtn.addEventListener("click", () => {
    applyLang(lang === "en" ? "zh" : "en");
    syncPlayLabel();
  });

  let epoch = 42;
  const epochEl = document.getElementById("epoch-val");
  const winEls = document.querySelectorAll("[data-win]");

  // Stage switcher (Video Demo <-> Interactive Sandbox)
  const stageTabs = document.querySelectorAll(".stage-tab");
  const stagePanes = document.querySelectorAll(".stage-pane");
  const video = document.getElementById("demo-video");
  const videoToggle = document.getElementById("video-toggle");
  const videoSpeed = document.getElementById("video-speed");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let wasPlayingBeforeSandbox = false;

  function videoEpochAt(sec) {
    if (sec >= 9.6) return 42;
    if (sec >= 7.3) return 45;
    if (sec >= 5.0) return 44;
    if (sec >= 2.6) return 43;
    return 42;
  }

  function syncPlayLabel() {
    if (!video || !videoToggle) return;
    videoToggle.textContent = video.paused ? i18n[lang]["demo.play"] : i18n[lang]["demo.pause"];
  }

  if (video && prefersReducedMotion) {
    video.pause();
  }
  syncPlayLabel();

  if (videoToggle && video) {
    videoToggle.addEventListener("click", () => {
      if (video.paused) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
      syncPlayLabel();
    });
    video.addEventListener("play", syncPlayLabel);
    video.addEventListener("pause", syncPlayLabel);
  }

  if (videoSpeed && video) {
    videoSpeed.addEventListener("click", () => {
      video.playbackRate = video.playbackRate === 1 ? 0.5 : 1;
      videoSpeed.textContent = video.playbackRate === 1 ? "1×" : "0.5×";
    });
  }

  stageTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("active")) return;
      const target = btn.getAttribute("data-stage");
      stageTabs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      stagePanes.forEach((p) => {
        p.classList.toggle("active", p.getAttribute("data-stage-pane") === target);
      });
      const isVideo = target === "video";
      if (videoToggle) videoToggle.style.display = isVideo ? "" : "none";
      if (videoSpeed) videoSpeed.style.display = isVideo ? "" : "none";

      if (isVideo) {
        if (video) {
          epochEl.textContent = `#${videoEpochAt(video.currentTime)}`;
          if (wasPlayingBeforeSandbox && !prefersReducedMotion) {
            video.play().catch(() => {});
          }
          wasPlayingBeforeSandbox = false;
          syncPlayLabel();
        }
      } else {
        epochEl.textContent = `#${epoch}`;
        if (video) {
          wasPlayingBeforeSandbox = !video.paused;
          if (!video.paused) video.pause();
        }
      }
    });
  });

  // Sync SEI epoch badge with video timestamp when video is active
  if (video) {
    video.addEventListener("timeupdate", () => {
      if (document.querySelector('.stage-pane[data-stage-pane="video"].active')) {
        epochEl.textContent = `#${videoEpochAt(video.currentTime)}`;
      }
    });
  }

  // Interactive Atlas <-> Native Window sync
  function focusWin(id) {
    epoch += 1;
    epochEl.textContent = `#${epoch}`;
    winEls.forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-win") === id);
    });
  }

  winEls.forEach((el) => {
    el.addEventListener("click", () => focusWin(el.getAttribute("data-win")));
  });

  // Scroll reveal for cards & sections
  const revealTargets = document.querySelectorAll(".card, .crate-card, .eco-card, .code-shell");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add("is-visible");
            const onEnd = (ev) => {
              if (ev.propertyName === "opacity") {
                el.classList.remove("reveal", "is-visible");
                el.removeEventListener("transitionend", onEnd);
              }
            };
            el.addEventListener("transitionend", onEnd);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  // Quick Start tabs + Copy
  const tabs = document.querySelectorAll(".tab");
  const panes = document.querySelectorAll(".code-pane");
  const copyBtn = document.getElementById("copy-code");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panes.forEach((p) => {
        p.classList.toggle("active", p.getAttribute("data-pane") === target);
      });
    });
  });

  copyBtn.addEventListener("click", async () => {
    const activePane = document.querySelector(".code-pane.active code");
    if (!activePane) return;
    try {
      await navigator.clipboard.writeText(activePane.textContent.trim());
      copyBtn.textContent = i18n[lang]["qs.copied"];
      setTimeout(() => {
        copyBtn.textContent = i18n[lang]["qs.copy"];
      }, 1500);
    } catch {
      // Clipboard unavailable in insecure context
    }
  });
})();
