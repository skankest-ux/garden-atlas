"""Refresh public reference facts only. No garden state or credentials are read."""
import datetime, json, re, sys
from pathlib import Path
from urllib.request import Request,urlopen
from bs4 import BeautifulSoup
GISC='https://gainvasivespeciescouncil.org/list/invasive-plants/'
UGA='https://fieldreport.caes.uga.edu/publications/B987/native-plants-for-georgia-part-i-trees-shrubs-and-woody-vines/'
NC='https://plants.ces.ncsu.edu/plants/'
def page(url):
    with urlopen(Request(url, headers={'User-Agent':'GardenAtlas/1.0 (plant reference refresh)'}),timeout=35) as r:
        if not r.url.startswith(url): raise ValueError('Unexpected redirect')
        return BeautifulSoup(r.read(3000000),'html.parser')
def norm(text):
    return ' '.join(text.split())
def build():
    groups={}
    for t in page(GISC).select('table'):
        section=t.find_previous('h2').get_text(strip=True)
        if section not in ('Plant List','Species of Concern'): continue
        for row in t.select('tr'):
            cells=row.select('td')
            if len(cells)<2: continue
            name,common=[norm(td.get_text(' ')) for td in cells[:2]]
            if re.fullmatch(r'[A-Z][a-z-]+ [a-z-]+',name):
                groups[name]=['watch' if section=='Species of Concern' else 'invasive',common]
    if len(groups)<100 or groups.get('Lonicera maackii',[''])[0]!='invasive':raise ValueError('Check council list format')
    for h in page(UGA).select('h3,h5'):
        m=re.search(r'/\s*([A-Z][a-z]+ [a-z-]+)\b',norm(h.get_text(' ')))
        if not m:continue
        name=m[1]
        common=norm(h.get_text(' ')).split('/')[0].strip()
        groups.setdefault(name,['ga',common])
    if sum(r[0]=='ga' for r in groups.values())<85:raise ValueError('Check UGA list format')
    # Species from the Georgia Native Plant Society Piedmont list, 2025, pp. 3-4
    # https://gnps.org/wp-content/uploads/2025/04/GNPS-Piedmont-Landscaping-Brochure-2025.pdf
    for taxon in ["Acer negundo","Acer rubrum","Betula nigra","Carya alba","Carya glabra","Carya ovalis","Carya pallida","Celtis laevigata","Diospyros virginiana","Fagus grandifolia","Fraxinus americana","Fraxinus pennsylvanica","Ilex opaca","Juglans nigra","Juniperus virginiana","Liquidambar styraciflua","Liriodendron tulipifera","Magnolia acuminata","Magnolia macrophylla","Magnolia virginiana","Nyssa sylvatica","Oxydendrum arboreum","Pinus echinata","Pinus palustris","Pinus taeda","Pinus virginiana","Platanus occidentalis","Prunus serotina","Quercus alba","Quercus coccinea","Quercus falcata","Quercus marilandica","Quercus michauxii","Quercus montana","Quercus nigra","Quercus phellos","Quercus rubra","Quercus shumardii","Quercus stellata","Quercus velutina","Salix nigra","Sassafras albidum","Tilia americana","Ulmus alata","Ulmus americana","Aesculus pavia","Aesculus sylvatica","Alnus serrulata","Amorpha fruticosa","Aralia spinosa","Aronia arbutifolia","Asimina parviflora","Callicarpa americana","Calycanthus floridus","Ceanothus americanus","Cephalanthus occidentalis","Corylus americana","Crataegus uniflora","Crataegus spathulata","Euonymus americanus","Fothergilla major","Hamamelis virginiana","Hydrangea arborescens","Hydrangea quercifolia","Hypericum hypericoides","Ilex decidua","Ilex verticillata","Itea virginica","Kalmia latifolia","Lindera benzoin","Physocarpus opulifolius","Ptelea trifoliata","Rhododendron canescens","Rhododendron flammeum","Rhododendron minus","Rhus aromatica","Rhus copallinum","Rhus glabra","Sambucus canadensis","Styrax americanus","Styrax grandifolius","Swida amomum","Vaccinium arboreum","Vaccinium corymbosum","Vaccinium elliotii","Vaccinium pallidum","Vaccinium stamineum","Viburnum acerifolium","Viburnum dentatum","Viburnum nudum","Viburnum rufidulum","Acer floridanum","Acer leucoderme","Amelanchier arborea","Asimina triloba","Benthamidia florida","Carpinus caroliniana","Castanea pumila","Cercis canadensis","Chionanthus virginicus","Crataegus marshallii","Halesia tetraptera","Magnolia tripetala","Malus angustifolia","Morus rubra","Ostrya virginiana","Prunus americana","Swida alternifolia","Symplocos tinctoria","Viburnum prunifolium","Apios americana","Bignonia capreolata","Campsis radicans","Clematis viorna","Clematis virginiana","Dioscorea villosa","Gelsemium sempervirens","Hydrangea barbara","Lonicera sempervirens","Matelea carolinensis","Muscadinia rotundifolia","Parthenocissus quinquefolia","Passiflora incarnata","Passiflora lutea","Wisteria frutescens","Vitis aestivalis","Andropogon gerardii","Andropogon ternarius","Arundinaria gigantea","Chasmanthium latifolium","Chasmanthium sessiliflorum","Danthonia spicata","Elymus virginicus","Erianthus alopecuroides","Eragrostis spectabilis","Juncus effusus","Muhlenbergia capillaris","Panicum virgatum","Schizachyrium scoparium","Sorghastrum nutans","Actaea racemosa","Amianthium muscitoxicum","Antennaria plantaginifolia","Arisaema triphyllum","Asclepias variegata","Cardamine concatenata","Cardamine diphylla","Chamaelirium luteum","Chimaphila maculata","Chrysogonum repens","Collinsonia canadensis","Eurybia divaricata","Galax urceolata","Gentiana saponaria","Geranium maculatum","Hepatica americana","Heuchera americana","Hexastylis arifolia","Hexastylis shuttleworthii","Impatiens capensis","Iris cristata","Lilium michauxii","Lobelia cardinalis","Lobelia siphilitica","Maianthemum racemosum","Mimulus ringens","Mitchella repens","Osmorhiza claytonii","Packera aurea","Phlox divaricata","Podophyllum peltatum","Polygonatum biflorum","Primula meadia","Sanguinaria canadensis","Saururus cernuus","Sedum ternatum","Silene stellata","Silene virginica","Sisyrinchium angustifolium","Solidago caesia","Spigelia marilandica","Stellaria pubera","Thalictrum thalictroides","Tiarella cordifolia","Trillium catesbaei","Trillium cuneatum","Trillium rugelii","Adiantum pedatum","Amauropelta noveboracensis","Asplenium platyneuron","Athyrium asplenioides","Botrypus virginianus","Lorinseria areolata","Onoclea sensibilis","Osmunda spectabilis","Osmundastrum cinnamomeum","Phegopteris hexagonoptera","Polystichum acrostichoides","Ageratina altissima","Amsonia tabernaemontana","Anemone virginiana","Angelica venenosa","Asclepias incarnata","Asclepias tuberosa","Baptisia australis","Centrosema virginianum","Chelone glabra","Chrysopsis mariana","Conoclinium coelestinum","Coreopsis auriculata","Delphinium carolinianum","Echinacea purpurea","Erigeron pulchellus","Eryngium yuccifolium","Eupatorium perfoliatum","Eupatorium serotinum","Eutrochium fistulosum","Helenium autumnale","Helenium flexuosum","Helianthus angustifolius","Heliopsis helianthoides","Hibiscus moscheutos","Liatris pilosa","Liatris spicata","Penstemon australis","Penstemon digitalis","Pityopsis graminifolia","Pycnanthemum incanum","Rudbeckia fulgida","Rudbeckia hirta","Rudbeckia laciniata","Salvia lyrata","Scutellaria integrifolia","Silphium asteriscus","Silphium compositum","Symphyotrichum dumosum","Symphyotrichum georgianum","Symphyotrichum lateriflorum","Symphyotrichum racemosum","Symphyotrichum patens","Tradescantia ohiensis","Tradescantia virginiana","Viola pedata","Yucca filamentosa","Zizia aurea"]:
        if groups.get(taxon,['ga'])[0]=='ga':groups[taxon]=['piedmont',groups.get(taxon,[None,''])[1]]
    return {'date':datetime.date.today().isoformat(),'species':groups}
