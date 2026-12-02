import { siteConfig, type Locale } from '@/config/site';
import { zhCN } from './zh-CN';
import { en } from './en';

const dictionaries = {
  'zh-CN': zhCN,
  en,
} as const;

type Dict = typeof en;

type Join<K, P> = K extends string
  ? P extends string
    ? `${K}.${P}`
    : never
  : never;

type Leaves<T> = {
  [K in keyof T]: T[K] extends string ? K : Join<K, Leaves<T[K]>>;
}[keyof T];

export type I18nKey = Leaves<Dict>;

export function getDictionary(locale: Locale = siteConfig.locale): Dict {
  return dictionaries[locale] ?? dictionaries['zh-CN'];
}

export function t(
  key: I18nKey,
  vars?: Record<string, string | number>,
  locale: Locale = siteConfig.locale,
): string {
  const dict = getDictionary(locale);
  const parts = key.split('.');
  let current: unknown = dict;

  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return key;
    }
  }

  let value = typeof current === 'string' ? current : key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      value = value.replaceAll(`{${k}}`, String(v));
    }
  }
  return value;
}

export function formatDate(date: Date, locale: Locale = siteConfig.locale): string {
  return new Intl.DateTimeFormat(locale === 'zh-CN' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: locale === 'zh-CN' ? '2-digit' : 'short',
    day: locale === 'zh-CN' ? '2-digit' : 'numeric',
  }).format(date);
}
