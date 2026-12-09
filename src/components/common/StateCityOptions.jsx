import React from 'react';
import {
  INDIA_STATES_ONLY,
  INDIA_UTS_ONLY,
  getCitiesForState,
  getDistrictsForState,
} from '../../data/indiaLocations';

export function StateSelectOptions({ emptyLabel = 'All States & UTs' }) {
  return (
    <>
      <option value="">{emptyLabel}</option>
      <optgroup label="States (28)">
        {INDIA_STATES_ONLY.map((s) => (
          <option key={s.name} value={s.name}>
            {s.name}
          </option>
        ))}
      </optgroup>
      <optgroup label="Union Territories (8)">
        {INDIA_UTS_ONLY.map((ut) => (
          <option key={ut.name} value={ut.name}>
            {ut.name}
          </option>
        ))}
      </optgroup>
    </>
  );
}

export function DistrictSelectOptions({
  stateName,
  emptyLabel = 'All Districts',
  showStateWhenAll = true,
}) {
  const districts = getDistrictsForState(stateName);
  return (
    <>
      <option value="">{emptyLabel}</option>
      {districts.map((d) => (
        <option key={`${d.state}-${d.name}`} value={d.name}>
          {d.name}
          {!stateName && showStateWhenAll ? ` — ${d.state}` : ''}
        </option>
      ))}
    </>
  );
}

export function CitySelectOptions({
  stateName,
  districtName = '',
  emptyLabel = 'All Cities / Towns',
  showStateWhenAll = true,
}) {
  const cities = getCitiesForState(stateName, districtName);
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
