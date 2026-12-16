(function () {
  var btn = document.getElementById('mobile-menu-btn');
  var panel = document.getElementById('mobile-panel');
  if (btn && panel) {
    btn.addEventListener('click', function () {
      var open = panel.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? '关闭' : '菜单';
    });
  }

  // Animated 3D Perspective Cyber Grid & Vertical Data Beams Background
  (function initDynamicBackground() {
    if (!document.body || !window.requestAnimationFrame) return;
    var canvas = document.createElement('canvas');
    canvas.className = 'electric-bg-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(canvas, document.body.firstChild);

    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var w = 0;
    var h = 0;
    var gridOffset = 0;
    var beams = [];

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createBeam() {
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        len: 50 + Math.random() * 110,
        speed: 1.4 + Math.random() * 2.4,
        alpha: 0.12 + Math.random() * 0.25,
        isAmber: Math.random() < 0.22
      };
    }

    resize();
    for (var i = 0; i < 24; i++) beams.push(createBeam());
    window.addEventListener('resize', resize);

    function frame() {
      ctx.clearRect(0, 0, w, h);

      var horizonY = h * 0.42;
      var vanishX = w * 0.5;

      // Subtle horizon glow
      var grad = ctx.createRadialGradient(vanishX, horizonY, 10, vanishX, horizonY, Math.max(w, h) * 0.65);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.14)');
      grad.addColorStop(1, 'rgba(9, 13, 22, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // 3D Perspective floor grid lines
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.13)';
      ctx.lineWidth = 1;

      var numRays = 18;
      for (var r = -numRays; r <= numRays; r++) {
        var bottomX = vanishX + r * (w * 0.085);
        ctx.beginPath();
        ctx.moveTo(vanishX, horizonY);
        ctx.lineTo(bottomX, h);
        ctx.stroke();
      }

      gridOffset = (gridOffset + 0.45) % 40;
      for (var d = 1; d <= 16; d++) {
        var progress = (d * 40 + gridOffset) / 640;
        var y = horizonY + Math.pow(progress, 2.15) * (h - horizonY);
        if (y > h) continue;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.strokeStyle = 'rgba(56, 189, 248, ' + (0.04 + progress * 0.16).toFixed(3) + ')';
        ctx.stroke();
      }
      ctx.restore();

      // Rising / falling vertical data beams in upper sky
      for (var i = 0; i < beams.length; i++) {
        var b = beams[i];
        b.y -= b.speed;
        if (b.y + b.len < 0) {
          b.y = h + 20;
          b.x = Math.random() * w;
        }
        var bGrad = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.len);
        var rgb = b.isAmber ? '251, 191, 36' : '56, 189, 248';
        bGrad.addColorStop(0, 'rgba(' + rgb + ', ' + b.alpha.toFixed(3) + ')');
        bGrad.addColorStop(1, 'rgba(' + rgb + ', 0)');
        ctx.strokeStyle = bGrad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x, b.y + b.len);
        ctx.stroke();
      }

      if (!reduceMotion) {
        window.requestAnimationFrame(frame);
      }
    }

    window.requestAnimationFrame(frame);
  })();

  // Contact Modal
  var contactBtn = document.getElementById('contact-modal-btn');
  if (!contactBtn) return;

  var contactHref = contactBtn.getAttribute('data-contact-href') || 'contact/index.html';
  var backdrop = null;

  function copyValue(text, triggerBtn) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
    } else {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
    }
    var orig = triggerBtn.textContent;
    triggerBtn.textContent = '已复制';
    setTimeout(function () { triggerBtn.textContent = orig; }, 1800);
  }

  function ensureModal() {
    if (backdrop) return backdrop;
    backdrop = document.createElement('div');
    backdrop.className = 'contact-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'contact-modal-title');
    backdrop.innerHTML =
      '<div class="contact-modal">' +
        '<div class="contact-modal-head">' +
          '<div>' +
            '<span class="badge" style="margin-bottom:0.35rem">官方联络通道</span>' +
            '<h2 id="contact-modal-title">联络我们 · 商务合作与内容反馈</h2>' +
          '</div>' +
          '<button type="button" class="contact-modal-close" id="contact-modal-close-btn">关闭</button>' +
        '</div>' +
        '<p style="margin:0;font-size:0.88rem;color:var(--ink-secondary)">如需机场评测收录申请、商务广告合作、内容勘误或技术问题反馈，欢迎通过以下官方渠道直接联系编辑部：</p>' +
        '<div class="contact-channel-list">' +
          '<div class="contact-channel-card">' +
            '<div><span class="contact-channel-label">Gmail 官方邮箱</span><span class="contact-channel-val">xintangtang888@gmail.com</span></div>' +
            '<div class="action-pair">' +
              '<button type="button" class="btn btn-secondary btn-sm" data-copy-text="xintangtang888@gmail.com">复制</button>' +
              '<a class="btn btn-primary btn-sm" href="mailto:xintangtang888@gmail.com">发送 Gmail</a>' +
            '</div>' +
          '</div>' +
          '<div class="contact-channel-card">' +
            '<div><span class="contact-channel-label">Telegram (Tlg) 在线联络</span><span class="contact-channel-val">@xintangtang</span></div>' +
            '<div class="action-pair">' +
              '<button type="button" class="btn btn-secondary btn-sm" data-copy-text="@xintangtang">复制</button>' +
              '<a class="btn btn-primary btn-sm" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer">打开 Telegram</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;font-size:0.82rem;color:var(--ink-muted);border-top:1px solid var(--border);padding-top:0.85rem">' +
          '<span>请勿在消息中发送个人订阅链接或账号密码</span>' +
          '<a href="' + contactHref + '">查看完整联络说明 →</a>' +
        '</div>' +
      '</div>';

    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) backdrop.classList.remove('is-open');
    });
    var closeBtn = backdrop.querySelector('#contact-modal-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        backdrop.classList.remove('is-open');
      });
    }
    backdrop.querySelectorAll('button[data-copy-text]').forEach(function (cpBtn) {
      cpBtn.addEventListener('click', function () {
        copyValue(cpBtn.getAttribute('data-copy-text'), cpBtn);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
        backdrop.classList.remove('is-open');
      }
    });
    return backdrop;
  }

  contactBtn.addEventListener('click', function () {
    ensureModal().classList.add('is-open');
  });
})();
