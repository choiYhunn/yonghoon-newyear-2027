const parts={
 mute:'<path d="M11 4 5.9 8H3.5Q2 8 2 9.5v5Q2 16 3.5 16h2.4l5.1 4zM16 9.5l5 5m0-5-5 5"/>',
 sound:'<path d="M11 4 5.9 8H3.5Q2 8 2 9.5v5Q2 16 3.5 16h2.4l5.1 4zM15 9a4.4 4.4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
 reset:'<path d="M4 10a8.3 8.3 0 1 1 .6 6.1M4 4.5V10h5.5"/>',
 camera:'<path d="M4.5 6.5H7L9 3.7h6l2 2.8h2.5a2.4 2.4 0 0 1 2.5 2.4v9a2.4 2.4 0 0 1-2.5 2.4h-15A2.4 2.4 0 0 1 2 18V9a2.4 2.4 0 0 1 2.5-2.5Z"/><circle cx="12" cy="13" r="4"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 drag:'<path d="M5.8 7.8C3.6 9 2 10.2 2 12c0 3.2 4.5 5.5 10 5.5s10-2.3 10-5.5-4.5-5.5-10-5.5m2.5-3-3.2 3 3.2 3"/>',
 zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M10 7v6m-3-3h6"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9.4a2.9 2.9 0 1 1 4.9 2C12.5 12.5 12 12.5 12 14M12 17h.01"/>',
 play:'<path d="M6 4v16l13-8Z" fill="currentColor"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
 stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
 check:'<path d="M4 12.5 10 18 20 6" stroke-width="3"/>',
 save:'<path d="M5 3h12l4 4v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM7 3v6h9V3M7 20v-6h10v6"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.5 10.5 15 6.6M8.5 13.5l6.5 3.9"/>',
 dice:'<rect x="3.2" y="3.2" width="17.6" height="17.6" rx="4"/><path stroke-width="3" d="M8 8h.1M16 8h.1M12 12h.1M8 16h.1M16 16h.1"/>'
}
const color={
 portrait:'<path fill="none" stroke="#3164cf" stroke-linecap="round" stroke-width="3.5" d="M5 15V9q0-4 4-4h6m18 0h6q4 0 4 4v6M5 33v6q0 4 4 4h6"/><path fill="#ffbf88" d="M11 19a13 13 0 1 1 26 0v5a13 13 0 0 1-26 0z"/><path fill="#293c6b" d="M10 22Q8 5 24 5q15 0 14 17-9-1-13-9-4 7-15 9"/><circle cx="18" cy="23" r="1.8" fill="#202f52"/><circle cx="29" cy="23" r="1.8" fill="#202f52"/><path d="M20 28q4 5 8 0" stroke="#b44537" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="37" cy="36" r="10" fill="#e94c40" stroke="white" stroke-width="2"/><path d="M37 31v10m-5-5h10" stroke="white" stroke-width="3" stroke-linecap="round"/>',
 tiles:'<g fill="#435cbc"><rect x="5" y="5" width="16" height="16" rx="5"/><rect x="27" y="5" width="16" height="16" rx="5"/><rect x="5" y="27" width="16" height="16" rx="5"/><rect x="27" y="27" width="16" height="16" rx="5"/></g>',
 moon:'<path fill="#ef9217" d="M37 33A19 19 0 1 1 18 6a2 2 0 0 1 2 3c-5 14 3 23 17 21 3 0 3 2 0 3"/> <path fill="#ffd34b" d="M37 30C26 44 3 37 6 20A18 18 0 0 1 19 6C12 20 22 33 37 30Z"/><path fill="#658aff" d="M33 2q1 8 9 9-8 2-9 10-1-8-9-10 8-1 9-9"/><path fill="#ffa735" d="M42 17q0 4 5 5-5 1-5 6-1-5-5-6 4-1 5-5"/>',
 sun:'<circle cx="24" cy="24" r="13" fill="#ffc32e"/><circle cx="21" cy="20" r="6.5" fill="#ffdb58"/><g stroke="#ffa232" stroke-width="4" stroke-linecap="round">'+Array.from({length:8},(_,i)=>'<path d="M24 3v3" transform="rotate('+i*45+' 24 24)"/>').join('')+'</g>',
 hanbok:'<path d="M17 6 5 12 2 30l10 2 5-10m14-16 12 6 3 18-10 2-5-10" fill="#71b6f7"/><path d="m5 15 9 2-3 13-9-2m41-13-9 2 3 13 9-2" fill="#ff584f"/><path d="m4 19 9 2-1 4-9-2m41-4-9 2 1 4 9-2" fill="#ffdb56"/><path d="m3 23 9 2-1 4-9-2m42-4-9 2 1 4 9-2" fill="#10b7a1"/><path d="M16 7h16l3 8-1 12 4 13q-14 6-28 0l4-13-1-12" fill="#3264c3"/><path d="m18 4 6 9 6-9 4 3-10 13L14 7" fill="#eaf6ff"/><path d="M13 25h22v4H13z" fill="#ffce4c"/><path d="M24 18l-6-2-1 5 6-1-2 14 4-1V20l5 11 3-3-5-8 4 1-1-6" fill="#fa443e"/>'
}
export const icon=k=>color[k]?'<svg aria-hidden="true" viewBox="0 0 48 48">'+color[k]+'</svg>':'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+parts[k]+'</svg>'
export function decorate(el=document){el.querySelectorAll('[data-icon]').forEach(n=>n.insertAdjacentHTML('afterbegin',icon(n.dataset.icon)))}