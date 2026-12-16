// Simple SVG drawings of road signs (Vienna Convention style, as used in Estonia). Illustrative, not to scale.
const R='#c8102e',B='#0055a4',Y='#ffcc00',K='#111',W='#fff';
const svg=(inner,vb='0 0 100 100')=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" class="sign">${inner}</svg>`;
const circ=(fill,stroke,sw=10)=>`<circle cx="50" cy="50" r="${45-sw/2+5}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const ring=inner=>svg(`<circle cx="50" cy="50" r="44" fill="${W}" stroke="${R}" stroke-width="10"/>${inner}`);
const blueC=inner=>svg(`<circle cx="50" cy="50" r="46" fill="${B}" stroke="${W}" stroke-width="2"/>${inner}`);
const blueSq=inner=>svg(`<rect x="4" y="4" width="92" height="92" rx="6" fill="${B}" stroke="${W}" stroke-width="3"/>${inner}`);
const tri=inner=>svg(`<path d="M50 6 L95 88 H5 Z" fill="${W}" stroke="${R}" stroke-width="8" stroke-linejoin="round"/>${inner}`);
const person=(x,y,s=1,c=K)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" stroke="${c}" stroke-linecap="round"><circle cx="0" cy="-14" r="4.5" stroke="none"/><path d="M0 -9 L0 6 M0 6 L-6 18 M0 6 L6 18 M0 -5 L-7 3 M0 -5 L7 2" stroke-width="4" fill="none"/></g>`;
const car=(x,y,c)=>`<g transform="translate(${x} ${y})"><rect x="-8" y="-14" width="16" height="28" rx="5" fill="${c}"/><rect x="-6" y="-8" width="12" height="7" fill="${W}" opacity=".8"/></g>`;
const arrowUp=(c=W,s=1,x=50,y=50,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 -32 L18 -10 H7 V30 H-7 V-10 H-18 Z" fill="${c}"/></g>`;
const SIGNS={
 stop:svg(`<path d="M30 4 H70 L96 30 V70 L70 96 H30 L4 70 V30 Z" fill="${R}" stroke="${W}" stroke-width="4"/><text x="50" y="61" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="30" fill="${W}" text-anchor="middle">STOP</text>`),
 give_way:svg(`<path d="M5 10 H95 L50 92 Z" fill="${W}" stroke="${R}" stroke-width="9" stroke-linejoin="round"/>`),
 priority_road:svg(`<rect x="18" y="18" width="64" height="64" transform="rotate(45 50 50)" fill="${W}" stroke="${K}" stroke-width="2"/><rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" fill="${Y}"/>`),
 end_priority_road:svg(`<rect x="18" y="18" width="64" height="64" transform="rotate(45 50 50)" fill="${W}" stroke="${K}" stroke-width="2"/><rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" fill="${Y}"/><path d="M24 76 L76 24 M30 82 L82 30 M18 70 L70 18" stroke="${K}" stroke-width="3"/>`),
 priority_over_oncoming:blueSq(`${arrowUp(W,.9,36,50)}${arrowUp(R,.6,66,52,180)}`),
 give_way_oncoming:ring(`${arrowUp(K,.75,36,52,180)}${arrowUp(R,.55,64,52)}`),
 no_entry:svg(`<circle cx="50" cy="50" r="46" fill="${R}"/><rect x="18" y="41" width="64" height="18" fill="${W}"/>`),
 no_vehicles:ring(''),
 no_overtaking:ring(`${car(37,50,R)}${car(63,50,K)}`),
 end_no_overtaking:svg(`<circle cx="50" cy="50" r="44" fill="${W}" stroke="#999" stroke-width="3"/>${car(37,50,'#888')}${car(63,50,'#888')}<path d="M22 78 L78 22" stroke="${K}" stroke-width="5"/>`),
 end_speed_limit:svg(`<circle cx="50" cy="50" r="44" fill="${W}" stroke="#999" stroke-width="3"/><text x="50" y="64" font-family="Arial" font-weight="700" font-size="38" fill="#999" text-anchor="middle">50</text><path d="M22 78 L78 22" stroke="${K}" stroke-width="5"/>`),
 no_stopping:svg(`<circle cx="50" cy="50" r="42" fill="${B}" stroke="${R}" stroke-width="10"/><path d="M22 22 L78 78 M78 22 L22 78" stroke="${R}" stroke-width="10"/>`),
 no_parking:svg(`<circle cx="50" cy="50" r="42" fill="${B}" stroke="${R}" stroke-width="10"/><path d="M22 22 L78 78" stroke="${R}" stroke-width="10"/>`),
 roundabout_mandatory:blueC(`<g fill="${W}">${[0,120,240].map(a=>`<g transform="rotate(${a} 50 50)"><path d="M50 18 A32 32 0 0 1 77 34" stroke="${W}" stroke-width="8" fill="none"/><path d="M84 26 L80 44 L66 34 Z"/></g>`).join('')}</g>`),
 one_way:blueSq(arrowUp(W,1.05)),
 pedestrian_crossing_info:blueSq(`<path d="M50 12 L88 84 H12 Z" fill="${W}"/><g>${[0,1,2,3].map(i=>`<rect x="${24+i*14}" y="74" width="8" height="6" fill="${K}"/>`).join('')}</g>${person(50,56,1.15)}`),
 parking_info:blueSq(`<text x="50" y="74" font-family="Arial" font-weight="700" font-size="66" fill="${W}" text-anchor="middle">P</text>`),
 children_warning:tri(`${person(40,66,.95)}${person(60,70,.75)}`),
 pedestrian_crossing_warning:tri(`${[0,1,2,3].map(i=>`<rect x="${28+i*12}" y="76" width="7" height="5" fill="${K}"/>`).join('')}${person(50,60,1)}`),
 junction_equal_warning:tri(`<path d="M34 44 L66 82 M66 44 L34 82" stroke="${K}" stroke-width="8"/>`),
 bend_right_warning:tri(`<path d="M44 82 V62 Q44 48 58 42" stroke="${K}" stroke-width="7" fill="none"/><path d="M54 32 L68 40 L54 50 Z" fill="${K}"/>`),
 railway_no_barrier_warning:tri(`<rect x="30" y="58" width="34" height="16" fill="${K}"/><rect x="54" y="46" width="12" height="14" fill="${K}"/><rect x="34" y="50" width="6" height="10" fill="${K}"/><circle cx="36" cy="77" r="4" fill="${K}"/><circle cx="56" cy="77" r="4" fill="${K}"/><path d="M38 44 q-4 -6 4 -10" stroke="${K}" stroke-width="3" fill="none"/>`),
 level_crossing_cross:svg(`<g transform="rotate(35 50 50)"><rect x="8" y="42" width="84" height="16" fill="${W}" stroke="${R}" stroke-width="3"/><rect x="24" y="44" width="12" height="12" fill="${R}"/><rect x="64" y="44" width="12" height="12" fill="${R}"/></g><g transform="rotate(-35 50 50)"><rect x="8" y="42" width="84" height="16" fill="${W}" stroke="${R}" stroke-width="3"/><rect x="24" y="44" width="12" height="12" fill="${R}"/><rect x="64" y="44" width="12" height="12" fill="${R}"/></g>`),
 motorway:svg(`<rect x="4" y="4" width="92" height="92" rx="6" fill="#00804a" stroke="${W}" stroke-width="3"/><path d="M38 88 Q44 50 32 20 M62 88 Q56 50 68 20" stroke="${W}" stroke-width="7" fill="none"/><rect x="20" y="44" width="60" height="9" fill="${W}"/><path d="M50 58 V88" stroke="${W}" stroke-width="3" stroke-dasharray="6 5"/>`),
 end_motorway:svg(`<rect x="4" y="4" width="92" height="92" rx="6" fill="#00804a" stroke="${W}" stroke-width="3"/><path d="M38 88 Q44 50 32 20 M62 88 Q56 50 68 20" stroke="${W}" stroke-width="7" fill="none"/><rect x="20" y="44" width="60" height="9" fill="${W}"/><path d="M14 86 L86 14" stroke="${R}" stroke-width="7"/>`),
 residential_zone:svg(`<rect x="4" y="12" width="92" height="76" rx="6" fill="${B}" stroke="${W}" stroke-width="3"/><path d="M14 52 L30 38 L46 52 V76 H14 Z" fill="${W}"/>${person(60,68,.8,W)}${person(76,72,.6,W)}<rect x="56" y="76" width="30" height="5" fill="${W}"/><circle cx="70" cy="44" r="5" fill="${W}"/>`),
 end_residential_zone:svg(`<rect x="4" y="12" width="92" height="76" rx="6" fill="${B}" stroke="${W}" stroke-width="3"/><path d="M14 52 L30 38 L46 52 V76 H14 Z" fill="${W}"/>${person(60,68,.8,W)}${person(76,72,.6,W)}<rect x="56" y="76" width="30" height="5" fill="${W}"/><path d="M10 84 L90 16" stroke="${R}" stroke-width="7"/>`),
 keep_right:blueC(arrowUp(W,.95,50,50,135)),
 ahead_only:blueC(arrowUp(W,1)),
 no_left_turn:ring(`<path d="M58 80 V48 Q58 36 46 36 H36" stroke="${K}" stroke-width="9" fill="none"/><path d="M38 24 L22 36 L38 48 Z" fill="${K}"/>`),
 no_u_turn:ring(`<path d="M60 80 V44 Q60 28 46 28 Q34 28 34 44 V58" stroke="${K}" stroke-width="8" fill="none"/><path d="M23 54 L34 70 L45 54 Z" fill="${K}"/>`),
 slippery_road_warning:tri(`${car(50,52,K).replace('translate(50 52)','translate(50 52) rotate(-20)')}<path d="M34 76 q6 -8 12 0 t12 0 M42 82 q6 -8 12 0 t12 0" stroke="${K}" stroke-width="3" fill="none"/>`),
 roadworks_warning:tri(`${person(46,62,1)}<path d="M54 54 L66 44" stroke="${K}" stroke-width="4"/><path d="M60 80 Q70 64 80 80 Z" fill="${K}"/><rect x="24" y="78" width="40" height="4" fill="${K}"/>`),
 two_way_traffic_warning:tri(`${arrowUp(K,.55,40,64)}${arrowUp(K,.55,60,64,180)}`),
 bus_stop:svg(`<rect x="4" y="4" width="92" height="92" rx="6" fill="${B}" stroke="${W}" stroke-width="3"/><rect x="14" y="14" width="72" height="72" rx="4" fill="${W}"/><rect x="24" y="32" width="52" height="34" rx="6" fill="${K}"/><rect x="28" y="36" width="44" height="12" fill="${W}"/><circle cx="34" cy="70" r="5" fill="${K}"/><circle cx="66" cy="70" r="5" fill="${K}"/>`)
};
for(const n of [30,50,70,90]) SIGNS['speed_'+n]=ring(`<text x="50" y="64" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="40" fill="${K}" text-anchor="middle">${n}</text>`);
window.SIGNS=SIGNS;
