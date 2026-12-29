/* Nền động: vẽ lại ảnh cảnh bằng WebGL, thêm gió, mây, sương, mưa và ánh đèn, màu trời đổi theo giờ.
   Trang chủ chuyển động, các trang khác đứng yên để dễ đọc. Cứ 45 phút tự sang cảnh kế tiếp. Máy không chạy được WebGL hoặc không tải được ảnh thì về nền tĩnh.
   Lựa chọn của người dùng nằm ở khóa e16-bg, tách khỏi dữ liệu học tập. */
const BGKEY = 'e16-bg';
const BG = { auto: true, at: 0, live: !matchMedia('(prefers-reduced-motion:reduce)').matches, sky: 'auto', rain: true, lofi: true, vr: 60, vl: 50, song: 'all' };
try { Object.assign(BG, JSON.parse(localStorage.getItem(BGKEY) || '{}')); } catch { }
const bgSave = () => { try { localStorage.setItem(BGKEY, JSON.stringify(BG)); } catch { } };

const SKY = (() => {
  /* Mỗi mốc: hệ số màu phía trên và phía dưới, rồi các mức cream (lớp màu kem ban ngày), rain, fog, lamp (đèn), mote (bụi sáng), leaf (lá bay), cloud. */
  const P = {
    dawn: { top: [.84, .87, .95], bot: [1, .93, .88], cream: .45, rain: 0, fog: .75, lamp: .35, mote: .15, leaf: 0, cloud: .5 },
    day: { top: [1, 1, 1], bot: [1, 1, 1], cream: 1, rain: 0, fog: .08, lamp: 0, mote: .25, leaf: .5, cloud: 1 },
    dusk: { top: [.98, .80, .72], bot: [1, .80, .58], cream: .75, rain: 0, fog: .25, lamp: .6, mote: .9, leaf: 1, cloud: 1 },
    night: { top: [.085, .115, .175], bot: [.17, .205, .285], cream: 0, rain: 1, fog: .3, lamp: 1, mote: 0, leaf: 0, cloud: .8 },
  };
  const CLEAR = { top: [.66, .7, .82], bot: [.86, .87, .92], cream: 0, rain: 0, fog: 0, lamp: .5, mote: 0, leaf: 0, cloud: 0 }; // cảnh cực quang: trời quang, không theo thời tiết
  const WHEN = [[0, 'night'], [5, 'night'], [5.3, 'dawn'], [7, 'dawn'], [8.5, 'day'], [15.5, 'day'], [17, 'dusk'], [17.75, 'dusk'], [18.05, 'night'], [24, 'night']];
  const NAMES = { auto: 'Theo giờ', dawn: 'Sương sớm', day: 'Ban ngày', dusk: 'Hoàng hôn', night: 'Mưa đêm' };
  const lerp = (a, b, k) => Array.isArray(a) ? a.map((x, i) => x + (b[i] - x) * k) : a + (b - a) * k;
  const hour = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
  function look(h = hour()) {
    if (P[BG.sky]) return P[BG.sky];
    const i = WHEN.findIndex(w => w[0] > h), [h0, a] = WHEN[i - 1], [h1, b] = WHEN[i], k = (h - h0) / (h1 - h0), o = {};
    for (const x in P.day) o[x] = lerp(P[a][x], P[b][x], k); return o;
  }
  const dark = (h = hour()) => BG.sky === 'auto' ? h < 5.15 || h >= 17.9 : BG.sky === 'night';

  if (S.scene === 'doicat') S.scene = 'cucquang'; // cảnh đồi cát đã được thay
  /* Từng cảnh. box, pos: khung và vị trí ảnh như trong app.css. Tọa độ vùng tính theo tỉ lệ của ảnh.
     aim: bề rộng ảnh so với màn hình, điểm chính của ảnh, rồi chỗ đặt điểm đó trên màn hình (dùng thay box, pos).
     sway: chỗ lay động theo gió, water: mặt nước, flow: hướng chảy, drift: mây trong ảnh trôi, aurora: độ mạnh của cực quang (ray: tâm các tia x, y, chân trời, độ dày tia; tint: giữ chi tiết ảnh, ngưỡng sáng hoặc -1 là nhận theo màu xanh, ánh tím; star: ngưỡng lọc sao; base: màu trời khi cực quang mờ đi, rồi độ sáng; shore: mép nước), lamp: ô cửa sáng đèn, sky: vùng trời. */
  const lum = (r, g, b) => .3 * r + .59 * g + .11 * b;
  const D = {
    betong: {
      box: (W, H) => [.23 * W, .09 * H, 1.04 * W, 1.04 * H], pos: [0, .3], fade: [.21, .09], bg: [244, 242, 236], tone: [.28, 1.1], wash: 0, gain: 1, amp: 3.2, mist: [.62, .3],
      sway: (x, y, r, g, b) => y > .5 && g > r * 1.015 && g > b * 1.05 ? (y > .8 ? .3 : 1) : 0,
      sky: (x, y, r, g, b) => lum(r, g, b) > 200 && y < .76 && !(x > .17 && x < .57 && y > .5),
      lamp: [[.53, .322, .608, .379, .608, .53, .53, .5], [.176, .553, .392, .59, .55, .618, .55, .7, .176, .69], [.3, .5, .375, .452, .375, .508]],
    },
    bancong: {
      box: (W, H) => [-.36 * W, 0, 1.36 * W, H], pos: [1, .6], fade: [0, 0], bg: [243, 230, 214], tone: [0, 1], wash: 1, gain: 1.75, amp: 5, mist: [.7, .35],
      zone: [[0, 0, .28, 0, .28, .2, .2, .44, .12, .42, .045, .3, 0, .3], [.7, 1, .8, .82, .9, .8, 1, .84, 1, 1]],
      sway: (x, y, r, g, b, z) => z && lum(r, g, b) < 78 && !(x > .2 && x < .228) ? 1 : 0,
      sky: (x, y, r, g, b) => lum(r, g, b) > 120,
      solid: [[.595, .79, .597, .605, .735, .415, .768, .38, .768, .303, .885, .303, 1, .152, 1, 1, .595, 1]],
      lamp: [[.95, .37, 1, .372, 1, .55, .95, .545]],
    },
    cucquang: {
      aim: [1, .68, .58, .7, .5], ar: 2000 / 1333, fade: [0, 0], bg: [16, 20, 27], tone: [0, 1], wash: 3, wa: [.74, 0, 0], gain: 1, amp: 0, mist: [.7, .1], aurora: 1,
      sway: () => 0,
      zone: [[0, 0, 1, 0, 1, .6, .93, .612, .85, .614, .82, .604, .73, .6, .67, .588, .628, .56, .575, .578, .53, .592, .49, .578, .45, .573, .42, .553, .38, .557, .35, .562, .33, .52, .3, .522, .265, .572, .24, .584, .205, .58, .17, .63, .14, .628, .07, .612, .03, .575, 0, .573]],
      sky: (x, y, r, g, b, z) => z || (y < .635 && Math.max(g, b) > r * 1.07 && lum(r, g, b) > 70) ? 1 : 0,
      lamp: [[.36, .68, .42, .68, .42, .72, .36, .72]],
      water: [[0, .705, 1, .7, 1, 1, 0, 1]],
    },
    langchai: {
      aim: [1, .75, .5, .75, .43], ar: 2000 / 1333, fade: [0, 0], bg: [16, 20, 27], tone: [0, 1], wash: 3, gain: 1, amp: 0, mist: [.7, .1], aurora: 1, sway: () => 0, wa: [.7, 0, 0],
      ray: [.5, 3, .56, 4.5], tint: [1, -1, 0, .12], star: [.09, .2], base: [.02, .11, .125, 1.5], shore: .78,
      zone: [[0, 0, 1, 0, 1, .73, .9, .73, .85, .72, .8, .695, .73, .667, .683, .678, .667, .646, .655, .63, .64, .613, .615, .605, .6, .593, .585, .588, .57, .598, .55, .592, .54, .585, .53, .566, .52, .54, .51, .506, .5, .476, .49, .46, .48, .444, .47, .431, .46, .42, .45, .407, .44, .399, .43, .394, .42, .386, .41, .381, .4, .372, .39, .368, .387, .37, .38, .395, .37, .407, .36, .426, .35, .448, .34, .446, .33, .434, .32, .436, .31, .427, .3, .421, .29, .417, .28, .41, .27, .412, .26, .42, .25, .422, .24, .42, .22, .423, .21, .43, .2, .437, .19, .452, .18, .472, .17, .497, .16, .514, .15, .541, .14, .56, .13, .575, .12, .588, .11, .603, .1, .615, .09, .627, .08, .637, .073, .636, .065, .598, .04, .59, .015, .568, 0, .565]],
      sky: (x, y, r, g, b, z) => +z,
      lamp: [[.4, .78, .6, .74, .9, .73, 1, .74, 1, .84, .4, .83]],
      water: [[0, .778, .4, .778, .405, .835, .5, .88, .62, .9, .78, .92, .85, .93, .95, .95, 1, .95, 1, 1, 0, 1]],
    },
    bobien: {
      aim: [1, .6, .45, .6, .5], ar: 2000 / 1333, fade: [0, 0], bg: [16, 20, 27], tone: [0, 1], wash: 3, gain: 1, amp: 0, mist: [.7, .1], aurora: 1, sway: () => 0, wa: [.7, 0, 0],
      ray: [.3, 1.5, .6, 1.7], tint: [0, .26, .55, .1], star: [.1, .3], base: [.05, .1, .17, 1.2], shore: .667,
      sky: (x, y, r, g, b) => y < .62 && (lum(r, g, b) > 150 || lum(r, g, b) > 48 && (g > r * 1.05 || b > r * 1.1)) ? 1 : 0,
      water: [[0, .668, 1, .668, 1, .79, .75, .83, .6, .84, .4, .86, .2, .855, 0, .86]],
    },
    vomsang: {
      aim: [1, .6, .35, .6, .41], ar: 2000 / 1333, fade: [0, 0], bg: [16, 20, 27], tone: [0, 1], wash: 3, gain: 1, amp: 0, mist: [.7, .1], aurora: 1, sway: () => 0, wa: [.8, 0, 0],
      ray: [.5, 3, .47, 4.5], tint: [.6, -1, 0, .1], star: [.06, .17], base: [.1, .12, .13, 1], shore: .5,
      zone: [[0, 0, 1, 0, 1, .48, .95, .49, .92, .465, .9, .44, .885, .422, .874, .447, .868, .433, .855, .442, .845, .395, .825, .36, .808, .352, .803, .337, .785, .328, .768, .292, .75, .315, .735, .313, .714, .342, .7, .318, .69, .32, .65, .36, .6, .4, .585, .41, .55, .383, .525, .377, .492, .39, .485, .368, .455, .383, .44, .375, .41, .345, .395, .33, .365, .35, .335, .325, .292, .338, .28, .36, .245, .346, .22, .385, .175, .415, .172, .4, .16, .397, .13, .43, .11, .46, .09, .45, .06, .48, .03, .497, 0, .498]],
      sky: (x, y, r, g, b, z) => z && lum(r, g, b) > 58 ? 1 : 0,
      water: [[0, .503, 1, .5, 1, 1, 0, 1]],
    },
    rangtim: {
      aim: [1, .6, .5, .6, .55], ar: 2000 / 1335, fade: [0, 0], bg: [16, 20, 27], tone: [0, 1], wash: 3, gain: 1, amp: 0, mist: [.7, .1], aurora: 1, sway: () => 0, wa: [.7, 0, 0],
      ray: [.56, 1.7, .62, 2], tint: [1, .2, .5, 0], star: [.1, .22], base: [.07, .06, .13, 1.25], shore: .76,
      zone: [[0, 0, 1, 0, 1, .694, .96, .695, .93, .7, .88, .708, .86, .693, .82, .688, .775, .674, .72, .688, .66, .685, .645, .678, .62, .685, .6, .71, .585, .697, .57, .7, .54, .725, .5, .755, .475, .755, .445, .737, .42, .755, .37, .76, .35, .752, .335, .762, .3, .76, .28, .745, .26, .752, .25, .745, .225, .705, .21, .675, .185, .652, .17, .653, .16, .64, .12, .63, .1, .638, .07, .63, 0, .632]],
      sky: (x, y, r, g, b, z) => z && lum(r, g, b) > 52 ? 1 : 0,
      water: [[0, .766, .5, .768, .75, .755, 1, .745, 1, 1, 0, 1]],
    },
    chieutoi: {
      box: (W, H) => [0, 0, W, H], pos: [1, .4], fade: [0, 0], bg: [18, 19, 24], tone: [0, 1], wash: 3, wa: [.55, 0, 0], gain: 2.7, amp: 5.6, fine: .12, wave: .45, mist: [.5, .25],
      zone: [[.36, .36, .72, .36, .74, .54, 1, .5, 1, 1, .2, 1, .3, .55]],
      sway: (x, y, r, g, b, z) => z && lum(r, g, b) < 62 ? 1 : 0,
      sky: (x, y, r, g, b) => lum(r, g, b) > 75 && y < .47,
      solid: [[.405, .43, .408, .403, .437, .395, .437, .342, .497, .33, .497, .253, .605, .253, .605, .308, .73, .29, .84, .3, .84, .256, .797, .25, .797, .235, 1, .2, 1, 1, .405, 1]],
      lamp: [[.44, .43, .735, .36, .735, .54, .44, .57], [.85, .26, .98, .24, .98, .3, .85, .3], [.95, .35, .985, .35, .985, .47, .95, .47]],
    },
    songnui: {
      aim: [1, .48, .205, .6, .05], ar: 2000 / 1319, fade: [0, 0], bg: [226, 232, 230], tone: [0, .92], wash: 1, wc: [240, 238, 228], wa: [.86, .7, .1], gain: 1.7, amp: 3, fine: 1.2, mist: [.62, .16], drift: .012,
      sway: (x, y, r, g, b) => g > r * .98 && g > b * 1.2 && lum(r, g, b) > 26 ? (y > .66 ? .8 : .45) : 0,
      zone: [[0, 0, 1, 0, 1, .4, .97, .42, .9, .375, .8, .415, .74, .4, .69, .31, .6, .3, .53, .215, .475, .175, .42, .24, .385, .285, .3, .285, .25, .22, .19, .235, .12, .17, .05, .09, 0, .03]],
      sky: (x, y, r, g, b, z) => +z,
      water: [[.487, .667, .533, .662, .549, .745, .543, .84, .528, .93, .512, 1, 0, 1, 0, .935, .28, .797, .38, .737]], flow: [-.13, .42, .645],
    },
    matterhorn: {
      aim: [1, .645, .37, .68, .26], ar: 2000 / 1285, fade: [0, 0], bg: [220, 228, 236], tone: [0, 1], wash: 1, wc: [236, 236, 234], wa: [.74, .5, .1], gain: 1.6, amp: 0, mist: [.63, .13], drift: .01,
      sway: () => 0,
      zone: [[0, 0, 1, 0, 1, .46, .92, .47, .85, .48, .76, .47, .72, .42, .67, .37, .645, .345, .62, .37, .59, .46, .55, .48, .4, .46, .24, .45, .13, .43, .06, .37, 0, .39]],
      sky: (x, y, r, g, b, z) => +z,
      water: [[0, .735, .135, .705, .335, .675, .555, .638, .85, .641, .823, .665, .875, .705, .925, .75, .875, .8, .775, .825, .63, .85, .45, .905, .34, .985, 0, 1]], wet: (r, g, b) => b > r * 1.03,
    },
  };

  /* Căn hộ trên cao (city): vùng sky là phần nhìn qua kính, chỉ vùng này có mưa và ánh đèn lấp lánh. Luôn là ban đêm, mục Thời tiết chỉ quyết định có mưa hay không.
     two: ảnh thành phố ban đêm ghép vào sau kính, crect: chỗ đặt ảnh đó (x, y, rộng, cao so với ảnh phòng, rộng âm là lật ngang), patch: chép một mẩu ảnh phòng đè lên chỗ khác (x, y, rộng, cao, x mới), dim: làm tối trong phòng, warm: đèn vàng trong phòng (x, y, độ sáng, độ loang),
     water: chỗ bóng loáng soi ánh đèn, mir: đường soi gương phía trên và phía dưới, wl: mép nước của ảnh thành phố, road: đường có xe chạy, bea: đèn đỏ nháy trên nóc nhà (theo ảnh thành phố). */
  const CITY = { fade: [0, 0], bg: [12, 13, 18], tone: [0, 1], wash: 3, gain: 1, amp: 0, mist: [.7, .1], city: 1, sway: () => 0, sky: (x, y, r, g, b, z) => +z };
  Object.assign(D, {
    phongkhach: { ...CITY,
      aim: [1, .5, .36, .5, .33], ar: 2000 / 1337, wa: [.62, 0, 0], two: '1614541129217-9d45d7738fe2', crect: [1.02, -.115, -1.04, 1.04], patch: [.703, .674, .05, .056, .752], dim: [.3, .29, .37], warm: [1.02, .5, .75, .2], mir: [-1, .635], wl: 0,
      zone: [[0, .122, .121, .120, .126, .621, .005, .621], [.142, .121, .300, .119, .303, .621, .146, .621], [.315, .119, .479, .118, .4805, .621, .3175, .621], [.4935, .118, .660, .117, .661, .621, .4955, .621], [.6745, .116, .836, .116, .837, .621, .676, .621], [.856, .116, .977, .116, .977, .621, .857, .621]],
      solid: [[.4085, .64, .4085, .612, .4145, .592, .424, .583, .424, .576, .438, .56, .443, .563, .4615, .5925, .538, .5935, .5415, .605, .545, .619, .547, .64]],
      water: [[0, .69, .39, .69, .378, .72, .378, .9, .1, 1, 0, 1], [.665, .655, .755, .655, .785, .68, .755, .68, .755, .725, .8, .725, .836, .728, .72, .732, .69, .69]],
      road: [.525, .545, .552, .575, .575, .592, .602, .628, .64, .668, .69, .72, .73, .765, .775, .8, .796, .828], bea: [[.29, .272], [.504, .475], [.835, .447], [.7, .478]],
    },
    gockinh: { ...CITY,
      aim: [1, .62, .42, .62, .42], ar: 2000 / 1333, wa: [.6, 0, 0], top: [.62, .66, .8], bot: [.88, .84, .84], mir: [-1, 2], wl: 0,
      zone: [[.01, .19, .19, .25, .19, .47, .01, .47], [.36, .185, .44, .133, .441, .46, .359, .465], [.358, .495, .441, .498, .443, .735, .356, .695], [.468, .103, .6, .02, .625, 0, .693, 0, .693, .47, .466, .474], [.463, .498, .692, .5, .688, .833, .461, .735], [.738, 0, 1, 0, .99, .438, .738, .447], [.722, .503, .988, .503, .97, .96, .716, .848]],
      road: [.62, .67, .598, .68, .578, .695, .563, .712, .562, .73, .575, .748, .6, .768, .625, .785, .65, .81], bea: [[.565, .455], [.67, .375], [.375, .17]],
    },
  });

  /* Cảnh phim (film): khung hình lấy từ tệp js/canh/<mã>.js nên không cần vùng gió, đèn hay trời, và không theo mục Thời tiết. at trong SCENES sửa được từng mục dưới đây. glow: độ sáng còn lại của cảnh, 1 là giữ nguyên như phim gốc. */
  const FILM = { fade: [0, 0], bg: [10, 12, 18], tone: [0, 1], wash: 3, wa: [.6, 0, 0], gain: 1, amp: 0, mist: [.7, .1], film: 1, glow: .58, aim: [1, .5, .5, .5, .5], ar: 16 / 9 }, give = s => { D[s.id] = { ...FILM, ...s.at }; };
  SCENES.filter(s => s.film).forEach(give);

  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS = `precision highp float;
uniform sampler2D pic,msk,nse,low;uniform vec2 res;uniform vec4 rect;uniform float t,k,amp,fine,wash,gain,cream,rain,fog,lamp,mote,leaf,cloud;uniform vec2 fade,tone,mist;uniform vec3 bg,top,bot,wc,wa,flow;uniform float drift,wave,aur,shore;uniform vec4 ray4,tint,base;uniform vec2 star;
uniform sampler2D cty;uniform float city,two,wl;uniform vec4 crect,warm,road[8];uniform vec3 dim;uniform vec2 par,mir,bea[4];
float h1(float n){return fract(sin(n*12.9898)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){return texture2D(nse,p).r;}
float drop(vec2 p,float w,float len,float v,float th,float den){
  p.x+=p.y*.1;float x=p.x/w,id=floor(x),r=h1(id+w);float y=p.y/len-t*v*(.85+.3*r)+r*31.;float c=floor(y),r2=h2(vec2(id,c)+w),f=fract(y);
  float d=abs(fract(x)-(.15+.7*r2))*w;return step(r2,den)*smoothstep(.66,.97,f)*(1.-smoothstep(.975,1.,f))*(1.-smoothstep(th*.4,th+.6,d));}
float dust(vec2 p,float s,float v){
  p+=vec2(t*v,sin(t*.17+p.x*.003)*22.+t*v*.35);vec2 c=floor(p/s);float r=h2(c+s);vec2 o=(vec2(r,fract(r*71.3))*.6+.2)*s;
  o+=vec2(sin(t*.4+r*40.),cos(t*.33+r*60.))*s*.1;float d=length(p-c*s-o);float z=1.2+2.6*fract(r*17.7);return step(r,.62)*(1.-smoothstep(z*.25,z,d))*(.45+.55*sin(t*(.5+r)+r*50.));}
float leaves(vec2 p){
  float s=430.;p-=vec2(t*46.,t*24.+sin(t*.6+p.x*.004)*26.);vec2 c=floor(p/s);float r=h2(c+3.7);vec2 q=p-c*s-(vec2(r,fract(r*37.7))*.6+.2)*s;
  float a=t*(.7+r)+r*30.;q=mat2(cos(a),-sin(a),sin(a),cos(a))*q;float w=.35+.65*abs(sin(t*(1.1+r)+r*9.));return step(r,.42)*(1.-smoothstep(.75,1.,length(q/vec2(6.5,3.2*w))));}
/* Giọt nước trên mặt kính. G: độ lệch so với tâm giọt, độ phủ, vệt kính đã được giọt lau sạch. N: vị trí trong giọt, từ -1 tới 1. */
vec4 G;vec2 N;
void bead(vec2 d,float r){if(r<.35)return;float m=1.-smoothstep(1.-min(.5,1.3/r),1.,length(d)/r);if(m>G.z){G.xyz=vec3(d,m);N=d/r;}}
void still(vec2 p,float w,float a,float b,float den,float wet){
  vec2 c=floor(p/w);float r=h2(c+w);if(r>den)return;float q=fract(r*91.7),life=fract(t*.012*(.4+q)+r*47.);vec2 d=p-(c+.3+.4*vec2(fract(r*213.1),fract(r*157.3)))*w;
  float R=mix(a,b,q*q)*smoothstep(0.,.3,life)*(1.-smoothstep(.95,1.,life))*wet;d.x+=(ns(p*.011+r)-.5)*R*.9;d.y*=.9+.12*step(0.,-d.y);bead(d,R);}
void run(vec2 p,float w,float R,float v,float den,float wet){
  float i=floor(p.x/w),r=h1(i+w*1.7),tt=t*v*(.6+.8*r)+r*37.,n=floor(tt),f=fract(tt),q=h2(vec2(i,n)+w);if(q>den)return;q/=den;
  float y=mix(-60.,res.y+400.,f+.028*sin(f*30.+q*20.)),X=(i+.36+.28*fract(q*51.))*w+sin(p.y*.019+q*40.)*4.+(ns(vec2(p.y*.0035,q))-.5)*24.;
  R*=(.75+.5*q)*wet;vec2 d=vec2(p.x-X,p.y-y);d.y*=d.y<0.?.6:.95;bead(d,R);float up=y-p.y;
  if(up>0.&&up<420.){float z=1.-up/420.;G.w=max(G.w,sqrt(z)*(1.-smoothstep(R*.35,R*.95,abs(d.x))));float j=floor(p.y/15.),e=h2(vec2(j,i+n*7.));if(e<.55)bead(vec2(d.x-(e-.27)*R*.9,p.y-(j+.5)*15.),R*(.14+.5*e)*sqrt(z));}}
/* Căn hộ trên cao: at là vị trí trên ảnh thành phố, town lấy màu, mặt nước có gợn. life thêm đèn lấp lánh, xe chạy, đèn nháy và máy bay. */
vec2 at(vec2 u){return two>.5?(u-crect.xy)/crect.zw+par:u;}
vec3 town(vec2 v){if(wl>0.&&v.y>wl)v.x+=(ns(vec2(v.x*3.1,v.y*24.)+vec2(t*.013,-t*.045))-.5)*.016*min(1.,(v.y-wl)*14.);return texture2D(cty,v).rgb;}
vec3 life(vec3 c,vec2 v,vec2 u){
  float g=dot(c,vec3(.3,.59,.11));float dot1=smoothstep(.05,.26,g-dot(texture2D(low,v).rgb,vec3(.3,.59,.11)));c*=1.+(ns(v*vec2(5.3,3.7)+vec2(t*.021,-t*.027))-.46)*1.5*dot1;
  vec2 k=vec2(1.5,1.),q=v*k;float run=0.;
  for(int i=0;i<8;i++){vec2 a=road[i].xy*k,b=road[i].zw*k-a;float L=length(b);if(L<.0001)continue;float h=clamp(dot(q-a,b)/(L*L),0.,1.);vec2 d=q-a-b*h;float e=length(d),sd=sign(d.x*b.y-d.y*b.x),z=(run+h*L)*46.-sd*t*.42,f=fract(sd*z*-1.),on=step(.35,h1(floor(sd*z*-1.)+sd));
    if(e<.008)c+=(sd>0.?vec3(1.,.86,.62):vec3(1.,.27,.12))*on*(1.-smoothstep(.001,.006,e))*smoothstep(.0,.12,f)*(1.-smoothstep(.12,.42,f))*(.22+.6*smoothstep(.08,.5,g));run+=L;}
  vec2 px=rect.zw*(two>.5?abs(crect.zw):vec2(1.));
  for(int i=0;i<4;i++){if(bea[i].x<=0.)continue;vec2 d=(v-bea[i])*px;float r=float(i);c+=vec3(1.,.1,.07)*(exp(-dot(d,d)/5.)+.28*exp(-dot(d,d)/60.))*smoothstep(.2,.9,sin(t*(1.7+.23*r)+r*2.1));}
  float fl=fract(t/140.);vec2 pl=(u-vec2(1.1-1.25*fl,.2+.07*fl))*rect.zw;float bl=fract(t*.8);c+=(vec3(.95,.97,1.)*step(bl,.09)+vec3(.8,.12,.08)*step(.5,bl)*step(bl,.62)+vec3(.16))*exp(-dot(pl,pl)/2.6);
  return c+vec3(.045,.05,.08)*smoothstep(.35,.85,ns(vec2(u.x*.8-t*.006,u.y*1.6)))*(1.-min(1.,g*3.));}
void main(){
  vec2 p=vec2(gl_FragCoord.x,res.y*k-gl_FragCoord.y)/k,p0=p,s0=p/res;G=vec4(0.);N=vec2(0.);float st=0.;
  float win=city>.5?texture2D(msk,(p0-rect.xy)/rect.zw).b:1.;
  if(rain>.01&&win>.01){float wet=smoothstep(0.,.7,rain);still(p,21.,.8,3.4,.4,wet);still(p+37.,72.,3.6,11.5,.36,wet);run(p,157.,11.,.036,.55,wet);run(p+511.,97.,6.4,.048,.36,wet);
    st=wet*(.2+.75*smoothstep(.28,.95,length((s0-vec2(.56,.42))*vec2(1.35,1.25))))*(.45+.95*ns(s0*vec2(2.3,1.7)+vec2(.2,t*.0016)))*(1.-max(G.z,G.w*.5));if(city>.5){G.zw*=win;st*=win*.62;}
    p=clamp(p-G.xy*G.z*9.,vec2(0.),res);}
  vec2 s=p/res,u=(p-rect.xy)/rect.zw;
  vec4 m=texture2D(msk,u);float gl=m.a;if(city>.5)m.a=0.;
  float gust=.55+.75*ns(vec2(t*.018-u.x*.35,.3));
  float n=ns(u*wave+vec2(-t*.05,t*.013))-.5,n2=ns(u*9.+vec2(-t*.11,t*.03))-.5;
  vec2 o=vec2(n*3.2+n2*1.6*fine+sin(t*1.25+u.x*9.)*.35,n2*1.1*fine)*m.r*amp*gust/2000.;
  if(m.a>.01)o+=(vec2(ns(u*vec2(1.3,8.)+vec2(t*.012,-t*.035)),ns(u*vec2(2.1,13.)+vec2(-t*.016,t*.03)))-.5)*vec2(.009,.0075)*m.a;
  vec3 c=texture2D(pic,u+o).rgb;
  if(st>.03&&city<.5){vec2 e=min(st,1.)*8./rect.zw;vec3 b=texture2D(pic,u+o+e).rgb+texture2D(pic,u+o-e).rgb+texture2D(pic,u+o+vec2(e.x,-e.y)).rgb+texture2D(pic,u+o+vec2(-e.x,e.y)).rgb;c=mix(c,b*.25,min(1.,st*1.8));}
  if(m.a>.01&&flow.y>0.){vec2 fl=flow.xy*max(0.,u.y-flow.z)*.34;float f1=fract(t*.3),f2=fract(t*.3+.5);c=mix(c,mix(texture2D(pic,u+o-fl*(f1-.5)).rgb,texture2D(pic,u+o-fl*(f2-.5)).rgb,abs(2.*f1-1.)),m.a);}
  if(m.b>.01&&drift>0.){float f1=fract(t*.014),f2=fract(t*.014+.5);vec2 w=vec2(drift*2.,-drift*.3);c=mix(c,mix(texture2D(pic,u-w*(f1-.5)).rgb,texture2D(pic,u-w*(f2-.5)).rgb,abs(2.*f1-1.)),m.b);}
  /* Cực quang: low là nền trời đã bỏ sao. Lớp này uốn lượn và sáng tối theo từng tia, còn sao giữ nguyên chỗ và lấp lánh. */
  if(aur>0.){
    float hy=ray4.z,up=u.y>shore?2.*shore-u.y:u.y,ray=(u.x-ray4.x)/(ray4.y-min(up,hy+.035))*ray4.w;
    float b=ns(vec2(ray*.17+t*.0032,t*.0021))*.6+ns(vec2(ray*.5-t*.006,.5+t*.003))*.4,pl=ns(vec2(ray*.09-t*.004,up*.22+t*.011));
    float lit=mix(1.,.3+1.05*smoothstep(.2,.78,b)+.5*smoothstep(.45,.85,pl),aur);
    if(m.b>.01){
      vec3 l0=texture2D(low,u).rgb,hi=max(c-l0*1.04,vec3(0.));float hl=dot(hi,vec3(.33));hi=mix(hi,vec3(hl),.45);
      vec2 w=vec2((ns(vec2(u.y*.13+t*.007,ray*.06+t*.003))-.5)*.15+(ns(vec2(u.y*.34-t*.012,ray*.16))-.5)*.05,(ns(vec2(ray*.12+t*.005,.2))-.5)*.1)*(1.-smoothstep(hy-.135,hy+.035,u.y)*.75);w*=smoothstep(0.,.13,min(u.x,1.-u.x))*smoothstep(0.,.1,u.y);
      if(tint.x>0.)w*=.12+.88*smoothstep(.5,1.,texture2D(low,u).a);
      vec3 l1=texture2D(low,u+w).rgb;if(tint.x>0.)l1=mix(l1,min(texture2D(pic,u+w).rgb,l1*1.14+.02),tint.x*smoothstep(.62,.97,texture2D(low,u+w).a));
      float gn=tint.y<0.?smoothstep(.02,.22,l1.g-max(l1.r,l1.b)*.86):smoothstep(tint.y,tint.z,dot(l1,vec3(.3,.59,.11)))*(1.-smoothstep(hy-.08,hy+.04,u.y));
      vec3 bs=mix(texture2D(low,vec2(.38,max(u.y,.34))).rgb*vec3(.8,.82,.95),texture2D(low,vec2(.975,max(u.y,.16))).rgb,smoothstep(.4,.95,u.x));if(base.w>.5){bs=l1*.32+base.rgb;lit*=base.w;}vec3 q=mix(l1,max(mix(bs,l1,lit),vec3(0.)),gn);q+=vec3(.34,.08,.42)*gn*(1.-smoothstep(.0,.42,u.y))*pl*tint.w;
      q+=hi*(1.-smoothstep(hy-.04,hy,u.y))*smoothstep(star.x,star.y,hl)*(.45+1.5*smoothstep(.3,.75,ns(u*vec2(5.3,7.1)+vec2(t*.021,-t*.017))));
      c=mix(c,q,m.b);
    }else{float gn=tint.y<0.?smoothstep(.02,.2,c.g-max(c.r,c.b)*.9):smoothstep(.12,.36,dot(c,vec3(.3,.59,.11)));c=mix(c,c*mix(vec3(.72,.6,.76),vec3(1.12),min(lit,1.4)/1.4),gn*m.a);}
  }
  if(city>.5){
    vec2 v=at(u);vec3 w=c;if(two>.5){w=town(v);}
    if(st>.03)w=mix(w,texture2D(low,v).rgb*1.12,min(.85,st*1.3));
    vec3 in0=c*dim;
    if(warm.z>0.){vec2 d=(u-warm.xy)*vec2(1.5,1.);in0+=c*vec3(1.,.62,.32)*warm.z*exp(-dot(d,d)/warm.w)*(.97+.03*sin(t*.9));}
    if(gl>.01){float y=u.y<mir.x+.02?2.*mir.x-u.y:2.*mir.y-u.y;in0+=texture2D(low,at(vec2(u.x+(ns(u*vec2(9.,31.))-.5)*.02,y))).rgb*gl*.4*(1.+.35*(ns(u*vec2(23.,17.)+t*.03)-.5));}
    c=mix(in0,life(w,v,u),m.b);
  }
  c+=m.a*cream*(1.-rain)*smoothstep(.62,.86,ns(u*vec2(2.3,12.)+vec2(t*.02,-t*.03))*.55+ns(u*vec2(3.7,17.)-vec2(t*.025,t*.02))*.5)*.17*vec3(1.,.96,.86);
  float g=dot(c,vec3(.3,.59,.11));
  c=mix(c,vec3(dot(c,vec3(.393,.769,.189)),dot(c,vec3(.349,.686,.168)),dot(c,vec3(.272,.534,.131))),tone.x);c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,tone.y);
  float a=(fade.x>0.?clamp((p.x-rect.x)/(fade.x*res.x),0.,1.):1.)*(fade.y>0.?clamp((p.y-rect.y)/(fade.y*res.y),0.,1.):1.);
  c=mix(bg,c,a);
  float sk=mix(1.,m.b,a);
  vec2 cu=vec2(s.x*res.x/res.y,s.y);
  float cl=ns(cu*vec2(.26,.44)+vec2(-t*.0032,0.))*.62+ns(cu*vec2(.7,1.1)+vec2(-t*.006,.4))*.38;
  c*=1.+sk*cloud*(cl-.52)*mix(.2,1.5,rain);
  c=mix(c,vec3(1.,.985,.96),sk*cloud*(1.-rain)*smoothstep(.5,.85,cl)*.3);
  if(wash<.5){
    float L=res.x*.9659+res.y*.2588,q=((p.x-res.x*.5)*.9659+(p.y-res.y*.5)*.2588)/L+.5;
    vec4 w1=q<.3?mix(vec4(.969,.886,.784,.92),vec4(.957,.871,.769,.6),q/.3):q<.58?mix(vec4(.957,.871,.769,.6),vec4(.941,.839,.722,.12),(q-.3)/.28):vec4(.941,.839,.722,.12*(1.-(q-.58)/.42));
    vec4 w2=s.y<.45?mix(vec4(.953,.863,.753,1.),vec4(.933,.808,.667,.35),s.y/.45):vec4(.933,.808,.667,.35*clamp(1.-(s.y-.45)/.25,0.,1.));
    vec3 w=w1.rgb*w1.a+w2.rgb*w2.a*(1.-w1.a);float wa=w1.a+w2.a*(1.-w1.a);c*=mix(vec3(1.),1.-wa+w,cream);
  }else if(wash<1.5){float q=s.x;c=mix(c,wc,q<.32?mix(wa.x,wa.y,q/.32):q<.62?mix(wa.y,wa.z,(q-.32)/.3):wa.z*(1.-(q-.62)/.38));}
  else c=mix(c,vec3(.07,.075,.094),wa.x*clamp(1.-s.x/.65,0.,1.));
  vec3 gr=mix(top,bot,smoothstep(.0,.85,s.y));gr=mix(gr,min(gr*gain,vec3(1.)),step(.01,rain)*rain);
  c*=gr;
  float fg=fog*(1.-smoothstep(0.,mist.y,abs(u.y-mist.x)))*(.25+1.1*ns(vec2(u.x*.6-t*.008,u.y*1.7))+.35*ns(vec2(u.x*1.7-t*.017,u.y*3.)));
  c=mix(c,(vec3(.98,.95,.92)*.94)*min(gr*1.25+.03*rain,vec3(1.)),clamp(fg*.62,0.,.8)*a);
  float fl=.93+.07*sin(t*.7+u.x*30.)*sin(t*.43+2.);
  c+=vec3(1.,.66,.33)*m.g*lamp*a*fl*(.1+.75*smoothstep(.08,.75,g))*(wash>2.5?.35:1.);
  if(mote>.01)c+=vec3(1.,.83,.55)*mote*.42*(dust(p,170.,-9.)+dust(p*1.4+90.,150.,-5.)*.6);
  if(leaf>.01)c=mix(c,vec3(.46,.27,.12)*(.55+.45*gr),leaves(p)*min(leaf,1.)*.8);
  if(rain>.01){
    float big=.75+.5*ns(vec2(t*.01,.7));
    float d=drop(p,64.,400.,1.7,.8,.17)*.17+drop(p+300.,31.,280.,1.9,.55,.24)*.13+drop(p+700.,15.,190.,2.1,.4,.3)*.09;
    c+=vec3(.72,.8,.95)*d*rain*big*win;
    vec3 gv=city>.5?vec3(.1,.115,.15):gr;c=mix(c,gv*.95+vec3(.05,.06,.075),st*.42);c+=(h2(floor(p0*.8))-.5)*.035*st;
    float l=length(N);c*=1.-G.z*(.36*smoothstep(.45,1.,l)*(.45+.55*clamp(-N.y+.35,0.,1.)));
    c+=G.z*(vec3(.05,.06,.08)+vec3(.8,.88,1.)*.13*smoothstep(.1,1.,N.y)*(1.-smoothstep(.75,1.,l))+vec3(.9,.95,1.)*.55*(1.-smoothstep(.05,.27,length(N-vec2(-.34,-.42)))));}
  c+=(h2(gl_FragCoord.xy*.013+fract(t))-.5)/190.;
  gl_FragColor=vec4(c,1.);}`;

  const reduce = 2;            // vẽ mỗi 2 khung hình màn hình, khoảng 30 khung mỗi giây
  let cv, gl, U = {}, id = '', cur = '', ready = false, raf = 0, n = 0, last = 0, slow = 0, fast = 0, q = 1, t0 = performance.now(), tick = 0, job = 0, why = '';
  const T = {}; let at0 = [0, 0], par = [0, 0];
  const root = document.documentElement;
  const noise = () => { // nhiễu mịn lặp lại được, 256 x 256
    const N = 256, o = new Float32Array(N * N), R = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77);
    for (const [c, w] of [[8, .5], [16, .28], [32, .15], [64, .07]]) { const v = Array.from({ length: c * c }, R), z = N / c, e = x => x * x * (3 - 2 * x);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const X = x / z | 0, Y = y / z | 0, fx = e(x / z - X), fy = e(y / z - Y), g = (i, j) => v[(j % c) * c + i % c]; o[y * N + x] += w * ((g(X, Y) * (1 - fx) + g(X + 1, Y) * fx) * (1 - fy) + (g(X, Y + 1) * (1 - fx) + g(X + 1, Y + 1) * fx) * fy); } }
    let a = 1, b = 0; for (const x of o) { a = Math.min(a, x); b = Math.max(b, x); } return Uint8Array.from(o, x => (x - a) / (b - a) * 255);
  };
  function start() {
    cv = document.createElement('canvas'); cv.id = 'sky'; $('#scene .shot').before(cv);
    gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' }); if (!gl) throw Error('Trình duyệt này không có WebGL');
    const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x; };
    const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    U = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const x = gl.getActiveUniform(p, i).name; U[x] = gl.getUniformLocation(p, x); }
    ['pic', 'msk', 'nse', 'low', 'cty'].forEach((x, i) => { gl.uniform1i(U[x], i); T[x] = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, T[x]); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, x === 'nse' ? gl.REPEAT : gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, x === 'nse' ? gl.REPEAT : gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); });
    gl.activeTexture(gl.TEXTURE2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 256, 256, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, noise());
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); drop('Card đồ họa ngắt nền động'); });
  }
  /* Bản đồ vùng: đỏ là chỗ lay động, lục là đèn, lam là trời. Tính từ chính tấm ảnh lúc mở. */
  function mask(img, d) {
    const w = d.two ? 1400 : 800, h = Math.round(w * img.naturalHeight / img.naturalWidth), mk = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: true })]; };
    const [, x] = mk(); x.drawImage(img, 0, 0, w, h); const px = x.getImageData(0, 0, w, h).data;
    const poly = L => { const [, c] = mk(); c.fillStyle = '#fff'; for (const p of L || []) { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i] * w, p[i + 1] * h); c.fill(); } return c.getImageData(0, 0, w, h).data; };
    const L = d.city ? [] : poly(d.lamp), Z = poly(d.zone), X = poly(d.solid), Q = d.water ? poly(d.water) : [], layer = (f, r, gain) => { const [c, a] = mk(), [, b] = mk(), o = a.createImageData(w, h); for (let i = 0; i < w * h; i++) { o.data[i * 4] = 255 * f(i); o.data[i * 4 + 3] = 255; } a.putImageData(o, 0, 0); b.filter = `blur(${r}px)`; b.drawImage(c, 0, 0); const e = b.getImageData(0, 0, w, h).data; return i => Math.min(255, e[i * 4] * gain); };
    const at = (f, i) => f((i % w) / w, (i / w | 0) / h, px[i * 4], px[i * 4 + 1], px[i * 4 + 2], Z[i * 4] > 127);
    const O = () => 0, A = d.city ? O : layer(i => +at(d.sway, i), 4, 1.7), B = d.city ? O : layer(i => L[i * 4] / 255, 1.2, 1), C = layer(i => X[i * 4] > 127 ? 0 : +at(d.sky, i), d.drift ? 3 : 1.6, d.two ? 1.4 : 1), E = d.water ? layer(i => Q[i * 4] > 127 && (!d.wet || d.wet(px[i * 4], px[i * 4 + 1], px[i * 4 + 2])) ? 1 : 0, 2, 1) : () => 0, out = new Uint8Array(w * h * 4);
    for (let i = 0; i < w * h; i++) { out[i * 4] = A(i); out[i * 4 + 1] = B(i); out[i * 4 + 2] = C(i); out[i * 4 + 3] = E(i); }
    let low = null; if (d.aurora) { // nền trời bỏ sao: chỉ giữ phần trời rồi làm mờ, mờ rộng trước để lấp chỗ có núi
      const [c, a] = mk(), o = x.getImageData(0, 0, w, h); for (let i = 0; i < w * h; i++) o.data[i * 4 + 3] = C(i) > 200 ? 255 : 0; a.putImageData(o, 0, 0);
      const e = document.createElement('canvas'); e.width = 400; e.height = Math.round(400 * h / w); low = e.getContext('2d', { willReadFrequently: true }); low.fillStyle = '#1c3a34'; low.fillRect(0, 0, e.width, e.height); for (const r of [26, 14, 7, 3.5]) { low.filter = `blur(${r}px)`; low.drawImage(c, 0, 0, e.width, e.height); } low = low.getImageData(0, 0, e.width, e.height);
      const near = full => { const g = document.createElement('canvas'); g.width = e.width; g.height = e.height; const y = g.getContext('2d', { willReadFrequently: true }); y.filter = 'blur(9px)'; if (full) y.fillRect(0, 0, g.width, g.height); else y.drawImage(c, 0, 0, g.width, g.height); return y.getImageData(0, 0, g.width, g.height).data; }, u = near(), v = near(true);
      for (let i = 3; i < low.data.length; i += 4) low.data[i] = Math.min(255, 255 * u[i] / Math.max(1, v[i]));
    } return [w, h, out, low];
  }
  const pull = async (img, w) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.src = shot({ img }, w); await i.decode(); return i; };
  function mend(img, d) { if (!d.patch) return img; const [x, y, w, h, to] = d.patch, c = document.createElement('canvas'), W = c.width = img.naturalWidth, H = c.height = img.naturalHeight, g = c.getContext('2d'); g.drawImage(img, 0, 0); g.drawImage(img, x * W, y * H, w * W, h * H, to * W, y * H, w * W, h * H); return c; }
  /* Cảnh ghép hai ảnh: bản đứng yên cho nền tĩnh và ảnh nhỏ trong hộp Đổi cảnh, ghép ngay trong máy rồi giữ lại. */
  const MADE = {}, URLS = {}, NONE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  const made = (s, w) => MADE[s.id + w] ||= (async () => {
    const d = D[s.id], [a, b] = await Promise.all([pull(s.img, w), pull(d.two, w)]), [mw, mh, m] = mask(a, d), W = a.naturalWidth, H = a.naturalHeight, [cx, cy, cw, ch] = d.crect, mk = (x, y) => { const c = document.createElement('canvas'); c.width = x; c.height = y; return [c, c.getContext('2d')]; };
    const [k, kg] = mk(mw, mh), o = kg.createImageData(mw, mh); for (let i = 0; i < mw * mh; i++) o.data[i * 4 + 3] = m[i * 4 + 2]; kg.putImageData(o, 0, 0);
    const [t, tg] = mk(W, H); if (cw < 0) { tg.translate(W, 0); tg.scale(-1, 1); } tg.drawImage(b, (cw < 0 ? 1 - cx : cx) * W, cy * H, Math.abs(cw) * W, ch * H); tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'destination-in'; tg.drawImage(k, 0, 0, W, H);
    const [c, g] = mk(W, H); g.drawImage(mend(a, d), 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgb(${d.dim.map(x => x * 330 | 0)})`; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; g.drawImage(t, 0, 0);
    return URLS[s.id + w] = URL.createObjectURL(await new Promise(r => c.toBlob(r, 'image/jpeg', .88)));
  })().catch(e => { delete MADE[s.id + w]; throw e; });
  function small(s, w) {
    if (!D[s.id].two) return shot(s, w); const u = URLS[s.id + 480]; if (u) return u;
    made(s, 480).then(u => $$(`[data-th="${s.id}"]`).forEach(e => { if (e.tagName === 'IMG') e.src = u; else e.style.backgroundImage = `url(${u})`; })).catch(() => { }); return NONE;
  }
  /* Phim nền: VP9 nén sẵn, cất trong tệp script để mở bằng tệp (file://) vẫn chạy và không phải nới Content-Security-Policy.
     Đoạn phim đã được hòa cuối vào đầu nên lặp lại không thấy chỗ nối. Chỉ giữ một phim trong bộ nhớ. */
  let reel = null, kept = null;
  const reelOf = (id, p, a) => { let o = 0; return kept = { id, codec: p.codec, w: p.w, h: p.h, fps: p.fps, cut: p.sizes.map(n => a.subarray(o, o += n)) }; };
  const film = s => kept?.id === s.id ? Promise.resolve(kept) : s.own ? s.own().then(p => reelOf(s.id, p, p.bin)) : new Promise((ok, no) => {
    const e = document.createElement('script'); e.src = s.film + '.js'; e.onerror = () => { e.remove(); no(Error('Không tải được cảnh phim nên đang dùng nền tĩnh')); };
    e.onload = () => { e.remove(); const p = window.PHIM, b = atob(p.data), a = new Uint8Array(b.length); window.PHIM = null; for (let i = 0; i < a.length; i++) a[i] = b.charCodeAt(i); ok(reelOf(s.id, p, a)); }; document.head.append(e);
  });
  function project(p) {
    const N = p.cut.length, Q = []; let dec, sent = 0, seen = -1, clock = 0, was = 0, bad = 0, soft = false, over = false, hi; const first = new Promise(r => { hi = r; });
    const cfg = () => ({ codec: p.codec, codedWidth: p.w, codedHeight: p.h, optimizeForLatency: true, ...(soft ? { hardwareAcceleration: 'prefer-software' } : {}) });
    function open() { // trình duyệt có thể thu lại bộ giải mã khi trang ẩn lâu, nên mở lại được từ đầu vòng phim
      Q.splice(0).forEach(f => f.close()); sent = Math.ceil((seen + 1) / N) * N; seen = sent - 1; clock = sent / p.fps;
      const me = dec = new VideoDecoder({ output: f => { if (over || dec !== me) return f.close(); Q.push(f); bad = 0; hi(); }, error: () => { if (over || dec !== me) return; soft = true; if (++bad > 3) drop('Máy không phát được cảnh phim nên đang dùng nền tĩnh'); else setTimeout(() => { if (!over && dec === me) open(); }, 300); } }); dec.configure(cfg()); feed();
    }
    function feed() { if (dec.state !== 'configured') return; while (sent - seen < 8) { const i = sent % N; dec.decode(new EncodedVideoChunk({ type: i ? 'delta' : 'key', timestamp: Math.round(sent * 1e6 / p.fps), data: p.cut[i] })); sent++; } }
    return {
      async ready() { if (!window.VideoDecoder || !(await VideoDecoder.isConfigSupported(cfg())).supported) throw Error('Trình duyệt này không phát được cảnh phim nên đang dùng nền tĩnh'); open(); await Promise.race([first, new Promise((_, no) => setTimeout(() => no(Error('Máy không phát được cảnh phim nên đang dùng nền tĩnh')), 9000))]); },
      step(now) { // đưa khung hình đúng lúc lên ảnh nền, máy bận thì bỏ bớt khung hoặc chờ
        if (over) return; clock = Math.min(clock + Math.min(.1, (now - was) / 1000), (seen + 3) / p.fps); was = now; const want = Math.floor(clock * p.fps), at = f => Math.round(f.timestamp * p.fps / 1e6); let f = null;
        while (Q.length && (at(Q[0]) <= want || seen < 0)) { f?.close(); f = Q.shift(); seen = at(f); }
        if (f) { gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, f); f.close(); } feed();
      },
      stop() { over = true; Q.splice(0).forEach(f => f.close()); if (dec && dec.state !== 'closed') dec.close(); },
    };
  }
  const cutReel = () => { reel?.stop(); reel = null; };
  async function roll(s, me) {
    const p = await film(s); if (me !== job || !BG.live) return; const r = project(p); try { await r.ready(); } catch (e) { r.stop(); throw e; } if (me !== job || !BG.live) return r.stop();
    cutReel(); reel = r; cur = s.id; U.ar = p.w / p.h; for (const i of [1, 3, 4]) { gl.activeTexture(gl.TEXTURE0 + i); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); }
    ready = true; r.step(performance.now()); draw(); cv.classList.add('on'); run(); setTimeout(() => { if (me === job) root.removeAttribute('data-wait'); }, 750);
  }
  async function load(s) {
    const me = ++job; id = s.id;
    try {
      if (!gl) start();
      if (s.film) return await roll(s, me);
      const img = new Image(); img.crossOrigin = 'anonymous'; img.src = shot(s, innerWidth * devicePixelRatio > 2000 && gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 4096 ? 2880 : 2000); await img.decode().catch(() => { throw Error('Không tải được ảnh cảnh nên đang dùng nền tĩnh'); }); if (me !== job || !BG.live) return;
      const d = D[s.id], town = d.two && await pull(d.two, img.naturalWidth > 2000 ? 2880 : 2000).catch(() => { throw Error('Không tải được ảnh cảnh nên đang dùng nền tĩnh'); }); if (me !== job || !BG.live) return;
      let [w, h, m, low] = mask(img, d); if (d.city) { const P = town || img, e = document.createElement('canvas'); e.width = 400; e.height = Math.round(400 * P.naturalHeight / P.naturalWidth); low = e.getContext('2d', { willReadFrequently: true }); low.filter = 'blur(3.5px)'; low.drawImage(P, 0, 0, e.width, e.height); low = low.getImageData(0, 0, e.width, e.height); }
       if (ready) { cv.classList.remove('on'); await new Promise(r => setTimeout(r, 650)); if (me !== job || !BG.live) return; } cutReel(); cur = s.id; U.ar = img.naturalWidth / img.naturalHeight;
      gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, mend(img, d)); gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, m); gl.activeTexture(gl.TEXTURE3); if (low) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, low); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); gl.activeTexture(gl.TEXTURE4); if (town) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, town); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
      ready = true; draw(); cv.classList.add('on'); run();
    } catch (e) { if (me === job) drop(String(e?.message || e)); }
  }
  /* Không chạy được thì về nền tĩnh cho lần mở này, không đổi lựa chọn đã lưu. */
  function drop(w) { why = w; cutReel(); ready = false; cancelAnimationFrame(raf); raf = 0; cv?.remove(); cv = gl = null; paint(); if (typeof shell === 'function') shell(); }
  function size() { const k = Math.min(devicePixelRatio, 1.5) * q, w = Math.round(innerWidth * k), h = Math.round(innerHeight * k); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); } return h / innerHeight; }
  function rect(d, W, H, ar) {
    if (!d.aim) { const [bx, by, bw, bh] = d.box(W, H), z = Math.max(bw / ar, bh), iw = z * ar; return [bx + (bw - iw) * d.pos[0], by + (bh - z) * d.pos[1], iw, z]; }
    const [w, fx, fy, tx, ty] = d.aim, z = Math.max(w * W / ar, H * (d.film ? 1 : 1.12)), iw = z * ar, in0 = (v, lo) => Math.max(lo, Math.min(0, v)); return [in0(tx * W - fx * iw, W - iw), in0(ty * H - fy * z, H - z), iw, z];
  }
  /* Cảnh có aim thì ảnh tĩnh cũng đặt theo đúng khung của nền động. */
  function place() { const d = D[scene().id], x = $('#scene .shot').style; if (!d.aim) { x.backgroundSize = x.backgroundPosition = ''; return; } const [l, t, w, h] = rect(d, innerWidth, innerHeight, d.ar); x.backgroundSize = `${w}px ${h}px`; x.backgroundPosition = `${l}px ${t}px`; }
  function draw() {
    if (!ready || !gl) return; const d = D[cur], W = innerWidth, H = innerHeight, k = size(), [rx, ry, iw, z] = rect(d, W, H, U.ar), L = d.aurora ? CLEAR : d.film ? { ...CLEAR, top: [d.glow, d.glow, d.glow], bot: [d.glow, d.glow, d.glow] } : d.city ? { ...CLEAR, top: d.top || [1, 1, 1], bot: d.bot || [1, 1, 1], rain: look().rain } : look(), f = (n, ...v) => gl[`uniform${v.length}f`](U[n], ...v);
    f('res', W, H); f('k', k); f('t', (performance.now() - t0) / 1000 % 36000); f('rect', rx, ry, iw, z); f('wc', ...(d.wc || [243, 230, 214]).map(x => x / 255)); f('wa', ...(d.wa || [.78, .5, .1])); f('flow', ...(d.flow || [0, 0, 0])); f('drift', d.drift || 0); f('aur', d.aurora || 0); f('ray4', ...(d.ray || [.66, .86, .585, 1])); f('tint', ...(d.tint || [0, -1, 0, .32])); f('star', ...(d.star || [.035, .13])); f('base', ...(d.base || [0, 0, 0, 0])); f('shore', d.shore || .7); f('fade', ...d.fade); f('tone', ...d.tone); f('mist', ...d.mist); f('bg', ...d.bg.map(x => x / 255));
    f('amp', d.amp); f('fine', d.fine ?? 1); f('wave', d.wave || 3.1); f('wash', d.wash); f('gain', d.gain); f('top', ...L.top); f('bot', ...L.bot); for (const x of ['cream', 'rain', 'fog', 'lamp', 'mote', 'leaf', 'cloud']) f(x, L[x]);
    f('city', d.city || 0); f('two', d.two ? 1 : 0);
    if (d.city) { // thành phố trôi rất nhẹ và lệch theo con trỏ, nên thấy phòng ở gần, phố ở xa
      const s = performance.now() / 1000, R = new Float32Array(32), B = new Float32Array(8), r = d.road || []; for (let i = 0; i + 3 < r.length && i < 16; i += 2) R.set([r[i], r[i + 1], r[i + 2], r[i + 3]], i * 2); (d.bea || []).forEach((b, i) => B.set(b, i * 2));
      par = par.map((v, i) => v + (at0[i] * .011 - v) * .05); f('par', par[0] + Math.sin(s * .05) * .003, par[1] * .7); f('crect', ...(d.crect || [0, 0, 1, 1])); f('dim', ...(d.dim || [1, 1, 1])); f('warm', ...(d.warm || [0, 0, 0, 1])); f('mir', ...d.mir); f('wl', d.wl); gl.uniform4fv(U['road[0]'], R); gl.uniform2fv(U['bea[0]'], B);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  const moving = () => ready && BG.live && !document.hidden && root.dataset.tab === 'today';
  function frame(now) {
    raf = 0; if (!moving()) return; raf = requestAnimationFrame(frame); const dt = now - last; last = now;
    /* Máy chậm: hạ độ nét hai lần, vẫn chậm thì về nền tĩnh. */
    if (dt < 400 && dt > 0) { if (dt > 42) slow++; else fast++; if (slow + fast >= 150) { if (slow > 90) { if (q > .6) q -= .22; else return drop('Máy chạy chậm nên đã chuyển sang nền tĩnh'); } slow = fast = 0; } }
    if (n++ % reduce === 0) { reel?.step(now); draw(); }
  }
  function run() { if (!raf && moving()) { last = performance.now(); slow = fast = 0; raf = requestAnimationFrame(frame); } }
  addEventListener('pointermove', e => { at0 = [e.clientX / innerWidth - .5, e.clientY / innerHeight - .5]; }, { passive: true });
  /* Mỗi phút xem lại giờ để đổi màu trời và chế độ sáng, tối. */
  setInterval(() => { if (!ready || document.hidden) return; const m = dark() ? 'night' : 'day'; if (root.dataset.sky !== m) paint(); else if (!raf) draw(); }, 60000);
  addEventListener('resize', () => { clearTimeout(tick); tick = setTimeout(() => { place(); draw(); }, 60); }); document.addEventListener('visibilitychange', () => { draw(); run(); });
  new MutationObserver(() => { draw(); run(); }).observe(root, { attributes: true, attributeFilter: ['data-tab'] });
  /* Tự đổi cảnh: đếm từ lần đổi gần nhất, tải ảnh trước rồi mới đổi. */
  const EVERY = 45 * 6e4; let going = false;
  if (!(Date.now() - BG.at < EVERY)) BG.at = Date.now();
  async function turn() {
    if (!BG.auto || going || Date.now() - BG.at < EVERY) return; going = true;
    try { const s = SCENES[(SCENES.indexOf(scene()) + 1) % SCENES.length], i = new Image(); if (!s.film) i.crossOrigin = 'anonymous'; i.src = shot(s, innerWidth * devicePixelRatio > 2000 ? 2880 : 2000); await i.decode(); if (D[s.id].two) await made(s, 480); if (BG.auto && Date.now() - BG.at >= EVERY) { S.scene = s.id; BG.at = Date.now(); bgSave(); save(); paint(); const h = $('#rail .thumb'); if (h) { h.dataset.th = s.id; h.style.backgroundImage = `url(${small(s, 160)})`; } if ($('.sceneg')) A.scenes(); } }
    catch { BG.at = Date.now() - EVERY + 5 * 6e4; } finally { going = false; }
  }
  setInterval(turn, 20000); document.addEventListener('visibilitychange', () => { if (!document.hidden) turn(); });
  return {
    NAMES, turn, get why() { return why; }, get on() { return BG.live && !why; }, get info() { return { q, ready, raf: !!raf, size: cv && [cv.width, cv.height] }; }, look, dark, draw, small, add(s) { if (kept?.id === s.id) kept = null; SCENES.push(s); give(s); },
    mode: s => SKY.on && s.mode === 'day' ? (dark() ? 'night' : 'day') : s.mode,
    set(s) { place(); const on = SKY.on; root.dataset.kind = s.kind || ''; root.style.setProperty('--dim', s.film ? 1 - D[s.id].glow : 0); root.toggleAttribute('data-wait', on && !!s.film && !(id === s.id && ready)); root.toggleAttribute('data-live', on); root.dataset.sky = dark() ? 'night' : 'day'; if (!on) { job++; id = ''; ready = false; cutReel(); cv?.classList.remove('on'); if (D[s.id].two) { const x = $('#scene .shot').style; x.backgroundImage = 'none'; made(s, innerWidth * devicePixelRatio > 2000 ? 2880 : 2000).then(u => { if (!SKY.on && scene().id === s.id) x.backgroundImage = `url(${u})`; }).catch(() => { }); } return; } if (id !== s.id) load(s); else { draw(); run(); } },
    retry() { why = ''; q = 1; },
  };
})();
