import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['es', 'en', 'fr', 'pt', 'de', 'it', 'zh', 'ja', 'ar', 'ru', 'ko', 'hi'],
  defaultLocale: 'es'
});
