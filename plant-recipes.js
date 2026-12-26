// Drawing hints only. Garden records and the solar model never use these values.
(() => {
  const text = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,' ').trim();
  const colors = {white:'#fff9eb',cream:'#f4dfb3',yellow:'#f7c444',gold:'#eeb330',pink:'#e688a6',
    red:'#ca4951',orange:'#f2813f',blue:'#678bdc',purple:'#9567c0',lavender:'#af91d5',burgundy:'#903954'};
  const foliage = {tree:'#8cae61',shrub:'#629161',perennial:'#729956',mass:'#80a960',fern:'#529674',grass:'#aaa956'};
  // Name, family, illustrative flower, bloom fallback (P spring, S summer, F fall, W winter),
  // petal count, foliage, center. Use profile colors and bloom windows where known.
  const styles = [
    [/hydrangea/,'hydrangea','#a3b6ed','S',4,'#628b50'],
    [/dogwood|cornus florida/,'ornamental','#fff9ec','P',4],
    [/redbud|cercis/,'ornamental','#e37ba9','P',5],
    [/japanese maple|acer palmatum/,'ornamental',null,'',0,'#a75745'],
    [/magnolia|serviceberry|cherry tree/,'ornamental','#fffbea','P',6],
    [/arborvitae|thuja|spruce|cedar|cypress|juniper|\bpine\b|hemlock|podocarpus/,'conifer',null,'',0,'#397a60'],
    [/camellia/,'rose','#de5673','WP',12,'#37744e'],
    [/azalea|rhododendron/,'shrub','#ef8ca5','P',5],
    [/heuchera|coral bells/,'bell','#efa8a0','PS',5,'#836879'],
    [/forsythia/,'shrub','#f4c535','P',4],
    [/butterfly bush|buddleja|lilac/,'spike','#aa84d0','S',5],
    [/\brose\b|\brosa\b|peony|dahlia/,'rose','#d95773','S',12],
    [/hosta|plantain lily/,'hosta','#cab8ec','S',6,'#91ae66'],
    [/fern|athyrium|dryopteris|polystichum/,'fern',null,'',0,'#4f9168'],
    [/grass|sedge|liriope|carex|rush|sweet flag|river oat/,'grass',null,'',0,'#abb85a'],
    [/rudbeckia|black eyed susan/,'daisy','#f9bd25','SF',12,'#6b923f','#54301e'],
    [/coneflower|echinacea/,'daisy','#da719f','SF',14,'#628d50','#ad4c23'],
    [/daisy|leucanthemum/,'daisy','#fffefa','S',24,'#639656','#e7a21c'],
    [/coreopsis|tickseed/,'daisy','#fed256','S',8,'#81aa49','#995222'],
    [/gaillardia|blanket flower/,'daisy','#ed693f','SF',11,'#7e9e67','#893427'],
    [/aster|symphyotrichum/,'daisy','#9e8ae9','F',21],
    [/sunflower|helianthus/,'daisy','#fac13f','SF',17,'#659055','#67351b'],
    [/salvia|sage|blazing star|liatris|speedwell|veronica|lupine|lavender|foxglove|astilbe|spigelia|lobelia|cardinal flower|snapdragon/,'spike','#7662bd','S',5],
    [/garden phlox|phlox paniculata/,'umbel','#be7ec6','SF',5],
    [/hardy begonia|begonia grandis/,'broadleaf','#eb90a3','SF',4],
    [/bellflower|campanula|bleeding heart|dicentra|bluebell|tricyrtis/,'bell','#ac95db','P',5],
    [/yarrow|joe pye|achillea|allium|ornamental onion|milkweed|angelica/,'umbel','#edaba2','S',5],
    [/iris|flag lily/,'iris','#8965bf','PS',6,'#527e65'],
    [/daylily|lily|lilies|lilium|lililum|tulip|daffodil|narcissus|hemerocallis/,'lily','#eb8d3f','S',6],
    [/succulent|sedum|sempervivum|yucca|adam s needle|hens and chicks/,'rosette',null,'',5,'#86a89a'],
    [/phlox|ajuga|bugleweed|lamium|strawberry|green and gold|creeping|vinca|periwinkle/,'groundcover','#b49bd7','P',5],
    [/hibiscus|hollyhock|anemone|geranium|poppy|impatiens|cosmos|zinnia|marigold|spiderwort|dianthus|pansy|viola|lantana/,'broadleaf','#e08a87','S',5],
    [/cast iron|aspidistra|aspidstra|elephant ear|colocasia|fatsia/,'broadleaf',null,'',0,'#477b5b']
  ];
  const seasonal = {P:'spring',S:'summer',F:'fall',W:'winter'};
  const deciduousPerennials = /\b(hosta|echinacea|coneflower|dicentra|bleeding heart|liatris|blazing star|aster|astilbe|dahlia|peony|joe pye|arisaema|spiderwort|amsonia|trillium|japanese painted|painted fern|cinnamon fern|daylily|hemerocallis|tulip|canna|caladium|elephant ears?|summerific|spigelia|lilium|lililum|cardinal flower|peruvian lily|ornamental onion|rudbeckia|black eyed susan|asclepias|milkweed)\b/;
  const persistent = /heuchera|coral bells|liriope|cast iron|aspidistra|aspidstra|christmas fern|holly fern|tassel fern|everillo|mondo grass|creeping phlox|hellebore|ajuga/;
  function recipe(p, profile = {}) {
    const ref=profile?.regional || {};
    const name=text([p.varietyName,p.name,p.botanical,profile?.botanical,ref.name].join(' '));
    const kind=p.kind||ref.kind||'perennial';
    const woody=kind==='tree'||kind==='shrub';
    const evergreen=p.evergreen===true;
    const fallback=({tree:'broad',shrub:'shrub',grass:'grass',fern:'fern',mass:'groundcover'})[kind]||'broadleaf';
    const found=styles.find(([test])=>test.test(name));
    let [,family,flower,window,petals,leaf,center]=found||[null,fallback,null,'',6];
    if(kind==='tree'&&!['ornamental','conifer','broad'].includes(family))family='broad';
    if(kind!=='tree'&&['ornamental','conifer'].includes(family))family='shrub';
    if(!found&&ref.leaf?.includes('Needled Evergreen')&&kind==='tree')family='conifer';
    let habit='unknown';
    const stays=ref.leaf?.some(v=>/evergreen/i.test(v));
    if(evergreen)habit='evergreen';
    else if(woody)habit=stays?'evergreen':p.evergreen===false||ref.leaf?.includes('Deciduous')?'deciduous':'unknown';
    else if(persistent.test(name))habit='evergreen';
    else if(deciduousPerennials.test(name)||/garden phlox|phlox paniculata|hardy begonia|begonia grandis|salvia azurea|tricyrtis|red amaranth|toad lily|red lily|asiatic lily/.test(name))habit='dormant';
    else if(stays)habit='evergreen';
    else if(ref.leaf?.includes('Deciduous')||ref.cycle?.includes('Annual')&&!ref.bloom?.includes('Winter'))habit='dormant';
    const bloom=ref.bloom?.length?ref.bloom.map(b=>b.toLowerCase()):[...window].map(c=>seasonal[c]);
    const isFloral=!['broad','fern','grass','conifer'].includes(family)&&!ref.color?.includes('Insignificant');
    const colorKey=s=>text(s).split(' ').find(c=>colors[c]);
    const named=colorKey(p.varietyName||p.name);
    const listed=(ref.color||[]).map(colorKey).filter(Boolean);
    const color=named||(listed.length===1?listed[0]:null);
    if(isFloral&&bloom.length)flower=colors[color]||flower||colors[listed[0]];
    else flower=null;
    leaf=leaf|| (evergreen?'#437c54':foliage[kind]||'#6c8d4b');
    if(/loropetalum|purple palace|blackout|black scallop|midnight rose|forever red|purple leaf/.test(name))leaf='#81405a';
    if(/citronelle|twist of lime|gold zebra|pistachio|everillo|gold heart/.test(name))leaf='#b2c852';
    if(/caramel/.test(name))leaf='#b77a4c';
    if(/silver|japanese painted/.test(name))leaf='#92ac9f';
    const fall=habit==='deciduous'?(/maple|oak|dogwood|fothergilla/.test(name)?'#c86939':'#cd9f41'):
      kind==='grass'&&!evergreen?'#bc9857':habit==='dormant'?'#999954':leaf;
    return {family,leaf,flower,bloom,center,petals,habit,fall};
  }
  globalThis.GardenRecipe=recipe;
})();
