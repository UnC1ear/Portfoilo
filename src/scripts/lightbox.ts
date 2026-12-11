import { isSafeImageSrc } from '@/lib/url';

export interface LightboxItem {
  src: string;
  alt: string;
}

function parseLightboxItems(raw: string | undefined): LightboxItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is LightboxItem =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as LightboxItem).src === 'string' &&
        typeof (item as LightboxItem).alt === 'string' &&
        isSafeImageSrc((item as LightboxItem).src),
    );
  } catch {
    return [];
  }
}

export function initLightbox(): void {
  const dialog = document.getElementById('work-lightbox') as HTMLDialogElement | null;
  const imgEl = document.getElementById('lightbox-img') as HTMLImageElement | null;
  const counterEl = document.getElementById('lightbox-counter');
  const captionEl = document.getElementById('lightbox-caption');
  const stageEl = document.getElementById('lightbox-stage');
  const closeBtn = document.getElementById('lightbox-close') as HTMLButtonElement | null;
  const zoomInBtn = document.getElementById('lightbox-zoom-in') as HTMLButtonElement | null;
  const zoomOutBtn = document.getElementById('lightbox-zoom-out') as HTMLButtonElement | null;
  const zoomResetBtn = document.getElementById('lightbox-zoom-reset') as HTMLButtonElement | null;

  if (
    !dialog ||
    !imgEl ||
    !counterEl ||
    !captionEl ||
    !stageEl ||
    !closeBtn ||
    !zoomInBtn ||
    !zoomOutBtn ||
    !zoomResetBtn
  ) {
    return;
  }

  const items = parseLightboxItems(dialog.dataset.items);
  if (items.length === 0) return;

  const prevBtn = document.getElementById('lightbox-prev') as HTMLButtonElement | null;
  const nextBtn = document.getElementById('lightbox-next') as HTMLButtonElement | null;

  let currentIndex = 0;
  let scale = 1;
  let panX = 0;
  let panY = 0;
  let isDragging = false;
  let didDrag = false;
  let startX = 0;
  let startY = 0;
  let dragOriginX = 0;
  let dragOriginY = 0;
  let touchStartX = 0;
  let touchStartY = 0;
  let lastTrigger: HTMLElement | null = null;

  const applyTransform = (animate = true) => {
    imgEl.style.transition = animate ? 'transform 0.2s ease-out' : 'none';
    imgEl.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${scale})`;
    imgEl.style.cursor = scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in';
    zoomResetBtn.textContent = `${Math.round(scale * 100)}%`;
  };

  const resetZoom = () => {
    scale = 1;
    panX = 0;
    panY = 0;
    applyTransform(true);
  };

  const setZoom = (nextScale: number) => {
    scale = Math.min(3, Math.max(1, Number(nextScale.toFixed(2))));
    if (scale === 1) {
      panX = 0;
      panY = 0;
    }
    applyTransform(true);
  };

  const show = (index: number) => {
    currentIndex = ((index % items.length) + items.length) % items.length;
    const item = items[currentIndex];
    resetZoom();
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    counterEl.textContent = `${currentIndex + 1} / ${items.length}`;
    captionEl.textContent = item.alt;
  };

  const openAt = (index: number, trigger: HTMLElement | null) => {
    lastTrigger = trigger;
    show(index);
    if (!dialog.open) {
      dialog.showModal();
    }
    closeBtn.focus();
  };

  document.querySelectorAll<HTMLElement>('[data-lightbox-trigger]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const idx = Number(trigger.dataset.lightboxIndex || '0');
      openAt(Number.isFinite(idx) ? idx : 0, trigger);
    });
  });

  closeBtn.addEventListener('click', () => dialog.close());
  prevBtn?.addEventListener('click', () => show(currentIndex - 1));
  nextBtn?.addEventListener('click', () => show(currentIndex + 1));
  zoomInBtn.addEventListener('click', () => setZoom(scale + 0.5));
  zoomOutBtn.addEventListener('click', () => setZoom(scale - 0.5));
  zoomResetBtn.addEventListener('click', resetZoom);

  dialog.addEventListener('close', () => {
    resetZoom();
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  });

  stageEl.addEventListener('click', (e) => {
    if (e.target === stageEl) {
      dialog.close();
    }
  });

  imgEl.addEventListener('click', (e) => {
    e.stopPropagation();
    if (didDrag) {
      didDrag = false;
      return;
    }
    setZoom(scale > 1 ? 1 : 2);
  });

  imgEl.addEventListener('pointerdown', (e) => {
    if (scale <= 1) return;
    isDragging = true;
    didDrag = false;
    dragOriginX = e.clientX;
    dragOriginY = e.clientY;
    startX = e.clientX - panX;
    startY = e.clientY - panY;
    imgEl.setPointerCapture(e.pointerId);
    applyTransform(false);
  });

  imgEl.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const nextX = e.clientX - startX;
    const nextY = e.clientY - startY;
    if (Math.hypot(e.clientX - dragOriginX, e.clientY - dragOriginY) > 4) {
      didDrag = true;
    }
    panX = nextX;
    panY = nextY;
    applyTransform(false);
  });

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    applyTransform(false);
  };
  imgEl.addEventListener('pointerup', endDrag);
  imgEl.addEventListener('pointercancel', endDrag);

  stageEl.addEventListener(
    'wheel',
    (e) => {
      if (!dialog.open || e.deltaY === 0) return;
      e.preventDefault();
      setZoom(scale + (e.deltaY < 0 ? 0.25 : -0.25));
    },
    { passive: false },
  );

  stageEl.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    },
    { passive: true },
  );

  stageEl.addEventListener(
    'touchend',
    (e) => {
      if (scale > 1 || items.length <= 1 || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
        show(dx > 0 ? currentIndex - 1 : currentIndex + 1);
      }
    },
    { passive: true },
  );

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      if (items.length > 1) {
        e.preventDefault();
        show(currentIndex - 1);
      }
    } else if (e.key === 'ArrowRight') {
      if (items.length > 1) {
        e.preventDefault();
        show(currentIndex + 1);
      }
    } else if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      setZoom(scale + 0.5);
    } else if (e.key === '-' || e.key === '_') {
      e.preventDefault();
      setZoom(scale - 0.5);
    } else if (e.key === '0') {
      e.preventDefault();
      resetZoom();
    }
  });
}
