// Procedural planting-plan symbols. All paths use a 100-unit crown radius.
// Canvas transforms, the true footprint, labels and picking belong to the map.
(() => {
  'use strict';
  const tau = 2 * Math.PI, golden = Math.PI * (3 - Math.sqrt(5));
  const {sin, cos} = Math;
  const cache = new Map();
  const pixelBudget = 5 * 1024 * 1024;
  const sizes = [16, 32, 64, 96, 144, 208, 320, 512];
  let pixels = 0, hits = 0, misses = 0;

  function hash(id) {
    const s = String(id);
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    return (h ^ (h >>> 16)) >>> 0;
  }
  function mix(a, b, amount) {
    const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
    const channel = shift => Math.round(((x >> shift) & 255) * (1 - amount) +
      ((y >> shift) & 255) * amount).toString(16).padStart(2, '0');
    return '#' + channel(16) + channel(8) + channel(0);
  }
  function hex(value, fallback) {
    if (/^#[0-9a-f]{6}$/i.test(value)) return value;
    if (/^#[0-9a-f]{3}$/i.test(value)) return '#' + [...value.slice(1)].map(c => c + c).join('');
    return fallback;
  }

  function render(g, recipe, season, variant, level, bloom, bare) {
    const family = recipe.family;
    const tree = ['broad', 'conifer', 'ornamental'].includes(family);
    const full = level >= 3, fine = level >= 4;
    const ink = '#163f33', ivory = '#fffbdc';
    const base = hex(recipe.leaf, '#719058');
    let leaf = season === 'fall' ? hex(recipe.fall, base) : base;
    if (season === 'spring') leaf = mix(leaf, '#ddec8d', .15);
    if (season === 'winter') leaf = mix(leaf, '#46695f', .22);
    leaf = mix(leaf, variant & 1 ? ivory : ink, .018 * (variant % 4));
    const dark = mix(leaf, ink, .58), light = mix(leaf, ivory, .4);
    const flower = hex(recipe.flower, '#fffce4'), heart = hex(recipe.center, '#d9942c');
    const edge = mix(flower, '#492a33', .4), petalLight = mix(flower, '#ffffff', .42);
    const petalCount = Math.max(3, Math.min(32, Math.round(+recipe.petals || 9)));
    const phase = variant * golden;
    const width = [8, 6, 3.6, 2, 1.25][level];
    const variation = i => sin(phase + i * 21.4) * .55 + cos(phase * 1.8 + i * 7.2) * .45;
    g.lineJoin = g.lineCap = 'round';

    function at(x, y, angle, scale, paint) {
      g.save();
      g.translate(x, y);
      g.rotate(angle);
      g.scale(scale, scale);
      paint();
      g.restore();
    }
    function fill(color, stroke, weight = width) {
      if (color) { g.fillStyle = color; g.fill(); }
      if (stroke) { g.strokeStyle = stroke; g.lineWidth = weight; g.stroke(); }
    }
    function dot(x, y, r, color, stroke, weight) {
      g.beginPath(); g.arc(x, y, r, 0, tau); fill(color, stroke, weight);
    }
    function oval(x, y, rx, ry, angle, color, stroke, weight) {
      g.beginPath(); g.ellipse(x, y, rx, ry, angle, 0, tau); fill(color, stroke, weight);
    }
    function line(color, weight, ...points) {
      g.beginPath(); g.moveTo(points[0], points[1]);
      for (let i = 2; i < points.length; i += 2) g.lineTo(points[i], points[i+1]);
      fill(null, color, weight);
    }
    function crown(x, y, r, lobes, depth, color, stroke, weight) {
      g.beginPath();
      for (let i = 0; i <= lobes * 7; i++) {
        const a = i * tau / (lobes * 7);
        const len = r * (1 - depth + depth * cos(a * lobes + phase) +
          .033 * sin(a * 3 + phase) + .025 * cos(a * 5));
        g.lineTo(x + len * cos(a), y + len * sin(a));
      }
      g.closePath(); fill(color, stroke, weight);
    }
    function wash(x, y, r, lit, shaded) {
      const gradient = g.createRadialGradient(x-r*.28, y-r*.34, 0, x, y, r);
      gradient.addColorStop(0, lit);
      gradient.addColorStop(1, shaded);
      return gradient;
    }
    function radial(n, paint) {
      for (let i = 0; i < n; i++) {
        at(0, 0, i*tau/n + variation(i) * .1, .93 + .07 * variation(i+1), () => paint(i));
      }
    }
    function skeleton() {
      const wood = '#675b49';
      const reach = tree ? 1 : .78;
      radial(level <= 1 ? 5 : 8, i => {
        const h = variation(i) * 13;
        const w = [10, 8, 5, 3.5, 2.7][level];
        line(wood, w, 0, 0, 31, h, 55, h-6, 78*reach, h+3);
        if (level >= 2) {
          line(wood, w*.68, 31, h, 43, h+15, 60, h+21);
          line(wood, w*.68, 55, h-6, 68, h-19, 79, h-21);
        }
        if (full) {
          line(wood, w*.47, 78*reach, h+3, 92*reach, h-5);
          line(wood, w*.47, 78*reach, h+3, 87*reach, h+19);
          line(wood, w*.47, 43, h+15, 50, h+29);
          line(wood, w*.47, 68, h-19, 68, h-28);
        }
      });
      dot(0, 0, full ? 5 : 10, wood, ivory, width*.7);
    }
    if (bare) { skeleton(); return; }
    // At property scale a few pixels carry the habit and bloom color.
    if (level === 0) {
      if (family === 'grass' || family === 'fern' || family === 'conifer') {
        radial(6, () => oval(43, 0, 56, 18, 0, leaf, dark, 6));
      } else crown(0, 0, 96, tree ? 9 : 6, tree ? .06 : .105, leaf, dark, 9);
      if (bloom) dot(0, 0, 52, flower, edge, 8);
      return;
    }

    // A tapered leaf grows along +x. The vein direction defines the habit.
    function blade(length, span, color, veins, curved = 0) {
      g.beginPath(); g.moveTo(0,0);
      g.bezierCurveTo(length*.18, -span+curved, length*.58, -span+curved, length, curved);
      g.bezierCurveTo(length*.62, span+curved, length*.14, span, 0, 0);
      fill(color, dark, width*.85);
      if (full && veins) {
        g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(length*.52,curved,length*.88,curved);
        fill(null, light, width*.9);
        if (fine && span > 14) {
          for (const side of [-1,1]) for (const t of [.24,.47]) {
            line(light+'a8', .86, length*t, curved*.7, length*(t+.18), side*span*.49+curved);
          }
        }
      }
    }
    function foliage(count, span, radius) {
      radial(count, i => blade(radius, span, i%3 === 0 ? mix(leaf, light, .45) : leaf,
        true, variation(i)*11));
    }
    function woody() {
      const r = tree ? 99 : 96;
      const sparse = family === 'ornamental';
      const lobes = sparse ? 7 : tree ? 13 : 10;
      crown(0,0,r,lobes,sparse?.128:.061,wash(0,0,r,light,leaf),dark);
      if (level > 1) {
        const n = sparse ? 7 : 10;
        radial(n, i => {
          const center = 56 + variation(i)*5;
          const size = (sparse ? 29 : 33) + variation(i+7)*3;
          const c = mix(leaf,light,.43+.32*variation(i));
          crown(center,0,size,7,.07,wash(center,0,size,c,leaf+'42'),dark+'55',width*.63);
          if (fine) for(let j = 0; j < 6; j++) {
            const a = j*golden;
            oval(center+cos(a)*size*.58,sin(a)*size*.56,5,2.6,a+.75,light+'88');
          }
        });
        crown(0,0,46,9,.055,wash(0,0,45,light,leaf+'55'),dark+'58',width*.6);
      }
      if (tree) {
        radial(sparse ? 6 : 8, i => {
          const t=variation(i)*8;
          line(dark+'96', width, 0,0, 26,t, 63,t+6);
          if (full) line(dark+'88', width*.76, 26,t, 42,t-13, 57,t-14);
        });
        dot(0,0,level===1?9:4,dark,ivory,width*.6);
      }
    }
    function conifer() {
      const n = level===1 ? 8 : 11;
      radial(n, i => {
        const hue = i%2 ? leaf : mix(leaf,dark,.3);
        blade(99,23,hue,false);
        if (full) {
          for(let j=0; j<(fine?6:4);j++){
            const x=25+j*(fine?11:15), sideLength=(104-x)*.33;
            for(const side of [-1,1]) {
              line(hue,4,x,0,x+sideLength,side*sideLength);
              line(light,1.2,x,0,x+sideLength,side*sideLength);
            }
          }
        }
        line(light,width*.86,0,0,90,0);
      });
      at(0,0,.28,.53,()=>foliage(8,29,94));
      dot(0,0,6,light);
    }
    function fern() {
      radial(8, i => {
        const bend = variation(i)*14;
        const n = full ? 9 : 5;
        const shade = i%3 ? leaf : mix(leaf,light,.55);
        for(let j=0;j<n;j++){
          const t = j/n, x = 14 + t*74;
          const l = 26-14*t;
          for(const side of [-1,1]) {
            oval(x+l*.31, bend*t*t+side*l*.34, l*.65, (full?5:8)*(1-.4*t), side*.76,
              shade, dark, width*.68);
          }
        }
        g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(52,0,94,bend);
        fill(null, dark, width);
      });
      dot(0,0,6,light);
    }
    function grass() {
      radial(full ? 32 : 17,i => {
        const h = 77 + variation(i+3)*19;
        const bow = 14+variation(i+7)*18;
        g.beginPath();g.moveTo(0,0);
        g.quadraticCurveTo(h*.65, -bow, h, 13);
        g.quadraticCurveTo(h*.65, -bow+13, 0, 0);
        fill([dark,leaf,light][i%3]);
        if(bloom && i%4===0) oval(h-10,5,17,5,.65,flower,edge,width*.6);
      });
    }
    function groundcover() {
      crown(0,0,95,9,.11,leaf,dark);
      if (level<2) return;
      for(let i=0;i<28;i++){
        const a=i*golden,d=75*Math.sqrt(i/28);
        const x=cos(a)*d, y=sin(a)*d;
        oval(x,y,22,15,a+.53,i%3 ? leaf : mix(leaf,light,.52),dark,width*.76);
        if(fine)line(light,1.25,x,y,x+cos(a+.53)*17,y+sin(a+.53)*17);
      }
    }
    switch(family) {
      case 'broad': case 'ornamental': case 'shrub': case 'hydrangea': woody(); break;
      case 'conifer': conifer(); break;
      case 'fern': fern(); break;
      case 'grass': grass(); return;
      case 'groundcover': groundcover(); break;
      case 'hosta':
        radial(8,i=>{
          blade(97,42,i%2 ? light : mix(leaf,light,.54),false,6);
          blade(89,31,leaf,true,5);
        });
        at(0,0,.5,.55,()=>foliage(6,47,99));
        break;
      case 'rosette':
        for(let k=0;k<4;k++){
          at(0,0,k*.45,1-.21*k,()=>{
            radial(8, i=>oval(53,0,45,18,.08,mix(leaf,light,.15*k+.12*(i%2)),dark,width));
          });
        }
        break;
      case 'lily': case 'iris': foliage(13,14,101); break;
      case 'broadleaf': foliage(8,37,99); break;
      default:
        foliage(11,26,97);
        if(level>1) at(0,0,.28,.65,()=>foliage(8,32,91));
    }
    if (!bloom) return;
    if (level === 1){
      if(tree || family==='hydrangea' || family==='shrub') {
        radial(5,()=>dot(53,0,20,flower,edge,4));
      } else dot(0,0,42,flower,edge,5);
      dot(0,0,14,heart);
      return;
    }

    function head(x,y,r,angle,petals) {
      const n = Math.min(petals, full ? 32 : 12);
      const breadth = Math.min(.41, 2.85/n);
      const border = Math.min(r*.12,width*.7);
      if (r<10 && !fine) {dot(x,y,r,flower,edge,border);return;}
      for(let i=0;i<n;i++) {
        const a = angle + i*tau/n;
        oval(x+r*.55*cos(a),y+r*.55*sin(a),r*.49,r*breadth,a,
          i%3===0 ? petalLight : flower,edge,border);
      }
      dot(x,y,r*.29,heart,edge,border);
      if (fine && r>19) {
        for(let i=0;i<8;i++) dot(x+cos(i*tau/8)*r*.19,y+sin(i*tau/8)*r*.19,r*.035,ivory+'be');
      }
    }
    function cluster(count, distance, radius, paint) {
      for (let i=0;i<count;i++) {
        const a=i*tau/count+phase*.3;
        const d=distance*(1+.15*variation(i+1));
        const r=radius*(1+.13*variation(i));
        paint(cos(a)*d,sin(a)*d,r,a);
      }
    }
    function bouquet(x,y,r,a){
      dot(x,y,r,flower,edge,width*.8);
      const n=full ? 13 : 7;
      for(let i=0;i<n;i++){
        const b=a+i*golden, d=.79*r*Math.sqrt(i/n);
        const xx=x+cos(b)*d, yy=y+sin(b)*d;
        if(fine && family==='hydrangea')head(xx,yy,r*.31,b,4);
        else dot(xx,yy,r*(full?.27:.33),i%2?flower:petalLight,edge,width*.56);
      }
    }
    switch(family){
      case 'broad': case 'ornamental': case 'shrub': case 'groundcover':
        cluster(8,62,14,(x,y,r,a)=>head(x,y,r,a,petalCount));
        cluster(4,29,13,(x,y,r,a)=>head(x,y,r,a,petalCount));
        break;
      case 'hydrangea': cluster(5,55,25,bouquet); bouquet(-4,1,29,phase);break;
      case 'umbel': cluster(3,42,28,bouquet);break;
      case 'spike': case 'bell': case 'hosta':
        radial(family==='hosta'?2:4,i=>{
          const bell=family!=='spike';
          line(dark,3,0,0,89,6);
          const n=bell?5:9;
          for(let j=0;j<n;j++){
            const t=j/n, x=24+t*65,side=j%2?1:-1;
            const r=(1-.58*t)*(bell?14:11);
            oval(x,side*r+5*t,r*1.35,r*.82,side*.85,flower,edge,width*.74);
            dot(x+r*.4,side*r*1.32+5*t,r*.44,petalLight);
          }
        });
        break;
      case 'rose':
        cluster(4,45,28,(x,y,r,a)=>{
          dot(x,y,r,edge);
          for(let ring=0;ring<3;ring++)for(let i=0;i<5;i++){
            const b=a+i*tau/5+ring*.6, d=r*(.68-.25*ring);
            oval(x+cos(b)*d,y+sin(b)*d,r*(.49-.11*ring),r*(.31-.07*ring),b+1.4,
              ring%2 ? flower : petalLight,edge,width*.65);
          }
        });
        break;
      case 'iris':
        cluster(3,40,32,(x,y,r,a)=>{
          for(let i=0;i<3;i++){
            const b=a+i*tau/3;
            oval(x+cos(b)*r*.59,y+sin(b)*r*.59,r*.58,r*.38,b,flower,edge,width*.75);
            oval(x+cos(b+1)*r*.43,y+sin(b+1)*r*.43,r*.42,r*.19,b+1,petalLight,edge,width*.6);
            oval(x+cos(b)*r*.36,y+sin(b)*r*.36,r*.23,r*.08,b,heart);
          }
        });
        break;
      case 'lily': head(0,0,56,phase,6); break;
      default:
        cluster(3,41,32,(x,y,r,a)=>head(x,y,r,a,petalCount));
    }
  }

  // Reuse a small set of raster sizes and eight silhouettes per recipe.
  // A stable, continuous rotation still distinguishes individual specimens.
  function draw(ctx, recipe, x, y, radius, pixelRadius, seed, season, options = {}) {
    if (!(radius > 0 && pixelRadius > 0) || !recipe) return;
    const winter = season === 'winter';
    if (winter && recipe.habit === 'dormant') return;
    const bare = winter && recipe.habit === 'deciduous';
    const bloom = !!recipe.flower && !!recipe.bloom?.includes(season);
    const h = hash(seed), variant = h & 7;
    const level = pixelRadius < 5 ? 0 : pixelRadius < 12 ? 1 : pixelRadius < 27 ? 2 : pixelRadius < 58 ? 3 : 4;
    const dpr = Math.min(2.5, options.dpr || globalThis.devicePixelRatio || 1);
    const size = sizes.find(n => n>=pixelRadius*dpr*2.14) || 512;
    const key = [size,level,variant,season,recipe.family,recipe.leaf,recipe.fall,
      bare,bloom,bloom && recipe.flower,bloom && recipe.center,bloom && recipe.petals].join('|');
    let canvas = cache.get(key);
    if (canvas) {
      hits++;
      cache.delete(key);
    } else {
      misses++;
      while (pixels + size*size > pixelBudget || cache.size >= 1024) {
        const oldest = cache.keys().next().value;
        const stale = cache.get(oldest);
        pixels -= stale.width*stale.height;
        cache.delete(oldest);
        stale.width = stale.height = 0;
      }
      canvas = typeof OffscreenCanvas === 'function' ? new OffscreenCanvas(size,size) :
        document.createElement('canvas');
      canvas.width = canvas.height = size;
      const g = canvas.getContext('2d');
      g.setTransform(size/214,0,0,size/214,size/2,size/2);
      render(g,recipe,season,variant,level,bloom,bare);
      pixels += size*size;
    }
    cache.set(key,canvas);
    const extent=radius*1.07;
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate((h % 997) * tau / 997);
    ctx.drawImage(canvas,-extent,-extent,2*extent,2*extent);
    ctx.restore();
  }
  function clear() {
    for(const canvas of cache.values()) canvas.width = canvas.height = 0;
    cache.clear();
    pixels = hits = misses = 0;
  }
  globalThis.GardenArt = { draw, clear, stats: () => ({entries:cache.size,pixels,hits,misses}) };
})();
