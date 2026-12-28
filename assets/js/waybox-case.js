(() => {
  // Rebuild the status area from real background colors, not mirrored UI pixels.
  // A narrow top strip avoids absorbing text/icons deeper in the screenshot.
  const statusCanvas = document.createElement('canvas');
  statusCanvas.width = 56;
  statusCanvas.height = 1;
  const statusContext = statusCanvas.getContext('2d', { willReadFrequently: true });
  function statusBackground(image, { dark = false, dim = 1, padded = false, bottom = false } = {}) {
    const width = image.videoWidth || image.naturalWidth;
    const height = image.videoHeight || image.naturalHeight;
    const strip = Math.max(2, Math.round(width * .014));
    const x = Math.max(1, Math.round(width * .008));
    const y = bottom ? Math.max(1, height - strip - 1) : padded ? Math.round(width * .1314) + 2 : 1;
    statusContext.clearRect(0, 0, 56, 1);
    statusContext.drawImage(image, x, y, width - 2*x, strip, 0, 0, 56, 1);
    const pixels = statusContext.getImageData(0, 0, 56, 1).data;
    const colors = Array.from({ length: 7 }, (_, group) =>
      [0, 1, 2].map(channel => {
        let sum = 0, weight = 0;
        for (let i = group*8; i < (group+1)*8; i++) {
          const alpha = pixels[i*4+3] / 255;
          sum += pixels[i*4+channel] * alpha;
          weight += alpha;
        }
        return weight ? sum/weight*dim : 0;
      }));
    const mean = [0, 1, 2].map(c => colors.reduce((sum, color) => sum + color[c], 0) / colors.length);
    const spread = Math.max(...[0, 1, 2].map(c =>
      Math.max(...colors.map(color => color[c])) - Math.min(...colors.map(color => color[c]))));
    const rgb = color => 'rgb(' + color.map(Math.round).join(', ') + ')';
    const luma = mean[0]*.2126 + mean[1]*.7152 + mean[2]*.0722;
    if (dark || luma < 85 || spread < 12) return rgb(mean);
    return 'linear-gradient(90deg, ' + colors.map((color, i) =>
      rgb(color) + ' ' + ((i + .5) / colors.length * 100).toFixed(1) + '%').join(', ') + ')';
  }
  document.querySelectorAll('.wb-phone:not(.wb-phone-video) .wb-phone-content').forEach(content => {
    const images = [...content.querySelectorAll('img')];
    if (!images.length || !statusContext) return;
    const connect = content.closest('.wb-connect');
    const setStatus = (image, property, options) => {
      const apply = () => {
        try {
          content.style.setProperty(property, statusBackground(image, options));
          content.classList.add('wb-status-sampled');
        } catch (_) { /* Keep the per-screen fallback when sampling is unavailable. */ }
      };
      if (image.complete && image.naturalWidth) apply();
      else image.addEventListener('load', apply, { once: true });
    };
    if (connect) {
      // Match the dimmed Home behind the connection sheet.
      const backdrop = new Image();
      setStatus(backdrop, '--wb-status-fill', { dim: .6 });
      backdrop.src = new URL('Waybox/ui-1227-1.5x/vlog-home-start.png', document.baseURI).href;
    } else {
      setStatus(images[0], '--wb-status-fill', {});
      if (images[1]) setStatus(images[1], '--wb-status-dark-fill', { dark: true });
    }
  });

  // Both padded comparison recordings and edge-trimmed raw generation clips
  // use the same per-frame background sampling. Raw clips also match the bottom
  // safe area to the actual bottom edge, without stretching the recorded UI.
  document.querySelectorAll('.wb-phone-video .wb-phone-content').forEach(content => {
    const video = content.querySelector('video');
    if (!video || !statusContext) return;
    const raw = Boolean(content.closest('.wb-raw-video'));
    let lastFill = '';
    let lastBottom = '';
    let pendingFrame = null;
    function updateStatus(source) {
      try {
        const fill = statusBackground(source, { padded: !raw });
        const bottomFill = raw ? statusBackground(source, { bottom: true }) : '';
        // A not-yet-painted offscreen video can report a blank canvas frame.
        // Retain the poster or last valid colors until a real frame is decoded.
        if (raw && fill === 'rgb(0, 0, 0)' && bottomFill === 'rgb(0, 0, 0)') return;
        if (fill !== lastFill) {
          content.style.setProperty('--wb-status-fill', fill);
          content.classList.add('wb-status-sampled');
          lastFill = fill;
        }
        if (raw && bottomFill !== lastBottom) {
          content.style.setProperty('--wb-status-bottom-fill', bottomFill);
          lastBottom = bottomFill;
        }
      } catch (_) { /* Keep the existing video when pixel access is unavailable. */ }
    }
    const poster = new Image();
    poster.onload = () => { if (!lastFill || video.readyState < 2) updateStatus(poster); };
    poster.src = video.poster;
    if (video.readyState >= 2) updateStatus(video);
    const sampleFrame = () => {
      pendingFrame = null;
      if (video.readyState >= 2) updateStatus(video);
      if (!video.paused && !video.ended) requestFrame();
    };
    function requestFrame() {
      if (pendingFrame !== null) return;
      pendingFrame = video.requestVideoFrameCallback
        ? video.requestVideoFrameCallback(sampleFrame)
        : requestAnimationFrame(sampleFrame);
    }
    video.addEventListener('play', requestFrame);
    for (const name of ['loadeddata', 'seeked', 'pause', 'ended']) {
      video.addEventListener(name, () => {
        if (video.readyState >= 2) updateStatus(video);
      });
    }
  });

  const toggle = document.querySelector('.wb-switch');
  const kit = document.querySelector('.wb-kit');
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-checked', String(!kit.classList.toggle('is-dark')));
  });

  const choices = document.querySelectorAll('.wb-choices button');
  choices.forEach(choice => {
    choice.addEventListener('click', () => {
      choices.forEach(button => {
        const selected = button === choice;
        button.setAttribute('aria-pressed', String(selected));
        document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
      });
    });
  });

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const comparison = document.querySelector('.wb-compare');
  const comparisonVideos = [...comparison.querySelectorAll('.wb-flow-video')];
  const players = [...comparison.querySelectorAll('.wb-phone-video')].map(phone => ({
    phone,
    video: phone.querySelector('video'),
    toggle: phone.querySelector('.wb-player-toggle'),
    progress: phone.querySelector('.wb-player-progress'),
    replay: phone.querySelector('.wb-player-replay')
  }));
  let comparisonVisible = false;
  let comparisonStarted = false;
  let comparisonPaused = reduced.matches;
  let activeSlider = null;

  const isComparisonPlaying = () => comparisonVideos.some(video => !video.paused && !video.ended);
  const isComparisonFinished = () => comparisonVideos.every(video => video.ended);
  function syncComparisonControls() {
    const playing = isComparisonPlaying();
    for (const { phone, video, toggle, progress } of players) {
      phone.classList.toggle('is-playing', playing);
      toggle.setAttribute('aria-label', playing ? 'Pause comparison' : 'Play comparison');
      toggle.title = playing ? 'Pause' : 'Play';
      if (Number.isFinite(video.duration) && video.duration > 0) {
        progress.disabled = false;
        progress.max = video.duration;
        if (progress !== activeSlider) progress.value = Math.min(video.currentTime, video.duration);
        const time = Number(progress.value);
        progress.style.setProperty('--wb-progress', (time / video.duration * 100) + '%');
        progress.setAttribute('aria-valuetext', `${time.toFixed(1)} of ${video.duration.toFixed(1)} seconds`);
      }
    }
  }
  function resumeComparison() {
    comparisonVideos.forEach(video => {
      if (!video.ended) video.play().catch(syncComparisonControls);
    });
  }
  function pauseComparison() {
    comparisonVideos.forEach(video => video.pause());
    syncComparisonControls();
  }
  function playComparison() {
    comparisonStarted = true;
    comparisonPaused = false;
    comparisonVideos.forEach(video => {
      video.currentTime = 0;
      video.play().catch(syncComparisonControls);
    });
  }
  function toggleComparison() {
    if (isComparisonPlaying()) {
      comparisonPaused = true;
      pauseComparison();
    } else if (!comparisonStarted || isComparisonFinished()) {
      playComparison();
    } else {
      comparisonPaused = false;
      resumeComparison();
    }
  }
  function seekComparison(time) {
    comparisonStarted = true;
    comparisonPaused = true;
    pauseComparison();
    comparisonVideos.forEach(video => {
      video.currentTime = Math.min(time, Number.isFinite(video.duration) ? video.duration : time);
    });
    syncComparisonControls();
  }
  function syncComparisonVisibility() {
    if (!comparisonVisible || document.hidden) {
      pauseComparison();
    } else if (!comparisonPaused && !reduced.matches) {
      if (!comparisonStarted || isComparisonFinished()) playComparison();
      else resumeComparison();
    }
  }
  players.forEach(({ video, toggle, progress, replay }) => {
    toggle.addEventListener('click', toggleComparison);
    replay.addEventListener('click', playComparison);
    video.addEventListener('click', toggleComparison);
    progress.addEventListener('pointerdown', () => {
      activeSlider = progress;
      comparisonPaused = true;
      pauseComparison();
    });
    progress.addEventListener('input', () => seekComparison(Number(progress.value)));
    const endSeek = () => {
      if (activeSlider === progress) activeSlider = null;
      syncComparisonControls();
    };
    progress.addEventListener('change', endSeek);
    progress.addEventListener('pointerup', endSeek);
    progress.addEventListener('pointercancel', endSeek);
    for (const event of ['loadedmetadata', 'durationchange', 'timeupdate', 'seeked', 'play', 'pause']) {
      video.addEventListener(event, syncComparisonControls);
    }
    video.addEventListener('ended', () => {
      // The faster path holds its result until the slower path finishes.
      if (isComparisonFinished() && comparisonVisible && !document.hidden && !comparisonPaused && !reduced.matches) {
        playComparison();
      } else {
        syncComparisonControls();
      }
    });
  });
  syncComparisonControls();
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      comparisonPaused = true;
      pauseComparison();
    }
  });
  document.addEventListener('visibilitychange', syncComparisonVisibility);
  if ('IntersectionObserver' in window) {
    const comparisonObserver = new IntersectionObserver(entries => {
      comparisonVisible = entries.some(entry => entry.intersectionRatio >= .35);
      syncComparisonVisibility();
    }, { threshold: .35 });
    comparisonObserver.observe(comparison);
  }

  const gallery = document.querySelector('.wb-video-gallery');
  if (gallery) {
    const video = gallery.querySelector('video');
    const nav = gallery.querySelector('.wb-video-nav');
    const position = gallery.querySelector('.wb-video-count');
    const clips = ['d01', 'c01', 'e74', 'e62', 'e11'];
    const mediaBase = 'Waybox/vlog-openings/';
    let clipIndex = 0;
    let inView = false;
    let started = false;
    let resumeMuted = false;
    nav.hidden = false;

    function playClip() {
      video.play().catch(() => {});
    }
    function selectClip(index, shouldPlay) {
      clipIndex = (index + clips.length) % clips.length;
      video.pause();
      video.src = mediaBase + clips[clipIndex] + '.mp4';
      video.load();
      position.textContent = (clipIndex + 1) + ' / ' + clips.length;
      video.setAttribute('aria-label', 'AI-generated vlog opening ' + (clipIndex + 1) + ' of ' + clips.length);
      if (shouldPlay) playClip();
    }
    nav.querySelectorAll('[data-video-move]').forEach(button => {
      button.addEventListener('click', () => {
        started = true;
        resumeMuted = false;
        selectClip(clipIndex + Number(button.dataset.videoMove), true);
      });
    });
    video.addEventListener('play', () => { started = true; });
    video.addEventListener('ended', () => {
      if (inView && clipIndex < clips.length - 1) selectClip(clipIndex + 1, true);
    });
    function pauseOffscreen() {
      resumeMuted = !video.paused && video.muted && !video.ended;
      if (!video.paused) video.pause();
    }
    function maybePlay() {
      if (!inView || document.hidden || reduced.matches) return;
      if (!started || resumeMuted) {
        started = true;
        resumeMuted = false;
        playClip();
      }
    }
    if ('IntersectionObserver' in window) {
      const galleryObserver = new IntersectionObserver(entries => {
        inView = entries.some(entry => entry.intersectionRatio >= .5);
        if (inView) maybePlay();
        else pauseOffscreen();
      }, { threshold: .5 });
      galleryObserver.observe(video);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pauseOffscreen();
      else maybePlay();
    });
  }

  // Play the visible generation moments in order, rather than competing for
  // attention with three simultaneous animations. Visitors can replay any one.
  const generationCards = [...document.querySelectorAll('.wb-generation-card')];
  const generation = generationCards.map(card => ({
    card,
    phone: card.querySelector('.wb-phone-video'),
    video: card.querySelector('video'),
    toggle: card.querySelector('.wb-player-toggle'),
    replay: card.querySelector('.wb-player-replay'),
    progress: card.querySelector('.wb-player-progress'),
    label: card.querySelector('strong').textContent.toLowerCase(),
    visible: false
  }));
  let generationManual = false;
  let activeGeneration = null;
  function updateGeneration(item) {
    const { phone, video, toggle, progress, label } = item;
    const playing = !video.paused && !video.ended;
    phone.classList.toggle('is-playing', playing);
    toggle.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + label);
    if (Number.isFinite(video.duration) && video.duration > 0) {
      progress.disabled = false;
      progress.max = video.duration;
      if (!item.seeking) progress.value = video.currentTime;
      progress.style.setProperty('--wb-progress', (Number(progress.value) / video.duration * 100) + '%');
      progress.setAttribute('aria-valuetext', video.currentTime.toFixed(1) + ' of ' + video.duration.toFixed(1) + ' seconds');
    }
  }
  function playGeneration(item, restart = false) {
    generation.forEach(other => { if (other !== item) other.video.pause(); });
    activeGeneration = item;
    if (restart || item.video.ended) item.video.currentTime = 0;
    item.video.play().catch(() => updateGeneration(item));
  }
  function autoGeneration() {
    if (document.hidden || reduced.matches || generationManual) return;
    if (activeGeneration && activeGeneration.visible && !activeGeneration.video.ended) {
      if (activeGeneration.video.paused) playGeneration(activeGeneration);
      return;
    }
    const next = generation.find(item => item.visible && !item.video.ended);
    if (next) playGeneration(next);
  }
  generation.forEach(item => {
    const { video, toggle, replay, progress } = item;
    const switchPlayback = () => {
      generationManual = true;
      if (!video.paused && !video.ended) video.pause();
      else playGeneration(item);
    };
    toggle.addEventListener('click', switchPlayback);
    video.addEventListener('click', switchPlayback);
    replay.addEventListener('click', () => {
      generationManual = true;
      playGeneration(item, true);
    });
    progress.addEventListener('pointerdown', () => {
      item.seeking = true;
      generationManual = true;
      video.pause();
    });
    progress.addEventListener('input', () => {
      generationManual = true;
      video.pause();
      video.currentTime = Number(progress.value);
      updateGeneration(item);
    });
    for (const event of ['change', 'pointerup', 'pointercancel']) {
      progress.addEventListener(event, () => { item.seeking = false; updateGeneration(item); });
    }
    for (const event of ['loadedmetadata', 'durationchange', 'timeupdate', 'seeked', 'play', 'pause', 'ended']) {
      video.addEventListener(event, () => updateGeneration(item));
    }
    video.addEventListener('ended', autoGeneration);
    updateGeneration(item);
  });
  if ('IntersectionObserver' in window) {
    const generationObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const item = generation.find(item => item.phone === entry.target);
        item.visible = entry.intersectionRatio >= .45;
        if (!item.visible) item.video.pause();
      }
      autoGeneration();
    }, { threshold: .45 });
    generation.forEach(item => generationObserver.observe(item.phone));
    const editorObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= .45) {
          entry.target.classList.add('preview');
          editorObserver.unobserve(entry.target);
        }
      }
    }, { threshold: .45 });
    const editor = document.querySelector('.wb-editor');
    if (editor) editorObserver.observe(editor);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) generation.forEach(item => item.video.pause());
    else autoGeneration();
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) generation.forEach(item => item.video.pause());
    else autoGeneration();
  });
})();
