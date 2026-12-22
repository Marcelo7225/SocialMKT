'use client';

import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import { useMenuItem } from '@gitroom/frontend/components/layout/top.menu';
import { useT } from '@gitroom/react/translation/get.transation.service.client';

const pageDescriptions = [
  {
    path: '/launches',
    key: 'page_subtitle_calendar',
    fallback: 'Plan, schedule and review your content.',
  },
  {
    path: '/agents',
    key: 'page_subtitle_agent',
    fallback: 'Chat with your agent to create and schedule posts.',
  },
  {
    path: '/analytics',
    key: 'page_subtitle_analytics',
    fallback: 'Check the performance of your channels.',
  },
  {
    path: '/media',
    key: 'page_subtitle_media',
    fallback: 'Store and reuse your images and videos.',
  },
  {
    path: '/settings',
    key: 'page_subtitle_settings',
    fallback: 'Manage your account, team and integrations.',
  },
];

export const Title = () => {
  const path = usePathname();
  const t = useT();
  const { all: menuItems } = useMenuItem();
  const currentTitle = useMemo(() => {
    return menuItems.find((item) => path.indexOf(item.path) > -1)?.name;
  }, [path]);

  const description = pageDescriptions.find((item) =>
    path.startsWith(item.path)
  );

  return (
    <div className="flex min-w-0 flex-col justify-center">
      <h1 className="truncate">{currentTitle}</h1>
      {description && (
        <p className="mt-[1px] truncate text-[13px] font-[400] leading-[1.4] text-textItemBlur">
          {t(description.key, description.fallback)}
        </p>
      )}
    </div>
  );
};
