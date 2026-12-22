'use client';

import { Select } from '@gitroom/react/form/select';
import React, { useCallback, useState } from 'react';
import { isUSCitizen } from '@gitroom/frontend/components/launches/helpers/isuscitizen.utils';
import timezones from 'timezones-list';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';
import { useToaster } from '@gitroom/react/toaster/toaster';
import { useT } from '@gitroom/react/translation/get.transation.service.client';
import { useUser } from '@gitroom/frontend/components/layout/user.context';
import {
  browserTimezone,
  isTimezone,
} from '@gitroom/frontend/components/layout/set.timezone';
const dateMetrics = [
  { labelKey: 'date_metrics_ampm', fallback: '12-hour (AM/PM)', value: 'US' },
  { labelKey: 'date_metrics_24h', fallback: '24-hour', value: 'GLOBAL' },
];

// the list has names that aren't IANA timezones (Europe/Zaporizhzhia)
const timezoneOptions = timezones.filter((zone) => isTimezone(zone.tzCode));

const MetricComponent = () => {
  const t = useT();
  const fetch = useFetch();
  const toaster = useToaster();
  const user = useUser();
  const [currentMetric, setCurrentMetric] = useState(isUSCitizen());
  const [timezone, setTimezone] = useState(user?.timezoneName || '');
  const changeMetric = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    setCurrentMetric(value === 'US');
    localStorage.setItem('isUS', value);
  };

  const changeTimezone = useCallback(
    async (event: React.ChangeEvent<HTMLSelectElement>) => {
      const value = event.target.value;
      setTimezone(value);
      const response = await fetch('/user/timezone', {
        method: 'POST',
        body: JSON.stringify({ timezoneName: value || null }),
      });

      if (response.status !== 200 && response.status !== 201) {
        setTimezone(user?.timezoneName || '');
        toaster.show(
          t('could_not_save_timezone', 'Could not save the timezone'),
          'warning'
        );
        return;
      }

      // everything on screen was rendered in the previous timezone
      window.location.reload();
    },
    []
  );
  return (
    <div className="my-[16px] mt-[16px] rounded-[12px] border border-newTableBorder bg-newTableHeader p-[20px] flex flex-col gap-[24px]">
      <div className="text-[16px] font-[600] leading-[1.4]">
        {t('date_metrics', 'Date format')}
      </div>
      <Select
        name="metric"
        disableForm={true}
        label=""
        aria-label={t('date_metrics', 'Date format')}
        onChange={changeMetric}
        value={currentMetric ? 'US' : 'GLOBAL'}
      >
        {dateMetrics.map((metric) => (
          <option
            key={metric.value}
            value={metric.value}
          >
            {t(metric.labelKey, metric.fallback)}
          </option>
        ))}
      </Select>

      <div className="text-[16px] font-[600] leading-[1.4]">
        {t('timezone', 'Timezone')}
      </div>
      <Select
        name="timezone"
        disableForm={true}
        label=""
        aria-label={t('timezone', 'Timezone')}
        onChange={changeTimezone}
        value={timezone}
      >
        <option value="">
          {t('automatic_timezone', 'Automatic ({{timezone}})', {
            timezone: browserTimezone(),
            interpolation: { escapeValue: false },
          })}
        </option>
        {timezoneOptions.map((zone) => (
          <option key={zone.tzCode} value={zone.tzCode}>
            {zone.label}
          </option>
        ))}
      </Select>
    </div>
  );
};

export default MetricComponent;
