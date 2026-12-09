import React from 'react';
import {
  INDIA_STATES_ONLY,
  INDIA_UTS_ONLY,
  getCitiesForState,
} from '../../data/indiaLocations';

export function StateSelectOptions({ emptyLabel = 'All States & UTs (36)' }) {
  return (
    <>
      <option value="">{emptyLabel}</option>
      <optgroup label="States (28)">
        {INDIA_STATES_ONLY.map((s) => (
          <option key={s.name} value={s.name}>
            {s.name} (PIN {s.pinRange})
          </option>
        ))}
      </optgroup>
      <optgroup label="Union Territories (8)">
        {INDIA_UTS_ONLY.map((ut) => (
          <option key={ut.name} value={ut.name}>
            {ut.name} (PIN {ut.pinRange})
          </option>
        ))}
      </optgroup>
    </>
  );
}

export function CitySelectOptions({
  stateName,
  emptyLabel = 'All Cities / Towns',
  showStateWhenAll = true,
}) {
  const cities = getCitiesForState(stateName);
  return (
    <>
      <option value="">{emptyLabel}</option>
      {cities.map((c) => (
        <option key={`${c.state}-${c.name}`} value={c.name}>
          {c.name} ({c.pincode})
          {!stateName && showStateWhenAll ? ` — ${c.state}` : ''}
        </option>
      ))}
    </>
  );
}
