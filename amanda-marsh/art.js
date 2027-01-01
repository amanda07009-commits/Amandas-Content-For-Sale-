/* Stand-in drawings. Delete this file once every frame has a real photo. */
{
  const frond = [-172,-148,-118,-88,-58,-30,-4,20,158].map((a,i)=>`<path transform="rotate(${a}) scale(${i%2?1:.86})" d="M0 0C45-34 115-34 165 22C110-6 52 0 0 14Z"/>`).join('');
  const palm = (x,y,h,s,c='#2F5A50',t='#7A5148',b=18)=>`<g transform="translate(${x} ${y})"><path d="M-7 0Q${b}-${h/2} ${b-4}-${h}h9Q${b+14}-${h/2} 9 0Z" fill="${t}"/><g transform="translate(${b} ${-h}) scale(${s})" fill="${c}">${frond}</g></g>`;
  let seed = 7; const rnd = () => (seed = seed*16807 % 2147483647) / 2147483647;
  const bloom = (x,y,w,h,n)=>Array.from({length:n},(_,i)=>{const px=x+rnd()*w,py=y+rnd()*h,r=11+rnd()*13,c=['#C93C72','#DB5D8C','#E98BAA','#A92C5C','#3E6B58'][i%5];
    return `<path transform="translate(${px.toFixed()} ${py.toFixed()}) rotate(${(rnd()*360).toFixed()}) scale(${(r/12).toFixed(2)})" d="M0 0C-12-5-9-18 0-20C9-18 12-5 0 0ZM0 0C14-3 20 9 14 14C5 18-1 9 0 0ZM0 0C1 11-6 18-15 13C-20 7-13-4 0 0Z" fill="${c}"/>`}).join('');
  const volcano = (y,c1,c2)=>`<path d="M180 ${y}C400 ${y-60} 520 ${y-250} 590 ${y-292}Q625 ${y-276} 660 ${y-290}C740 ${y-236} 850 ${y-70} 1090 ${y}Z" fill="${c1}"/><path d="M660 ${y-290}C740 ${y-236} 850 ${y-70} 1090 ${y}H760C740 ${y-110} 690 ${y-170} 660 ${y-290}Z" fill="${c2}"/>`;
  const terrace = (y,c,l,k=0)=>`<path d="M-20 ${y}C260 ${y-60+k} 520 ${y+50} 800 ${y-10}S1400 ${y-70} 1640 ${y-20}V1000H-20Z" fill="${c}"/><path d="M-20 ${y}C260 ${y-60+k} 520 ${y+50} 800 ${y-10}S1400 ${y-70} 1640 ${y-20}" fill="none" stroke="${l}" stroke-width="7"/>`;
  const bun = (x,y)=>`<g transform="translate(${x} ${y})"><circle cx="5" cy="7" r="40" fill="#B98A5C"/><circle r="39" fill="#FFF6EA"/><path d="M26-29A39 39 0 0 1-28 27A46 46 0 0 0 26-29Z" fill="#EEDBC6"/><path d="M0 0C-4-14-16-20-24-18M0 0C6-14 18-16 24-10M0 0C12 4 18 16 14 24M0 0C-6 12-18 16-24 10M0 0Q4-16-2-26" fill="none" stroke="#D9BEA2" stroke-width="3.5" stroke-linecap="round"/></g>`;
  const plate = (x,y,r,c='#FFFDFA',i='#F1E3DA')=>`<circle cx="${x+10}" cy="${y+14}" r="${r}" fill="#4A2338" opacity=".28"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r*.8}" fill="${i}"/>`;
  const lounger = x=>`<g transform="translate(${x} 560)"><path d="M0 78h190l16 14H10Z" fill="#8C5F50"/><path d="M0 62 40-6 62-2 40 62H196v20H-4Z" fill="#FFF8F2"/><path d="M40 62H196v20H30Z" fill="#EBD3C8"/><rect x="36" y="2" width="36" height="30" rx="9" fill="#DB5D8C" transform="rotate(-58 50 20)"/><path d="M14 90v22M182 90v22" stroke="#6C463D" stroke-width="8"/></g>`;
  const S = {
    hero: `<rect width="1600" height="900" fill="url(#dusk)"/><circle cx="1130" cy="330" r="92" fill="#FFF0CF"/>
      <path d="M0 470C200 440 330 455 520 440S900 470 1100 445 1420 430 1600 452V620H0Z" fill="#E3A7AC"/>
      <g transform="translate(330 -36)">${volcano(560,'#C98BA0','#B27590')}</g>
      <rect y="512" width="1600" height="150" fill="url(#sea)"/><path d="M980 536h300M1040 556h190M1080 576h110" stroke="#FFF0CF" stroke-width="5" stroke-linecap="round" opacity=".75"/>
      ${palm(1375,640,250,1,'#4F8071','#8B6259',-26)}${palm(1478,660,330,1.15,'#3E6E60','#7A5148',24)}
      ${terrace(600,'#9DBB8E','#C9D9A9')}${terrace(655,'#7FA681','#B4CD9C',30)}${terrace(712,'#5C8C73','#8FB48B')}
      <path d="M-20 790C400 740 900 800 1640 752V900H-20Z" fill="#F3DCD0"/><path d="M-20 790C400 740 900 800 1640 752" fill="none" stroke="#fff" stroke-width="8" opacity=".7"/>
      <g transform="translate(-120 0)"><g id="scooter"><ellipse cx="962" cy="846" rx="150" ry="11" fill="#4A2338" opacity=".2"/>
        <g fill="#3A1F2E"><circle cx="872" cy="810" r="34"/><circle cx="1058" cy="810" r="34"/></g><g fill="#F7D9D0"><circle cx="872" cy="810" r="15"/><circle cx="1058" cy="810" r="15"/></g>
        <path d="M838 800C834 754 870 738 918 742L938 786H1004C1010 744 1020 712 1034 690L1054 694C1052 740 1068 764 1094 782 1072 768 1042 772 1030 800L1018 812H918C910 778 870 768 838 800Z" fill="#DB5D8C"/>
        <path d="M918 786H1012L1018 812H918Z" fill="#A92C5C"/><path d="M850 738H946Q952 724 938 722H866Q848 724 850 738Z" fill="#5B2F42"/>
        <path d="M1034 692 1020 672M1006 676 1034 668" stroke="#3A1F2E" stroke-width="9" stroke-linecap="round"/><circle cx="1054" cy="708" r="11" fill="#FFF0CF"/>
        <path d="M890 728C880 680 886 640 912 628 944 622 954 650 948 690L944 730Z" fill="#FFFDFA"/><path d="M890 728C884 704 884 680 890 660L912 728Z" fill="#E6D2CB"/>
        <path d="M896 722H956C976 724 980 748 976 784L998 788V798H954L950 752H900Z" fill="#6F93A8"/>
        <path d="M926 646C946 662 964 676 1012 678" fill="none" stroke="#E5AE95" stroke-width="15" stroke-linecap="round"/>
        <path d="M900 600C872 620 866 664 848 690 884 694 912 660 916 622Z" fill="#6B3A2E"/><circle cx="924" cy="596" r="25" fill="#E5AE95"/><path d="M896 600C892 562 918 552 938 560 954 566 958 582 956 590L914 594 908 606Z" fill="#FFFDFA"/><path d="M896 600C892 580 898 566 908 560 904 576 906 590 908 606Z" fill="#E6D2CB"/>
        <g fill="#C98F5E"><path d="M978 786C972 748 984 726 1000 720L1014 730C1020 750 1018 772 1012 786Z"/><circle cx="1004" cy="710" r="18"/><path d="M1010 704 1034 712 1030 722 1008 724Z"/></g><path d="M992 700C982 706 978 722 986 734 998 728 1000 712 998 702Z" fill="#8F5E3A"/><circle cx="1033" cy="714" r="4" fill="#3A1F2E"/></g></g>
      ${bloom(1380,-10,240,70,46)}${bloom(1490,50,120,110,26)}`,
    villa: `<rect width="1200" height="900" fill="url(#dusk)"/><circle cx="820" cy="210" r="62" fill="#FFF0CF"/>
      ${palm(700,480,230,.85,'#6E9A86','#A07A6E',-20)}${palm(1010,500,320,1.1,'#4F8071','#8B6259',24)}${palm(560,480,170,.7,'#6E9A86','#A07A6E')}
      <rect x="440" y="400" width="760" height="170" fill="#FBEFE7"/><path d="M440 400H1200v16H440Z" fill="#fff"/>${bloom(820,352,380,80,64)}
      <rect y="552" width="1200" height="348" fill="#EFD8CB"/>
      <path d="M90 290h24V580H90ZM440 290h24V580H440Z" fill="#8C5F50"/><path d="M114 330H440V572H114Z" fill="#6A4250"/><path d="M114 330H200C196 420 180 500 150 572H114ZM440 330H362C366 420 380 500 408 572H440Z" fill="#FFF8F2"/>
      <rect x="196" y="486" width="170" height="66" rx="8" fill="#FFF8F2"/><path d="M196 520H366v32H196Z" fill="#E98BAA"/><rect x="208" y="462" width="62" height="36" rx="12" fill="#fff"/><rect x="288" y="462" width="62" height="36" rx="12" fill="#F6E3DF"/>
      <path d="M276 90C230 180 120 262 30 310L46 336H508L524 310C430 262 324 180 276 90Z" fill="#B98563"/><path d="M276 90C324 180 430 262 524 310L508 336H330C330 250 300 160 276 90Z" fill="#96664C"/><path d="M200 210 150 320M240 180 210 322M276 150V324M318 190 350 322M356 226 420 320" stroke="#7C523F" stroke-width="3" opacity=".5"/>
      <path d="M60 690H1150L1210 910H-40Z" fill="#fff"/><path d="M90 708H1122L1176 910H10Z" fill="url(#pool)"/><path d="M90 708H1122L1126 724H84Z" fill="#3F8688"/>
      <path d="M200 770q40-14 80 0t80 0M520 800q50-16 100 0t100 0M820 760q40-12 80 0t80 0M330 860q50-16 100 0t100 0M760 866q50-16 100 0t100 0" fill="none" stroke="#E4F5F0" stroke-width="5" stroke-linecap="round" opacity=".75"/>
      ${lounger(640)}${lounger(890)}`,
    amoy: `<rect width="1200" height="900" fill="#8E2F45"/><path d="M0 0H1200V900H1040C1120 560 900 180 0 130Z" fill="#9F3A50"/>
      <circle cx="310" cy="370" r="226" fill="#4A2338" opacity=".3" transform="translate(12 16)"/><circle cx="310" cy="370" r="222" fill="#C99864"/><circle cx="310" cy="370" r="196" fill="#A87543"/><circle cx="310" cy="370" r="188" fill="#E8C596"/><path d="M130 320H490M122 370H498M130 420H490M160 270H460M160 470H460" stroke="#CDA06B" stroke-width="5"/>
      ${[[310,370],[310,262],[310,478],[214,318],[406,318],[214,424],[406,424]].map(p=>bun(...p)).join('')}
      ${plate(820,320,206)}<circle cx="820" cy="320" r="158" fill="#C77A3E"/><g fill="none" stroke="#F6CF7A" stroke-width="13" stroke-linecap="round"><path d="M700 300C740 210 880 210 920 290S860 430 780 400 720 320 790 290 880 320 850 360"/><path d="M710 350C740 430 880 450 930 360M740 240C800 190 900 220 934 320M760 370C800 340 830 300 890 270"/></g>
      <g fill="#FFFDF6"><ellipse cx="880" cy="260" rx="44" ry="34" transform="rotate(20 880 260)"/></g><circle cx="884" cy="262" r="17" fill="#F2A541"/><path d="M736 268c-20-30 10-54 40-40 6 26-10 46-40 40ZM756 300c-34-6-40-36-18-52 22 10 32 32 18 52Z" fill="#4F8071"/><path d="M850 400l22 8M800 390l14 18M900 330l20-10" stroke="#A9C77E" stroke-width="9" stroke-linecap="round"/>
      ${plate(560,690,112,'#F7D9D0','#FFFDFA')}<circle cx="560" cy="690" r="66" fill="#fff"/><circle cx="560" cy="690" r="54" fill="#C98A3C"/><path d="M524 660A54 54 0 0 1 590 648" stroke="#F3CE8C" stroke-width="7" fill="none" stroke-linecap="round"/>
      ${plate(960,690,140)}<g fill="#4F8071">${[0,40,80,120,160,200,240,280,320].map((a,i)=>`<path transform="translate(960 690) rotate(${a})" d="M0 0C14-46 50-76 88-66 84-26 46 2 0 0Z" fill="${i%2?'#6E9A62':'#3E6B58'}"/>`).join('')}</g><path d="M920 680l30 14M980 710l24-14M960 660l8 26" stroke="#FFF6EA" stroke-width="10" stroke-linecap="round"/>
      ${plate(752,612,58,'#fff','#5B2F2A')}<circle cx="742" cy="604" r="6" fill="#DB5D8C"/><circle cx="764" cy="622" r="5" fill="#A9C77E"/>
      <path d="M120 690 400 800M108 724 388 834" stroke="#3A1F2E" stroke-width="13" stroke-linecap="round"/><path d="M120 690 176 712M108 724 164 746" stroke="#F6CF7A" stroke-width="13" stroke-linecap="round"/>`,
    fields: `<rect width="1200" height="900" fill="url(#morn)"/><circle cx="270" cy="210" r="58" fill="#FFF6DF"/>${volcano(470,'#B9A3BC','#A08AA8')}<path d="M0 430C200 400 320 440 520 420S900 440 1200 410V600H0Z" fill="#B7C9B4"/>
      <path d="M0 462q300-26 600 0t600-6v34q-300 20-600-4T0 494Z" fill="#fff" opacity=".6"/>
      ${palm(860,560,280,1,'#4F8071','#8B6259',-24)}${palm(960,570,360,1.15,'#3E6E60','#7A5148',20)}${palm(1070,560,240,.9,'#4F8071','#8B6259',26)}${palm(140,540,190,.75,'#6E9A86','#8B6259')}
      ${terrace(540,'#B5CC93','#DCE6B4')}${terrace(600,'#98BB88','#CBDCA6',40)}${terrace(668,'#79A67E','#AFCB98')}${terrace(745,'#5C8C73','#8FB48B',50)}${terrace(830,'#3E6B58','#6E9A7A')}
      <path d="M520 900C560 800 430 740 540 670S640 590 600 560L616 558C680 600 600 650 580 690S660 800 680 900Z" fill="#F3DCD0"/>`,
    beach: `<rect width="1200" height="900" fill="#F5DECF"/><path d="M0 0H540C480 160 600 300 520 460S610 760 540 900H0Z" fill="#fff"/><path d="M0 0H490C430 160 550 300 470 460S560 760 490 900H0Z" fill="#A9D6CF"/><path d="M0 0H430C380 170 480 310 400 470S490 760 420 900H0Z" fill="#74B5B2"/><path d="M0 0H250C210 180 320 330 230 480S310 760 250 900H0Z" fill="#4C9296"/>
      <path d="M330 90q30 60 10 130M360 380q-50 70-20 150M390 640q30 70 0 150M130 200q30 70 6 150M150 560q30 80 0 160" fill="none" stroke="#E4F5F0" stroke-width="7" stroke-linecap="round" opacity=".8"/>
      <g transform="translate(880 270)"><circle cx="18" cy="26" r="128" fill="#4A2338" opacity=".16"/>${Array.from({length:10},(_,i)=>`<path transform="rotate(${i*36})" d="M0 0 -40-123A129 129 0 0 1 40-123Z" fill="${i%2?'#fff':'#E98BAA'}"/>`).join('')}<circle r="9" fill="#A92C5C"/></g>
      <g transform="translate(800 440) rotate(14)"><rect x="8" y="10" width="110" height="210" rx="8" fill="#4A2338" opacity=".14"/><rect width="110" height="210" rx="8" fill="#6F93A8"/><path d="M0 24H110M0 186H110" stroke="#fff" stroke-width="9"/></g>
      <g transform="translate(1050 600) rotate(-16)"><path d="M10 10C-46 90-46 210 10 290 66 210 66 90 10 10Z" fill="#4A2338" opacity=".15" transform="translate(10 8)"/><path d="M0 0C-52 90-52 210 0 290 52 210 52 90 0 0Z" fill="#FFF6DF"/><path d="M0 0V290" stroke="#DB5D8C" stroke-width="6"/></g>
      <g fill="#DDB9A5">${Array.from({length:9},(_,i)=>`<g transform="translate(${800-i*27} ${846-i*34+(i%2)*26}) rotate(-38)"><ellipse rx="10" ry="8"/><circle cx="-10" cy="-12" r="4"/><circle cy="-15" r="4"/><circle cx="10" cy="-12" r="4"/></g>`).join('')}</g>`,
    dog: `<rect width="1200" height="900" fill="url(#dusk)"/><circle cx="600" cy="430" r="120" fill="#FFF0CF"/><path d="M0 200q160-36 330 0M760 150q180-40 360 4M860 240q120-24 240 0" stroke="#FFF3EA" stroke-width="16" stroke-linecap="round" fill="none" opacity=".6"/>
      <rect y="470" width="1200" height="220" fill="url(#sea)"/><path d="M470 496h260M500 524h200M530 552h140M550 580h100" stroke="#FFF0CF" stroke-width="8" stroke-linecap="round" opacity=".8"/><path d="M0 654q150-26 300 0t300 0 300 0 300 0V720H0Z" fill="#fff" opacity=".85"/><path d="M0 676q150-26 300 0t300 0 300 0 300 0V900H0Z" fill="#EBC9BB"/>
      <ellipse cx="650" cy="812" rx="170" ry="17" fill="#4A2338" opacity=".22"/><path d="M716 800C790 806 818 768 800 728 792 752 762 766 714 762Z" fill="#B67B4B"/>
      <path d="M528 812C500 720 530 640 556 588 560 560 560 540 560 520H664C666 548 668 566 676 590 712 648 744 730 716 812Z" fill="#C98F5E"/><path d="M664 520C666 548 668 566 676 590 712 648 744 730 716 812H640C680 720 660 600 634 520Z" fill="#AD7344"/>
      <path d="M548 470C548 414 580 392 614 392S680 414 680 470 660 546 614 546 548 526 548 470Z" fill="#C98F5E"/><path d="M558 420C530 412 512 440 514 486 518 508 538 506 550 486ZM670 420C698 412 716 440 714 486 710 508 690 506 678 486Z" fill="#8F5E3A"/>
      <path d="M560 536Q614 566 668 536L670 556Q614 588 558 556Z" fill="#C93C72"/><path d="M604 812C600 780 606 760 622 750 638 760 644 780 640 812Z" fill="#9A6439"/>`
  };
  const grad = (id,...c)=>`<linearGradient id="${id}" x2="0" y2="1">${c.map((k,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  document.getElementById('sprite').innerHTML = `<svg width="0" height="0" aria-hidden="true"><defs>${grad('dusk','#F3C6CC','#FAD9CE','#FFE9D2')}${grad('morn','#DCE5EE','#F9E6E1','#FFF3E2')}${grad('sea','#8FBFC0','#5E9EA3')}${grad('pool','#6DB3B0','#A5D8CF')}${Object.entries(S).map(([k,v])=>`<g id="art-${k}">${v}</g>`).join('')}</defs></svg>`;
}