def lookup(slug):
    if not re.fullmatch(r'[a-z]{2,32}-[a-z]{2,35}(-[a-z0-9]{1,24}){0,5}',slug): raise ValueError('Invalid plant')
    doc=page(NC+slug+'/')
    title=doc.find('h1')
    if not title:raise ValueError('No species')
    for small in title.select('small'):small.decompose()
    data={'botanical':norm(title.get_text()),'source':NC+slug+'/'}
    n=doc.select_one('#common_names a')
    if n:data['name']=norm(n.get_text())
    for dt in doc.select('dt'):
        key=norm(dt.get_text()).rstrip(':')
        values=[]
        for dd in dt.find_next_siblings():
            if dd.name=='dt':break
            if dd.name=='dd':values.append(norm(dd.get_text(' ')))
        if not values:continue
        if key=='Light':data['sunNeed']=' / '.join(t.split(' (')[0].replace('Partial Shade','Part shade').replace('Dappled Sunlight','Dappled light') for t in values)
        if key=='Soil Drainage':data['waterNeed']=' / '.join(values)
        if key=='Soil Texture':data['soil']=', '.join(values)
        if key=='Flower Bloom Time':data['bloom']=', '.join(values)
        if key=='Plant Type':
            for kind in ('tree','shrub','fern','grass','perennial'):
                if kind in [v.lower() for v in values]:data['kind']=kind;break
        if key=='Woody Plant Leaf Characteristics':data['evergreen']='Evergreen' in values
        if key=='Dimensions':
            for k in ('height','width'):
                line=re.search(k+r':\s*([\d .ftin\-–]+)',' '.join(values),re.I)
                if line:
                    feet=re.findall(r'(\d+)\s*ft',line[1])
                    if feet and 0<int(feet[-1])<=250:data[k]=int(feet[-1])
    if len(data)<4:raise ValueError('No details')
    return data
if __name__=='__main__':
    out=Path(sys.argv[1])
    content=lookup(sys.argv[2]) if len(sys.argv)>2 else build()
    out.write_text(json.dumps(content,ensure_ascii=False,sort_keys=True),encoding='utf8')
