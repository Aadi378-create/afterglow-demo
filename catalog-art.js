
const icons={
 headphones:'<path d="M49 57v-9a31 31 0 0 1 62 0v9"/><path d="M54 53v-7a26 26 0 0 1 52 0v7"/><rect x="43" y="52" width="16" height="24" rx="6"/><rect x="101" y="52" width="16" height="24" rx="6"/>',
 earbuds:'<path d="M66 26a14 14 0 1 0-17 20l7 19a5 5 0 0 0 9-3l-5-17a14 14 0 0 0 6-19zM94 26a14 14 0 1 1 17 20l-7 19a5 5 0 0 1-9-3l5-17a14 14 0 0 1-6-19z"/><path d="M44 34h7m58 0h7M59 66q6 19 21 19 16 0 22-19"/>',
 buds:'<path d="M49 59h62l-5 16a10 10 0 0 1-9 6H63a10 10 0 0 1-9-6z"/><path d="M51 59v-5a12 12 0 0 1 12-12h34a12 12 0 0 1 12 12v5M77 68h6"/><path d="M57 27a9 9 0 1 1 16 5l-1 9h-7l-1-5a9 9 0 0 1-7-9zm46 0a9 9 0 1 0-16 5l1 9h7l1-5a9 9 0 0 0 7-9z"/>',
 soundbar:'<rect x="31" y="52" width="98" height="23" rx="10"/><circle cx="46" cy="63.5" r="5"/><circle cx="114" cy="63.5" r="5"/><path d="M64 63h32m-31-29 6 5m9-11v11m15-5-6 5"/>',
 speaker:'<rect x="58" y="21" width="44" height="64" rx="12"/><circle cx="80" cy="61" r="14"/><circle cx="80" cy="61" r="5"/><circle cx="80" cy="36" r="5"/>',
 charge:'<rect x="62" y="36" width="36" height="38" rx="7"/><path d="M72 36V22h3v14m10 0V22h3v14m-16 50h16m-17-28h18"/>',
 car:'<path d="M52 34h56l-6 23-8 5v15H66V62l-8-5z"/><path d="M62 34v-9h36v9m-23 43v8h10v-8M67 44h26m-18 7h10"/>',
 clamp:'<rect x="68" y="20" width="24" height="46" rx="4"/><path d="M65 38H52v15h13m30-15h13v15H95M75 67v10m10-10v10M62 84h36l-5-7H67zM76 58h8"/>',
 power:'<rect x="49" y="32" width="62" height="46" rx="8"/><path d="M111 47h5v15h-5M83 41l-10 15h10l-6 12m-18 3h9"/>',
 cable:'<path d="M52 30h17v10H52zm-8 2h8v6h-8zm47 35h17v10H91zm17 2h8v6h-8zM69 35h26a12 12 0 0 1 0 24H67a8 8 0 0 0 0 16h21"/>',
 ups:'<rect x="57" y="23" width="46" height="58" rx="6"/><path d="M65 33h30v14H65zm5 35h20m-20 5h20"/><circle cx="80" cy="55" r="2"/>',
 calc:'<rect x="60" y="15" width="40" height="70" rx="6"/><path d="M66 23h28v16H66zm1 25h4m7 0h4m7 0h4m-26 9h4m7 0h4m7 0h4m-26 9h4m7 0h4m7 0h4m-26 9h4m7 0h4m7 0h4"/>',
 printer:'<path d="M61 37V20h38v17m-40 0h42a7 7 0 0 1 7 7v23H52V44a7 7 0 0 1 7-7zm7 19h28v28H66zM72 64h16m-16 8h13"/><circle cx="98" cy="46" r="2"/>',
 notes:'<path d="M56 45l7-12h35l7 12m-52 1h54l7 11v18H46V57zM61 58h38v9H61zm6-32 21-8 7 16"/>',
 phone:'<rect x="65" y="17" width="30" height="67" rx="6"/><path d="M69 30h22v24H69zm4-7h14M72 60h3m4 0h3m4 0h3m-17 6h3m4 0h3m4 0h3m-17 6h3m4 0h3m4 0h3"/>',
 case:'<rect x="63" y="16" width="34" height="69" rx="8"/><rect x="69" y="23" width="13" height="14" rx="4"/><circle cx="80" cy="55" r="11"/><path d="M80 68v6"/>',
 light:'<circle cx="80" cy="40" r="22"/><circle cx="80" cy="40" r="15"/><path d="M80 62v16m0 0-13 8m13-8 13 8"/>',
 stick:'<rect x="52" y="25" width="56" height="13" rx="5"/><path d="M57 30h42M80 39v32m-9 14 9-14 9 14"/>',
 camera:'<path d="M73 23h14v10m-7-10v-8m-24 28a12 12 0 0 1 12-12h24a12 12 0 0 1 12 12v11a24 24 0 0 1-48 0zM70 76h20"/><circle cx="80" cy="53" r="10"/><circle cx="80" cy="53" r="3"/>',
 network:'<rect x="66" y="48" width="28" height="32" rx="5"/><path d="M58 32a34 34 0 0 1 44 0m-36 8a22 22 0 0 1 28 0M74 58h12m-12 8h12"/>',
 rack:'<rect x="40" y="33" width="80" height="40" rx="4"/><path d="M47 41h66v23H47zm20 12h26M51 53h6m46 0h6"/>',
 adapter:'<path d="M60 43V30h40v13m-28-13V18h16v12"/><rect x="53" y="43" width="54" height="34" rx="8"/><path d="M66 54h28v11H66z"/>'
};
const kinds=[
 [/earpods|earphone/,'earbuds','audio'],[/galaxy buds/,'buds','audio'],[/juke bar|soundbar/,'soundbar','audio'],[/speaker/,'speaker','audio'],[/rockerz|headphone|headset|ptron studio/,'headphones','audio'],
 [/car charger/,'car','road'],[/mobike|clamp/,'clamp','road'],[/power bank|magnacharge|arcpack|magsafe battery/,'power','power'],[/\bups\b/,'ups','power'],[/adapter/,'adapter','power'],[/cable/,'cable','power'],[/charger/,'charge','power'],[/calculator/,'calc','tools'],[/printer/,'printer','tools'],[/note counter/,'notes','tools'],[/ring light/,'light','camera'],[/lumistick/,'stick','camera'],[/cam |eve pro/,'camera','camera'],[/rack/,'rack','network'],[/wi-fi/,'network','network'],[/case/,'case','device'],[/nokia|sticky pod/,'phone','device']
];
export function renderCatalogIllustration(art,product){
 const [_,kind,tone]=kinds.find(([regex])=>regex.test((product.name||'').toLowerCase()))||[null,'adapter','power'];
 art.className='product-art product-art-illustration art-'+tone;
 const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
 icon.setAttribute('aria-hidden','true');icon.setAttribute('viewBox','0 0 160 100');icon.setAttribute('focusable','false');
 icon.innerHTML='<ellipse class="illustration-orbit" cx="80" cy="48" rx="56" ry="35"/><g class="illustration-object">'+icons[kind]+'</g>';
 const label=document.createElement('span');
 label.className='illustration-label';label.textContent='Illustration';
 art.replaceChildren(icon,label);
}
