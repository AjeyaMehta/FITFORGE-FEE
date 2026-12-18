const shapes = {
  heart: 'M12 21 3.6 12.6C-2 7 5.4-1.4 12 5.9 18.6-1.4 26 7 20.4 12.6Z',
  tag: 'M3 3h9l10 10-9 9L3 12ZM8.5 7.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M19 5l-1.4 1.4M6.4 17.6 5 19',
  moon: 'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
  drop: 'M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0C19 10 14 6 12 2ZM9 15a3 3 0 0 0 3 3',
  box: 'M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
  down: 'M5 9l7 7 7-7',
  cart: 'M2 3h3l3 13h11l3-9H6M10 21a1 1 0 1 1-2 0 1 1 0 0 1 2 0m10 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  calculator: 'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2M8 7h8M8 11h.1m3.9 0h.1m3.9 0h.1M8 15h.1m3.9 0h.1m3.9 0v3M8 18h.1m3.9 0h.1',
  people: 'M15 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M12 7.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0M16 4a3.6 3.6 0 0 1 0 7m2 3q4 .6 4 6',
  calendar: 'M3 6q0-2 2-2h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2zM7 2v4m10-4v4M3 10h18m-13 5 3 3 5-5',
  weights: 'M2 9v6m3-9v12m3-10v8m0-4h8m0-4v8m3-10v12m3-9v6',
  zoom: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6M7 10h6m-3-3v6',
  close: 'M6 6l12 12M6 18 18 6',
  check: 'M4 12l5 5L20 6',
  plus: 'M5 12h14M12 5v14',
}

export default function Icon({ name, size = 20 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={shapes[name]} />
    </svg>
  )
}
