import { compareWorkMeta, isWorkSortMode, type WorkSortMode } from '@/lib/work-sort';

export function initWorksFilter(): void {
  const grid = document.getElementById('works-grid');
  const searchInput = document.getElementById('works-search') as HTMLInputElement | null;
  const sortSelect = document.getElementById('works-sort') as HTMLSelectElement | null;
  const countEl = document.getElementById('works-count');
  const emptyEl = document.getElementById('works-empty');
  const resetBtn = document.getElementById('works-reset');
  const filterBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-filter-btn]'),
  );
  const items = Array.from(
    document.querySelectorAll<HTMLLIElement>('[data-work-item]'),
  );

  if (!grid) return;

  const validCategories = new Set(
    filterBtns.map((btn) => btn.dataset.category || 'all'),
  );

  let activeCategory = 'all';
  let searchQuery = '';
  let sortMode: WorkSortMode = 'manual';

  const readUrlParams = () => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    const q = params.get('q');
    const sort = params.get('sort');

    if (cat && validCategories.has(cat)) {
      activeCategory = cat;
    }
    if (q) {
      searchQuery = q;
      if (searchInput) searchInput.value = q;
    }
    if (isWorkSortMode(sort)) {
      sortMode = sort;
      if (sortSelect) sortSelect.value = sort;
    }
  };

  const syncUrlParams = () => {
    const params = new URLSearchParams();
    if (activeCategory !== 'all') params.set('category', activeCategory);
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (sortMode !== 'manual') params.set('sort', sortMode);

    const qs = params.toString();
    const nextUrl = qs
      ? `${window.location.pathname}?${qs}`
      : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);
  };

  const applyFiltersAndSort = (updateUrl = true) => {
    filterBtns.forEach((btn) => {
      const cat = btn.dataset.category || 'all';
      btn.setAttribute('aria-pressed', String(cat === activeCategory));
    });

    const toSafeNumber = (raw: string | undefined): number => {
      const n = Number(raw || '0');
      return Number.isFinite(n) ? n : 0;
    };

    const sorted = [...items].sort((a, b) =>
      compareWorkMeta(
        {
          order: toSafeNumber(a.dataset.order),
          dateMs: toSafeNumber(a.dataset.date),
          id: a.dataset.id,
        },
        {
          order: toSafeNumber(b.dataset.order),
          dateMs: toSafeNumber(b.dataset.date),
          id: b.dataset.id,
        },
        sortMode,
      ),
    );

    const query = searchQuery.trim().toLowerCase();
    let visibleCount = 0;

    sorted.forEach((item) => {
      const cat = item.dataset.category || '';
      const haystack = item.dataset.search || '';
      const matchesCat = activeCategory === 'all' || cat === activeCategory;
      const matchesSearch = !query || haystack.includes(query);
      const visible = matchesCat && matchesSearch;

      item.hidden = !visible;
      if (visible) visibleCount += 1;
      grid.appendChild(item);
    });

    if (countEl) {
      const template = countEl.dataset.template || '{count}';
      countEl.textContent = template.replaceAll('{count}', String(visibleCount));
    }
    if (emptyEl) {
      emptyEl.hidden = visibleCount > 0;
    }
    if (updateUrl) {
      syncUrlParams();
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category || 'all';
      applyFiltersAndSort(true);
    });
  });

  searchInput?.addEventListener('input', () => {
    searchQuery = searchInput.value;
    applyFiltersAndSort(true);
  });

  sortSelect?.addEventListener('change', () => {
    if (isWorkSortMode(sortSelect.value)) {
      sortMode = sortSelect.value;
      applyFiltersAndSort(true);
    }
  });

  resetBtn?.addEventListener('click', () => {
    activeCategory = 'all';
    searchQuery = '';
    sortMode = 'manual';
    if (searchInput) searchInput.value = '';
    if (sortSelect) sortSelect.value = 'manual';
    applyFiltersAndSort(true);
  });

  readUrlParams();
  applyFiltersAndSort(false);
}
