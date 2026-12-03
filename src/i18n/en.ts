import type { zhCN } from './zh-CN';

type DeepStringRecord<T> = {
  readonly [K in keyof T]: T[K] extends string ? string : DeepStringRecord<T[K]>;
};

export const en: DeepStringRecord<typeof zhCN> = {
  skipToContent: 'Skip to main content',
  nav: {
    home: 'Home',
    works: 'Works',
    about: 'About',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    mainLabel: 'Main navigation',
  },
  theme: {
    toggleLabel: 'Toggle color theme',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
  },
  home: {
    featuredTitle: 'Selected Works',
    viewAll: 'View All Works',
    aboutTitle: 'About',
    aboutLink: 'Read More',
  },
  works: {
    pageTitle: 'Works',
    pageSubtitle: 'Filter by category, search by keyword or tag, and sort the archive.',
    allCategories: 'All',
    filterLabel: 'Filter works by category',
    searchLabel: 'Search works',
    searchPlaceholder: 'Search title, tags, or summary…',
    sortLabel: 'Sort order',
    sortManual: 'Curated',
    sortNewest: 'Newest First',
    sortOldest: 'Oldest First',
    resultCount: '{count} works',
    emptyTitle: 'No matching works found',
    emptyHint: 'Try selecting a different category or clearing your search query.',
    resetFilters: 'Reset Filters',
  },
  workDetail: {
    backToWorks: 'Back to Works',
    categoryLabel: 'Category',
    dateLabel: 'Date',
    tagsLabel: 'Tags',
    creditsTitle: 'Credits',
    linksTitle: 'Links',
    galleryTitle: 'Gallery',
    openLightboxHint: 'Click any image to open fullscreen lightbox',
    prevWork: 'Previous Work',
    nextWork: 'Next Work',
    paginationLabel: 'Work pagination',
    imageAltSuffix: 'Image {index}',
  },
  lightbox: {
    dialogLabel: 'Fullscreen image viewer',
    close: 'Close lightbox',
    prev: 'Previous image',
    next: 'Next image',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    zoomReset: 'Reset zoom',
  },
  about: {
    linksTitle: 'Links & Contact',
    exploreWorks: 'Browse Works',
  },
  notFound: {
    code: '404',
    title: 'Page Not Found',
    description: 'The page you are looking for may have been moved, removed, or never existed.',
    backHome: 'Back to Home',
    browseWorks: 'Browse Works',
  },
};
