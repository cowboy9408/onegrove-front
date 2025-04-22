'use client';

import {usePathname, useRouter, getPathname} from '@/i18n/routing';

export default function LanguageSwitcher() {
  const pathname = usePathname(); // 현재 경로 (/about, /en/about 등)
  const router = useRouter();

  const handleLanguageChange = (locale) => {
    router.push(pathname, {locale});
  };

  return (
    <div className="flex items-center gap-2 font-medium text-[16px] xl:text-[18px]">
      <button onClick={() => handleLanguageChange('ko')}>KR</button>
      <button onClick={() => handleLanguageChange('en')}>EN</button>
    </div>
  );
}