(() => {
  const i18n = {
    en: {
      "nav.features": "Features",
      "nav.arch": "Architecture",
      "nav.start": "Quick Start",
      "nav.eco": "Ecosystem",
      "hero.badge": "Pure Rust · WebRTC + iroh QUIC · Wayland / XWayland / X11",
      "hero.title": 'Cast Linux windows,<br /><span class="gradient-text">not whole desktops.</span>',
      "hero.sub": "<strong>wlcast</strong> streams individual remote Wayland, XWayland, and X11 application windows directly onto your local desktop as native floating windows — over a single SEI-synchronized H.264 stream powered by pure-Rust WebRTC or iroh QUIC P2P/Relay.",
      "hero.ctaStart": "Get Started",
      "hero.ctaReleases": "Download Client",
      "hero.ctaArch": "Read Architecture →",
      "demo.tabVideo": "Video",
      "demo.tabSandbox": "Interactive",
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
      "feat.3.title": "Dual-Stack WebRTC &amp; iroh QUIC",
      "feat.3.desc": "Sans-I/O WebRTC via <code>str0m</code> plus <code>iroh</code> QUIC P2P/Relay with zero-config <code>wlcast-iroh:</code> tickets. Supports NVENC &amp; OpenH264 encoding, VideoToolbox &amp; Media Foundation hardware decode, and Bearer token auth.",
      "feat.4.title": "Headless Zero-GUI Core",
      "feat.4.desc": "<code>wlcast-core</code> decouples transport, protocol state, and decoding from any windowing library. <code>VideoOutputMode::EncodedAnnexB</code> hands raw <code>Arc&lt;[u8]&gt;</code> NALUs straight to native GPU decoders.",
      "feat.5.title": "Apple XCFramework &amp; Android JNI",
      "feat.5.desc": "<code>wlcast-ffi</code> exposes <code>WlcastClient</code> and <code>WlcastEventHandler</code> with pre-matched <code>FfiLayoutSnapshot</code> callbacks, shipping ready-to-use SwiftPM <code>WlcastFFI.xcframework</code> and Android <code>jniLibs</code> + Kotlin SDKs.",
      "feat.6.title": "Clean 3-Repo Architecture",
      "feat.6.desc": "Unidirectional split across <code>wlcast</code> (core &amp; mobile SDKs), <code>wlcast-server</code> (Linux Wayland/X11 host), and <code>wlcast-client</code> (Windows/macOS/Linux desktop app with <code>wgpu</code> &amp; <code>softbuffer</code> fallback).",
      "arch.eyebrow": "LAYERED ARCHITECTURE",
      "arch.title": "Clean unidirectional layers from wire protocol to native apps",
      "arch.cli": "Cross-platform desktop client built on <code>wlcast-core</code> + <code>winit</code> + <code>wgpu</code>/<code>softbuffer</code>.",
      "arch.ffi": "Zero-GUI <code>rlib</code>/<code>cdylib</code>/<code>staticlib</code> bindings with <code>WlcastClient</code>, SwiftPM package, and Kotlin JNI SDK.",
      "arch.server": "Headless Wayland / XWayland / X11 / Demo compositor, NVENC &amp; OpenH264 encoder, WebRTC + <code>--iroh</code>.",
      "arch.core": "WebRTC &amp; iroh dual-stack client engine, optional <code>audio</code>, <code>EncodedAnnexB</code> passthrough, and <code>SessionState</code>.",
      "arch.transport": "<code>ServerTransport</code> trait with <code>iroh</code> QUIC backend (bi-stream control, per-frame video uni-streams, datagram audio, tickets).",
      "arch.atlas": "<code>SlackShelfAtlas</code> shelf packer with 64px slack, 16px guard padding, 5s TTL retention, and epoch bumping.",
      "arch.proto": "Binary <code>S2C</code>/<code>C2S</code> (<code>postcard</code>), bulk chunk assembler, and H.264 SEI <code>layout_epoch</code> RBSP codec.",
      "qs.eyebrow": "QUICK START",
      "qs.title": "Up and streaming in under a minute",
      "qs.tabRun": "Server &amp; Client",
      "qs.tabFfi": "Mobile SDKs",
      "qs.tabTest": "Test &amp; Verify",
      "qs.copy": "Copy",
      "qs.copied": "Copied!",
      "eco.eyebrow": "ECOSYSTEM",
      "eco.title": "One Rust engine, native apps everywhere",
      "eco.live": "Live",
      "eco.next": "Planned",
      "eco.coreDesc": "Core Rust SDK: <code>proto</code>, <code>atlas</code>, <code>transport</code> (iroh), headless <code>core</code>, and <code>ffi</code> (Apple XCFramework &amp; Android JNI).",
      "eco.serverDesc": "Linux headless Wayland / XWayland / X11 compositor &amp; encoder with WebRTC and <code>iroh</code> QUIC P2P/Relay.",
      "eco.clientDesc": "Cross-platform desktop client for Windows, macOS &amp; Linux with <code>wgpu</code> GPU rendering and CPU fallback.",
      "eco.appleDesc": "Native macOS, iOS &amp; iPadOS client in SwiftUI + Metal + VideoToolbox, consuming <code>WlcastFFI.xcframework</code>.",
      "eco.androidDesc": "Native Android &amp; tablet client in Kotlin + Jetpack Compose + MediaCodec Surface over Android JNI SDK.",
      "eco.winDesc": "Native Windows 11 client with WinUI 3 + Direct3D 11 + Media Foundation hardware decode."
    },
    zh: {
      "nav.features": "核心特性",
      "nav.arch": "架构分层",
      "nav.start": "快速上手",
      "nav.eco": "多端生态",
      "hero.badge": "纯 Rust · WebRTC + iroh QUIC · Wayland / XWayland / X11",
      "hero.title": '只投一扇窗，<br /><span class="gradient-text">不搬整张桌面。</span>',
      "hero.sub": "<strong>wlcast</strong> 用纯 Rust WebRTC 与 iroh QUIC P2P/Relay 将远端 Linux 的 Wayland / XWayland / X11 独立应用窗口直接投射到本地桌面，像原生浮窗一样丝滑交互——单路 SEI 帧同步 H.264 视频流，零 libwebrtc 依赖。",
      "hero.ctaStart": "快速上手",
      "hero.ctaReleases": "下载桌面端",
      "hero.ctaArch": "阅读架构文档 →",
      "demo.tabVideo": "视频演示",
      "demo.tabSandbox": "交互体验",
      "demo.pause": "暂停",
      "demo.play": "播放",
      "demo.caption": "点击任意窗口，观察 SlackShelf Atlas 槽位与本地原生浮窗的帧同步关系",
      "demo.server": "无头 Wayland 合成器 + SlackShelf Atlas",
      "demo.client": "本地原生浮窗",
      "feat.eyebrow": "为什么选择 WLCAST",
      "feat.title": "从第一性原理打造的无界多窗流式引擎",
      "feat.1.title": "真正无根多窗体验",
      "feat.1.desc": "每个远端 Wayland / XWayland / X11 窗口都映射为本地原生 OS 窗口，完整支持 CSD 标题栏协商、弹出菜单、指针光标、输入法、剪贴板图片与文件拖拽。",
      "feat.2.title": "单流 Atlas + SEI 帧级同步",
      "feat.2.desc": "所有窗口动态拼装进单路 <code>SlackShelfAtlas</code> 视频流（64px 冗余 + 16px 隔离边），每帧 H.264 均嵌入自定义 SEI <code>layout_epoch</code>，拖动缩放零撕裂。",
      "feat.3.title": "WebRTC + iroh QUIC 双栈传输",
      "feat.3.desc": "Sans-I/O <code>str0m</code> WebRTC 与 <code>iroh</code> QUIC P2P/Relay 双栈并行，支持免公网 IP 的 <code>wlcast-iroh:</code> 票据直连、NVENC/OpenH264 编码与 VideoToolbox/MF 硬解。",
      "feat.4.title": "零 GUI 无头核心引擎",
      "feat.4.desc": "<code>wlcast-core</code> 将传输、协议状态机与解码彻底解耦，<code>VideoOutputMode::EncodedAnnexB</code> 零拷贝 <code>Arc&lt;[u8]&gt;</code> 直通各平台原生硬解管线。",
      "feat.5.title": "Apple XCFramework 与 Android JNI",
      "feat.5.desc": "<code>wlcast-ffi</code> 暴露 <code>WlcastClient</code> 与 <code>WlcastEventHandler</code>，开箱产出 SwiftPM <code>WlcastFFI.xcframework</code> 与 Android <code>jniLibs</code> + Kotlin SDK。",
      "feat.6.title": "清晰单向三仓架构",
      "feat.6.desc": "彻底拆分为 <code>wlcast</code>（核心与多端 SDK）、<code>wlcast-server</code>（Linux 无头服务端）与 <code>wlcast-client</code>（三平台桌面端，<code>wgpu</code> + <code>softbuffer</code> 双后端）。",
      "arch.eyebrow": "分层架构",
      "arch.title": "从底层线协议到全平台原生 App 的单向清晰分层",
      "arch.cli": "独立桌面端仓库，基于 <code>wlcast-core</code> + <code>winit</code> + <code>wgpu</code>/<code>softbuffer</code>。",
      "arch.ffi": "零 GUI 绑定层，直接产出 SwiftPM <code>WlcastFFI.xcframework</code> 与 Android JNI/Kotlin SDK。",
      "arch.server": "独立 Linux 服务端仓库：无头 Wayland/XWayland/X11 合成器、NVENC/OpenH264 与 WebRTC + <code>--iroh</code>。",
      "arch.core": "WebRTC 与 iroh 双栈客户端引擎、可选 <code>audio</code>、<code>EncodedAnnexB</code> 透传与 <code>SessionState</code> 状态机。",
      "arch.transport": "<code>ServerTransport</code> 传输抽象与 <code>iroh</code> QUIC 后端（控制 bi-stream、按帧视频 uni-stream、音频 Datagram 与票据）。",
      "arch.atlas": "<code>SlackShelfAtlas</code> 图集分配器：64px slack、16px guard、5s 隐藏槽位保留与 epoch 递增。",
      "arch.proto": "二进制 <code>S2C</code>/<code>C2S</code>（<code>postcard</code>）、大块分片重组与 H.264 SEI <code>layout_epoch</code> RBSP 编解码。",
      "qs.eyebrow": "快速上手",
      "qs.title": "一分钟跑起服务端与客户端",
      "qs.tabRun": "服务端与客户端",
      "qs.tabFfi": "打包移动端 SDK",
      "qs.tabTest": "测试与校验",
      "qs.copy": "复制",
      "qs.copied": "已复制！",
      "eco.eyebrow": "生态蓝图",
      "eco.title": "一套 Rust 核心，全平台原生体验",
      "eco.live": "已上线",
      "eco.next": "规划中",
      "eco.coreDesc": "核心与多端 SDK：<code>proto</code>、<code>atlas</code>、<code>transport</code>（iroh）、无头 <code>core</code> 与 <code>ffi</code>（Apple XCFramework / Android JNI）。",
      "eco.serverDesc": "Linux 无头 Wayland / XWayland / X11 服务端与编码器，支持 WebRTC 及 <code>iroh</code> QUIC 穿透。",
      "eco.clientDesc": "Windows / macOS / Linux 跨平台桌面端，默认 <code>wgpu</code> 零拷贝渲染并支持 CPU 软渲染回退。",
      "eco.appleDesc": "SwiftUI + Metal + VideoToolbox 打造的 macOS / iOS / iPadOS 原生客户端，直接引入 <code>WlcastFFI.xcframework</code>。",
      "eco.androidDesc": "Kotlin + Jetpack Compose + MediaCodec Surface 硬解打造的 Android 手机与平板原生客户端。",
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

  function syncPlayLabel() {
    if (!video || !videoToggle) return;
    videoToggle.textContent = video.paused ? i18n[lang]["demo.play"] : i18n[lang]["demo.pause"];
  }

  if (video && prefersReducedMotion) {
    video.autoplay = false;
    video.pause();
  }
  syncPlayLabel();

  function playVideo() {
    video.play().catch((error) => {
      if (error.name !== "AbortError") console.warn("Demo playback failed", error);
      syncPlayLabel();
    });
  }

  if (videoToggle && video) {
    videoToggle.addEventListener("click", () => {
      if (video.paused) {
        playVideo();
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
      if (btn.getAttribute("aria-pressed") === "true") return;
      const target = btn.getAttribute("aria-controls");
      stageTabs.forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      stagePanes.forEach((p) => {
        p.hidden = p.id !== target;
      });
      const isVideo = target === "video-view";
      videoToggle.hidden = !isVideo;
      videoSpeed.hidden = !isVideo;
      document.querySelector(".epoch-badge").hidden = isVideo;

      if (isVideo) {
        if (video) {
          if (wasPlayingBeforeSandbox && !prefersReducedMotion) {
            playVideo();
          }
          wasPlayingBeforeSandbox = false;
          syncPlayLabel();
        }
      } else {
        if (video) {
          wasPlayingBeforeSandbox = !video.paused;
          if (!video.paused) video.pause();
        }
      }
    });
  });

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
