/* Mô phỏng PH1026 dựa theo hình trong Tài liệu thầy Tước.pdf, trang trong phTuoc.
   SVG vẽ theo giá trị điều khiển. Các hình minh họa không theo tỉ lệ dùng đơn vị tương đối. */
const phLab = (() => {
  const tr = (vi, en) => lEn ? en : vi;
  const blue = '#224976', gold = '#ad6408', green = '#117568', red = '#b03f34', ink = '#223244';
  const line = (x,y,X,Y,c=ink,w=1.6,d='') => `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d || 'none'}"/>`;
  const rect = (x,y,w,h,c,r=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
  const label = (x,y,t,c=ink,a='middle') => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}">${esc(String(t))}</text>`;
  const path = (d,c,w=2.6) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`;
  const series = (n, fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const curve = (x,y,w,h,fn,c) => path('M'+series(401,i=>`${x+w*i/400},${y-h*fn(i/400)} `),c);
  const arrow = (x,y,X,Y,c,w=2) => line(x,y,X,Y,c,w)+`<path d="M0 0L-8 -4V4Z" fill="${c}" transform="translate(${X} ${Y}) rotate(${Math.atan2(Y-y,X-x)*180/Math.PI})"/>`;
  const num = (n,d=0) => n.toFixed(d).replace('.',tr(',','.'));
  const labs = {
    vd: {
      name: ['Lồng Faraday & Gauss','Faraday cage & Gauss’s law'],
      controls: [['Điện trường ngoài','External field',0,120,5,60,'kV/m']],
      draw(E) {
        const n = E ? 2+Math.round(E/20) : 0;
        let g = rect(122,31,216,143,'#ccd9e4',12)+rect(141,47,178,111,'#f9fcfe',6)
          +`<rect x="122" y="31" width="216" height="143" rx="12" fill="none" stroke="${blue}" stroke-width="3"/>`
          +series(n,i=>{const y=44+i*118/(n-1);return arrow(13,y,119,y,blue,1+E/60)+arrow(341,y,446,y,blue,1+E/60)+label(132,y+5,'−',blue)+label(328,y+5,'+',red)})
          +label(230,96,tr('E trong = 0','E inside = 0'),green)+label(230,119,tr('Khoang được bảo vệ','Shielded cavity'))
          +`<rect x="310" y="86" width="56" height="32" stroke="${gold}" stroke-width="2" stroke-dasharray="4 3" fill="none"/>`
          +line(366,118,390,182,gold)+label(390,198,tr('Mặt Gauss','Gauss surface'),gold);
        return [g,`σ = ${num(E*0.008854,2)} µC/m²`,tr('Tăng điện trường ngoài, điện tích cảm ứng trên vỏ tăng. Trong khoang rỗng, điện trường vẫn bằng 0.','As the external field rises, induced surface charge increases. The empty cavity remains field-free.')];
      }
    },
    dt: {
      name: ['Gradient điện thế · MOSFET','Potential gradient · MOSFET'],
      controls: [['Điện áp cổng','Gate voltage',0,5,0.1,1,'V'],['Bề dày oxit','Oxide thickness',1,10,0.1,2,'nm']],
      draw(V,d) {
        const x=117+25*d, y=157-16*V, E=V/d;
        const g=rect(13,40,104,134,'#d1e4f3')+rect(117,40,x-117,134,'#f7dfae')+rect(x,40,447-x,134,'#cde9e2')
          +label(63,25,tr('Cổng','Gate'))+label((117+x)/2,25,'SiO₂',gold)+label((447+x)/2,25,'0 V',green)
          +(E?series(3,i=>arrow(120,57+i*39,x-3,57+i*39,gold,1+Math.min(E,3))):'')
          +path(`M15 ${y}H117L${x} 157H445`,blue,3)+label(62,y-9,num(V,1)+' V',blue)
          +label(230,197,'|E| = ΔV / d',blue);
        return [g,`E = ${num(E*10,2)} × 10⁸ V/m`, E>=1 ? tr('Đã tới ngưỡng đánh thủng gần đúng của SiO₂ (~10⁹ V/m). Tăng bề dày hoặc hạ điện áp để giảm độ dốc.','Near or above the approximate SiO₂ breakdown field (~10⁹ V/m). Increase thickness or reduce voltage.') : tr('Đường xanh là điện thế. Cùng điện áp, lớp oxit càng mỏng thì đường càng dốc và điện trường càng mạnh.','Blue shows potential. At fixed voltage, thinner oxide means a steeper slope and a stronger field.')];
      }
    },
    tu: {
      name: ['Năng lượng điện trường','Electric field energy'],
      controls: [['Hiệu điện thế','Voltage',0,300,5,100,'V'],['Khoảng cách hai bản','Plate spacing',0.5,5,0.1,1,'mm']],
      draw(V,d) {
        const E=V/d,u=4.427e-6*E*E,h=18+d*21,y=98-h/2;
        const g=rect(20,y,202,h,`rgba(230,159,38,${Math.min(.68,u*2)})`)+rect(14,y-8,214,8,blue)+rect(14,y+h,214,8,blue)
          +(V?series(7,i=>arrow(34+29*i,y+2,34+29*i,y+h-2,gold,1+E/185)):'')
          +label(120,193,`E = ${num(E,1)} kV/m`,blue)
          +label(346,28,tr('Công suất sạc/xả','Charge/discharge power'))+rect(259,39,175,10,blue,4)+rect(259,54,50,10,green,4)
          +label(346,105,tr('Mật độ năng lượng','Energy density'))+rect(259,116,40,10,blue,4)+rect(259,131,175,10,green,4)
          +label(346,169,tr('■ Siêu tụ','■ Supercapacitor'),blue)+label(346,191,tr('■ Pin sạc','■ Battery'),green);
        return [g,`u = ${u && u<.001 ? u.toExponential(2) : num(u,3)} J/m³`,tr('Giữ nguyên khoảng cách và tăng điện áp gấp đôi, mật độ năng lượng tăng gấp bốn. Các thanh bên phải so sánh định tính.','Double the voltage at fixed spacing to quadruple energy density. The bars show a qualitative comparison.')];
      }
    },
    mg: {
      name: ['Khối phổ kế','Mass spectrometer'],
      controls: [['Từ trường phân tích','Magnetic field',0.3,1,0.01,0.4,'T']],
      presets: [['¹²C⁺ / ¹³C⁺ / ¹⁴C⁺','¹²C⁺ / ¹³C⁺ / ¹⁴C⁺',0],['²⁰Ne⁺ / ²²Ne⁺','²⁰Ne⁺ / ²²Ne⁺',1]],
      draw(B,group) {
        const m=group?[20,22]:[12,13,14], colors=[blue,gold,green];
        // Ion điện tích +e, tốc độ 100 km/s. Cùng thang đo cho cả hai nhóm.
        const r=m.map(a=>a*1.03643/B);
        // Ion dương đi lên, B hướng ra khỏi mặt hình để lực từ hướng sang phải.
        let g=series(32,i=>label(25+i%8*58,27+Math.floor(i/8)*40,'⊙','#c2d0db'))
          +rect(12,158,37,7,ink)+rect(62,158,382,7,ink)+arrow(55,194,55,155,blue)
          +label(106,192,tr('Khe lọc','Slit'))+label(358,192,tr('Đầu dò','Detector'));
        r.forEach((v,i)=>{
          const R=v*1.78, end=55+2*R;
          g+=path(`M55 158a${R} ${R} 0 0 1 ${2*R} 0`,colors[i])+rect(end-3,155,6,11,colors[i],2)
            +label(440,20+20*i,`${m[i]} u   ·   ${num(v,1)} mm`,colors[i],'end');
        });
        return [g,'R = mv / (|q|B)',tr('Các ion cùng tốc độ 100 km/s và điện tích +e. Tăng B làm bán kính giảm. Ion nặng hơn chạm đầu dò xa khe hơn.','Ions enter at 100 km/s with charge +e. Increasing B shrinks the radii. Heavier ions land farther from the slit.')];
      }
    },
    cu: {
      name: ['Phanh Foucault & Lenz','Eddy-current braking & Lenz’s law'],
      controls: [['Tốc độ tàu','Train speed',0,350,5,110,'km/h'],['Từ trường nam châm','Magnetic field',0,1.5,0.05,0.8,'T']],
      draw(v,B) {
        const f=B*B*v/(350*2.25), heat=f*v/350;
        let g=`<circle cx="112" cy="104" r="89" stroke="${blue}" stroke-width="2" fill="#e1ebf1"/>`
          +series(6,i=>line(112,104,112+88*Math.cos(i*Math.PI/3),104+88*Math.sin(i*Math.PI/3),'#9eb5ca'))
          +rect(111,42,79,55,`rgba(219,151,17,${B/2})`,5)+label(151,35,'B',gold)
          +label(232,40,tr('Đĩa kim loại','Metal disc'),ink,'start')
          +label(232,71,tr('↻ Dòng xoáy','↻ Eddy current'),green,'start')
          +label(232,101,tr('↓ Lực hãm Lenz','↓ Braking force'),red,'start')
          +label(232,141,tr('Nhiệt Joule tương đối','Relative Joule heating'),ink,'start')
          +rect(232,155,204,12,'#eadbd3',5)+rect(232,155,204*heat,12,red,5);
        if(v) g+=arrow(26,82,26,82+v/7+10,blue);
        if(f) g+=path('M124 55a17 17 0 1 0 9 15M176 55a17 17 0 1 1 -9 15',green,1+4*f)
          +arrow(133,80,133,66,green)+arrow(167,80,167,66,green)+arrow(150,97,150,110+65*Math.sqrt(f),red,2+4*f);
        return [g,!f?tr('Không có lực hãm','No braking force'):tr('Lực hãm','Braking force')+' ∝ B²v',tr('Mô hình gần đúng ở tốc độ thấp. Đưa tốc độ về 0 để thấy dòng xoáy và lực hãm biến mất. Thanh nhiệt biểu diễn công suất tỏa nhiệt.','Low-speed approximation. Set speed to zero to remove eddy currents and braking. The bar shows relative heating power.')];
      }
    },
    rl: {
      name: ['Cộng hưởng & tắt dần','Resonance & damping'],
      controls: [['Hệ số phẩm chất Q','Quality factor Q',1.5,40,0.5,1.5,'']],
      presets: [['5G băng rộng','Broadband 5G',1.5],['Radio','Radio',8],['Qubit siêu dẫn','Superconducting qubit',40]],
      draw(Q) {
        const a=1/(2*Q), b=Math.sqrt(1-a*a);
        const g=label(14,18,tr('Đáp ứng tần số','Frequency response'),blue,'start')+line(17,85,445,85,'#afbdcb')+line(231,23,231,85,'#889bad',1,'3 3')
          +curve(17,85,428,61,p=>{const x=.25+p*1.5; return 1/Math.hypot(1,Q*(x-1/x))},blue)
          +label(231,102,'ω₀')+label(435,102,'ω')+label(14,124,tr('Dao động tắt dần q(t)','Damped oscillations q(t)'),gold,'start')
          +line(17,164,445,164,'#afbdcb')+curve(17,164,428,34,p=>{const t=p*38;return Math.exp(-a*t)*(Math.cos(b*t)+a/b*Math.sin(b*t))},gold);
        return [g,`Δω / ω₀ = ${num(1/Q,3)}`,tr('Tăng Q để thấy đỉnh cộng hưởng hẹp lại và dao động tắt chậm hơn. Các nút đặt Q minh họa cho từng ứng dụng.','Raise Q to narrow the peak and slow the decay. Presets illustrate relative Q values for different applications.')];
      }
    },
    kh: {
      name: ['Phân bố Maxwell & ba tốc độ','Maxwell distribution & three speeds'],
      controls: [['Nhiệt độ T','Temperature T',100,1200,25,875,'K'],['Khối lượng mol M','Molar mass M',2,44,1,10,'g/mol']],
      draw(T,M) {
        const a=Math.sqrt(2*8314.46*T/M), v=[a,a*2/Math.sqrt(Math.PI),a*Math.sqrt(1.5)];
        const xmax=Math.max(3500,Math.ceil(v[2]/500)*500+500);
        const g=line(26,154,441,154)+line(26,154,26,22)+label(24,16,'f(v)')+label(24,171,'0')+label(442,171,xmax+' m/s',ink,'end')
          +curve(26,154,415,120,p=>{const u=(p*xmax/a)**2;return u*Math.exp(1-u)},blue)
          +series(3,i=>{const x=26+v[i]/xmax*415,c=[blue,gold,green][i];return line(x,25,x,154,c,2,['','6 4','2 3'][i])+label(76+154*i,197,['vₘₚ','v̄','vᵣₘₛ'][i]+' = '+num(v[i]),c)});
        return [g,`vₘₚ = ${num(a)} m/s`,tr('Tăng T hoặc giảm M để thấy đỉnh dịch sang phải. Đường cong được chuẩn hóa theo đỉnh. Vạch liền, nét đứt và chấm chỉ ba tốc độ.','Raise T or lower M to shift the peak right. The curve is normalized to its peak. Solid, dashed and dotted lines mark the three speeds.')];
      }
    },
    nd: {
      name: ['Giản đồ PV','PV diagram'],
      controls: [['Hệ số đoạn nhiệt','Heat capacity ratio',1.2,1.67,0.01,1.2,'']],
      presets: [['Khí đơn nguyên tử · 5/3','Monatomic · 5/3',5/3],['Khí lưỡng nguyên tử · 7/5','Diatomic · 7/5',1.4]],
      draw(k) {
        const g=arrow(28,184,445,184,ink)+arrow(28,184,28,12,ink)+label(14,24,'P')+label(443,202,'V')
          +curve(72,184,347,151,p=>1/(1+3*p),blue)+curve(72,184,347,151,p=>(1+3*p)**(-k),gold)
          +rect(68,29,8,8,ink,4)+line(237,29,268,29,blue,3)+label(278,34,tr('Đẳng nhiệt','Isothermal'),blue,'start')
          +line(237,55,268,55,gold,3)+label(278,60,tr('Đoạn nhiệt','Adiabatic'),gold,'start');
        return [g,`γ = ${num(k,2)}`,tr('Cùng điểm đầu, khi khí giãn nở thì thể tích tăng. Đường đoạn nhiệt dốc hơn vì khí còn nguội đi. Diện tích giữa hai đường là chênh lệch công.','Both start at the same point. Volume increases during expansion. Adiabatic cooling makes pressure drop faster. The area between curves is the work difference.')];
      }
    }
  };

  function plot(g,value,tip,title) {
    return `<div class="ph-value">${esc(value)}</div><svg role="img" aria-label="${esc(title)}" viewBox="0 0 460 210">${g}</svg><div class="ph-tip">${esc(tip)}</div>`;
  }
  function panel(t,bd) {
    const L=labs[t], title=tr(...L.name);
    const sliders=L.controls.map(([vi,en,min,max,step,v,unit])=>`<label><span>${tr(vi,en)}</span><b><output>${num(v,String(step).split('.')[1]?.length || 0)}</output> ${unit}</b><input type="range" min="${min}" max="${max}" step="${step}" value="${v}"></label>`).join('');
    const presets=(L.presets || []).map(([vi,en,val],i)=>`<button type="button" data-preset="${i}" aria-pressed="${t==='mg'?i===0:val===L.controls[0][5]}">${tr(vi,en)}</button>`).join('');
    return `<section class="ph-lab" data-lab="${t}"><div class="ph-caption">${tr('Mô phỏng','Simulation')} · ${title}</div>
      <div class="ph-plot">${plot(...L.draw(...L.controls.map(a=>a[5])),title)}</div>
      <div class="ph-controls">${sliders}<div class="ph-presets">${presets}<button type="button" data-reset>↺ ${tr('Đặt lại','Reset')}</button></div>
      ${bd?`<details><summary>${tr('Xem hình gốc của thầy','View original figure')}</summary><img src="js/study/ph1026-tuoc/${t}.jpg" alt="${esc(title)}"></details>`:''}</div></section>`;
  }
  function update(box,button) {
    const t=box.dataset.lab,L=labs[t],inputs=[...box.querySelectorAll('input')];
    let preset=button?.dataset.preset;
    if(button?.hasAttribute('data-reset')){
      inputs.forEach(i=>i.value=i.defaultValue);
      box.dataset.group='0';
    }else if(preset!=null){
      if(t==='mg') box.dataset.group=preset;
      else inputs[0].value=L.presets[preset][2];
    }
    const values=inputs.map(i=>+i.value), group=+(box.dataset.group||0);
    inputs.forEach((i,j)=>i.parentNode.querySelector('output').value=num(values[j],i.step.split('.')[1]?.length||0));
    if(preset!=null && t==='nd') values[0]=L.presets[preset][2];
    box.querySelectorAll('[data-preset]').forEach((b,i)=>b.setAttribute('aria-pressed',t==='mg'?group===i:values[0]===L.presets[i][2]));
    box.querySelector('.ph-plot').innerHTML=plot(...L.draw(...values,group),tr(...L.name));
  }
  document.addEventListener('input',e=>{if(e.target.matches('.ph-lab input')) update(e.target.closest('.ph-lab'));});
  document.addEventListener('click',e=>{const b=e.target.closest('.ph-lab button'); if(b) update(b.closest('.ph-lab'),b);});
  return panel;
})();
