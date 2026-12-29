import {aerial,catalog,survey} from './site.js';
const fieldPhotoRoot='photos/';
expandPlantCatalog(catalog);
import {} from './botanical.js?v=7cd9f529d6e5';
import {} from './plant-recipes.js?v=87a82064b855';
import {native} from './model.js';
import {inventory} from './inventory.js';
import {plantKey,plantIdentity,plantGroupName,plantArt,plantIcon,plantSymbolCode,plantKinds,plantKindLabel,plantTypeOptions,matchesPlantType,sortPlantRows} from './plant-tools.js?v=8476f0132229';
import {indexScheduleStock,scheduleSheets,scheduleNeeds,scheduleExportSheets,planScheduleImport} from './schedule-data.js?v=2b90a1ee8dbc';
import {scheduleWorkbook,readScheduleWorkbook} from './schedule-xlsx.js';
import {gardenLot,includeFrontage,siteKinds,drawKinds,groundKinds,lineKinds,siteLayers,hasSiteGeometry,validSiteChanges,geometryAt,polygonArea} from './site-geometry.js?v=933374d05f04';
import {groundPaint,groundTexture} from './ground-render.js?v=f3e8dde6c43b';
import {mapleChoices,expandPlantCatalog,plantCareChoices,plantWaterLevel,plantCareFor,plantCareSource,plantCareSearch,plantIdentityReferences,treeStockDefaults,rootSource,rootInfluence,rootPressure,rootBand,spacingProfile,plantingSetback,hasTreeClearanceOverride,hasShrubClearanceOverride} from './plant-care.js?v=1440f7a3ff55';
import {identifyMappedPlants} from './plant-identification.js?v=d8ea990d08a2';
import {studyCacheVersion,readStudy,writeStudy,enableSharedStudies,readSharedStudy,writeSharedStudy} from './study-cache.js?v=09492e4c83d3';
import {connectGardenSync,markSharedEditOffline} from './garden-sync.js';
import {gardenFetch,pagesGarden} from './pages-bridge.js';
const initial=includeFrontage(native.plants);
const inventoryByKey=new Map(inventory.map(item=>[item.key,item]));
const stockScheduleFields=['method','pot','note','name','botanical','sunNeed','waterNeed','location','qty','season','year','source','purchaseSize','cost','kind','evergreen'];
let inventoryEdits={},mapleRecords=[];
const removedPlants=[];
let plantHighlight=null, highlightedPlants=new Set(), scheduleMode='groups', libraryPicked=null;
const glyphs=new Map();
let siteChanges={},structureHeights={},siteItems=[],buildings=[],fences=[],roads=[],covers=[],orderedAreas=[],roofs=[],shadowFences=[];
let siteSelected=null,siteDrawing=null,siteEditing=false,siteVertex=null;
const siteHistory=[],siteFuture=[];
const areaCorners=[[-1,-1],[1,-1],[1,1],[-1,1]];
const pathMaterials={
  gravel:{label:'Gravel',kind:'gravel'},
  boards:{label:'Wood boards',area:'Wood deck',kind:'deck'},
  stones:{label:'Stepping stones',kind:'concrete'},
  pavers:{label:'Pavers',area:'Paver patio',kind:'concrete'},
  dirt:{label:'Dirt',kind:'soil'},
  chips:{label:'Wood chips',kind:'chips'},
  ivy:{label:'Ivy',area:'Ivy bed',kind:'ivy'},
  grass:{label:'Grass',kind:'grass'},
  bed:{label:'Planting bed',kind:'bed'},
  concrete:{label:'Concrete',kind:'concrete'}
};
// Keep the underlying geometry kind for old plans and planting checks.
function areaMaterial(f){
  if(!f)return;
  if(Object.hasOwn(pathMaterials,f.material)&&pathMaterials[f.material].kind===f.kind)return f.material;
  return Object.hasOwn(pathMaterials,f.kind)?f.kind:({deck:'boards',soil:'dirt'})[f.kind];
}
const areaLabel=id=>pathMaterials[id].area||pathMaterials[id].label;
const areaChoice=id=>['stones','pavers'].includes(id)?id:pathMaterials[id].kind;
let lastTrailMaterial='gravel';
const trailWidth=f=>Number.isFinite(f.width)&&f.width>0?f.width:3;
const pathFinish=f=>Object.hasOwn(pathMaterials,f.material)?f.material:'gravel';
const gymSize={w:177/12,h:71/12};
rebuildSite();
import {sun,shadowProjection,fenceSegments,datesFor,daylightWindow,path,inside,compileShadowScene,pointDepth,rasterDepth,integrateDay,newStudy,sampleWeight,studyWorker,shadeAt,angularIndex,labels,category} from './solar.js?v=1e09b0b02ecc';
const shadeStructures=()=>[...buildings,...shadowFences];
const $ = id => document.getElementById(id);
const map=$('map');
let ctx=map.getContext('2d');
const storage='garden-atlas-project-v2';
let ecoData={profiles:[],events:[]},ecoPreview=null;
let ecoSeed={"date": "2026-12-28", "species": {"Acer barbatum": ["ga", "Florida or Southern Sugar Maple"], "Acer floridanum": ["piedmont", ""], "Acer leucoderme": ["piedmont", ""], "Acer negundo": ["piedmont", ""], "Acer rubrum": ["piedmont", "Red Maple"], "Acer saccharum": ["ga", "Sugar Maple"], "Achyranthes japonica": ["watch", "Japanese chaff flower"], "Actaea racemosa": ["piedmont", ""], "Adiantum pedatum": ["piedmont", ""], "Aesculus flava": ["ga", "Yellow Buckeye"], "Aesculus parviflora": ["ga", "Bottlebrush Buckeye"], "Aesculus pavia": ["piedmont", "Red Buckeye"], "Aesculus sylvatica": ["piedmont", "Painted Buckeye"], "Agarista populifolia": ["ga", "Fetterbush or Pipestem"], "Ageratina altissima": ["piedmont", ""], "Ailanthus altissima": ["invasive", "tree-of-heaven"], "Ajuga reptans": ["invasive", "carpet bugle"], "Akebia quinata": ["invasive", "chocolate vine"], "Albizia julibrissin": ["invasive", "mimosa"], "Alliaria petiolata": ["watch", "garlic mustard"], "Allium vineale": ["invasive", "wild garlic"], "Alnus serrulata": ["piedmont", ""], "Alternanthera philoxeroides": ["invasive", "alligatorweed"], "Alternanthera sessilis": ["invasive", "sessile joyweed"], "Alysicarpus vaginalis": ["invasive", "alyceclover"], "Amauropelta noveboracensis": ["piedmont", ""], "Amelanchier arborea": ["piedmont", "Downy Serviceberry"], "Amianthium muscitoxicum": ["piedmont", ""], "Amorpha fruticosa": ["piedmont", ""], "Amsonia tabernaemontana": ["piedmont", ""], "Andropogon gerardii": ["piedmont", ""], "Andropogon ternarius": ["piedmont", ""], "Anemone virginiana": ["piedmont", ""], "Angelica venenosa": ["piedmont", ""], "Antennaria plantaginifolia": ["piedmont", ""], "Anthoxanthum odoratum": ["invasive", "sweet vernalgrass"], "Apios americana": ["piedmont", ""], "Aralia spinosa": ["piedmont", "Devil’s Walkingstick"], "Ardisia crenata": ["invasive", "coral ardisia"], "Arisaema triphyllum": ["piedmont", ""], "Aronia arbutifolia": ["piedmont", ""], "Artemisia vulgaris": ["invasive", "mugwort"], "Arthraxon hispidus": ["watch", "small carpetgrass"], "Arundinaria gigantea": ["piedmont", ""], "Arundo donax": ["invasive", "giant reed"], "Asclepias incarnata": ["piedmont", ""], "Asclepias tuberosa": ["piedmont", ""], "Asclepias variegata": ["piedmont", ""], "Asimina parviflora": ["piedmont", ""], "Asimina triloba": ["piedmont", ""], "Asplenium platyneuron": ["piedmont", ""], "Athyrium asplenioides": ["piedmont", ""], "Baccharis halimifolia": ["ga", "Groundsel Bush"], "Baptisia australis": ["piedmont", ""], "Benthamidia florida": ["piedmont", ""], "Berberis thunbergii": ["invasive", "Japanese barberry"], "Betula nigra": ["piedmont", "River Birch"], "Bidens pilosa": ["invasive", "hairy beggarticks"], "Bignonia capreolata": ["piedmont", "Crossvine"], "Botrypus virginianus": ["piedmont", ""], "Bromus secalinus": ["invasive", "rye brome"], "Bromus tectorum": ["invasive", "cheatgrass, downy brome"], "Broussonetia papyrifera": ["invasive", "paper-mulberry"], "Buddleja davidii": ["invasive", "butterfly bush"], "Callicarpa americana": ["piedmont", "American Beautyberry"], "Calycanthus floridus": ["piedmont", "Sweetshrub"], "Campsis radicans": ["piedmont", "Trumpetcreeper"], "Cardamine concatenata": ["piedmont", ""], "Cardamine diphylla": ["piedmont", ""], "Carduus nutans": ["invasive", "musk thistle, nodding thistle"], "Carpinus caroliniana": ["piedmont", "American Hornbeam, Ironwood or Musclewood"], "Carya alba": ["piedmont", ""], "Carya glabra": ["piedmont", "Pignut"], "Carya ovalis": ["piedmont", ""], "Carya ovata": ["ga", "Shagbark"], "Carya pallida": ["piedmont", ""], "Carya tomentosa": ["ga", "Mockernut"], "Castanea pumila": ["piedmont", ""], "Ceanothus americanus": ["piedmont", ""], "Celastrus orbiculatus": ["watch", "round leaf bittersweet"], "Celtis laevigata": ["piedmont", "Sugarberry"], "Centaurea cyanus": ["invasive", "cornflower"], "Centrosema virginianum": ["piedmont", ""], "Cephalanthus occidentalis": ["piedmont", "Button Bush"], "Cercis canadensis": ["piedmont", "Eastern Redbud"], "Chamaelirium luteum": ["piedmont", ""], "Chasmanthium latifolium": ["piedmont", ""], "Chasmanthium sessiliflorum": ["piedmont", ""], "Chelone glabra": ["piedmont", ""], "Chimaphila maculata": ["piedmont", ""], "Chionanthus virginicus": ["piedmont", "Fringetree or Grancy-Greybeard"], "Chrysogonum repens": ["piedmont", ""], "Chrysopsis mariana": ["piedmont", ""], "Cinnamomum camphora": ["invasive", "camphortree"], "Cirsium vulgare": ["invasive", "bull thistle"], "Citrus trifoliata": ["invasive", "trifoliate orange"], "Cladrastis kentukea": ["ga", "American Yellowwood"], "Clematis terniflora": ["invasive", "sweet autumn virginsbower"], "Clematis viorna": ["piedmont", ""], "Clematis virginiana": ["piedmont", ""], "Clethra alnifolia": ["ga", "Summersweet Clethra, Sweet Pepperbush"], "Cliftonia monophylla": ["ga", "Black Titi, Buckwheat Tree"], "Clinopodium coccinea": ["ga", "Red Basil, Scarlet Calamint"], "Clinopodium georgianum": ["ga", "Georgia Basil"], "Collinsonia canadensis": ["piedmont", ""], "Colocasia esculenta": ["invasive", "coco yam, wild taro"], "Commelina benghalensis": ["invasive", "Benghal dayflower"], "Conoclinium coelestinum": ["piedmont", ""], "Coreopsis auriculata": ["piedmont", ""], "Cornus florida": ["ga", "Flowering Dogwood"], "Corylus americana": ["piedmont", ""], "Crataegus aestivalis": ["ga", "Mayhaw"], "Crataegus marshallii": ["piedmont", "Parsley Hawthorn"], "Crataegus phaenopyrum": ["ga", "Washington Hawthorn"], "Crataegus spathulata": ["piedmont", "Littlehip Hawthorn"], "Crataegus uniflora": ["piedmont", ""], "Crotalaria lanceolata": ["invasive", "lanceleaf crotalaria"], "Crotalaria pallida": ["invasive", "smooth crotalaria"], "Crotalaria spectabilis": ["invasive", "showy rattlebox"], "Cynodon dactylon": ["invasive", "bermudagrass"], "Cyrilla racemiflora": ["ga", "Red Titi, Swamp Cyrilla"], "Cytisus scoparius": ["invasive", "Scotch broom"], "Danthonia spicata": ["piedmont", ""], "Daucus carota": ["invasive", "Queen Anne's lace, wild carrot"], "Decumaria barbara": ["ga", "Climbing Hydrangea"], "Delphinium carolinianum": ["piedmont", ""], "Dioscorea alata": ["invasive", "winged yam"], "Dioscorea bulbifera": ["invasive", "air-potato"], "Dioscorea polystachya": ["invasive", "Chinese yam"], "Dioscorea villosa": ["piedmont", ""], "Diospyros virginiana": ["piedmont", ""], "Dryopteris erythrosora": ["invasive", "autumn fern"], "Echinacea purpurea": ["piedmont", ""], "Egeria densa": ["invasive", "Brazilian waterweed"], "Eichhornia crassipes": ["invasive", "common water hyacinth"], "Elaeagnus pungens": ["invasive", "thorny olive"], "Elaeagnus umbellata": ["invasive", "autumn olive"], "Elymus virginicus": ["piedmont", ""], "Eragrostis curvula": ["invasive", "weeping lovegrass"], "Eragrostis spectabilis": ["piedmont", ""], "Erianthus alopecuroides": ["piedmont", ""], "Erigeron pulchellus": ["piedmont", ""], "Eryngium yuccifolium": ["piedmont", ""], "Euonymus alatus": ["invasive", "winged burning bush"], "Euonymus americanus": ["piedmont", "Strawberry-Bush"], "Euonymus fortunei": ["invasive", "winter creeper"], "Eupatorium perfoliatum": ["piedmont", ""], "Eupatorium serotinum": ["piedmont", ""], "Eurybia divaricata": ["piedmont", ""], "Eutrochium fistulosum": ["piedmont", ""], "Fagus grandifolia": ["piedmont", "American Beech"], "Fatoua villosa": ["invasive", "mulberryweed"], "Festuca arundinacea": ["invasive", "tall fescue"], "Firmiana simplex": ["invasive", "Chinese parasoltree"], "Fothergilla gardenii": ["ga", "Dwarf Fothergilla"], "Fothergilla major": ["piedmont", ""], "Frangula caroliniana": ["ga", "Carolina Buckthorn"], "Fraxinus americana": ["piedmont", "White Ash"], "Fraxinus pennsylvanica": ["piedmont", "Green Ash"], "Galax urceolata": ["piedmont", ""], "Gelsemium sempervirens": ["piedmont", "Carolina Yellow Jessamine"], "Gentiana saponaria": ["piedmont", ""], "Geranium maculatum": ["piedmont", ""], "Gordonia lasianthus": ["ga", "Loblolly Bay"], "Halesia diptera": ["ga", "Two-Winged Silverbell"], "Halesia tetraptera": ["piedmont", "Carolina Silverbell"], "Hamamelis virginiana": ["piedmont", "Common Witchhazel"], "Hedera helix": ["invasive", "English ivy"], "Helenium autumnale": ["piedmont", ""], "Helenium flexuosum": ["piedmont", ""], "Helianthus angustifolius": ["piedmont", ""], "Heliopsis helianthoides": ["piedmont", ""], "Hemerocallis fulva": ["invasive", "tawny daylily"], "Hepatica americana": ["piedmont", ""], "Heuchera americana": ["piedmont", ""], "Hexastylis arifolia": ["piedmont", ""], "Hexastylis shuttleworthii": ["piedmont", ""], "Hibiscus moscheutos": ["piedmont", ""], "Hibiscus syriacus": ["invasive", "rose of Sharon"], "Hydrangea arborescens": ["piedmont", ""], "Hydrangea barbara": ["piedmont", ""], "Hydrangea quercifolia": ["piedmont", "Oakleaf Hydrangea"], "Hydrilla verticillata": ["invasive", "hydrilla"], "Hypericum hypericoides": ["piedmont", ""], "Ilex cornuta": ["invasive", "Chinese holly"], "Ilex crenata": ["invasive", "Japanese holly"], "Ilex decidua": ["piedmont", "Possumhaw"], "Ilex glabra": ["ga", "Gallberry or Inkberry"], "Ilex opaca": ["piedmont", "American Holly"], "Ilex verticillata": ["piedmont", "Winterberry"], "Ilex vomitoria": ["ga", "Yaupon Holly"], "Illicium floridanum": ["ga", "Florida Anise-Tree"], "Illicium parviflorum": ["ga", "Small Anise-Tree or Yellow Anise-Tree"], "Impatiens capensis": ["piedmont", ""], "Imperata cylindrica": ["watch", "cogongrass"], "Indigofera hirsuta": ["invasive", "hairy indigo"], "Ipomoea coccinea": ["invasive", "red morning-glory"], "Ipomoea purpurea": ["invasive", "tall morning-glory"], "Iris cristata": ["piedmont", ""], "Itea virginica": ["piedmont", "Virginia Sweetspire"], "Jacquemontia tamnifolia": ["invasive", "smallflower morningglory"], "Juglans nigra": ["piedmont", "Black Walnut"], "Juncus effusus": ["piedmont", ""], "Juniperus virginiana": ["piedmont", "Eastern Red Cedar"], "Kalmia latifolia": ["piedmont", "Mountain Laurel"], "Kummerowia stipulacea": ["invasive", "Korean lespedeza"], "Kummerowia striata": ["invasive", "Japanese clover"], "Lantana camara": ["invasive", "largeleaf lantana"], "Lespedeza bicolor": ["invasive", "shrubby lespedeza"], "Lespedeza cuneata": ["invasive", "sericea lespedeza"], "Lespedeza thunbergii": ["invasive", "Thunberg lespedeza"], "Leucanthemum vulgare": ["invasive", "oxeye daisy"], "Leucothoe fontanesiana": ["ga", "Drooping Leucothoe"], "Liatris pilosa": ["piedmont", ""], "Liatris spicata": ["piedmont", ""], "Ligustrum japonicum": ["invasive", "Japanese privet"], "Ligustrum lucidum": ["invasive", "glossy privet"], "Ligustrum sinense": ["invasive", "Chinese privet"], "Lilium michauxii": ["piedmont", ""], "Limnophila sessiliflora": ["invasive", "limnophila"], "Lindera benzoin": ["piedmont", "Spice-Bush"], "Liquidambar styraciflua": ["piedmont", "Sweetgum"], "Liriodendron tulipifera": ["piedmont", "Tulip Poplar or Yellow Poplar"], "Liriope muscari": ["invasive", "monkeygrass"], "Liriope spicata": ["invasive", "creeping liriope"], "Lobelia cardinalis": ["piedmont", ""], "Lobelia siphilitica": ["piedmont", ""], "Lonicera fragrantissima": ["invasive", "sweet breath of spring"], "Lonicera japonica": ["invasive", "Japanese honeysuckle"], "Lonicera maackii": ["invasive", "Amur honeysuckle"], "Lonicera sempervirens": ["piedmont", "Trumpet Honeysuckle"], "Lorinseria areolata": ["piedmont", ""], "Lygodium japonicum": ["invasive", "Japanese climbing fern"], "Lygodium microphyllum": ["watch", "old world climbing fern"], "Lyonia lucida": ["ga", "Fetterbush"], "Magnolia acuminata": ["piedmont", ""], "Magnolia grandiflora": ["ga", "Southern Magnolia"], "Magnolia macrophylla": ["piedmont", "Big-Leaf Magnolia"], "Magnolia tripetala": ["piedmont", ""], "Magnolia virginiana": ["piedmont", ""], "Mahonia bealei": ["invasive", "leatherleaf mahonia"], "Maianthemum racemosum": ["piedmont", ""], "Malus angustifolia": ["piedmont", "Narrow-Leaf Crabapple"], "Marsilea minuta": ["invasive", "dwarf waterclover"], "Matelea carolinensis": ["piedmont", ""], "Melia azedarach": ["invasive", "chinaberry"], "Melinis repens": ["invasive", "natalgrass"], "Microstegium vimineum": ["invasive", "Japanese stiltgrass"], "Mimulus ringens": ["piedmont", ""], "Miscanthus sinensis": ["invasive", "Chinese silvergrass"], "Mitchella repens": ["piedmont", ""], "Morella cerifera": ["ga", "Southern Wax Myrtle"], "Morus alba": ["invasive", "white mulberry"], "Morus rubra": ["piedmont", ""], "Mosla dianthera": ["invasive", "miniature beefsteakplant"], "Muhlenbergia capillaris": ["piedmont", ""], "Murdannia keisak": ["invasive", "marsh dayflower"], "Muscadinia rotundifolia": ["piedmont", ""], "Myriophyllum aquaticum": ["invasive", "parrotfeather"], "Myriophyllum spicatum": ["invasive", "Eurasian watermilfoil"], "Najas minor": ["invasive", "brittleleaf naiad"], "Nandina domestica": ["invasive", "Nandina, sacred bamboo"], "Nasturtium officinale": ["invasive", "watercress"], "Nyssa ogeche": ["ga", "Ogeechee Lime, Ogeechee Tupelo"], "Nyssa sylvatica": ["piedmont", "Black Gum or Tupelo"], "Onoclea sensibilis": ["piedmont", ""], "Orobanche minor": ["invasive", "small broomrape"], "Osmanthus americanus": ["ga", "Wild Olive or Devilwood"], "Osmorhiza claytonii": ["piedmont", ""], "Osmunda spectabilis": ["piedmont", ""], "Osmundastrum cinnamomeum": ["piedmont", ""], "Ostrya virginiana": ["piedmont", "Eastern Hophornbeam"], "Oxydendrum arboreum": ["piedmont", "Sourwood"], "Packera aurea": ["piedmont", ""], "Paederia foetida": ["watch", "skunk-vine"], "Panicum repens": ["invasive", "torpedograss"], "Panicum virgatum": ["piedmont", ""], "Parthenocissus quinquefolia": ["piedmont", "Virginia Creeper"], "Paspalum notatum": ["invasive", "bahiagrass"], "Paspalum quadrifarium": ["invasive", "tussock paspalum"], "Paspalum urvillei": ["invasive", "vaseygrass"], "Passiflora incarnata": ["piedmont", ""], "Passiflora lutea": ["piedmont", ""], "Paulownia tomentosa": ["invasive", "princesstree"], "Penstemon australis": ["piedmont", ""], "Penstemon digitalis": ["piedmont", ""], "Perilla frutescens": ["invasive", "perilla mint/beefsteak plant"], "Persea borbonia": ["ga", "Red Bay"], "Persicaria longiseta": ["invasive", "Oriental lady's thumb"], "Persicaria maculosa": ["invasive", "ladysthumb"], "Phegopteris hexagonoptera": ["piedmont", ""], "Phlox divaricata": ["piedmont", ""], "Phragmites australis": ["invasive", "common reed"], "Phyllostachys aurea": ["invasive", "golden bamboo"], "Physocarpus opulifolius": ["piedmont", ""], "Pinckneya bracteata": ["ga", "Pinckneya, Feverbark"], "Pinus echinata": ["piedmont", "Shortleaf Pine"], "Pinus elliottii": ["ga", "Slash Pine"], "Pinus glabra": ["ga", "Spruce Pine"], "Pinus palustris": ["piedmont", "Longleaf Pine"], "Pinus strobus": ["ga", "White Pine"], "Pinus taeda": ["piedmont", "Loblolly Pine"], "Pinus virginiana": ["piedmont", "Virginia Pine"], "Pityopsis graminifolia": ["piedmont", ""], "Platanus occidentalis": ["piedmont", "Sycamore"], "Poa annua": ["invasive", "annual bluegrass"], "Podophyllum peltatum": ["piedmont", ""], "Polygonatum biflorum": ["piedmont", ""], "Polystichum acrostichoides": ["piedmont", ""], "Potamogeton crispus": ["invasive", "curly leaf pondweed"], "Primula meadia": ["piedmont", ""], "Prunus americana": ["piedmont", ""], "Prunus caroliniana": ["ga", "Cherry Laurel"], "Prunus serotina": ["piedmont", ""], "Ptelea trifoliata": ["piedmont", "Hoptree, Wafer-Ash"], "Pycnanthemum incanum": ["piedmont", ""], "Pyracantha coccinea": ["invasive", "scarlet firethorn"], "Pyrus calleryana": ["invasive", "Callery pear (Bradford pear)"], "Quercus acutissima": ["invasive", "sawtooth oak"], "Quercus alba": ["piedmont", "White Oak"], "Quercus coccinea": ["piedmont", "Scarlet Oak"], "Quercus falcata": ["piedmont", "Southern Red Oak"], "Quercus georgiana": ["ga", "Georgia Oak"], "Quercus hemisphaerica": ["ga", "Laurel Oak"], "Quercus laevis": ["ga", "Turkey Oak"], "Quercus marilandica": ["piedmont", ""], "Quercus michauxii": ["piedmont", "Swamp Chestnut Oak or Basket Oak"], "Quercus montana": ["piedmont", ""], "Quercus nigra": ["piedmont", "Water Oak"], "Quercus phellos": ["piedmont", "Willow Oak"], "Quercus prinus": ["ga", "Chestnut Oak"], "Quercus rubra": ["piedmont", "Northern Red Oak"], "Quercus shumardii": ["piedmont", "Shumard Oak"], "Quercus stellata": ["piedmont", "Post Oak"], "Quercus velutina": ["piedmont", ""], "Quercus virginiana": ["ga", "Live Oak"], "Reynoutria japonica": ["watch", "Japanese knotweed"], "Reynoutria sachalinensis": ["invasive", "giant knotweed"], "Rhapidophyllum hystrix": ["ga", "Needle Palm"], "Rhododendron canescens": ["piedmont", ""], "Rhododendron flammeum": ["piedmont", ""], "Rhododendron minus": ["piedmont", ""], "Rhus aromatica": ["piedmont", ""], "Rhus copallina": ["ga", "Winged Sumac"], "Rhus copallinum": ["piedmont", ""], "Rhus glabra": ["piedmont", ""], "Rosa laevigata": ["invasive", "Cherokee rose"], "Rosa multiflora": ["invasive", "multiflora rose"], "Rottboellia cochinchinensis": ["invasive", "itchgrass"], "Rubus armeniacus": ["invasive", "Himalayan blackberry"], "Rubus phoenicolasius": ["invasive", "wine raspberry"], "Rudbeckia fulgida": ["piedmont", ""], "Rudbeckia hirta": ["piedmont", ""], "Rudbeckia laciniata": ["piedmont", ""], "Sabal minor": ["ga", "Dwarf Palmetto (Bluestem Palmetto)"], "Sabal palmetto": ["ga", "Palmetto Palm or Cabbage Palm"], "Salix nigra": ["piedmont", ""], "Salvia lyrata": ["piedmont", ""], "Salvinia minima": ["invasive", "waterfern/common salvinia"], "Salvinia molesta": ["invasive", "giant salvinia"], "Sambucus canadensis": ["piedmont", ""], "Sanguinaria canadensis": ["piedmont", ""], "Sassafras albidum": ["piedmont", "Sassafras"], "Saururus cernuus": ["piedmont", ""], "Schinus terebinthifolia": ["watch", "Brazilian peppertree"], "Schizachyrium scoparium": ["piedmont", ""], "Scutellaria integrifolia": ["piedmont", ""], "Securigera varia": ["invasive", "purple crown-vetch"], "Sedum ternatum": ["piedmont", ""], "Serenoa repens": ["ga", "Saw Palmetto"], "Sesbania punicea": ["invasive", "red sesbania"], "Setaria faberi": ["invasive", "giant foxtail"], "Setaria pumila": ["invasive", "yellow foxtail"], "Sideroxylon lycioides": ["ga", "Buckthorn Bully"], "Silene stellata": ["piedmont", ""], "Silene virginica": ["piedmont", ""], "Silphium asteriscus": ["piedmont", ""], "Silphium compositum": ["piedmont", ""], "Sisyrinchium angustifolium": ["piedmont", ""], "Smilax pumila": ["ga", "Dwarf Smilax (Sarsaparilla Vine)"], "Smilax smallii": ["ga", "Lanceleaf Smilax, Sweet-Scented Smilax"], "Solanum viarum": ["invasive", "tropical soda apple"], "Solidago caesia": ["piedmont", ""], "Sonchus asper": ["invasive", "spiny sowthistle"], "Sonchus oleraceus": ["invasive", "annual sowthistle"], "Sorghastrum nutans": ["piedmont", ""], "Sorghum halepense": ["invasive", "johnsongrass"], "Spigelia marilandica": ["piedmont", ""], "Spiraea japonica": ["invasive", "Japanese spiraea"], "Staphylea trifolia": ["ga", "American Bladdernut"], "Stellaria pubera": ["piedmont", ""], "Stewartia ovata": ["ga", "Mountain Stewartia"], "Styrax americanus": ["piedmont", "American Snowbell"], "Styrax grandifolius": ["piedmont", "Bigleaf Snowbell"], "Swida alternifolia": ["piedmont", ""], "Swida amomum": ["piedmont", ""], "Symphyotrichum dumosum": ["piedmont", ""], "Symphyotrichum georgianum": ["piedmont", ""], "Symphyotrichum lateriflorum": ["piedmont", ""], "Symphyotrichum patens": ["piedmont", ""], "Symphyotrichum racemosum": ["piedmont", ""], "Symplocos tinctoria": ["piedmont", "Horse-Sugar, Sweetleaf"], "Tamarix gallica": ["invasive", "French tamarisk"], "Taxodium distichum": ["ga", "Bald Cypress"], "Thalictrum thalictroides": ["piedmont", ""], "Tiarella cordifolia": ["piedmont", ""], "Tilia americana": ["piedmont", ""], "Torilis arvensis": ["invasive", "spreading hedgeparsley"], "Tradescantia ohiensis": ["piedmont", ""], "Tradescantia virginiana": ["piedmont", ""], "Triadica sebifera": ["invasive", "Chinese tallowtree"], "Trillium catesbaei": ["piedmont", ""], "Trillium cuneatum": ["piedmont", ""], "Trillium rugelii": ["piedmont", ""], "Tsuga canadensis": ["ga", "Eastern Hemlock"], "Ulmus alata": ["piedmont", ""], "Ulmus americana": ["piedmont", ""], "Vaccinium arboreum": ["piedmont", "Sparkleberry"], "Vaccinium corymbosum": ["piedmont", "Southern Highbush Blueberry"], "Vaccinium darrowii": ["ga", "Darrow’s Blueberry or Glaucous Blueberry"], "Vaccinium elliotii": ["piedmont", ""], "Vaccinium elliottii": ["ga", "Mayberry"], "Vaccinium pallidum": ["piedmont", "Hillside Blueberry or Blue Ridge Blueberry"], "Vaccinium stamineum": ["piedmont", "Deerberry"], "Vaccinium virgatum": ["ga", "Rabbiteye Blueberry Cultivars"], "Verbena bonariensis": ["invasive", "tall vervain"], "Verbena incompta": ["invasive", "purpletop/Brazilian vervain"], "Vernicia fordii": ["invasive", "tungoil tree"], "Viburnum acerifolium": ["piedmont", "Mapleleaf Viburnum"], "Viburnum dentatum": ["piedmont", "Arrowwood Viburnum"], "Viburnum nudum": ["piedmont", "Swamp-Haw"], "Viburnum prunifolium": ["piedmont", "Blackhaw Viburnum"], "Viburnum rufidulum": ["piedmont", "Rusty Blackhaw"], "Vinca major": ["invasive", "big periwinkle"], "Vinca minor": ["invasive", "common periwinkle"], "Viola pedata": ["piedmont", ""], "Vitex rotundifolia": ["invasive", "beach vitex"], "Vitis aestivalis": ["piedmont", ""], "Wisteria floribunda": ["invasive", "Japanese wisteria"], "Wisteria frutescens": ["piedmont", "American Wisteria"], "Wisteria sinensis": ["invasive", "Chinese Wisteria"], "Xanthorhiza simplicissima": ["ga", "Yellow-Root"], "Yucca filamentosa": ["piedmont", "Adam’s Needle, Beargrass, Spanish Bayonet, Curly Leaf Yucca"], "Zenobia pulverulenta": ["ga", "Honeycup"], "Zizia aurea": ["piedmont", ""]}};
const ecoAmur={"bloom": "Spring", "botanical": "Lonicera maackii", "evergreen": false, "height": 15, "kind": "shrub", "name": "Amur honeysuckle", "soil": "Clay, High Organic Matter, Loam (Silt), Sand, Shallow Rocky", "source": "https://plants.ces.ncsu.edu/plants/lonicera-maackii/", "sunNeed": "Dappled light / Deep shade / Full sun / Part shade", "waterNeed": "Good Drainage / Moist / Occasionally Dry", "width": 15, "aliases": "Amore honeysuckle Amur bush honeysuckle", "tip": "Check for shoots at previously cut stems and seedlings under nearby trees.", "photo": "https://inaturalist-open-data.s3.amazonaws.com/photos/277949422/medium.jpg", "credit": "Andrew Conboy \u00b7 CC BY \u00b7 https://www.inaturalist.org/photos/277949422"};
// Ecology records travel only with the encrypted project and its backups.
const ecoLabels={piedmont:'Piedmont native',ga:'Georgia native',na:'North American native',introduced:'Introduced',invasive:'Invasive',watch:'Watchlist',unknown:'Needs review'};
const ecoColors={piedmont:'#12563c',ga:'#56852b',na:'#135a99',introduced:'#65656a',invasive:'#b5281e',watch:'#985500',unknown:'#464953'};
const ecoLinks={piedmont:'https://gnps.org/wp-content/uploads/2025/04/GNPS-Piedmont-Landscaping-Brochure-2025.pdf',ga:'https://fieldreport.caes.uga.edu/publications/B987/native-plants-for-georgia-part-i-trees-shrubs-and-woody-vines/',invasive:'https://gainvasivespeciescouncil.org/list/invasive-plants/',watch:'https://gainvasivespeciescouncil.org/list/invasive-plants/'};
const ecoPublic='https://raw.githubusercontent.com/skankest-ux/garden-atlas/plant-reference/';
const ecoIndex=new Map(),ecoNames=new Map();
let ecoFilter='all',ecoActive=false,ecoFetched=false,ecoMemo=new WeakMap();
function ecoNode(tag,text='',cls=''){
  const n=document.createElement(tag);n.textContent=text;if(cls)n.className=cls;return n;
}
function indexEcology(ref){
  ecoMemo=new WeakMap();
  ecoIndex.clear();ecoNames.clear();
  // NC State Plant Toolbox, Country or Region of Origin.
  for(const taxon of ['Prunus x yedoensis','Podocarpus macrophyllus','Hydrangea paniculata','Acer palmatum','Fatsia japonica','Cyrtomium falcatum','Quercus texana']){
    const key=plantKey(taxon);
    ecoIndex.set(key,{code:key==='quercus texana'?'na':'introduced',botanical:taxon,source:'https://plants.ces.ncsu.edu/plants/'+key.replaceAll(' ','-')+'/'});
  }
  for(const [taxon,[code,name]] of Object.entries(ref.species)){
    if(!Object.hasOwn(ecoLabels,code))continue;
    const key=plantKey(taxon),entry={code,name,botanical:taxon,source:ecoLinks[code]};
    ecoIndex.set(key,entry);
    if(name)ecoNames.set(plantKey(name),entry);
  }
}
function ecoProfile(p){return p?.profileId&&ecoData.profiles.find(x=>x.id===p.profileId);}
function ecoStatus(p){
  const profile=ecoProfile(p);
  const botanical=profile?.botanical||p.botanical||'';
  const cached=ecoMemo.get(p);
  if(cached&&cached.bot===botanical&&cached.name===p.name&&cached.profile===profile)return cached.result;
  const b=plantKey(botanical),species=b.split(' ').slice(0,2).join(' ');
  const item=ecoIndex.get(b)||(!b&&ecoNames.get(plantKey(p.name)))||(!/\s(x|hybrid)\s|×/i.test(botanical)&&ecoIndex.get(species));
  let result=item||{code:'unknown'};
  if(profile?.status&&profile.status!=='auto'&&item?.code!=='invasive')result={code:profile.status,source:profile.source,manual:true};
  ecoMemo.set(p,{bot:botanical,name:p.name,profile,result});
  return result;
}
const ecoNative=p=>['piedmont','ga'].includes(ecoStatus(p).code);
const ecoFlag=p=>['invasive','watch'].includes(ecoStatus(p).code);
const ecoLabel=p=>ecoLabels[ecoStatus(p).code];
function validEco(d){
  if(d===undefined)return true;
  const str=x=>typeof x==='string'&&x.length<=2000;
  const media=x=>!x||typeof x==='string'&&x.length<90000&&(/^(https:\/\/(inaturalist-open-data\.s3\.amazonaws\.com|static\.inaturalist\.org|cdn\.shopify\.com)\/[^\s]+|data:image\/jpeg;base64,[A-Za-z0-9+/=]+)$/.test(x));
  return !!d&&validJournal(d.journal)&&(!d.zone||typeof d.zone==='string'&&/^(?:[1-9]|1[0-3])[ab]$/.test(d.zone))&&Array.isArray(d.profiles)&&d.profiles.length<=3000&&new Set(d.profiles.map(p=>p?.id)).size===d.profiles.length&&d.profiles.every(p=>p&&str(p.id)&&p.id&&str(p.name)&&p.name.trim()&&str(p.botanical)&&plantKinds.includes(p.kind)&&['height','width'].every(k=>p[k]==null||Number.isFinite(p[k])&&p[k]>0&&p[k]<=250)&&
    (p.status==='auto'||Object.hasOwn(ecoLabels,p.status))&&media(p.photo)&&['source','tip','soil','credit','waterNeed','sunNeed','bloom','aliases','zones'].every(k=>p[k]===undefined||str(p[k])))&&
    Array.isArray(d.events)&&d.events.every(e=>e&&str(e.id)&&str(e.name)&&str(e.date)&&Number.isFinite(e.x)&&Number.isFinite(e.y)&&['removed','planted','check','regrowth'].includes(e.type)&&str(e.note||'')&&media(e.photo));
}
function photoBytes(){
  return [...ecoData.events,...ecoData.profiles].reduce((a,p)=>a+(p.photo?.startsWith('data:')?p.photo.length:0),0);
}
function ecoImage(x){
  const img=ecoNode('img');img.alt=x.name||'Plant photo';img.src=x.photo;img.referrerPolicy='no-referrer';img.onerror=()=>img.remove();return img;
}
function ecoLink(url,text){
  if(!/^https:\/\/[a-z0-9.-]+\//i.test(url||''))return planText('Source not linked');
  return plantSourceLink(url,text);
}
function photoControl(d){
  const wrap=ecoNode('div','','ecoPhoto'),thumb=ecoNode('div'),message=ecoNode('small');
  const input=ecoNode('input');input.type='file';input.accept='image/jpeg,image/png,image/webp,image/heic';input.hidden=true;
  const draw=()=>{thumb.replaceChildren(...(d.photo?[ecoImage(d)]:[]));remove.hidden=!d.photo;};
  async function use(file){
    if(!file)return;
    try{
      if(file.size>24000000)throw Error('Choose an image under 24 MB.');
      const bitmap=await createImageBitmap(file);
      const canvas=ecoNode('canvas'),scale=Math.min(1,640/Math.max(bitmap.width,bitmap.height));
      canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
      canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
      let data=canvas.toDataURL('image/jpeg',.78);
      for(let q=.65;q>.1&&data.length>64000;q-=.1)data=canvas.toDataURL('image/jpeg',q);
      if(data.length>88000||photoBytes()+data.length-(ecoProfile({profileId:d.id})?.photo?.length||0)>580000)throw Error('Photo storage limit reached. Remove a photo first.');
      d.photo=data;d.credit='Personal photo';message.textContent='Photo ready';draw();
    }catch(e){message.textContent=e.message||'Choose a JPEG or PNG.';}
  }
  const remove=planButton('Remove photo',()=>{d.photo=d.credit='';message.textContent='';draw()});
  input.onchange=()=>use(input.files[0]);
  const paste=async()=>{try{for(const item of await navigator.clipboard.read()){
    const type=item.types.find(t=>t.startsWith('image/'));if(type)return use(await item.getType(type));
  }}catch{}message.textContent='Use Paste in the editor or choose a photo.';};
  wrap.append(thumb,input,planButton('Add photo',()=>input.click()),planButton('Paste',paste),remove,message);
  wrap.onPhoto=use;draw();return wrap;
}
document.addEventListener('paste',e=>{
  const box=$('gardenBody').querySelector('.ecoPhoto'),file=e.clipboardData?.files[0];
  if(box&&file?.type.startsWith('image/')){e.preventDefault();box.onPhoto(file);}
});
function profilePlant(p){
  const v=catalogPlant([p.name,p.botanical,p.height||4,p.width||4,p.kind,p.evergreen,p.sunNeed,p.waterNeed]);
  v.profileId=p.id;v.note=p.tip||'';v.spacingFromLibrary=!!p.width;
  v.crownBase=Math.min(v.crownBase,v.height*.8);
  return v;
}
function attachProfile(target,p){
  const {name,botanical,kind,evergreen,sunNeed,waterNeed}=p;
  const oldKind=target.kind;
  applyPlantVariety(target,{name,botanical,care:plantCareFor({name,botanical})});
  Object.assign(target,{profileId:p.id,kind,evergreen,sunNeed,waterNeed});
  if(p.width&&!target.matureWidthManual)target.matureWidth=p.width;
  if(oldKind!==kind)target.crownBase=kind==='tree'?target.height*.36:0;
  delete target.nurseryUrl;delete target.custom;
}
function ecoEditSeed(p){
  const profile=ecoProfile(p);
  if(profile)return {...profile};
  const [sunNeed,waterNeed]=scheduleNeeds(p,matchedStock(p));
  return {name:p.name,botanical:p.botanical||'',kind:p.kind,evergreen:p.evergreen,width:p.matureWidth||p.width,height:p.height,sunNeed,waterNeed,status:'auto'};
}
function useProfile(p,target){
  if(!target){startPlant(profilePlant(p));return;}
  const matches=plants.filter(x=>x.name.trim().toLowerCase()===target.name.trim().toLowerCase()&&!!x.neighbor===!!target.neighbor);
  const sizeChoice=ecoNode('select');sizeChoice.id='applySize';sizeChoice.setAttribute('aria-label','Plant dimensions');
  const conflict=p.height&&p.width&&(target.kind!==p.kind||target.width>1.4*p.width||target.height>1.4*p.height);
  if(conflict)sizeChoice.append(new Option('Choose dimensions…',''));
  sizeChoice.append(new Option('Keep existing measurements','keep'));
  if(p.width&&p.height)sizeChoice.append(new Option('Use profile size · '+p.height+' × '+p.width+' ft','reset'));
  const warn=planText((conflict?'Check size · ':'')+'Selected plant is '+target.height+' × '+target.width+' ft. '+(p.width&&p.height?'Profile is '+p.height+' × '+p.width+' ft at maturity.':''));
  const apply=rows=>{
    if(!plants.includes(target)||!rows.length)return;
    if(!sizeChoice.value){sizeChoice.focus();warn.textContent='Choose which dimensions to use.';return;}
    for(const x of rows){
      if(sizeChoice.value==='reset'){
        x.height=p.height;x.width=p.width;x.matureWidth=p.width;
        x.crownBase=p.kind==='tree'?p.height*.36:0;x.estimated=true;
        for(const k of ['trunkDiameter','trunkDiameterCleared','treeClearance','treeClearanceManual','matureWidthManual','shrubClearanceManual'])delete x[k];
      }
      attachProfile(x,p);
    }
    speciesStyles.clear();closeGardenPanel();save();choose(target.id);clearTimeout(toastTimer);$('toast').textContent='';
  };
  planningSheet('Apply identification',planText(target.name+' → '+p.name,'planDest'),
    planText('In '+yardName()+'. Locations stay the same.'),warn,sizeChoice,
    planButton('Change this plant',()=>apply([target]),'primary'),
    ...(matches.length>1?[planButton('Change all '+matches.length+' matching plants',()=>{if(confirm('Update '+matches.length+' plants named '+target.name+' in '+yardName()+'?'))apply(matches)})]:[]),
    planButton('Cancel',closeGardenPanel));
}
function ecoInput(form,label,key,value,options,type='text'){
  const el=ecoNode('label',label,'field'),input=ecoNode(options?'select':type==='area'?'textarea':'input');
  input.name=key;input.id='eco-'+key;
  if(options)for(const [v,n] of Object.entries(options))input.append(new Option(n,v));
  else{if(type!=='area')input.type=type;input.maxLength=type==='area'?1200:240;input.autocomplete='off';}
  if(type==='number'){input.step='any';input.min='.01';input.max='250';}
  input.value=value??'';el.append(input);form.append(el);return input;
}
function editEcoProfile(seed={},target=null){
  const d={...seed},form=ecoNode('form','','ecoForm');form.autocomplete='off';
  const photo=photoControl(d);form.append(photo);
  const name=ecoInput(form,'Plant name','name',d.name);name.required=true;name.maxLength=100;
  const bot=ecoInput(form,'Botanical name','botanical',d.botanical);bot.maxLength=120;
  const preview=planText('');form.append(preview);
  const details=ecoNode('details');details.append(ecoNode('summary','More details & sources'));
  const fields={name,botanical:bot};
  const field=(label,k,opts,type,parent=form)=>fields[k]=ecoInput(parent,label,k,d[k],opts,type);
  field('Plant type','kind',Object.fromEntries(plantKinds.map(k=>[k,plantKindLabel(k)||k]))).value=d.kind||'shrub';
  field('Foliage','evergreen',{no:'Deciduous',yes:'Evergreen'}).value=d.evergreen?'yes':'no';
  const size=ecoNode('div','','ecoPair');form.append(size);
  field('Mature height (ft)','height',null,'number',size);field('Spread (ft)','width',null,'number',size);
  field('Sun','sunNeed').placeholder='Full sun / Part shade';
  field('Water','waterNeed').placeholder='Moderate';
  field('Ecology','status',{auto:'Use regional lists',...ecoLabels}).value=d.status||'auto';
  function read(){
    const p={...d};for(const [k,input] of Object.entries(fields))p[k]=input.value.trim();
    p.width=+p.width||null;p.height=+p.height||null;p.evergreen=p.evergreen==='yes';return p;
  }
  field('USDA zones','zones',null,'text',details).placeholder='e.g. 5a–9b';
  field('Soil','soil',null,'text',details);field('Bloom season','bloom',null,'text',details);
  field('Care tip / notes','tip',null,'area',details);field('Other names','aliases',null,'text',details);
  field('Source link','source',null,'url',details);
  form.append(details);
  if(d.credit)form.append(planText(d.credit));
  if(d.source)form.append(ecoLink(d.source,'View source ↗'));
  const update=()=>{const known=ecoIndex.get(plantKey(bot.value).split(' ').slice(0,2).join(' '));preview.textContent=known?'Regional list · '+ecoLabels[known.code]:'No exact regional match · verify identity';};
  bot.oninput=update;update();
  const submit=planButton(d.id?'Save profile':'Save to library',null,'primary');submit.type='submit';
  const zone=planText(d.id?'Shared profile · updates linked plants in Home and plans.':'Save once and reuse in Home or any plan. Missing sizes use a 4 ft preview.');
  form.append(zone,submit);
  form.onsubmit=e=>{
    e.preventDefault();const p=read();
    if(!p.name){name.focus();return;}
    const dup=ecoData.profiles.find(x=>x.id!==p.id&&plantKey(x.name)===plantKey(p.name)&&plantKey(x.botanical)===plantKey(p.botanical));
    if(dup){zone.textContent='Already saved.';form.append(planButton('Open saved profile',()=>editEcoProfile(dup,target)));return;}
    const exists=!!p.id;p.id=p.id||newId();
    const profiles=ecoData.profiles.filter(x=>x.id!==p.id).concat(p);
    if(!validEco({...ecoData,profiles})){zone.textContent='Check the profile fields and photo.';return;}
    ecoData.profiles=profiles;
    if(exists){
      const updatePlant=t=>{if(t?.profileId===p.id)attachProfile(t,p);};
      for(const list of [plants,homeYard?.plants,...layouts.flatMap(x=>[x.base.plants,x.work.plants]),...drafts.map(x=>x.plants)])list?.forEach(updatePlant);
      for(const l of layouts)for(const step of l.history?.steps||[])for(const row of step.rows)if(row.plant){updatePlant(row.old);updatePlant(row.next);}
      for(const row of ecoData.journal||[])if(row.plant){updatePlant(row.old);updatePlant(row.next);}
    }
    speciesStyles.clear();save();updatePlantPanels();updateGardenCard();draw();
    if(exists&&target?.profileId===p.id){closeGardenPanel();toast('Profile updated');return;}
    if(target)useProfile(p,target);
    else planningSheet('Saved to library',planText(p.name+' · '+ecoLabel(profilePlant(p))),planButton('Try a spot',()=>useProfile(p),'primary'),planButton('Done',closeGardenPanel));
  };
  planningSheet(d.id?'Edit profile':'New plant profile',form);
}

function findProfiles(raw){
  const q=plantKey(raw).replace(/\bamore\b/g,'amur'),words=q.split(' ').filter(Boolean);
  return [...ecoData.profiles,...(ecoData.profiles.some(p=>p.botanical===ecoAmur.botanical)?[]:[ecoAmur])].filter(p=>words.every(w=>plantKey([p.name,p.botanical,p.aliases].join(' ')).includes(w))).sort((a,b)=>Number(!!b.id)-Number(!!a.id));
}
function profileListRow(p,target){
  const row=planLine(p.name,(p.botanical||'Custom profile')+' · '+ecoLabel(profilePlant(p)),()=>p.id?useProfile(p,target):editEcoProfile(p,target));
  row.classList.add('ecoResult');
  if(p.photo)row.prepend(ecoImage(p));
  return row;
}
function lookupLibrary(raw='',target=null){
  const query=ecoNode('input');query.type='search';query.autocomplete='off';query.placeholder='Plant name or ServeScape link';query.value=raw;query.maxLength=450;query.setAttribute('aria-label','Plant name or product link');query.dataset.lpignore='true';query.dataset['1pIgnore']='';
  const hits=ecoNode('div','','ecoHits'),extra=ecoNode('div','','ecoHits');
  let generation=0;
  const online=planButton('Search online',async()=>{
    const term=query.value.trim(),id=++generation;
    if(!term){query.focus();return;}
    extra.replaceChildren(planText('Looking up public plant information…'));
    try{
      if(/^https?:/i.test(term)){
        const p=await nurseryImport(term);
        if(id===generation&&$('gardenBody').contains(query))editEcoProfile(p,target);return;
      }
      const q=term.replace(/amore honeysuckle/i,'Amur honeysuckle');
      const data=await publicJSON('https://api.inaturalist.org/v1/taxa?taxon_id=47126&per_page=8&q='+encodeURIComponent(q));
      if(id!==generation)return;
      const entries=data.results.filter(t=>t.is_active!==false&&['species','subspecies','variety','hybrid'].includes(t.rank));
      extra.replaceChildren(planText(entries.length?'iNaturalist · check the species before saving':'No match. Try the botanical name or create a profile.'));
      for(const t of entries){
        const pic=t.default_photo;
        const d={name:t.preferred_common_name||t.name,botanical:t.name,source:'https://www.inaturalist.org/taxa/'+t.id};
        if(pic&&['cc0','cc-by','cc-by-sa'].includes(pic.license_code)&&/^https:\/\/(inaturalist-open-data\.s3\.amazonaws\.com|static\.inaturalist\.org)\//.test(pic.medium_url)){
          d.photo=pic.medium_url;d.credit=pic.attribution+' · https://www.inaturalist.org/photos/'+pic.id;
        }
        const button=profileListRow(d,target);
        button.onclick=()=>enrichProfile(d,target);extra.append(button);
      }
    }catch(e){if(id===generation)extra.replaceChildren(planText('Lookup unavailable. Try again or enter the details below. '+(e.message==='link'?'Only ServeScape product links are supported.':'')));}
  },'primary');
  const create=planButton('Create profile',()=>editEcoProfile({name:/^https?:/i.test(query.value)?'':query.value.trim()},target));
  function show(){
    generation++;extra.replaceChildren();
    const text=query.value.trim(),matches=findProfiles(text);
    hits.replaceChildren();
    for(const p of matches.slice(0,50)){
      const row=ecoNode('div','','planRow');
      row.append(profileListRow(p,target));
      if(p.id)row.append(planButton('Edit',()=>editEcoProfile(p,target)));
      hits.append(row);
    }
    online.textContent=/^https?:/i.test(text)?'Import ServeScape link':'Search online';
    if(text.length>2&&!/^https?:/i.test(text)){
      const q=plantKey(text);
      for(const entry of [...ecoIndex.values()].filter(x=>x.name&&plantKey(x.name+' '+x.botanical).includes(q)&&!matches.some(m=>m.botanical===x.botanical)).slice(0,6)){
        hits.append(planLine(entry.name,entry.botanical+' · '+ecoLabels[entry.code],()=>enrichProfile({name:entry.name,botanical:entry.botanical,source:entry.source},target)));
      }
    }
  }
  query.oninput=show;query.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();online.click();}};
  show();
  planningSheet('Plant library',query,online,extra,create,hits,planText('Online search sends only your query to iNaturalist or the product handle to ServeScape. Your yard and photos stay private.'));
  if(/^https?:/i.test(raw))online.click();
}
async function publicJSON(url){
  const r=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(11000)});
  if(!r.ok)throw Error('Lookup unavailable');return r.json();
}
async function nurseryImport(raw){
  const url=new URL(raw),handle=url.pathname.match(/\/products\/([\w-]+)\/?$/i)?.[1];
  if(!handle||! /^(www\.)?servescape\.com$/.test(url.hostname))throw Error('link');
  const source='https://servescape.com/products/'+handle;
  const product=await publicJSON(source+'.js'),tags=product.tags||[];
  const [first,last]=product.title.split(/\s*~\s*/);
  const size=k=>{const m=tags.join(' ').match(new RegExp('(?:^| )(?:[0-9.]+-)?([0-9.]+)ft-'+k));return m?Number(m[1]):null;};
  const pick=keys=>tags.filter(t=>keys.includes(t)).map(t=>t.replaceAll('-',' ')).join(' / ');
  const p={name:last||first,botanical:last?first:'',source,height:size('height'),width:size('spread'),
    kind:plantKinds.find(k=>tags.includes(k))||'shrub',evergreen:tags.includes('evergreen'),
    sunNeed:pick(['part-sun','full-sun','part-shade','full-shade','deep-shade']),waterNeed:pick(['moderate-water','low-water','high-water']),bloom:pick(['spring-bloom','summer-bloom','fall-bloom','winter-bloom'])};
  const photo=product.featured_image?.replace(/^\/\//,'https://');
  if(/^https:\/\/cdn\.shopify\.com\//.test(photo)){p.photo=photo;p.credit='ServeScape · product photo';}return p;
}
async function enrichProfile(d,target){
  const known=catalog.find(r=>plantKey(r[1])===plantKey(d.botanical));
  const local=known?ecoEditSeed(catalogPlant(known)):d.botanical==='Lonicera maackii'?ecoAmur:null;
  if(local){editEcoProfile({...local,...d,source:local.source||d.source},target);return;}
  const slug=plantKey(d.botanical).replaceAll(' ','-');
  if(!/^[a-z]{2,32}-[a-z]{2,35}$/.test(slug)){editEcoProfile(d,target);return;}
  const status=planText('Checking saved references…');
  const proceed=planButton('Enter details now',()=>editEcoProfile(d,target));
  const check=async()=>{
    const data=await publicJSON(ecoPublic+slug+'.json?v='+Math.floor(Date.now()/30000));
    if(plantKey(data.botanical)!==plantKey(d.botanical))throw Error('Different taxon');
    if($('gardenBody').contains(status)&&gardenDialog.open)editEcoProfile({...d,...data,name:d.name},target);
  };
  const request=planButton('Request public lookup',async()=>{
    request.disabled=true;
    try{
      await pagesGarden.lookup(slug);
      status.textContent='Checking NC State on GitHub. You can leave and search again later.';
      for(let i=0;i<12;i++){
        await new Promise(r=>setTimeout(r,5500));
        if(!$('gardenBody').contains(status))return;
        try{await check();return;}catch{}
      }
      status.textContent='No matching reference yet. Try later or enter details now.';
    }catch{status.textContent='Shared editing access is needed to request new GitHub lookups. You can still save details yourself.';}
    request.disabled=false;
  },'primary');
  request.hidden=true;
  planningSheet(d.name,planText(d.botanical),status,request,proceed);
  try{await check();}catch{
    status.textContent='Search NC State for growing details. Only the botanical name will be public on GitHub. Requires shared editing.';
    request.hidden=!pagesGarden?.lookup;
  }
}

function ecoPlants(){return plants.filter(p=>!p.neighbor&&p.status==='existing');}
function ecoMatches(p){
  return ecoFilter==='all'||ecoFilter==='native'&&ecoNative(p)||ecoFilter==='alerts'&&ecoFlag(p)||ecoFilter===ecoStatus(p).code||ecoFilter==='planned'&&p.replacementFor;
}
function ecoSites(){return ecoData.events.filter(e=>e.type==='removed');}
function badge(p){
  const info=ecoStatus(p),text=ecoLabels[info.code];
  const b=ecoNode('span',text+(info.manual?' · manual':''),'ecoBadge');
  b.style.color=ecoColors[info.code];return b;
}
function ecologyMode(on,filter='all'){
  closeGardenPanel();
  if(on){setGardenTask('edit');chooseGardenView('plants');}
  ecoActive=on;ecoFilter=filter;
  updateGardenCard();draw();
  if(on&&!ecoFetched&&pagesGarden){
    ecoFetched=true;
    publicJSON(ecoPublic+'georgia.json').then(r=>{
      if(!r?.species||Object.keys(r.species).length<180||r.date<ecoSeed.date||r.species['Lonicera maackii']?.[0]!=='invasive')return;
      ecoSeed=r;indexEcology(r);updateGardenCard();draw();
    }).catch(()=>{});
  }
}
function ecoToolbar(){
  const visible=ecoActive&&mode==='edit'&&!pending&&!movingPlant&&tool==='select'&&!spacingView();
  $('ecoBar').hidden=!visible||!!selected||!!plantHighlight||!$('gardenOptions').hidden;
  $('gardenEco').setAttribute('aria-pressed',String(visible));
  if(mode==='edit')$('gardenHome').setAttribute('aria-pressed',String(!visible));
  $('gardenUI').classList.toggle('ecoMap',visible);
  if($('ecoBar').hidden)return;
  const labels={all:'All',native:'Native',alerts:'Invasive + watch',unknown:'Review',sites:'Removed',planned:'Replacements'};
  const count=ecoFilter==='sites'?ecoSites().length:ecoPlants().filter(ecoMatches).length;
  $('ecoFilter').textContent=(labels[ecoFilter]||ecoLabels[ecoFilter])+' · '+count+' ▾';
  $('ecoProgress').textContent=workingPlan?'Plan ecology':'Progress';
}
function paintEcology(){
  if(ecoPreview||!gardenView||!ecoActive||mode!=='edit'||pending||movingPlant||tool!=='select'||spacingView())return;
  const k=frame.k;
  ctx.save();
  if(ecoFilter!=='sites')for(const p of ecoPlants().sort((a,b)=>Number(a.id===selected)-Number(b.id===selected))){
    if(!ecoMatches(p))continue;
    const code=ecoStatus(p).code,r=(p.id===selected?10:ecoFilter==='all'?3.9:7)/k;
    ctx.save();ctx.globalAlpha=selected&&p.id!==selected ? .35:code==='unknown'&&ecoFilter==='all' ? .7:1;ctx.translate(p.x,p.y);ctx.rotate(-frame.angle);
    ctx.lineWidth=1.6/k;ctx.strokeStyle='#fffef7';ctx.fillStyle=ecoColors[code];
    ctx.beginPath();
    if(ecoFlag(p)){ctx.moveTo(0,-r*1.4);ctx.lineTo(r*1.2,r);ctx.lineTo(-r*1.2,r);ctx.closePath();}
    else if(['introduced','na'].includes(code))ctx.rect(-r,-r,2*r,2*r);
    else ctx.arc(0,0,r,0,Math.PI*2);
    ctx.fill();ctx.stroke();
    if(code==='unknown'||ecoFlag(p)){ctx.fillStyle='white';ctx.font='bold '+r*1.6+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(code==='unknown'?'?':'!',0,.05*r);}
    if(p.id===selected){circle(0,0,r+4/k);ctx.strokeStyle='#142f28';ctx.stroke();}
    ctx.restore();
  }
  if(ecoFilter==='sites')for(const site of ecoSites()){
    circle(site.x,site.y,10/k);ctx.fillStyle='#fff8eb';ctx.fill();ctx.strokeStyle='#90442f';ctx.lineWidth=2/k;ctx.stroke();
    ctx.beginPath();ctx.moveTo(site.x-4/k,site.y);ctx.lineTo(site.x+4/k,site.y);ctx.stroke();
  }
  ctx.restore();
}
function ecoHit(point){
  const sites=ecoFilter==='sites';
  const hit=(sites?ecoSites():ecoPlants().filter(ecoMatches)).map(p=>({p,d:Math.hypot(p.x-point[0],p.y-point[1])})).sort((a,b)=>a.d-b.d)[0];
  if(!hit||hit.d>20/frame.k){choose(null);return;}
  if(sites)siteLog(hit.p);else choose(hit.p.id);
}
function focusEco(p){
  closeGardenPanel();
  if(!ecoActive)ecologyMode(true);
  const [x,y]=screenPoint(p.x,p.y);panX+=frame.width*.5-x;panY+=frame.height*.36-y;
  if(p.type==='removed'){ecoFilter='sites';updateGardenCard();draw();siteLog(p);}
  else{if(!ecoMatches(p))ecoFilter='all';choose(p.id);}
}
function ecoFilters(){
  const items=ecoPlants(),nodes=[];
  for(const [key,label] of Object.entries({all:'All mapped plants',native:'Native in Georgia',alerts:'Invasive + watchlist',...ecoLabels,planned:'Planned replacements',sites:'Removal locations'})){
    if(key==='planned'&&!workingPlan)continue;
    const count=key==='sites'?ecoSites().length:items.filter(p=>key==='all'||key==='native'&&ecoNative(p)||key==='alerts'&&ecoFlag(p)||key==='planned'&&p.replacementFor||key===ecoStatus(p).code).length;
    const b=planButton(label+' · '+count,()=>ecologyMode(true,key),key===ecoFilter?'primary':'');b.dataset.filter=key;
    if(ecoColors[key])b.style.borderLeft='8px solid '+ecoColors[key];nodes.push(b);
  }
  planningSheet('Map filters',planText('Circles show local natives. Triangles flag concerns. Squares show other origins. ? means unverified.'),...nodes);
}
function reviewEcology(filter='unknown'){
  const list=ecoPlants().filter(p=>filter==='unknown'?ecoStatus(p).code==='unknown':filter==='alerts'?ecoFlag(p):ecoMatches(p));
  const groups=new Map();
  for(const p of list){const k=p.name+' '+p.botanical;const group=groups.get(k)||[];group.push(p);groups.set(k,group);}
  planningSheet(filter==='unknown'?'Review plants':'Map results',
    planText(list.length+' plants · '+groups.size+' names. Select a name to locate or correct it.'),
    ...Array.from(groups.values(),items=>planLine(items[0].name,(items[0].botanical||'Unidentified')+' · '+items.length+' mapped',()=>{
      planningSheet(items[0].name,planButton('Review identification',()=>{focusEco(items[0]);showVarietyPicker(items[0])},'primary'),planButton('Set profile & status',()=>editEcoProfile(ecoEditSeed(items[0]),items[0])),
        ...items.map((p,i)=>planLine('Locate '+(i+1),p.location||ecoLabel(p),()=>focusEco(p))));
    })),planButton('Back to map',closeGardenPanel));
}
function canopyEstimate(items){
  const trees=items.filter(p=>p.kind==='tree'&&p.width>0).sort((a,b)=>b.height-a.height);
  let n=0,total=0;
  for(let y=rect.y;y<rect.y+rect.h;y+=3)for(let x=rect.x;x<rect.x+rect.w;x+=3){
    if(!inside(x,y,gardenLot))continue;
    const t=trees.find(p=>(x-p.x)**2+(y-p.y)**2<=(p.width/2)**2);
    if(t){total++;if(ecoNative(t))n++;}
  }
  return total?Math.round(n/total*100)+'%':'—';
}
function ecoDashboard(){
  const list=ecoPlants(),native=list.filter(ecoNative).length,unknown=list.filter(p=>ecoStatus(p).code==='unknown').length;
  const events=ecoData.events,year=today().slice(0,4),inYear=events.filter(e=>e.date.startsWith(year));
  const nodes=[planText(workingPlan?'Preview · '+yardName():'Home · Georgia Piedmont','planDest'),
    planLine((list.length?Math.round(100*native/list.length):0)+'% Georgia native',native+' of '+list.length+' mapped plants · '+canopyEstimate(list)+' of tree canopy',()=>ecologyMode(true,'native')),
    planLine(list.filter(ecoFlag).length+' invasive or on watch','Explore native replacements',()=>reviewEcology('alerts')),
    planLine('Review plants · '+unknown,'Missing or uncertain regional classification',()=>reviewEcology()),
    planButton('Plant library',()=>lookupLibrary()),
    planLine('Restoration history',year+' · '+inYear.filter(e=>e.type==='removed'&&e.invasive).length+' invasives removed · '+inYear.filter(e=>e.type==='planted'&&e.native).length+' native replacements',historyEco),
    planText('Excludes neighbors. Tree canopy is a 3 ft grid estimate using the tallest mapped crown at each point. Unknowns count in the totals. History starts with recorded work.'),
    planText('Species-level guidance · '+ecoSeed.date+'. Unlisted plants need review. Cultivars can differ from the species.'),
    ecoLink(ecoLinks.invasive,'Georgia Invasive Species Council ↗'),ecoLink(ecoLinks.piedmont,'Georgia Native Plant Society ↗'),ecoLink(ecoLinks.ga,'UGA Extension ↗')];
  planningSheet('Ecology',...nodes);
}
function eventEco(p,type){
  const d={id:newId(),plantId:p.id,name:p.name,x:p.x,y:p.y,date:today(),type,native:ecoNative(p),invasive:ecoStatus(p).code==='invasive',replaces:p.replacementFor||''};
  ecoData.events.push(d);return d;
}
function historyEco(){
  const names={removed:'Removed',planted:'Replacement planted',regrowth:'Regrowth',check:'Checked'};
  const events=ecoData.events.slice().reverse().sort((a,b)=>b.date.localeCompare(a.date));
  planningSheet('Restoration history',planButton('Map removal sites',()=>ecologyMode(true,'sites')),
    ...(!events.length?[planText('Completed removals and replacements will appear here.')]:[]),
    ...events.map(e=>planLine(names[e.type]+' · '+e.name,e.date+(e.note?' · '+e.note:''),()=>{
      const site=ecoSites().find(a=>a.id===e.id||a.id===e.siteId||a.plantId===e.replaces);
      if(site)focusEco(site);else planningSheet(e.name,planText(e.date+' · '+names[e.type]),planButton('Back',historyEco));
    })));
}
function siteLog(site){
  const records=ecoData.events.filter(e=>e.siteId===site.id||e.replaces===site.plantId);
  const log=type=>{
    const f=ecoNode('form','','ecoForm'),d={};
    const date=ecoInput(f,'Date','logDate',today(),null,'date');date.required=true;date.max=today();
    const note=ecoInput(f,'Notes','logNotes','',null,'area');f.append(photoControl(d));
    const saveLog=planButton('Save record',null,'primary');saveLog.type='submit';f.append(saveLog);
    f.onsubmit=e=>{e.preventDefault();if(!ecoData.events.includes(site))return;
      ecoData.events.push({...d,date:date.value,note:note.value,id:newId(),siteId:site.id,name:site.name,type,x:site.x,y:site.y});
      save();siteLog(site);};
    planningSheet(type==='check'?'Site check':'Log regrowth',f);
  };
  planningSheet(site.name,planText('Removed '+site.date+' · Home'),planButton('Log regrowth',()=>log('regrowth'),'primary'),planButton('No regrowth',()=>log('check')),
    ...records.reverse().flatMap(e=>[planText(e.date+' · '+(e.type==='check'?'No regrowth':e.type==='planted'?'Planted '+e.name:'Regrowth')+' '+(e.note||'')),...(e.photo?[ecoImage(e)]:[])]),planButton('View history',historyEco));
}

function nativeSuggestions(plant,hours){
  const band=category(hours),seen=new Set(),options=[];
  const w=waterIndex(plant.x,plant.y),wet=w>=0&&waterBands[w+2]!==255&&(waterBands[w]/255>.75||waterBands[w+1]/255>.5);
  const pool=[...ecoData.profiles.filter(p=>p.width&&p.height).map(profilePlant),...catalog.map(catalogPlant)];
  for(const p of pool){
    const key=plantKey(p.botanical);
    if(!ecoNative(p)||!key||seen.has(key)||key===plantKey(plant.botanical)||p.kind==='mass'||p.width<=0)continue;
    const care=plantCareFor(p),ref=care?.profile.regional;
    const [sun,water]=scheduleNeeds(p);
    const prefs=sunPreferences(sun);
    if(!prefs.length||band<Math.min(...prefs)||band>Math.max(...prefs))continue;
    seen.add(key);
    const limit=spacingLimit([plant.x,plant.y],spacingFor(p,care),plant);
    const tight=limit&&limit.margin<0,similar=p.kind===plant.kind;
    const moisture=/wet|moist|flood/i.test(water),clay=ref?.texture?.includes('Clay');
    const wildlife=ref?.visitors?.filter(t=>/birds|butterflies|bees|pollinator/i.test(t)).slice(0,2).join(', ');
    const overlap=Math.abs(Math.log(p.width/Math.max(plant.width,1)));
    const score=(similar?5:0)+(ecoStatus(p).code==='piedmont'?2:0)+(wildlife?1:0)+(clay?1:0)-(tight?3:0)-overlap+(wet?(moisture?2:-3):0);
    const reasons=[labels[band]+' fit',clay?'Tolerates clay':'',wildlife,tight?'Check spacing by '+limit.tree.name:''].filter(Boolean);
    options.push({score,p,reasons});
  }
  const ranked=options.sort((a,b)=>b.score-a.score);
  const rows=ranked.slice(0,6).map(({p,reasons})=>{
    const b=planLine(p.name,ecoLabel(p)+' · '+p.height+' × '+p.width+' ft · '+reasons.join(' · '),()=>planRestoration(plant,p));
    const ref=galleryRef(plantCareFor(p));
    if(ecoProfile(p)?.photo)b.prepend(ecoImage(ecoProfile(p)));else if(ref)b.prepend(fieldImage(ref,true));
    b.classList.add('ecoResult');return b;
  });
  planningSheet('Native replacements',planText(hours.toFixed(1)+' h · '+labels[band]+' after removal','planDest'),
    planText('Estimated summer light at ground level without '+plant.name+'. Ranked by plant type, regional origin, spread, spacing and available site information.'+(wet?' Check drainage at this low or high-runoff spot.':'')),
    ...rows,...(!rows.length?[planText('No confirmed local light match. Review the site or plan removal first.')]:[]),
    planButton('Plan removal only',()=>planRestoration(plant)));
}
function planRestoration(p,replacement){
  const nodes=[planText('Remove '+p.name+(replacement?' and add '+replacement.name+' at the same point.':'.')+' Home stays unchanged until you confirm completed work.')];
  function addTo(d){
    if(!d){
      const base=structuredClone(homeYard||currentYard());
      let i=1;while(layouts.some(l=>l.name==='Restoration '+i))i++;
      d={id:newId(),name:'Restoration '+i,base,work:structuredClone(base)};
      layouts.push(d);save();
    }
    enterLayout(d);
    const idx=plants.findIndex(t=>t.id===p.id);
    if(idx<0){toast('This plant is no longer in the plan.');return;}
    const [old]=plants.splice(idx,1);
    if(replacement)plants.push({...replacement,id:newId(),status:'existing',neighbor:false,x:old.x,y:old.y,replacementFor:old.id});
    save();enterLayout(d);planLayers.add('remove');if(replacement)planLayers.add('add');
    updatePlanUI();draw();toast('Saved in '+d.name+' · review in Changes');
  }
  if(replacement)nodes.push(planButton('Preview on map',()=>{
    clearTimeout(toastTimer);$('toast').textContent='';closeGardenPanel();const [x,y]=screenPoint(p.x,p.y);panX+=frame.width/2-x;panY+=frame.height*.37-y;
    ecoPreview={...replacement,x:p.x,y:p.y};draw();
    $('ecoPreview').hidden=false;$('ecoPreview').textContent='Preview only · '+replacement.name+' · Back to choices';
    $('ecoPreview').onclick=()=>{ecoPreview=null;$('ecoPreview').hidden=true;draw();planRestoration(p,replacement);};
  }));
  if(workingPlan)nodes.push(planButton('Add to '+workingPlan.name,()=>addTo(workingPlan),'primary'));
  else{
    nodes.push(planButton('Create restoration plan',()=>addTo(null),'primary'));
    for(const d of layouts)if(d.work.plants.some(x=>x.id===p.id&&x.name===p.name))nodes.push(planButton('Add to '+d.name,()=>addTo(d)));
  }
  nodes.push(planButton('Cancel',closeGardenPanel));
  planningSheet(replacement?'Plan replacement':'Plan removal',...nodes);
}
function plantEcology(p){
  const status=ecoStatus(p);
  const nodes=[badge(p),planText(p.botanical||'Confirm the botanical name to check regional lists.')];
  if(status.source)nodes.push(ecoLink(status.source,'View classification source ↗'));
  if(status.code==='invasive')nodes.push(planText('Listed in Georgia. Avoid new planting and check removal sites for regrowth.'));
  if(plantKey(p.botanical)==='lonicera maackii')nodes.push(ecoLink('https://www.treesatlanta.org/how-to-remove-amur-honeysuckle/','Trees Atlanta · management guide ↗'));
  if(canInspectPlantLight(p))nodes.push(planButton('Explore native replacements',()=>analyzePlantSun(p,true),'primary'));
  nodes.push(planButton('Plan removal',()=>planRestoration(p)),planButton('Edit plant profile',()=>editEcoProfile(ecoEditSeed(p),p)),planButton('Change identification',()=>showVarietyPicker(p)));
  planningSheet(p.name,...nodes);
}
function ecoSetup(){
  $('gardenEco').onclick=()=>ecologyMode(!ecoActive);
  $('ecoFilter').onclick=ecoFilters;
  $('ecoProgress').onclick=ecoDashboard;
  $('ecoResults').onclick=()=>ecoFilter==='sites'?historyEco():reviewEcology('results');
  $('ecoLibrary').onclick=()=>lookupLibrary();
  $('ecoMenu').onclick=()=>ecologyMode(true);
  $('lookupPlant').onclick=()=>lookupLibrary($('search').value);
  $('ecoClose').onclick=()=>ecologyMode(false);
}

indexEcology(ecoSeed);

function today(){
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const fields=Object.fromEntries(parts.map(p=>[p.type,p.value]));
  return [fields.year,fields.month,fields.day].join('-');
}
const clockFormat=new Intl.DateTimeFormat('en-US',{timeZone:'UTC',hour:'numeric',minute:'2-digit'});
const timeLabel=m=>clockFormat.format(new Date(Date.UTC(2025,0,1,0,Math.round(m))));
const clamp=(m,a,b)=>Math.max(a,Math.min(b,m));
const cloneSeed=()=>identifyMappedPlants(structuredClone(initial),initial);
const plantLimit=3000;
function roomForPlant(list){
  if(list.length<plantLimit)return true;
  alert('This plan has reached the 3,000 plant limit. Remove a plant before adding another.');
  return false;
}
const validPlants=(list,limit)=>Array.isArray(list)&&list.length<=limit&&
  new Set(list.map(p=>p?.id)).size===list.length&&list.every(p=>
    p&&typeof p.id==='string'&&typeof p.name==='string'&&['tree','shrub','mass','grass','fern','perennial'].includes(p.kind)&&
    ['existing','proposed'].includes(p.status)&&['x','y','height','width','matureWidth','crownBase','density','clearance'].every(k=>Number.isFinite(p[k]))&&
    (p.trunkDiameter==null||Number.isFinite(p.trunkDiameter)&&p.trunkDiameter>=0&&p.trunkDiameter<=250)&&p.height>=0&&p.height<=250&&p.width>0&&p.width<=250&&p.matureWidth>0&&p.matureWidth<=250&&(p.treeClearance==null||(Number.isFinite(p.treeClearance)&&p.treeClearance>=0&&p.treeClearance<=150))&&p.crownBase>=0&&p.crownBase<=p.height&&p.density>=0&&p.density<=1&&(p.leafOffDensity==null||(Number.isFinite(p.leafOffDensity)&&p.leafOffDensity>=0&&p.leafOffDensity<=1))&&p.clearance>=0&&p.clearance<=150);
function validObservation(o){
  return !!o&&Array.isArray(o.point)&&o.point.length===2&&o.point.every(Number.isFinite)&&
    typeof o.note==='string'&&typeof o.date==='string';
}
function validHeights(heights){
  return !!heights&&typeof heights==='object'&&!Array.isArray(heights)&&
    Object.values(heights).every(v=>Number.isFinite(v)&&v>=0&&v<=250);
}
function validProject(value,limit=plantLimit){
  if(value?.version!==2||!validPlants(value.plants,limit)||!validSiteChanges(value.siteChanges))return false;
  // Check nested records before any Home, plan or device state is replaced.
  if(value.observations!==undefined&&(!Array.isArray(value.observations)||!value.observations.every(validObservation)))return false;
  if(value.structureHeights!==undefined&&!validHeights(value.structureHeights))return false;
  const maples=value.mapleRecords===undefined?[]:value.mapleRecords;
  if(!Array.isArray(maples)||maples.length>limit||!maples.every(r=>
    r&&typeof r.key==='string'&&r.key.startsWith('maple-')&&typeof r.name==='string'&&typeof r.botanical==='string'&&
    ['pot','ground'].includes(r.method)&&[r.pot,r.location,r.note].every(v=>typeof v==='string')&&
    Number.isInteger(r.qty)&&r.qty>0&&r.kind==='tree'))return false;
  const mapleKeys=new Set(maples.map(r=>r.key));
  if(mapleKeys.size!==maples.length)return false;
  if(value.inventoryEdits!==undefined&&(!value.inventoryEdits||Array.isArray(value.inventoryEdits)||typeof value.inventoryEdits!=='object'||
    !Object.entries(value.inventoryEdits).every(([key,fields])=>(inventoryByKey.has(key)||mapleKeys.has(key))&&fields&&typeof fields==='object'&&!Array.isArray(fields)&&
      Object.entries(fields).every(([field,v])=>stockScheduleFields.includes(field)&&
        (!['method','pot','note'].includes(field)||mapleKeys.has(key)&&(field==='method'?['pot','ground'].includes(v):typeof v==='string'))&&
        (field==='evergreen'?typeof v==='boolean':field==='kind'?plantKinds.includes(v):typeof v==='string'||Number.isFinite(v))))))return false;
  if(!validEco(value.ecology)||!validLayouts(value.layouts,limit))return false;
  if(value.drafts===undefined)return true;
  if(!Array.isArray(value.drafts))return false;
  const draftIds=new Set(),names=new Set(),plantIds=new Set(value.plants.map(p=>p.id));
  for(const draft of value.drafts){
    if(!draft||typeof draft.id!=='string'||!draft.id||typeof draft.name!=='string'||!draft.name.trim()||
       draft.name.length>70||draftIds.has(draft.id)||names.has(draft.name.toLowerCase())||!validPlants(draft.plants,limit))return false;
    draftIds.add(draft.id);
    names.add(draft.name.toLowerCase());
    for(const p of draft.plants){
      if(p.status!=='proposed'||plantIds.has(p.id))return false;
      plantIds.add(p.id);
    }
  }
  return true;
}
const reportDate=today();
let rootPoint=null,rootCacheKey='';
const omittedRoots=new Set(),stockSizes=new Map();
const rootTexture=document.createElement('canvas');
const rootView=()=>$('rootMap').checked&&(mode==='edit'||mode==='plan');
const inGuide=()=>gardenView&&mode==='edit'&&$('setbacks').checked;
const layerOn=id=>$(id).getAttribute('aria-pressed')==='true';
const guideOverlays=['guideSun','guideWater','guideRoots'];
function setGuideOverlay(id){
  for(const key of guideOverlays)$(key).setAttribute('aria-pressed',String(key===id));
  draw();
}
const spacingView=()=>$('setbacks').checked||rootView();
let plants=cloneSeed(), observations=[], tool='select', measurement=[], hover=null, date=reportDate, minute=720, mode='edit', view='shadows', selected=null, spot=null, pending=null;
let touchMeasure=null,measurementTouchUI=false;
let drafts=[],activeDraftId=null,draftVisible=false;
let layouts=[],workingPlan=null,homeYard=null,layoutRows=[];
const planLayers=new Set();
let historyPin=null,undoingHome=false;
let previousSave='',gardenUndo=[],trialPoint=null,trialDrag=null,trialScore=null,trialFrame=0,pieceDraft=null;
let cache=null, request=0, timer=null, toastTimer=null, move=null, keyPan=false;
let zoom=1, panX=0, panY=0, frame={}, showContext=false, rotation=0,autoFit=false;
let gardenSync=null,hasLocalSave=false,gardenSyncConnecting=false,deviceNotice=false;
const rotationStorage='garden-atlas-rotation';
const mobileQuery=matchMedia('(max-width: 720px), (pointer: coarse) and (max-width: 1024px)');
try{
  const preference=localStorage.getItem(rotationStorage);
  autoFit=preference==='fit'||(preference===null&&mobileQuery.matches);
  rotation=autoFit?fitAngle(innerHeight>innerWidth):clamp(Number(preference)||0,-180,180);
}catch{}
let deviceSnapshot=null;
try {
  if(!pagesGarden)deviceSnapshot=localStorage.getItem(storage);
  const saved=pagesGarden?pagesGarden.project:JSON.parse(deviceSnapshot);
  if(saved!=null){
    if(!validProject(saved,Infinity))throw Error('Invalid garden');
    if(!validProject(saved))alert('This garden exceeds 3,000 plants. Export a backup now. Reduce each plan to 3,000 plants to resume saving.');
    hasLocalSave=true;plants=upgradePlants(saved);observations=readObservations(saved);inventoryEdits=saved.inventoryEdits??{};mapleRecords=saved.mapleRecords??[];restoreSite(saved);loadDrafts(saved);}
}catch{
  const message='Could not read the saved garden. Your device copy has been preserved. Reload to retry.';
  if(!pagesGarden)alert(message);
  throw Object.assign(Error(message),{gardenRecovery:true});
}
const photo=new Image();
photo.onload=()=>{if($('aerial').checked)drawGesture();};
photo.onerror=()=>{if($('aerial').checked)toast('Aerial image could not load');};
if(!pagesGarden)photo.src='aerial.jpg';
const contextPhoto=new Image();
contextPhoto.onload=()=>{if($('aerial').checked)drawGesture();};
if(!pagesGarden)contextPhoto.src='context-aerial.jpg';
const surveyPhoto=new Image();
surveyPhoto.onload=()=>{if($('survey').checked)drawGesture();};
if(!pagesGarden)surveyPhoto.src='survey.jpg';
// Decoding the private reference photos is only needed for their own layers.
const loadingReferences=new WeakSet();
function ensureReference(target,path){
  if(!pagesGarden||target.src||loadingReferences.has(target))return;
  loadingReferences.add(target);
  void loadPrivatePhoto(target,path).finally(()=>loadingReferences.delete(target));
}
async function loadPrivatePhoto(target,path){
  try{
    const response=await gardenFetch(path);
    if(!response.ok)return;
    target.src=URL.createObjectURL(await response.blob());
  }catch{}
}
const rect={
  x:Math.floor(Math.min(...gardenLot.map(p=>p[0])))-2,y:Math.floor(Math.min(...gardenLot.map(p=>p[1])))-2,
  r:Math.ceil(Math.max(...gardenLot.map(p=>p[0])))+2,b:Math.ceil(Math.max(...gardenLot.map(p=>p[1])))+2
};
rect.w=rect.r-rect.x;
rect.h=rect.b-rect.y;
const contextPoints=[...gardenLot,...buildings.filter(b=>b.offsite).flatMap(b=>b.points)];
const contextRect={
  x:Math.min(...contextPoints.map(p=>p[0])),
  y:Math.min(...contextPoints.map(p=>p[1])),
  w:Math.max(...contextPoints.map(p=>p[0]))-Math.min(...contextPoints.map(p=>p[0])),
  h:Math.max(...contextPoints.map(p=>p[1]))-Math.min(...contextPoints.map(p=>p[1]))
};
const cell=1.25;
const gridW=Math.ceil(rect.w/cell),gridH=Math.ceil(rect.h/cell),total=gridW*gridH;
const heat=document.createElement('canvas');
heat.width=gridW;heat.height=gridH;
const color=heat.getContext('2d');
const onLot=Array.from({length:total},(_,i)=>inside(rect.x+(i%gridW+.5)*cell,rect.y+(Math.floor(i/gridW)+.5)*cell,gardenLot));
const dateControlsEnabled=()=>view==='shadows'||view==='day';
const activeMode=()=>view==='summer'?'summer':view==='season'?$('season').value:view==='year'?'year':'day';
const shown=p=>p.status==='proposed'&&$('mature').checked?{...p,width:p.matureWidth}:p;
const castsShade=p=>p.kind==='tree'||p.height>=2.5;
const model=()=>[
  ...plants.filter(p=>(p.status==='existing'||$('proposed').checked)&&castsShade(p)).map(shown),
  ...($('simulateDraft').checked?visibleDraftPlants().filter(castsShade).map(p=>({...shown(p),name:p.name+' (draft)'})):[]),
  ...native.woodlandContext
];
const shadowLayer=document.createElement('canvas');
const shadowContext=shadowLayer.getContext('2d');
let shadowBuffers;
const shadowInk = {
  canopy: [93, 93, 119],
  structure: [79, 82, 105],
  filtered: [130, 118, 145]
};
const styleForSurface={
  roof:['#f4eddf','#6f7161'],concrete:['#e9d9b9','#9a886e'],gravel:['#b6b8ad','#8a9182'],
  deck:['#c8a882','#937453'],edge:[null,'#87947a'],ground:['#dbe4bc','#98a783']
};
const inspector=$('mapInspector');
const mapPanel=document.querySelector('.map-panel');
const masthead=document.querySelector('.masthead');
const zoomControls=document.querySelector('.zoom');
const projectActions=document.querySelector('.top-actions');
const sheetTitles={site:'Site geometry',drafts:'Draft layouts',spot:'Site inspector',sun:'Sun settings',plants:'Plants',plant:'Plant details',layers:'Map layers'};
const sheetButtons={openSite:'site',openDrafts:'drafts',openSpot:'spot',openSun:'sun',openPlants:'plants',openPlantDetails:'plant',openLayers:'layers'};
let sheetTrigger=null;
let movingPlant=null;

const panelNodes={
  workspace:masthead,study:$('studyPanel'),tools:$('mapTools'),zoom:zoomControls,
  time:$('timeline'),reference:$('mapReference')
};
const defaultPanels={
  workspace:true,study:true,tools:true,zoom:true,time:true,inspector:true,reference:true
};
const layoutKey='garden-atlas-panel-layout-v1';
let panelSettings={...defaultPanels};
let panelPositions={};
const gardenView=true;
let mapOnly=false;
let activePanelDrag=null;
try{
  const saved=JSON.parse(localStorage.getItem(layoutKey));
  for(const key of Object.keys(defaultPanels)){
    if(typeof saved?.visible?.[key]==='boolean')panelSettings[key]=saved.visible[key];
  }
  for(const handle of document.querySelectorAll('[data-move-panel]')){
    const id=handle.dataset.movePanel;
    const position=saved?.positions?.[id];
    if(position&&Number.isFinite(position.x)&&Number.isFinite(position.y))panelPositions[id]=position;
  }
}catch{}

function savePanelLayout(){
  try{localStorage.setItem(layoutKey,JSON.stringify({visible:panelSettings,positions:panelPositions}));}catch{}
}
function showPanelMenu(open){
  $('panelMenu').hidden=!open;
  $('panelsButton').setAttribute('aria-expanded',String(open));
}
function syncPanelVisibility(){
  const mobile=mobileQuery.matches;
  const scheduleOpen=!$('schedulePanel').hidden;
  masthead.classList.toggle('panel-hidden',!scheduleOpen&&(mapOnly||!panelSettings.workspace));
  for(const [key,node] of Object.entries(panelNodes)){
    if(key!=='workspace')node.classList.toggle('panel-hidden',mapOnly||!panelSettings[key]);
  }
  const inspectorVisible=!(mapOnly||!panelSettings.inspector);
  inspector.classList.toggle('panel-hidden',!mobile&&!inspectorVisible);
  $('mapTabs').classList.toggle('panel-hidden',!inspectorVisible);
  for(const option of document.querySelectorAll('[data-panel]'))option.checked=panelSettings[option.dataset.panel];
  $('inspectorOption').textContent=mobile?'Settings tabs':'Inspector';
  $('panelsButton').hidden=mapOnly;
  $('clearView').textContent=mapOnly?'Show controls':'Map only';
  $('clearView').setAttribute('aria-pressed',String(mapOnly));
  $('mapOnlyOption').hidden=mapOnly;
  document.body.classList.toggle('map-only',mapOnly);
  if(!inspectorVisible&&inspector.dataset.sheet)setSheet(null);
}
function setMapOnly(value){
  mapOnly=value;
  showPanelMenu(false);
  syncPanelVisibility();
  if(!value)restorePanelPositions();
  if(mobileQuery.matches&&!value)$('panelsButton').focus();
  else $('clearView').focus();
}
$('panelsButton').onclick=()=>showPanelMenu($('panelMenu').hidden);
$('clearView').onclick=()=>setMapOnly(!mapOnly);
$('mapOnlyOption').onclick=()=>setMapOnly(true);
$('panelOptions').onchange=e=>{
  const key=e.target.dataset.panel;
  if(!(key in defaultPanels))return;
  panelSettings[key]=e.target.checked;
  syncPanelVisibility();restorePanelPositions();savePanelLayout();
};
for(const button of document.querySelectorAll('[data-hide-panel]')){
  button.onclick=()=>{
    panelSettings[button.dataset.hidePanel]=false;
    syncPanelVisibility();savePanelLayout();
    $('panelsButton').focus();
  };
}
$('collapseSections').onclick=()=>{
  const visible=[...inspector.querySelectorAll('details:not([hidden])')];
  const collapse=visible.some(section=>section.open);
  for(const section of visible)section.open=!collapse;
};
$('resetPanels').onclick=()=>{
  panelSettings={...defaultPanels};panelPositions={};
  for(const handle of document.querySelectorAll('[data-move-panel]')){
    const panel=$(handle.dataset.movePanel);
    panel.classList.remove('panel-moved','panel-front');
  }
  syncPanelVisibility();savePanelLayout();showPanelMenu(false);
  $('panelsButton').focus();
};
document.addEventListener('pointerdown',e=>{
  if(!$('panelMenu').hidden&&!$('panelLauncher').contains(e.target))showPanelMenu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('panelMenu').hidden){
    showPanelMenu(false);
    $('panelsButton').focus();
  }
});
function bringPanelForward(panel){
  document.querySelector('.panel-front')?.classList.remove('panel-front');
  panel.classList.add('panel-front');
}
function positionPanel(panel,left,top){
  const bounds=panel.getBoundingClientRect();
  const horizontal=Math.max(0,window.innerWidth-bounds.width);
  const vertical=Math.max(0,window.innerHeight-bounds.height);
  const x=clamp(left,Math.min(8,horizontal/2),Math.max(horizontal/2,horizontal-8));
  const y=clamp(top,Math.min(8,vertical/2),Math.max(vertical/2,vertical-8));
  panel.style.setProperty('--panel-left',x+'px');
  panel.style.setProperty('--panel-top',y+'px');
  panel.classList.add('panel-moved');
  return {x:horizontal?x/horizontal:0,y:vertical?y/vertical:0};
}
function restorePanelPositions(){
  for(const handle of document.querySelectorAll('[data-move-panel]')){
    const panel=$(handle.dataset.movePanel);
    const position=panelPositions[panel.id];
    if(mobileQuery.matches||!position){
      panel.classList.remove('panel-moved');
      continue;
    }
    if(!panel.getClientRects().length)continue;
    const bounds=panel.getBoundingClientRect();
    positionPanel(panel,position.x*(window.innerWidth-bounds.width),position.y*(window.innerHeight-bounds.height));
  }
}
const movablePanelResize=new ResizeObserver(entries=>{
  if(mobileQuery.matches)return;
  for(const {target:panel} of entries){
    if(!panel.classList.contains('panel-moved')||!panel.getClientRects().length)continue;
    const bounds=panel.getBoundingClientRect();
    if(bounds.right>window.innerWidth||bounds.bottom>window.innerHeight){
      panelPositions[panel.id]=positionPanel(panel,bounds.left,bounds.top);
      savePanelLayout();
    }
  }
});
for(const handle of document.querySelectorAll('[data-move-panel]')){
  const panel=$(handle.dataset.movePanel);
  movablePanelResize.observe(panel);
  handle.onpointerdown=e=>{
    if(e.button!==0||e.pointerType==='touch')return;
    const bounds=panel.getBoundingClientRect();
    bringPanelForward(panel);
    activePanelDrag={id:e.pointerId,x:e.clientX-bounds.left,y:e.clientY-bounds.top};
    document.body.classList.add('panel-dragging');
    handle.setPointerCapture(e.pointerId);
  };
  handle.onpointermove=e=>{
    if(activePanelDrag?.id!==e.pointerId)return;
    panelPositions[panel.id]=positionPanel(panel,e.clientX-activePanelDrag.x,e.clientY-activePanelDrag.y);
  };
  handle.onlostpointercapture=()=>{
    activePanelDrag=null;
    document.body.classList.remove('panel-dragging');
    savePanelLayout();
  };
  handle.onkeydown=e=>{
    const delta={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[e.key];
    if(!delta)return;
    e.preventDefault();
    e.stopPropagation();
    bringPanelForward(panel);
    const bounds=panel.getBoundingClientRect();
    panelPositions[panel.id]=positionPanel(panel,bounds.left+delta[0],bounds.top+delta[1]);
    savePanelLayout();
  };
  handle.ondblclick=()=>{
    delete panelPositions[panel.id];panel.classList.remove('panel-moved');savePanelLayout();
  };
}
function updateInspectorSummary(){
  const open=[...inspector.querySelectorAll('details:not([hidden])')].some(section=>section.open);
  $('collapseSections').textContent=open?'Collapse all':'Expand all';
  $('collapseSections').setAttribute('aria-label',open?'Collapse all inspector sections':'Expand all inspector sections');
}
inspector.addEventListener('toggle',updateInspectorSummary,true);
window.addEventListener('resize',restorePanelPositions);


function setSheet(sheet,trigger){
  if(sheet && !mobileQuery.matches)return;
  const active=Boolean(sheet);
  if(active){
    sheetTrigger=trigger;
    inspector.dataset.sheet=sheet;
    inspector.setAttribute('role','dialog');
    inspector.setAttribute('aria-modal','true');
    inspector.setAttribute('aria-labelledby','inspectorTitle');
    $('inspectorTitle').textContent=sheetTitles[sheet];
    const sections={site:'siteEditor',drafts:'draftPanel',spot:'spotPanel',sun:'sunPanel',plant:'editor',plants:'palette',layers:'layersPanel'};
    if(sheet==='plants')$('myPlants').open=false;
    $(sections[sheet]).open=true;
    inspector.querySelector('.dock-scroll').scrollTop=0;
  }else{
    delete inspector.dataset.sheet;
    inspector.removeAttribute('role');
    inspector.removeAttribute('aria-modal');
    inspector.removeAttribute('aria-labelledby');
    $('inspectorTitle').textContent='Inspector';
  }
  $('inspectorBackdrop').hidden=!active;
  masthead.inert=mapPanel.inert=$('panelLauncher').inert=active;
  for(const [id,name] of Object.entries(sheetButtons))$(id).setAttribute('aria-expanded',String(name===sheet));
  if(active)$('closeInspector').focus({preventScroll:true});
  else if(sheetTrigger){
    if(sheetTrigger.getClientRects().length)sheetTrigger.focus({preventScroll:true});
    sheetTrigger=null;
  }
}
for(const [id,sheet] of Object.entries(sheetButtons))$(id).onclick=e=>setSheet(sheet,e.currentTarget);
$('closeInspector').onclick=$('inspectorBackdrop').onclick=()=>setSheet(null);
for(const [id,other] of [['palette','myPlants'],['myPlants','palette']]){
  $(id).querySelector('summary').addEventListener('click',()=>{
    if(inspector.dataset.sheet==='plants'&&!$(id).open)$(other).open=false;
  });
}
inspector.addEventListener('keydown',e=>{
  if(!inspector.dataset.sheet)return;
  if(e.key==='Escape'){
    e.preventDefault();
    e.stopPropagation();
    setSheet(null);
  }
  if(e.key!=='Tab')return;
  const items=[...inspector.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], summary')]
    .filter(item=>item.getClientRects().length && !item.closest('[hidden]'));
  const first=items[0],last=items.at(-1);
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
});
function syncMobileLayout(){
  document.body.classList.toggle('mobile-layout',mobileQuery.matches);
  if(mobileQuery.matches){
    $('panelMenu').append(projectActions);
    if(tool==='pan')setTool('select');
  }else{
    masthead.append(projectActions);
    setSheet(null);
    if(movingPlant){movingPlant=null;updateClearanceControls();}
  }
  updateMapActions();
  syncPanelVisibility();
  restorePanelPositions();
  draw();
}
mobileQuery.addEventListener('change',syncMobileLayout);
function updateSheetViewport(){
  const viewport=window.visualViewport;
  if(!viewport)return;
  const root=document.documentElement.style;
  root.setProperty('--view-height',viewport.height+'px');
  root.setProperty('--view-y',viewport.offsetTop+'px');
  root.setProperty('--view-bottom',Math.max(0,window.innerHeight-viewport.height-viewport.offsetTop)+'px');
  const focus=document.activeElement;
  if(focus?.closest('dialog[open]')&&focus.matches('input,textarea,select')){
    requestAnimationFrame(()=>focus.scrollIntoView({block:'nearest',inline:'nearest'}));
  }
  inspector.style.setProperty('--visible-height',viewport.height+'px');
  inspector.style.setProperty('--sheet-bottom',Math.max(0,window.innerHeight-viewport.height-viewport.offsetTop)+'px');
}
window.visualViewport?.addEventListener('resize',updateSheetViewport);
window.visualViewport?.addEventListener('scroll',updateSheetViewport);
$('mobilePeriod').onclick=e=>setSheet('sun',e.currentTarget);
$('timelineToggle').onclick=e=>{
  const button=e.currentTarget;
  button.setAttribute('aria-expanded',String(button.getAttribute('aria-expanded')!=='true'));
};
const compactDate=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
function updateTimelineSummary(){
  const hasDate=view==='shadows'||view==='day';
  $('timelineToggle').hidden=!hasDate;
  $('mobilePeriod').hidden=hasDate;
  if(!hasDate){
    const season=$('season').selectedOptions[0].textContent;
    $('mobilePeriod').textContent=(view==='year'?'Annual':season)+' · '+$('part').selectedOptions[0].textContent;
  }
  $('timelineSummary').textContent=view==='shadows'
    ?timeLabel(minute)+' · '+compactDate.format(new Date(date))
    :'Study date · '+compactDate.format(new Date(date));
}
function updateMapActions(spotLabel){
  if(gardenView)updateGardenCard();
  const editing=mode==='edit'||mode==='plan';
  $('openSite').hidden=mode!=='site';
  $('openDrafts').hidden=mode!=='plan';
  $('openPlants').disabled=mode==='plan'&&!activeDraft();
  for(const id of ['openPlants','openPlantDetails'])$(id).hidden=!editing;
  $('openSpot').hidden=mode!=='study';
  const plant=editing?editablePlants().find(p=>p.id===selected):null;
  $('movePlant').hidden=!plant;
  const instruction=movingPlant?'Tap a new location for '+(editablePlants().find(p=>p.id===movingPlant)?.name||'this plant'):pending?'Tap the plan to place '+pending.name:'';
  $('mapInstructionText').textContent=instruction;
  $('mapInstruction').hidden=!instruction;
  const button=$('mapSelection');
  const selectionText=editing?(plant?.name||''):mode==='site'?(siteItems.find(f=>f.id===siteSelected)?.name??''):(spot?spotLabel||button.dataset.spotLabel||'Spot details':'');
  if(spotLabel)button.dataset.spotLabel=spotLabel;
  if(!spot)delete button.dataset.spotLabel;
  if(button.textContent!==selectionText)button.textContent=selectionText;
  button.hidden=Boolean(instruction)||!button.textContent;
  if(!button.hidden)button.setAttribute('aria-label',button.textContent+' · Open details');
}
const selectionButton=$('mapSelection');
function openSelection(){
  if(!inspector.dataset.sheet)setSheet(mode==='site'?'site':mode!=='study'?'plant':'spot',selectionButton);
}
selectionButton.onclick=openSelection;
// A tap immediately after a map drag can lose its synthesized click.
let selectionTap=null;
selectionButton.onpointerdown=e=>{
  if(e.pointerType==='touch')selectionTap={id:e.pointerId,x:e.clientX,y:e.clientY};
};
selectionButton.onpointercancel=()=>{selectionTap=null;};
selectionButton.onpointerup=e=>{
  const start=selectionTap;
  selectionTap=null;
  if(start?.id===e.pointerId&&Math.hypot(e.clientX-start.x,e.clientY-start.y)<8)openSelection();
};
function cancelMapAction(){
  stopTrial();
  pending=null;
  movingPlant=null;
  $('placement').textContent='';
  updateClearanceControls();
  updateMapActions();
}
$('cancelMapAction').onclick=cancelMapAction;
$('movePlant').onclick=()=>{
  if(!selected)return;
  cancelMapAction();
  setTool('select');
  movingPlant=selected;
  const target=movingForSpacing();startTrial(target?[target.x,target.y]:null);
  updateClearanceControls();draw();
  if(gardenView)closeGardenPanel();
  setSheet(null);
  updateMapActions();
};
function toast(message){
  $('toast').textContent=message;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>$('toast').textContent='',3200);
}
function readObservations(data){
  return (data.observations??[]).filter(validObservation);
}
function upgradePlants(project){
  const existing=upgradeSitePlants(project);
  return identifyMappedPlants(project.siteRevision>=10?existing:includeFrontage(existing),initial);
}
function upgradeSitePlants(project){
  const retained=project.plants.filter(p=>!native.removedTrees.includes(p.id));
  if(project.siteRevision>=9)return retained;
  const front=retained.find(p=>p.id==='SK3');
  if(front&&front.height===38.3&&front.name==='Tree 4'){
    const current=initial.find(p=>p.id==='SK3');
    front.height=current.height;front.name=current.name;
    if(front.note?.startsWith('SketchUp Trees symbol: tree symbol. Canopy width')&&front.note.endsWith('near this tree.'))front.note=current.note;
  }
  if(project.siteRevision===8)return retained;
  const existingWoodland=new Set(retained.map(p=>p.id));
  const woodland=structuredClone(initial.filter(p=>native.woodsTrees.includes(p.id)&&!existingWoodland.has(p.id)));
  retained.push(...woodland);
  if(project.siteRevision===7)return retained;
  const withGarden=retained.map(plant=>{
    const original=native.shortCrownDefaults[plant.id];
    return original!==undefined&&plant.crownBase===original&&plant.height>=8?{...plant,crownBase:8}:plant;
  });
  if(!withGarden.some(plant=>plant.id===native.youngOak)){
    withGarden.push(structuredClone(initial.find(plant=>plant.id===native.youngOak)));
  }
  if(project.siteRevision===6)return withGarden;
  const corrected=withGarden.map(plant=>{
    const change=native.southCorrections[plant.id];
    if(!change)return plant;
    const next={...plant};
    for(const [key,value] of Object.entries(change.after)){
      if(plant[key]===change.before[key])next[key]=value;
    }
    return next;
  });
  const laurel=initial.find(plant=>plant.id===native.blueLaurel);
  if(!corrected.some(plant=>plant.id===laurel.id))corrected.push(structuredClone(laurel));
  if(project.siteRevision===5)return corrected;
  const resized=corrected.map(plant=>{
    const change=native.canopyRevision[plant.id];
    if(!change)return plant;
    const next={...plant};
    for(const [key,value] of Object.entries(change.after)){
      if(plant[key]===change.before[key])next[key]=value;
    }
    return next;
  });
  if(project.siteRevision===4)return resized;
  const updated=project.siteRevision===3?resized:resized.filter(p=>!native.removedStaging.includes(p.id)).map(plant=>{
    const correction=native.plantCorrections[plant.id];
    if(!correction||project.siteRevision===2)return plant;
    const next={...plant};
    for(const [key,value] of Object.entries(correction.after)){
      if(plant[key]===correction.before[key])next[key]=value;
    }
    return next;
  });
  const existing=new Set(updated.map(p=>p.id));
  const additions=project.siteRevision===3?native.redOaks:[...native.newNorthTrees,...native.redOaks];
  return [...updated,...structuredClone(initial.filter(p=>additions.includes(p.id)&&!existing.has(p.id)))];
}
function restoreSite(data){
  siteChanges=data.siteChanges??{};
  structureHeights=data.structureHeights??{};
  siteSelected=null;siteDrawing=null;siteEditing=false;siteVertex=null;
  siteHistory.length=siteFuture.length=0;
  rebuildSite();
}
function rebuildSite(){
  siteItems=siteLayers(siteChanges).map(displayFurniture);
  buildings=siteItems.filter(f=>f.kind==='roof').map(f=>{
    const custom=structureHeights[f.id]??structureHeights[f.name];
    const measured=!Object.hasOwn(siteChanges,f.id)&&Number.isFinite(custom)&&custom>=1&&custom<=80;
    return {...f,points:f.paths[0],height:measured?custom:f.height,label:f.label??!hasSiteGeometry(f.id),
      source:measured?'User measurement':f.source};
  });
  roofs=buildings.filter(b=>!b.offsite);
  roads=siteItems.filter(f=>f.kind==='road');
  fences=siteItems.filter(f=>f.kind==='fence');
  shadowFences=fenceSegments(fences.flatMap(f=>f.paths.map(centerline=>({...f,centerline}))));
  covers=siteItems.filter(f=>groundKinds.has(f.kind)).map(planShape);
  orderedAreas=siteItems.filter(f=>f.kind==='trail'||!groundKinds.has(f.kind)&&!lineKinds.has(f.kind)&&!['roof','furniture'].includes(f.kind)).map(planShape)
    .sort((a,b)=>{
      if((a.kind==='ground')!==(b.kind==='ground'))return a.kind==='ground'?-1:1;
      if((a.kind==='edge')!==(b.kind==='edge'))return a.kind==='edge'?1:-1;
      return (b.area??0)-(a.area??0);
    });
}
function newId(){
  return globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
}
function activeDraft(){
  return drafts.find(draft=>draft.id===activeDraftId);
}
function visibleDraftPlants(){
  return !workingPlan&&draftVisible?activeDraft()?.plants??[]:[];
}
function editablePlants(){
  return mode==='plan'?visibleDraftPlants():plants;
}
function loadDrafts(data){
  ecoData=data.ecology??{profiles:[],events:[]};ecoMemo=new WeakMap();
  layouts=data.layouts??[];
  drafts=(data.drafts??[]).map(d=>data.siteRevision>=10?d:{...d,plants:includeFrontage(d.plants)});
  activeDraftId=drafts.some(draft=>draft.id===data.activeDraftId)?data.activeDraftId:null;
  draftVisible=Boolean(activeDraftId&&data.draftVisible!==false);
}
function renderDraftPanel(){
  const draft=activeDraft();
  for(const id of ['draftList','draftViewList']){
    const list=$(id);
    list.replaceChildren(new Option('No draft selected',''),...drafts.map(d=>new Option(d.name,d.id)));
    list.value=activeDraftId??'';
    list.disabled=!drafts.length;
  }
  $('renameDraft').disabled=$('copyDraft').disabled=$('deleteDraft').disabled=!draft;
  $('draftOverlay').hidden=mode!=='plan'&&!drafts.length;
  $('showDraft').checked=draftVisible;
  $('showDraft').disabled=!draft;
  $('simulateDraftField').hidden=!draft;
  $('simulateDraft').disabled=!draftVisible;
  $('draftStatus').textContent=draft
    ?draft.plants.length+' '+(draft.plants.length===1?'draft plant':'draft plants')+' · '+(draftVisible?'Visible on the map':'Hidden on the map')
    :'Create a draft to start placing plants.';
}
function applyDraftSelection(id,visible=Boolean(id)){
  activeDraftId=id;
  draftVisible=visible;
  if(mode==='plan')selected=null;
  cancelMapAction();
  closeDraftForm();
  save();
  renderEditor();
}
function closeDraftForm(){
  $('draftForm').hidden=true;
  $('draftActions').hidden=false;
  $('draftError').textContent='';
}
function editDraftName(draft){
  $('draftForm').dataset.rename=draft?.id??'';
  $('draftActions').hidden=true;
  $('draftForm').hidden=false;
  $('draftError').textContent='';
  const input=$('draftName');
  input.value=draft?.name??'';
  $('saveDraftName').textContent=draft?'Save name':'Create draft';
  input.focus();
  input.select();
}
$('newDraft').onclick=()=>editDraftName();
$('renameDraft').onclick=()=>editDraftName(activeDraft());
$('cancelDraftName').onclick=closeDraftForm;
$('draftForm').onsubmit=e=>{
  e.preventDefault();
  const name=$('draftName').value.trim();
  const rename=$('draftForm').dataset.rename;
  if(!name||drafts.some(d=>d.id!==rename&&d.name.toLowerCase()===name.toLowerCase())){
    $('draftError').textContent=name?'A draft already uses that name.':'Enter a name for this draft.';
    return;
  }
  if(rename){
    const draft=drafts.find(d=>d.id===rename);
    if(!draft)return;
    draft.name=name;
    closeDraftForm();save();
    return;
  }
  const draft={id:newId(),name,plants:[]};
  drafts.push(draft);
  applyDraftSelection(draft.id);
};
$('copyDraft').onclick=()=>{
  const draft=activeDraft();
  if(!draft)return;
  const base=draft.name.slice(0,55);
  let name=base+' copy',number=2;
  while(drafts.some(d=>d.name.toLowerCase()===name.toLowerCase()))name=base+' copy '+number++;
  const copy={id:newId(),name,plants:structuredClone(draft.plants)};
  for(const plant of copy.plants)plant.id=newId();
  drafts.push(copy);
  applyDraftSelection(copy.id);
};
$('deleteDraft').onclick=()=>{
  const draft=activeDraft();
  if(!draft||!confirm('Delete the draft “'+draft.name+'” and its '+draft.plants.length+' draft plants?'))return;
  drafts=drafts.filter(d=>d.id!==draft.id);
  for(let i=removedPlants.length-1;i>=0;i--)if(removedPlants[i].draftId===draft.id)removedPlants.splice(i,1);
  applyDraftSelection(null);
};
$('draftList').onchange=$('draftViewList').onchange=e=>applyDraftSelection(e.target.value||null);
$('showDraft').onchange=e=>applyDraftSelection(activeDraftId,e.target.checked);
$('simulateDraft').onchange=()=>{refreshHeat();renderSpot();draw();};
function project(){
  rememberWorkspace();
  return {version:2,siteRevision:10,...(homeYard||currentYard()),layouts,drafts,activeDraftId,draftVisible,observations,inventoryEdits,mapleRecords,ecology:ecoData};
}
function save(sync=true){
  const valid=validProject(project());
  if(sync&&valid)captureEdit();
  refreshPlanRows();
  // Edits, imports and shared updates all come through here.
  mapBackings.clear();shadowLabels=null;
  plantResultsCache=null;
  libraryResultsKey=null;
  spacingListKind=null;
  scheduleSnapshot=null;
  hasLocalSave=true;
  let persist=valid;
  if(!valid){
    $('gardenSyncStatus').textContent=$('saved').textContent='Not saved · check the 3,000 plant limit and garden data';
    alert('Not saved. Check the 3,000 plant limit and export a backup.');
  }else if(!pagesGarden){
    try{
      if(localStorage.getItem(storage)!==deviceSnapshot){
        persist=false;
        alert('Another tab saved changes. Export any edits here before reloading.');
      }else{
        const json=JSON.stringify(project());
        localStorage.setItem(storage,json);
        deviceSnapshot=json;
      }
    }catch{persist=false;alert('Browser storage unavailable. Export a backup to keep these edits.');}
    $('saved').textContent=persist?'Saved on this browser':'Not saved';
  }
  traceOptions();
  renderDraftPanel();refreshHeat();renderList();updatePlantPanels();updateMapActions();draw();
  if(sync&&persist){
    if(gardenSync)gardenSync.save(project());
    else if(!pagesGarden)markSharedEditOffline();
  }
}
function setPressed(group,key,value) {
  document.querySelectorAll(group).forEach(button=>button.setAttribute('aria-pressed',button.dataset[key]===value));
}
// Keep hit testing in CSS pixels. Drop only the extra retina pixels while
// moving, then return to native resolution on the settled frame.
function renderPixelRatio(){
  return mobileQuery.matches&&(previewTimer||timer)?1:window.devicePixelRatio||1;
}
let observedMapSize;
function layout(){
  // Floating controls don't resize the garden. Use the observed content box
  // instead of forcing a full layout after every card or timeline update.
  const {width,height}=(gardenView&&observedMapSize)||map.getBoundingClientRect();
  const dpr=renderPixelRatio();
  const w=Math.round(width*dpr),h=Math.round(height*dpr);
  if(map.width!==w||map.height!==h){map.width=w;map.height=h;}
  const extent=showContext?contextRect:rect;
  const mobile=mobileQuery.matches,portrait=height>width;
  if(gardenView&&frame.width&&portrait!==(frame.height>frame.width)&&zoom===1){
    if(autoFit){rotation=fitAngle(portrait);updateRotationControls();}
    if(!panX&&!panY)requestAnimationFrame(keepSelectionVisible);
  }
  const angle=rotation*Math.PI/180,cos=Math.cos(angle),sin=Math.sin(angle);
  const fitPoints=rotation?[...(showContext?contextPoints:gardenLot)]:[[extent.x,extent.y],[extent.x+extent.w,extent.y+extent.h]];
  if(gardenView&&!showContext){
    const streetWidth=native.roads[0].width;
    for(const [x,y] of gardenLot.filter(([x])=>x>rect.r-5))fitPoints.push([x+streetWidth,y]);
  }
  const fitX=fitPoints.map(([x,y])=>cos*x-sin*y);
  const fitY=fitPoints.map(([x,y])=>sin*x+cos*y);
  const minX=Math.min(...fitX),maxX=Math.max(...fitX),minY=Math.min(...fitY),maxY=Math.max(...fitY);
  function fit(centerX,centerY,fitWidth,fitHeight,padX,padY){
    const k=Math.min(fitWidth/(maxX-minX+padX),fitHeight/(maxY-minY+padY))*zoom;
    frame={dpr,width,height,k,centerX,centerY,cos,sin,angle,
      x:centerX+panX-k*(minX+maxX)/2,y:centerY+panY-k*(minY+maxY)/2};
    const corners=[[0,0],[width,0],[0,height],[width,height]].map(([sx,sy])=>mapPoint(sx,sy));
    frame.bounds=[Math.min(...corners.map(p=>p[0])),Math.min(...corners.map(p=>p[1])),
      Math.max(...corners.map(p=>p[0])),Math.max(...corners.map(p=>p[1]))];
  }
  // Keep a stable map camera as panels open, move, and collapse.
  if(gardenView){
    // Reserve the same viewport when moving between analytical views.
    // A zoomed bed stays under the same finger as the overlays change.
    const top=portrait?Math.min(115,height*.2):height<530?12:35;
    const bottom=portrait?Math.min(122,height*.19):height<530?64:90;
    const left=0;
    const availableWidth=width-left;
    const availableHeight=height-top-bottom;
    const centerX=left+availableWidth/2,centerY=top+availableHeight/2;
    fit(centerX,centerY,availableWidth,Math.max(150,availableHeight),18,12);
    return;
  }
  const reservedWidth=mobile?(portrait?12:95):clamp(width*.23,270,354);
  const reservedHeight=mobile?(portrait?115:105):139;
  const fitWidth=Math.max(width*.56,width-reservedWidth);
  const fitHeight=Math.max(height*.53,height-reservedHeight);
  const centerX=mobile?width/2-(portrait?0:24):width/2-reservedWidth/2+14;
  const centerY=height/2+(mobile&&portrait?20:0);
  fit(centerX,centerY,fitWidth,fitHeight,20,30);
}
function screenPoint(x,y){
  const {k,cos,sin}=frame;
  return [frame.x+k*(x*cos-y*sin),frame.y+k*(x*sin+y*cos)];
}
function mapPoint(sx,sy){
  const {k,cos,sin}=frame,x=(sx-frame.x)/k,y=(sy-frame.y)/k;
  return [cos*x+sin*y,-sin*x+cos*y];
}
function world(e){
  const br=map.getBoundingClientRect();
  return mapPoint(e.clientX-br.left,e.clientY-br.top);
}
function fill(points,paint,stroke){
  path(ctx,points);if(paint){ctx.fillStyle=paint;ctx.fill();}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=.8;ctx.stroke();}
}
function circle(x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);}
function surface(face,outlined=false,linesOnly=false){
  if(face.trailLines){
    for(const line of face.trailLines)trailSurface(line,pathFinish(face),trailWidth(face),outlined,linesOnly);
    return;
  }
  const [color,edge]=styleForSurface[face.kind]??[groundPaint[face.kind].base,groundPaint[face.kind].edge];
  ctx.beginPath();
  for(const ring of face.paths){
    ctx.moveTo(...ring[0]);
    for(let i=1;i<ring.length;i++)ctx.lineTo(...ring[i]);
    ctx.closePath();
  }
  if(linesOnly){
    ctx.lineWidth=(face.kind==='roof'?1.25:.75)/frame.k;
    ctx.strokeStyle=face.kind==='roof'?'#283c3c':'#243938a6';
    ctx.stroke();
    return;
  }
  // At high zoom keep small texture marks crisp without changing actual site geometry.
  function texture(){
    const material=areaMaterial(face);
    const masonry=material==='stones'||material==='pavers';
    const pattern=groundTexture(ctx,masonry?material:face.kind);
    const density=masonry?40:face.kind==='deck'?(face.material==='boards'?36:12):Math.max(12,frame.k*.65);
    pattern.setTransform(new DOMMatrix().scale(1/density));
    return pattern;
  }
  if(color&&!outlined){
    ctx.fillStyle=groundPaint[face.kind]?texture():color;
    ctx.fill('evenodd');
  }
  if(outlined&&groundKinds.has(face.kind)){
    ctx.save();ctx.globalAlpha=.57;ctx.fillStyle=texture();ctx.fill('evenodd');ctx.restore();
  }
  if(face.kind==='roof'&&!outlined){
    const vertices=face.paths[0], l=Math.min(...vertices.map(p=>p[0])), r=Math.max(...vertices.map(p=>p[0]));
    const top=Math.min(...vertices.map(p=>p[1])), bottom=Math.max(...vertices.map(p=>p[1]));
    ctx.save();ctx.clip('evenodd');
    const roofTone=ctx.createLinearGradient(l,top,r,bottom);
    roofTone.addColorStop(0,'#fffcf1');
    roofTone.addColorStop(1,'#dbd3be');
    ctx.fillStyle=roofTone;ctx.fillRect(l,top,r-l,bottom-top);
    ctx.strokeStyle='#938b754f';ctx.lineWidth=Math.min(.62/frame.k,.34);
    for(let x=l-bottom+top;x<r;x+=2.2){
      ctx.beginPath();ctx.moveTo(x,top);ctx.lineTo(x+bottom-top,bottom);ctx.stroke();
    }
    ctx.restore();
    ctx.beginPath();for(const p of vertices)ctx.lineTo(...p);ctx.closePath();
  }
  if(edge){ctx.strokeStyle=edge;ctx.lineWidth=(face.kind==='roof'?.85:.5)/frame.k;ctx.stroke();}
}
// Display-only plant styling. Never mutate the garden, study model or schedule.
const plantSeason=$('plantSeason'), bedButton=$('bedFocus'), plantPreview=$('plantPreview');
const speciesStyles=new Map();
const seasonKey='garden-atlas-season', habitKey='garden-atlas-winter-overrides';
let localHabits=new Map(), pickingBed=false;
try{
  const savedSeason=localStorage.getItem(seasonKey);
  if(['spring','summer','fall','winter'].includes(savedSeason))plantSeason.value=savedSeason;
  localHabits=new Map(JSON.parse(localStorage.getItem(habitKey)||'[]'));
}catch{}
function plantMapActive(){return gardenView&&mode==='edit'&&!spacingView();}
function plantStyle(p){
  const key=[p.kind,p.name,p.varietyName,p.botanical,p.careProfileKey,p.inventoryKey,p.evergreen].join('|');
  if(!speciesStyles.has(key)){
    if(speciesStyles.size>=2048)speciesStyles.clear();
    speciesStyles.set(key,globalThis.GardenRecipe(p,careForGardenPlant(p)?.profile));
  }
  const recipe=speciesStyles.get(key);
  const custom=localHabits.get(p.id);
  return custom?{...recipe,habit:custom}:recipe;
}
function dormantShrub(p,habit){
  return habit==='deciduous'&&p.kind==='shrub'&&!localHabits.has(p.id);
}
function winterDot(p){
  if(!plantMapActive()||plantSeason.value!=='winter')return false;
  const habit=plantStyle(p).habit;
  return habit==='dormant'||dormantShrub(p,habit);
}
function plantMarker(p,r,fill,outline=1.35){
  circle(p.x,p.y,r/frame.k);
  ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle='#fffdf4';ctx.lineWidth=outline/frame.k;ctx.stroke();
}
function drawSeasonalPlant(p,radius){
  const {k,bounds:[l,t,r,b]}=frame;
  const pad=radius*1.1+9/k;
  if(p.x<l-pad||p.x>r+pad||p.y<t-pad||p.y>b+pad)return;
  const tree=p.kind==='tree', style=plantStyle(p);
  ctx.save();
  // Fade upper canopies when the viewport is smaller than the tree.
  const coverage=radius*k/Math.min(frame.width,frame.height);
  ctx.globalAlpha=p.neighbor?.29:tree?clamp(.68-coverage*.86,.14,.63):.96;
  if(!tree||coverage<2)
    globalThis.GardenArt.draw(ctx,style,p.x,p.y,radius,radius*k,p.id,plantSeason.value);
  if(p.status==='proposed'){
    circle(p.x,p.y,radius);ctx.setLineDash([3/k,2/k]);ctx.strokeStyle='#584327';
    ctx.lineWidth=1.2/k;ctx.stroke();ctx.setLineDash([]);
  }
  if(tree){ctx.globalAlpha=p.neighbor?.45:1;plantMarker(p,3.2,'#244e3f');}
  ctx.restore();
}
function seasonalSelection(){
  if(!$('canopies').checked)return;
  ctx.save();
  if(plantSeason.value==='winter'){
    // Size by zoom relative to Fit so yard views stay quiet on wide screens too.
    const detail=clamp(Math.log2(zoom)/4,0,1);
    const radius=1.35+1.25*detail;
    ctx.save();
    ctx.globalAlpha=.65+.25*detail;
    for(const p of plants){
      if((p.neighbor&&!showMappedNeighbor(p))||!winterDot(p))continue;
      const [x,y]=screenPoint(p.x,p.y);
      if(x>=-7&&y>=-7&&x<=frame.width+7&&y<=frame.height+7)
        plantMarker(p,radius,'#6d5147',.4+.45*detail);
    }
    ctx.restore();
  }
  const selectedPlant=plants.find(p=>p.id===selected);
  if(selectedPlant){
    const p=shown(selectedPlant), k=frame.k;
    const point= winterDot(p)||p.kind==='tree'&&!$('treeCanopies').checked;
    const radius=point?10/k:Math.max(9/k,p.width/2);
    circle(p.x,p.y,radius);ctx.lineWidth=4/k;ctx.strokeStyle='#fffef5';ctx.stroke();
    ctx.lineWidth=2/k;ctx.strokeStyle='#184838';ctx.stroke();
  }
  ctx.restore();
}
function updateBotanicalControls(){
  const controls=$('plantLens');
  const hide=!plantMapActive()||!!pending||!!movingPlant||tool==='measure'||!$('canopies').checked;
  if(controls.hidden!==hide)controls.hidden=hide;
  if(hide||zoom>2)pickingBed=false;
  const label=pickingBed?'Cancel':zoom>2?'Whole yard':'Bed view';
  if(bedButton.textContent!==label)bedButton.textContent=label;
  $('bedPrompt').hidden=!pickingBed;
  const note=$('winterNote');
  const noNote=plantSeason.value!=='winter'||hide||!!selected||pickingBed;
  if(note.hidden!==noNote)note.hidden=noNote;
  plantPreview.hidden=true;
}
function focusBed(x,y){
  pickingBed=false;
  // A phone sees about 9 feet across. A larger window provides surrounding context.
  const [px,py]=screenPoint(x,y);
  const old=zoom;
  zoom=clamp(frame.width/(frame.width<600?9:17)/frame.k*zoom,3,128);
  const ratio=zoom/old;
  panX=(panX+frame.centerX-px)*ratio;
  panY=(panY+frame.centerY-py)*ratio-frame.height*.055;
  draw();
}
bedButton.onclick=()=>{
  if(zoom>2){pickingBed=false;$('resetView').click();return;}
  const p=plants.find(p=>p.id===selected);
  if(p){focusBed(p.x,p.y);return;}
  pickingBed=!pickingBed;updateBotanicalControls();
};
plantSeason.onchange=()=>{
  try{localStorage.setItem(seasonKey,plantSeason.value);}catch{}
  updateGardenCard();draw();
};
function showWinterChoice(panel,p){
  if(!plants.some(item=>item.id===p.id))return;
  const label=document.createElement('label'), select=document.createElement('select');
  label.className='winterChoice';label.textContent='Winter map · this device';
  const initial=globalThis.GardenRecipe(p,careForGardenPlant(p)?.profile).habit;
  const automatic=initial==='deciduous'&&p.kind==='shrub'?'branches + dot':({dormant:'dot',deciduous:'branches'})[initial]||'foliage';
  for(const [value,name] of [['','Auto · '+automatic],['dormant','Dormant dot'],['evergreen','Keep foliage'],['deciduous','Bare branches']]){
    select.add(new Option(name,value));
  }
  select.value=localHabits.get(p.id)||'';
  select.onchange=()=>{
    if(select.value)localHabits.set(p.id,select.value);else localHabits.delete(p.id);
    mapBackings.delete('edit');
    try{localStorage.setItem(habitKey,JSON.stringify([...localHabits]));}catch{toast('Winter choice kept for this session only.');}
    updateGardenCard();draw();
  };
  label.append(select);panel.append(label);
}
function hoverPlant(e){
  plantPreview.hidden=true;
  if(!plantMapActive()||move||pending||movingPlant||tool!=='select'||pickingBed||e.pointerType!=='mouse'||!$('gardenReveal').hidden)return;
  const p=plantAt(world(e),8);
  if(!p)return;
  plantPreview.textContent=(p.varietyName||p.name)+(winterDot(p)?' · Dormant':'');
  plantPreview.hidden=false;
  plantPreview.style.left=clamp(e.clientX+14,8,window.innerWidth-plantPreview.offsetWidth-8)+'px';
  plantPreview.style.top=Math.max(6,e.clientY-plantPreview.offsetHeight-12)+'px';
}
map.addEventListener('pointermove',hoverPlant);
map.addEventListener('pointerleave',()=>plantPreview.hidden=true);
map.addEventListener('pointerdown',()=>plantPreview.hidden=true);

function canopyPath(target,p,r){
  const lobes=p.kind==='fern'?7:p.kind==='grass'?9:p.kind==='tree'?13:p.kind==='mass'?8:6;
  const wave=p.kind==='tree'?.064:.17;
  const phase=p.id?.charCodeAt(p.id.length-1)*.21||0;
  target.beginPath();
  for(let i=0;i<=lobes*7;i++){
    const a=i*Math.PI*2/(lobes*7);
    const dist=r*(1-wave+wave*Math.cos(a*lobes+phase)+.025*Math.sin(a*3+phase));
    target.lineTo(p.x+Math.cos(a)*dist,p.y+Math.sin(a)*dist);
  }
  target.closePath();
}
function outsideFrame(p,radius){
  const [l,t,r,b]=frame.bounds,pad=radius*1.25+16/frame.k;
  return p.x<l-pad||p.x>r+pad||p.y<t-pad||p.y>b+pad;
}
function plantSymbol(p){
  if(mode==='water'&&p.kind!=='tree')return;
  const selectedPlant=p.id===selected;
  const highlighted=mode==='edit'&&highlightedPlants.has(p.id);
  const emphasized=!gardenView&&(selectedPlant||highlighted);
  if(p.neighbor&&!showMappedNeighbor(p)&&!emphasized)return;
  const radius=Math.max(p.width/2,2/frame.k);
  if(outsideFrame(p,radius))return;
  if(winterDot(p)&&plantStyle(p).habit==='dormant')return; // Dots are painted last above surrounding foliage.
  if(p.kind==='tree'&&(spacingView()||!$('treeCanopies').checked||(gardenView&&(mode==='water'||mode==='study')))){
    ctx.save();ctx.translate(p.x,p.y);
    const unit=(p.neighbor?.73:1)*clamp(frame.k*.09+.68,.76,1.14)/frame.k;
    ctx.scale(unit,unit);circle(0,0,7.8);
    ctx.fillStyle=selectedPlant||highlighted?'#994b21':p.evergreen?'#164c40':'#38644c';
    ctx.strokeStyle='#fffdf4';ctx.lineWidth=1.25;ctx.fill();ctx.stroke();
    ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,1);ctx.lineTo(0,5);ctx.stroke();
    ctx.beginPath();
    if(p.evergreen){ctx.moveTo(0,-5.7);ctx.lineTo(4.45,2.6);ctx.lineTo(-4.45,2.6);ctx.closePath();}
    else{for(const [x,y] of [[-1.9,0],[1.9,0],[0,-2.4]]){ctx.moveTo(x+2.7,y);ctx.arc(x,y,2.7,0,Math.PI*2);}}
    ctx.fillStyle='#e2f3c9';ctx.fill();ctx.restore();
    if(emphasized&&!gardenView)labelPlant(p,8/frame.k);
    return;
  }
  if(plantMapActive()){drawSeasonalPlant(p,radius);return;}
  const art=plantArt(p);
  ctx.save();
  ctx.lineWidth=(emphasized?1.8:p.kind==='tree'?.85:.7)/frame.k;
  ctx.strokeStyle=emphasized?'#a65324':p.neighbor?'#6c8170':art.edge;
  if(p.status==='proposed')ctx.setLineDash([2,1.7]);
  ctx.fillStyle=emphasized?'#efc891':art.fill;
  ctx.globalAlpha=mode==='site'?(p.kind==='tree'?0:.28):mode==='study'?(p.kind==='tree'?0:view==='shadows'?.22:.06):emphasized?.74:p.neighbor?.24:view!=='shadows'?.18:p.kind==='tree'?.36:.67;
  if(gardenView&&mode==='edit'&&!emphasized){
    if(p.kind==='tree'){
      const wash=ctx.createRadialGradient(p.x-radius*.24,p.y-radius*.32,0,p.x,p.y,radius);
      wash.addColorStop(0,p.evergreen?'#a8cc8b':'#d0e39e');
      wash.addColorStop(.65,p.evergreen?'#6ba071':'#a0c566');
      wash.addColorStop(1,p.evergreen?'#3c795d':'#729950');
      ctx.fillStyle=wash;ctx.globalAlpha=.53;
    }else ctx.globalAlpha=.95;
  }
  if(p.kind==='tree')circle(p.x,p.y,radius);else canopyPath(ctx,p,radius);
  ctx.fill();
  ctx.globalAlpha=mode==='site'?(p.neighbor?.14:.36):mode==='study'?(p.neighbor?.29:.49):emphasized?1:p.neighbor?.48:view!=='shadows'?.48:.82;ctx.stroke();ctx.setLineDash([]);
  if(mode==='edit'&&!p.neighbor&&radius*frame.k>=4.5){
    const size=Math.min(emphasized?27:23,radius*frame.k*1.48)/frame.k;
    if(!glyphs.has(art.path))glyphs.set(art.path,new Path2D(art.path));
    ctx.save();
    ctx.translate(p.x-size/2,p.y-size/2);ctx.scale(size/32,size/32);
    ctx.strokeStyle=art.edge;ctx.lineWidth=p.kind==='mass'?2.8:1.5;
    ctx.lineCap='round';ctx.lineJoin='round';ctx.globalAlpha=.88;
    ctx.stroke(glyphs.get(art.path));ctx.restore();
  }
  ctx.globalAlpha=emphasized?1:p.neighbor?.45:.78;ctx.fillStyle=emphasized?'#a65324':art.edge;
  if(p.kind==='tree'&&mode==='study'){circle(p.x,p.y,2.7/frame.k);ctx.fillStyle='#2d5644';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=.85/frame.k;ctx.stroke();}else if(p.kind==='tree'||emphasized){circle(p.x,p.y,(emphasized?2.6:1.35)/frame.k);ctx.fill();}
  ctx.restore();
  if(emphasized&&!gardenView)labelPlant(p,Math.min(radius,15/frame.k)+4/frame.k);
}
function showMappedNeighbor(plant){
  if(!gardenView)return $('neighbors').checked;
  return $('gardenNearNeighbors').checked&&!/^L\d+$/.test(plant.id);
}
function draftSymbol(plant){
  const p=shown(plant);
  const k=frame.k,selectedPlant=selected===p.id&&mode==='plan';
  const radius=Math.max(7/k,p.width/2);
  ctx.save();
  if(p.kind==='tree')circle(p.x,p.y,$('treeCanopies').checked?radius:7/k);
  else canopyPath(ctx,p,radius);
  ctx.fillStyle=selectedPlant?'#ffe2a6cf':'#f6d08ca6';
  ctx.fill();
  ctx.strokeStyle='#fff9e9';ctx.lineWidth=3.5/k;ctx.stroke();
  ctx.strokeStyle='#70400d';ctx.lineWidth=(selectedPlant?2.1:1.55)/k;
  ctx.setLineDash([4/k,2.75/k]);ctx.stroke();ctx.setLineDash([]);
  const marker=3.5/k;
  ctx.beginPath();ctx.moveTo(p.x,p.y-marker);ctx.lineTo(p.x+marker,p.y);
  ctx.lineTo(p.x,p.y+marker);ctx.lineTo(p.x-marker,p.y);ctx.closePath();
  ctx.fillStyle='#7b450f';ctx.fill();
  ctx.restore();
  if(selectedPlant)labelPlant(p,Math.min(radius,15/k)+4/k);
}
function labelPlant(p,offset){
  const k=frame.k;
  const code=plantSymbolCode(p);
  ctx.save();ctx.font=`700 ${10/k}px system-ui`;ctx.textAlign='left';ctx.textBaseline='middle';
  const x=p.x+offset,y=p.y-offset;
  ctx.fillStyle='#fff7e8';ctx.fillRect(x-3/k,y-7/k,ctx.measureText(code).width+6/k,14/k);
  ctx.fillStyle='#663b23';ctx.fillText(code,x,y);ctx.restore();
}
function drawRoads(usePhoto){
  ctx.save();ctx.lineCap='butt';ctx.lineJoin='round';
  for(const road of roads){
    ctx.beginPath();
    for(const line of road.paths){
      ctx.moveTo(...line[0]);for(const p of line.slice(1))ctx.lineTo(...p);
    }
    ctx.lineWidth=road.width+2;
    ctx.strokeStyle=usePhoto?'#e6dfca33':'#bbc2b1';ctx.stroke();
    ctx.lineWidth=road.width;
    ctx.strokeStyle=usePhoto?'#e6dfca25':'#d7d9cb';ctx.stroke();
  }
  ctx.restore();
}
function labelRoads(){
  const k=frame.k;
  for(const road of roads){
    if(gardenView&&road.id!=='road-0')continue;
    const anchor=road.id==='road-0'?[71,23,-Math.PI/2]:
      road.id==='road-1'?[93,-234,.76]:null;
    if(!anchor)continue;
    ctx.save();ctx.translate(anchor[0],anchor[1]);ctx.rotate(anchor[2]);
    ctx.font=`600 ${(gardenView?12:10)/k}px "Segoe UI"`;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.strokeStyle='#f3f2e5';ctx.lineWidth=2/k;
    ctx.fillStyle='#3e4a40';ctx.strokeText(road.name,0,0);ctx.fillText(road.name,0,0);ctx.restore();
  }
}
function drawPlanGrid(){
  const {k,bounds:[left,top,right,bottom]}=frame;
  const spacing=k*20;
  if(spacing<9)return;
  ctx.save();
  ctx.lineWidth=.55/k;
  ctx.strokeStyle='#42514319';
  ctx.beginPath();
  for(let wx=Math.ceil(left/20)*20;wx<right;wx+=20){ctx.moveTo(wx,top);ctx.lineTo(wx,bottom);}
  for(let wy=Math.ceil(top/20)*20;wy<bottom;wy+=20){ctx.moveTo(left,wy);ctx.lineTo(right,wy);}
  ctx.stroke();
  ctx.restore();
}
const gardenNameOrder=new Intl.Collator(undefined,{numeric:true}).compare;
let traceId=null;
function traceOptions(){
  const list=$('traceTree');
  const trees=plants.filter(p=>p.kind==='tree').sort((a,b)=>gardenNameOrder(a.name,b.name));
  if(!trees.some(p=>p.id===traceId))traceId=null;
  list.replaceChildren(new Option('All shadows', ''),...trees.map(p=>new Option(p.name+' · '+p.id,p.id)));
  list.value=traceId??'';
}
$('traceTree').onchange=e=>{traceId=e.target.value||null;draw();};
$('clearTrace').onclick=()=>{traceId=null;$('traceTree').value='';draw();};
function drawTrace(pos){
  const p=mode==='study'&&plants.find(p=>p.kind==='tree'&&p.id===traceId);
  const element=$('traceInfo');
  element.textContent='';
  $('clearTrace').hidden=!p||mode!=='study'||view!=='shadows';
  if(!p||view!=='shadows')return;
  const scene=compileShadowScene(pos,date,[shown(p)],[],native.terrain);
  const c=scene.trees[0];
  let note=scene.night?'Sun below local horizon':'No foliage opacity';
  if(c){
    const {k}=frame;
    ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.ellipse[4]);ctx.beginPath();
    if(c.low){
      ctx.arc(c.reach,0,c.r,-Math.PI/2,Math.PI/2);
      ctx.arc(-c.reach,0,c.r,Math.PI/2,Math.PI*1.5);ctx.closePath();
    }else ctx.ellipse(0,0,c.ellipse[2],c.r,0,0,2*Math.PI);
    ctx.fillStyle='#bd621d46';ctx.fill();
    ctx.strokeStyle='#fff7d9';ctx.lineWidth=3/k;ctx.stroke();
    ctx.strokeStyle='#9e4811';ctx.lineWidth=1.6/k;ctx.setLineDash([5/k,2/k]);ctx.stroke();ctx.restore();
    ctx.save();circle(p.x,p.y,5/k);ctx.fillStyle='#aa4711';ctx.strokeStyle='#fff';ctx.lineWidth=1.6/k;ctx.fill();ctx.stroke();ctx.restore();
    const distance=Math.hypot(c.x-p.x,c.y-p.y);
    note=Math.round(distance)+' ft to shadow center · '+Math.round(100*(1-Math.exp(-pointDepth(c,c.x,c.y))))+'% blocked there by this tree alone';
    if(!model().some(plant=>plant.id===p.id))note+=' · preview only';
    const [sx,sy]=screenPoint(c.x,c.y);
    if(sx<0||sy<0||sx>frame.width||sy>frame.height)note+=' · center outside view';
  }
  element.textContent=p.name+' · '+p.height+' ft tall · '+note;
}
// Roof rendering needs a separate scratch surface so it cannot overwrite the cached ground.
const roofLayer=document.createElement('canvas'),roofContext=roofLayer.getContext('2d');
let shadowKey='',previewTimer=null;
function shadowScale(){
  if(!previewTimer&&!timer)return frame.k;
  const [left,top,right,bottom]=frame.bounds;
  const budget=mobileQuery.matches?52000:180000;
  return Math.min(frame.k,Math.sqrt(budget/((right-left)*(bottom-top))));
}
function previewMotion(){
  if(!mobileQuery.matches&&(mode!=='study'||view!=='shadows'))return;
  clearTimeout(previewTimer);
  previewTimer=setTimeout(()=>{
    previewTimer=null;
    drawGesture();
  },155);
}
function shadowGeometry(objects,structures){
  return [objects.map(p=>[p.x,p.y,p.width,p.height,p.crownBase,p.density,p.leafOffDensity,Boolean(p.evergreen),Boolean(p.groundCrown)]),
    structures.map(s=>[s.height,s.points,s.centerline,s.kind,s.thickness])];
}
// Ground shade is occluded by roof drawings. Re-evaluate at each effective
// roof height so the visible tree shadow falls at the proper offset.
const movingRoof=document.createElement('canvas'),movingRoofCtx=movingRoof.getContext('2d');
let settledRoofs=null,roofBuffers=null,movingRoofPixels=null;
const emptyDepth=new Float32Array(0);
function drawRoofTiles(tiles,k){
  for(const {b,w,h,left,top,offset} of tiles){
    ctx.save();path(ctx,b.points);ctx.clip();
    ctx.globalCompositeOperation='multiply';
    if(gardenView&&b.offsite)ctx.globalAlpha=.56;
    ctx.drawImage(roofLayer,0,offset,w,h,left,top,w/k,h/k);ctx.restore();
  }
}
function roofLight(pos){
  if(pos.up<=0)return;
  const k=shadowScale(),{bounds}=frame;
  const objects=model();
  // A single small overlay avoids flushing the main canvas for every roof
  // during playback. The settled frame keeps its precise vector roof clips.
  const preview=!!(previewTimer||timer);
  if(!preview&&settledRoofs?.key===shadowKey){
    drawRoofTiles(settledRoofs.tiles,k);return;
  }
  let overlay,atlasHeight=0,atlasWidth=0;
  const tiles=[];
  if(preview){
    // Roof clipping stays in site coordinates even when the ground rotates.
    const w=Math.ceil((bounds[2]-bounds[0])*k),h=Math.ceil((bounds[3]-bounds[1])*k);
    if(movingRoof.width!==w||movingRoof.height!==h){
      movingRoof.width=w;movingRoof.height=h;
    }
    if(movingRoofPixels?.width!==movingRoof.width||movingRoofPixels.height!==movingRoof.height)
      movingRoofPixels=movingRoofCtx.createImageData(movingRoof.width,movingRoof.height);
    overlay=movingRoofPixels;
    overlay.data.fill(0);
  }
  for(const b of buildings){
    const xs=b.points.map(p=>p[0]),ys=b.points.map(p=>p[1]);
    const left=Math.max(bounds[0],Math.min(...xs)),right=Math.min(bounds[2],Math.max(...xs));
    const top=Math.max(bounds[1],Math.min(...ys)),bottom=Math.min(bounds[3],Math.max(...ys));
    if(right<=left||bottom<=top)continue;
    const w=Math.ceil((right-left)*k),h=Math.ceil((bottom-top)*k);
    const scene=compileShadowScene(pos,date,objects,[],native.terrain,[left,top,right,bottom],b.height);
    if(!scene.trees.length)continue;
    if(!roofBuffers||roofBuffers.depths.length<w*h)
      roofBuffers={depths:new Float32Array(w*h),hard:new Uint8Array(w*h)};
    const depths=roofBuffers.depths.subarray(0,w*h),hard=roofBuffers.hard.subarray(0,w*h);
    const grid={x:left+.5/k,y:top+.5/k,w,h,step:1/k};
    rasterDepth(scene,grid,depths,hard);
    if(preview){
      const x0=Math.round((left-bounds[0])*k),y0=Math.round((top-bounds[1])*k);
      const opacity=gardenView&&b.offsite?116*.56:116;
      // Scan the roof edges once per row rather than testing each pixel
      // against every vertex of the polygon during a time scrub.
      rasterDepth({trees:[],structures:[{shapes:[b.points]}]},grid,emptyDepth,hard);
      for(let j=0;j<h&&y0+j<overlay.height;j++)for(let i=0;i<w&&x0+i<overlay.width;i++){
        const depth=depths[j*w+i];
        if(!depth||!hard[j*w+i])continue;
        const q=4*((y0+j)*overlay.width+x0+i);
        overlay.data[q]=shadowInk.canopy[0];overlay.data[q+1]=shadowInk.canopy[1];
        overlay.data[q+2]=shadowInk.canopy[2];overlay.data[q+3]=opacity*Math.sqrt(1-Math.exp(-depth));
      }
      continue;
    }
    const image=roofContext.createImageData(w,h),pixels=image.data;
    for(let i=0;i<w*h;i++)if(depths[i]){
      const offset=i*4;
      pixels[offset]=shadowInk.canopy[0];
      pixels[offset+1]=shadowInk.canopy[1];
      pixels[offset+2]=shadowInk.canopy[2];
      pixels[offset+3]=116*Math.sqrt(1-Math.exp(-depths[i]));
    }
    tiles.push({b,w,h,left,top,offset:atlasHeight,image});
    atlasHeight+=h+2;atlasWidth=Math.max(atlasWidth,w);
  }
  if(!preview){
    // Upload the complete set before compositing. Writing to a canvas
    // immediately after drawing from it forces a synchronous copy.
    if(tiles.length){
      roofLayer.width=atlasWidth;roofLayer.height=atlasHeight;
      for(const tile of tiles){
        roofContext.putImageData(tile.image,0,tile.offset);
        delete tile.image;
      }
      drawRoofTiles(tiles,k);
    }
    settledRoofs={key:shadowKey,tiles};
  }
  if(overlay){
    movingRoofCtx.putImageData(overlay,0,0);
    ctx.save();ctx.globalCompositeOperation='multiply';
    ctx.drawImage(movingRoof,bounds[0],bounds[1],overlay.width/k,overlay.height/k);ctx.restore();
  }
}


// World-space projection stays identical at every map rotation. Rotate only
// the projected shapes for rasterization so a tall phone never computes or
// blurs the large, invisible corners of a north-up enclosing rectangle.
function alignShadowGrid(scene,cos,sin){
  const rotate=(x,y)=>[x*cos-y*sin,x*sin+y*cos];
  for(const c of scene.trees){
    [c.x,c.y]=rotate(c.x,c.y);
    [c.ux,c.uy]=rotate(c.ux,c.uy);
    const extent=u=>c.low?c.r+Math.abs(u)*c.reach:Math.hypot(c.r,u*c.reach);
    c.extX=extent(c.ux);c.extY=extent(c.uy);
  }
  // Structure vertices are shared with the site plan. Keep those immutable.
  for(const s of scene.structures)s.shapes=s.shapes.map(poly=>poly.map(([x,y])=>rotate(x,y)));
}
function drawLive(pos){
  const k=shadowScale(),left=-frame.x/frame.k,top=-frame.y/frame.k;
  const w=Math.ceil(frame.width*k/frame.k),h=Math.ceil(frame.height*k/frame.k);
  if(!w||!h)return;
  const objects=model(),structures=shadeStructures(),tint=$('dapple').checked;
  // Motion frames have a different time or camera every tick. Don't serialize
  // thousands of tree properties for a cache that would miss on every frame.
  const key=previewTimer||timer?'':JSON.stringify([date,minute,left,top,k,w,h,frame.angle,tint,gardenLot,native.terrain,...shadowGeometry(objects,structures)]);
  if(!key||shadowKey!==key){
    paintLiveDepth(pos,objects,structures,tint,left,top,k,w,h);
    shadowKey=key;
  }
  ctx.save();
  ctx.globalCompositeOperation='multiply';
  ctx.rotate(-frame.angle);
  // Preview interpolation already softens shadows at reduced resolution.
  if(k===frame.k)ctx.filter='blur('+frame.dpr*(pos.altitude<25?1.4:.85)+'px)';
  ctx.drawImage(shadowLayer,left,top,w/k,h/k);ctx.restore();
}
// The display only needs 8-bit RGBA. Tabulate the same opacity curves once
// so scrubbing doesn't run exp and sqrt on every pixel. The solver, sampled
// readings and heat fields always use the original floating-point depths.
const inkSteps=4096,inkLimit=8*inkSteps;
let shadowPalette=null;
function makeShadowPalette(){
  const ink=new Uint8ClampedArray(4),packed=new Uint32Array(ink.buffer);
  const color=(rgb,alpha)=>{
    ink[0]=rgb[0];ink[1]=rgb[1];ink[2]=rgb[2];ink[3]=alpha;
    return packed[0];
  };
  const {canopy,structure,filtered}=shadowInk;
  const plain=new Uint32Array(inkLimit+1),dapple=new Uint32Array(inkLimit+1),wall=new Uint32Array(inkLimit+1);
  for(let i=0;i<=inkLimit;i++){
    const s=1-Math.exp(-i/inkSteps),alpha=255*.47*Math.sqrt(s);
    wall[i]=color(structure,255*(.55+.07*s));
    plain[i]=color(canopy,alpha);
    // Reuse the canopy alpha, only blend the three color channels.
    const f=Math.min(1,s/.2,(1-s)/.2);
    for(let j=0;j<3;j++)ink[j]=canopy[j]+(filtered[j]-canopy[j])*f;
    dapple[i]=packed[0];
  }
  return {plain,dapple,wall};
}
function paintLiveDepth(pos,objects,structures,tint,left,top,k,w,h){
  if(shadowLayer.width!==w||shadowLayer.height!==h){shadowLayer.width=w;shadowLayer.height=h;}
  const scene=compileShadowScene(pos,date,objects,structures,native.terrain,frame.bounds);
  if(frame.angle)alignShadowGrid(scene,frame.cos,frame.sin);
  const grid={x:left+.5/k,y:top+.5/k,w,h,step:1/k};
  if(shadowBuffers?.image.width!==w||shadowBuffers.image.height!==h){
    const image=shadowContext.createImageData(w,h);
    shadowBuffers={depth:new Float32Array(w*h),hard:new Uint8Array(w*h),image,pixels:new Uint32Array(image.data.buffer)};
  }
  const {depth,hard,image,pixels}=shadowBuffers;
  rasterDepth(scene,grid,depth,hard);
  shadowPalette??=makeShadowPalette();
  const tree=tint?shadowPalette.dapple:shadowPalette.plain,wall=shadowPalette.wall;
  for(let i=0;i<pixels.length;i++){
    const index=Math.min(inkLimit,Math.round(depth[i]*inkSteps));
    pixels[i]=hard[i]?wall[index]:tree[index];
  }
  shadowContext.putImageData(image,0,0);
  if(gardenView){
    // Keep neighboring shadows visible with the same muted styling as the surrounding map.
    shadowContext.save();
    shadowContext.setTransform(k,0,0,k,-left*k,-top*k);
    shadowContext.rotate(frame.angle);
    path(shadowContext,gardenLot);
    shadowContext.rotate(-frame.angle);
    shadowContext.rect(left,top,w/k,h/k);
    shadowContext.globalCompositeOperation='destination-out';
    shadowContext.fillStyle='rgba(0,0,0,.44)';
    shadowContext.fill('evenodd');
    shadowContext.restore();
  }
}

// One synchronous paint after each compound tool change, including nested changes.
let drawDepth=0,drawPending=false;
function batchMapDraw(change){
  drawDepth++;
  try{return change();}
  finally{
    drawDepth--;
    if(!drawDepth&&drawPending){drawPending=false;draw();}
  }
}
// Keep one settled camera image per common workspace, capped at 25.6 MB total.
// Selections, observations, measurements and the scale are always painted live.
const mapBackings=new Map();
let pendingMapCopy=null;
function rememberMapBase(key,saved){
  function copy(){
    pendingMapCopy=null;
    const canvas=saved?.canvas??document.createElement('canvas');
    if(canvas.width!==map.width||canvas.height!==map.height){canvas.width=map.width;canvas.height=map.height;}
    canvas.getContext('2d').drawImage(map,0,0);
    mapBackings.set(mode,{key,canvas});
  }
  // If no overlays follow, present the map before copying its pixels. A new
  // draw cancels the copy so a selection cannot leak into a later view.
  const clear=!observations.length&&tool!=='measure'&&!spot&&!selected&&!highlightedPlants.size&&
    (mode==='water'||plantSeason.value!=='winter');
  if(clear&&!paintedOverlays()&&window.requestIdleCallback)pendingMapCopy=requestIdleCallback(copy);
  else copy();
}
function paintedOverlays(){
  return !!(areaMode||ecoPreview||ecoActive||pieceDraft||workingPlan||historyPin||pending||movingPlant||siteItems.some(p=>p.kind==='furniture'));
}
function backingKey(){
  if((!plantMapActive()&&mode!=='water')||spacingView()||move||gesture||previewTimer||
    map.width*map.height>3200000||$('aerial').checked||$('survey').checked)return null;
  if(mode==='edit'&&!$('treeCanopies').checked&&(selected||highlightedPlants.size))return null;
  const {width,height,k,dpr,x,y,angle}=frame;
  return JSON.stringify([width,height,k,dpr,x,y,angle,showContext,plants.length,
    activeDraftId,draftVisible,$('canopies').checked,$('treeCanopies').checked,
    $('gardenNearNeighbors').checked,$('mature').checked,
    mode==='water'?[waterLayer,$('flowArrows').checked]:plantSeason.value]);
}
function paintMapBase(heatMode,pos){
  const {dpr,width,height,k,x,y,cos,sin,angle}=frame;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const backdrop=ctx.createRadialGradient(frame.centerX,frame.centerY,0,frame.centerX,frame.centerY,Math.hypot(width,height)*.67);
  backdrop.addColorStop(0,'#eef1de');
  backdrop.addColorStop(.63,'#e1e9d4');
  backdrop.addColorStop(1,'#c7d9bf');
  ctx.fillStyle=backdrop;ctx.fillRect(0,0,width,height);
  ctx.setTransform(cos*k*dpr,sin*k*dpr,-sin*k*dpr,cos*k*dpr,x*dpr,y*dpr);
  if($('survey').checked)ensureReference(surveyPhoto,'survey.jpg');
  if($('aerial').checked){
    ensureReference(photo,'aerial.jpg');
    ensureReference(contextPhoto,'context-aerial.jpg');
  }
  const useSurvey=$('survey').checked&&surveyPhoto.complete&&surveyPhoto.naturalWidth;
  const usePhoto=$('aerial').checked&&photo.complete&&photo.naturalWidth;
  if(usePhoto){
    if(contextPhoto.complete&&contextPhoto.naturalWidth){
      const wide=native.wideAerial;
      ctx.drawImage(contextPhoto,wide.x,wide.y,wide.w,wide.h);
    }
    ctx.drawImage(photo,aerial.x,aerial.y,aerial.w,aerial.h);
    drawRoads(true);
    fill(gardenLot,'#f4f3d926');
  }else{
    if(mode==='site')drawPlanGrid();
    drawRoads(false);
  }
  const useReference=usePhoto||useSurvey;
  if(heatMode&&!useReference)fill(gardenLot,'#f5f4eb');
  if(!heatMode&&!useReference){
    for(const face of orderedAreas.filter(f=>f.kind==='ground'))surface(face);
  }
  if(!heatMode&&!useSurvey&&(mode==='site'||!usePhoto)){
    for(const face of covers){
      ctx.save();
      if(hasSiteGeometry(face.id)&&face.id!=='patio-bed'&&!Object.hasOwn(siteChanges,face.id)){path(ctx,gardenLot);ctx.clip();}
      surface(face,usePhoto);
      ctx.restore();
    }
  }
  if(!heatMode&&!useReference){
    for(const face of orderedAreas.filter(f=>f.kind!=='ground'))surface(face);
  }
  if(useSurvey){
    const [sx,sy]=survey(230,1070),[ex,ey]=survey(2040,1070),[fx,fy]=survey(230,2570);
    ctx.save();
    ctx.transform((ex-sx)/surveyPhoto.width,(ey-sy)/surveyPhoto.width,(fx-sx)/surveyPhoto.height,(fy-sy)/surveyPhoto.height,sx,sy);
    ctx.globalAlpha=.75;ctx.drawImage(surveyPhoto,0,0);ctx.restore();
  }
  const lightVisible=mode!=='site'&&(!gardenView||mode==='study');
  const shadowVisible=lightVisible&&view==='shadows';
  if(shadowVisible){
    drawLive(pos);
  }else if(view!=='shadows'&&lightVisible&&cache){
    ctx.save();path(ctx,gardenLot);ctx.clip();
    ctx.imageSmoothingEnabled=true;
    if(useReference){
      ctx.globalCompositeOperation='color';
      ctx.globalAlpha=.72;
      ctx.drawImage(heat,rect.x,rect.y,gridW*cell,gridH*cell);
      ctx.globalCompositeOperation='source-over';
      ctx.globalAlpha=.46;
    }
    ctx.drawImage(heat,rect.x,rect.y,gridW*cell,gridH*cell);
    ctx.imageSmoothingEnabled=true;ctx.restore();
  }
  if(mode==='water')drawWater(k);
  if(rootView())drawRootMap(k);
  if(inGuide()){
    if(layerOn('guideSun')&&guideStudy){
      ctx.save();path(ctx,gardenLot);ctx.clip();ctx.globalAlpha=.78;
      ctx.drawImage(guideTexture,rect.x,rect.y,gridW*cell,gridH*cell);ctx.restore();
    }
    else if(layerOn('guideWater'))drawWater(k,'flow');
    else if(layerOn('guideRoots'))drawRootMap(k);
  }
  ctx.save();ctx.setLineDash([3,1.4]);fill(gardenLot,null,'#3b5245');ctx.restore();
  for(const b of buildings.filter(b=>b.offsite&&(!gardenView||shadowVisible&&!useReference))){
    if(gardenView)fill(b.points,'#d4dbc9','#b2bca8');
    else if(!usePhoto)fill(b.points,'#dadcd1','#91978d');
    else fill(b.points,'#ece9dd36','#ecede4');
  }
  if(heatMode){
    ctx.save();path(ctx,gardenLot);ctx.clip();
    for(const face of [...covers,...orderedAreas])surface(face,true,true);
    ctx.restore();
  }
  for(const face of roofs){
    // Roofs have no ground exposure reading. Separate them visually from
    // deep shade and sparse terrain on every analytical layer.
    if(heatMode&&!useReference)surface(face);
    else surface(face,useReference,heatMode);
  }
  if(shadowVisible&&pos.up>0)roofLight(pos);
  // Fence lines, symbols and labels stay still during a timeline scrub.
  // Build a transparent layer only for a stationary preview camera.
  if(shadowVisible&&gardenView&&(previewTimer||timer)&&ctx.canvas===map&&!gesture&&!move&&map.width*map.height<=2000000){
    const key=JSON.stringify([width,height,dpr,x,y,k,angle,showContext,useReference,selected,activeDraftId,
      draftVisible,$('canopies').checked,$('treeCanopies').checked,$('gardenNearNeighbors').checked,$('mature').checked]);
    if(shadowLabels?.key!==key){
      const canvas=shadowLabels?.canvas??document.createElement('canvas');
      canvas.width=map.width;canvas.height=map.height;
      const main=ctx;
      try{
        ctx=canvas.getContext('2d');
        ctx.setTransform(main.getTransform());
        paintMapLabels(heatMode,useReference);
        shadowLabels={key,canvas};
      }finally{ctx=main;}
    }
    ctx.save();ctx.resetTransform();ctx.drawImage(shadowLabels.canvas,0,0);ctx.restore();
  }else{
    shadowLabels=null;paintMapLabels(heatMode,useReference);
  }
}
let shadowLabels=null;
function paintMapLabels(heatMode,useReference){
  const {k,angle}=frame;
  ctx.save();ctx.strokeStyle='#6f593e';ctx.lineWidth=1.45/k;ctx.lineJoin='round';
  for(const fence of fences)for(const line of fence.paths){
    ctx.beginPath();ctx.moveTo(...line[0]);
    for(const point of line.slice(1))ctx.lineTo(...point);
    ctx.stroke();
  }
  ctx.restore();
  if(!gardenView||!useReference)labelRoads();
  if($('canopies').checked||mode==='edit'&&!gardenView){
    ctx.save();

    const smallTrees=spacingView()||!$('treeCanopies').checked;
    if(heatMode){
      for(const plant of [...plants,...visibleDraftPlants()]){
        if(plant.neighbor&&!showMappedNeighbor(plant))continue;
        const p=shown(plant);
        if(outsideFrame(p,p.width/2))continue;
        ctx.save();ctx.translate(p.x,p.y);ctx.scale(1/k,1/k);
        ctx.lineWidth=.85;ctx.strokeStyle='#203c3d92';
        if(p.status==='proposed')ctx.setLineDash([2,2]);
        if(p.kind==='tree'){
          ctx.lineWidth=1.45;ctx.lineJoin='round';ctx.lineCap='round';
          ctx.strokeStyle=omittedRoots.has(p.id)?'#fff':'#12392f';
          ctx.beginPath();ctx.moveTo(0,4.8);ctx.lineTo(0,1);
          if(p.evergreen){
            ctx.moveTo(-3.6,1);ctx.lineTo(0,-5);ctx.lineTo(3.6,1);ctx.closePath();
          }else{
            ctx.moveTo(3.3,-1.4);ctx.arc(0,-1.4,3.3,0,2*Math.PI);
          }
          ctx.shadowColor='#fff';ctx.shadowBlur=2;ctx.stroke();
        }else{
          const size=p.width*k/2;
          if(size<2.8){circle(0,0,1.1);ctx.fillStyle='#203c3d85';ctx.fill();}
          else{circle(0,0,size);ctx.stroke();}
        }
        ctx.restore();
      }
    }else plants.map(shown).sort((a,b)=>(smallTrees&&Number(a.kind==='tree')-Number(b.kind==='tree'))||b.width-a.width).forEach(plantSymbol);
    ctx.restore();
  }
  for(const b of buildings.filter(b=>b.label&&(!b.offsite||!gardenView&&(showContext||b.localContext)))){
    const x=b.points.reduce((n,p)=>n+p[0],0)/b.points.length;
    const y=b.points.reduce((n,p)=>n+p[1],0)/b.points.length;
    ctx.save();ctx.translate(x,y);ctx.rotate(-angle);
    ctx.font=`650 ${(gardenView?11:10)/k}px "Segoe UI"`;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillStyle='#34443b';ctx.strokeStyle='#fffaf0';ctx.lineWidth=2/k;
    ctx.strokeText(b.name,0,0);ctx.fillText(b.name,0,0);ctx.restore();
  }
  if(!heatMode)[...visibleDraftPlants()].sort((a,b)=>b.width-a.width).forEach(draftSymbol);
}
// Reuse one overscanned map during continuous touch gestures. Only a camera
// move can reuse it. Every ordinary draw (edit, new light, photo load etc.)
// invalidates it, even when the exact same camera position is requested.
let cameraPreview=null;
function paintMovingCamera(){
  const {width,height,x,y,k,angle,cos,sin}=frame;
  let shot=cameraPreview;
  let ratio=shot?k/shot.k:1;
  let left=shot?x-shot.x*ratio:0,top=shot?y-shot.y*ratio:0;
  if(!shot||shot.angle!==angle||ratio>1.32||left>0||top>0||
     left+shot.bitmap.width*ratio<width||top+shot.bitmap.height*ratio<height){
    const margin=Math.round(Math.min(120,Math.max(width,height)*.135));
    const bitmap=shot?.bitmap??document.createElement('canvas');
    bitmap.width=Math.ceil(width)+2*margin;bitmap.height=Math.ceil(height)+2*margin;
    const pad=margin*(Math.abs(cos)+Math.abs(sin))/k;
    const [l,t,r,b]=frame.bounds,visible=frame,output=ctx;
    try{
      frame={...frame,width:bitmap.width,height:bitmap.height,x:x+margin,y:y+margin,
        centerX:frame.centerX+margin,centerY:frame.centerY+margin,bounds:[l-pad,t-pad,r+pad,b+pad]};
      ctx=bitmap.getContext('2d');
      paintFrame();
      cameraPreview=shot={bitmap,k,angle,x:frame.x,y:frame.y};
    }finally{frame=visible;ctx=output;}
    left=top=-margin;ratio=1;
  }
  ctx.setTransform(ratio,0,0,ratio,left,top);ctx.drawImage(shot.bitmap,0,0);
}
function draw(cameraOnly=false){
  if(drawDepth){drawPending=true;return;}
  if(pendingMapCopy!==null){cancelIdleCallback(pendingMapCopy);pendingMapCopy=null;}
  if(!$('schedulePanel').hidden)return;
  layout();
  updateBotanicalControls();
  if(!frame.k)return;
  if(cameraOnly===true&&previewTimer&&mobileQuery.matches&&gardenView&&!timer&&!traceId){
    paintMovingCamera();
  }else{
    if(cameraPreview){cameraPreview.bitmap.width=0;cameraPreview=null;}
    paintFrame();
  }
  const k=frame.k;
  const scaleFeet=[50,25,10,5,2,1,.5,.25,.1].find(ft=>ft*k<=112)??.1;
  const scale=$('mapScale');
  if(scale.textContent!==scaleFeet+' ft')scale.textContent=scaleFeet+' ft';
  scale.parentElement.style.setProperty('--scale-width',scaleFeet*k+'px');
}
function locationPin(point){
  const k=frame.k;
  ctx.save();
  circle(...point,7/k);
  ctx.lineWidth=4.5/k;ctx.strokeStyle='#183a33';ctx.stroke();
  ctx.lineWidth=2.5/k;ctx.strokeStyle='#fffef5';ctx.stroke();
  circle(...point,2/k);ctx.fillStyle='#fffef5';ctx.fill();
  ctx.strokeStyle='#163b31';ctx.lineWidth=1/k;ctx.stroke();ctx.restore();
}
function paintFrame(){
  const {dpr,k,x,y,cos,sin}=frame;
  const heatMode=mode==='water'||rootView()||(mode==='study'&&view!=='shadows')||
    (inGuide()&&guideOverlays.some(layerOn));
  const pos=mode==='study'?sun(date,minute):null;
  const key=backingKey(),saved=key&&mapBackings.get(mode);
  if(key&&saved?.key===key){
    ctx.setTransform(1,0,0,1,0,0);
    ctx.drawImage(saved.canvas,0,0);
    ctx.setTransform(cos*k*dpr,sin*k*dpr,-sin*k*dpr,cos*k*dpr,x*dpr,y*dpr);
  }else{
    paintMapBase(heatMode,pos);
    if(key)rememberMapBase(key,saved);
  }
  if($('setbacks').checked&&(!inGuide()||layerOn('guideRings')))drawSetbacks(k);
  if(gardenView&&spacingView()){
    if(rootPoint&&mode==='edit'){
      locationPin(rootPoint);
    }
    updateSpacingReadout();
  }
  if(!heatMode&&gardenView&&mode==='edit'&&highlightedPlants.size&&!(rootView()&&selected))drawGardenPlantMarkers();
  if(plantMapActive())seasonalSelection();
  if(mode==='site')drawSiteEdit();
  else if(mode==='study'&&traceId)drawTrace(pos);
  for(const o of observations){
    ctx.fillStyle='#af6b3b';ctx.strokeStyle='#fffdf3';ctx.lineWidth=1.1/k;
    circle(...o.point,3.1/k);ctx.fill();ctx.stroke();
  }
  drawPieces();paintPlan();drawTrial();paintEcology();paintHistory();
  if(ecoPreview){
    const p=ecoPreview,r=Math.max(13/frame.k,p.width/2);
    circle(p.x,p.y,r+4/frame.k);ctx.fillStyle='#fffef8';ctx.fill();
    globalThis.GardenArt.draw(ctx,plantStyle(p),p.x,p.y,r,r*frame.k,'replacement','summer');
  }
  if(areaMode)drawArea();
  else if(tool==='measure'){
    const markers=touchMeasure?.points??measurement;
    const [start,end=measurementTouchUI?null:hover]=markers;
    if(start&&end){
      ctx.strokeStyle='#946035';ctx.fillStyle='#5f422d';ctx.lineWidth=1.2/k;
      ctx.beginPath();ctx.moveTo(...start);ctx.lineTo(...end);ctx.stroke();
      ctx.font=`600 ${11/k}px system-ui`;ctx.textAlign='center';
      ctx.fillText(Math.hypot(end[0]-start[0],end[1]-start[1]).toFixed(1)+' ft',(start[0]+end[0])/2,(start[1]+end[1])/2-7/k);
    }
    if(touchMeasure?.tip){
      ctx.strokeStyle='#614326';ctx.lineWidth=1.5/k;ctx.setLineDash([3/k,3/k]);
      ctx.beginPath();ctx.moveTo(...touchMeasure.tip);ctx.lineTo(...touchMeasure.finger);ctx.stroke();ctx.setLineDash([]);
    }
    for(const p of measurementTouchUI?markers:start&&end?[start,end]:[]){
      if(measurementTouchUI){
        const active=touchMeasure?.tip===p;
        ctx.strokeStyle='#fffdf3';ctx.fillStyle=active?'#9a5427':'#664425';ctx.lineWidth=2.5/k;
        circle(...p,(active?9:7)/k);ctx.fill();ctx.stroke();
        ctx.fillStyle='#fffdf3';circle(...p,2/k);ctx.fill();
      }else{circle(...p,2.8/k);ctx.fill();}
    }
  }
  if(spot&&(mode==='study'||mode==='water')){
    locationPin(spot);
  }
}
// Limit resident heat fields on phones. Older studies remain in IndexedDB.
const studyCache=new Map();
let skyScene='',skySamples=[];
let calculation=null,launchTimer,pendingStudyKey='',paintedStudy=null;
function metric(){return view==='shadows'?'beam':$('heatColor').value;}
function lightSum(data,i,part,field){
  return (part==='pm'?0:data['am'+field][i])+(part==='am'?0:data['pm'+field][i]);
}
function valuesAt(data,i,part=$('part').value,type=metric()){
  if(type==='relative'||type==='energy'){
    const energy=lightSum(data,i,part,'Direct')+lightSum(data,i,part,'Sky');
    const clear=lightSum(data,0,part,'Clear');
    return type==='energy'?energy:clear?Math.min(100,100*energy/clear):0;
  }
  if(type==='weighted')return (part==='pm'?0:data.amLoad[i])+(part==='am'?0:data.pmLoad[i]*1.5+data.hotPM[i]*.5);
  return lightSum(data,i,part,type==='hours'?'Open':type==='dapple'?'D':'');
}
// Fixed, non-linear stops give the lowest exposures more space on the scale.
// No normalization by the brightest spot, season or selected time window.
const heatPalette=[[29,19,65],[62,44,121],[73,79,167],[44,125,182],[26,166,173],
  [107,202,169],[201,218,121],[253,183,77],[255,221,98],[255,251,208]];
const heatStops={
  relative:[0,2,5,10,15,25,40,60,80,100],
  energy:[0,.05,.15,.3,.6,1,2,3,5,8],
  hours:[0,.1,.25,.5,1,2,3,4,6,10]
};
const metricTitle={relative:'Sun + sky · % of open light',energy:'Sun + sky · kWh/m²',beam:'Sun equivalent',hours:'Unobstructed sun',dapple:'Dappled light',weighted:'Exposure score'};
function heatIndex(value,type){
  const stops=heatStops[type]||heatStops.hours;
  let i=0;
  while(i<stops.length-2&&value>stops[i+1])i++;
  return i+clamp((value-stops[i])/(stops[i+1]-stops[i]),0,1);
}
function paintHeatPixel(pixels,offset,value,type){
  const index=heatIndex(value,type),i=Math.min(heatPalette.length-2,Math.floor(index)),mix=index-i;
  const a=heatPalette[i],b=heatPalette[i+1];
  for(let c=0;c<3;c++)pixels[offset+c]=Math.round(a[c]+(b[c]-a[c])*mix);
  pixels[offset+3]=255;
}
function heatRGB(value,type=metric()){
  const pixel=[];
  paintHeatPixel(pixel,0,value,type);
  return pixel.slice(0,3);
}
function paintHeat(){
  if(!cache||view==='shadows')return;
  const part=$('part').value,type=metric();
  if(paintedStudy?.cache===cache&&paintedStudy.part===part&&paintedStudy.type===type)return;
  const image=color.createImageData(gridW,gridH);
  for(let i=0;i<total;i++){
    if(!onLot[i])continue;
    paintHeatPixel(image.data,i*4,valuesAt(cache,i,part,type),type);
  }
  color.putImageData(image,0,0);
  paintedStudy={cache,part,type};
}
// Keep a two-cell perimeter around the garden for edge sampling. All
// off-site obstacles still contribute to each ray, even outside these spans.
const studySpans=new Int32Array(gridH*2);
for(let row=0;row<gridH;row++){
  let a=gridW,b=0;
  for(let j=Math.max(0,row-2);j<=Math.min(gridH-1,row+2);j++)
    for(let x=0;x<gridW;x++)if(onLot[j*gridW+x]){a=Math.min(a,x);b=Math.max(b,x+1);}
  studySpans[2*row]=row*gridW+Math.max(0,a-2);
  studySpans[2*row+1]=row*gridW+Math.min(gridW,b+2);
}
const studyGrid={x:rect.x+cell/2,y:rect.y+cell/2,w:gridW,h:gridH,step:cell,spans:studySpans};
let activeKey='';
function cancelStudy(){
  request++;
  clearTimeout(launchTimer);
  calculation?.terminate();
  calculation=null;pendingStudyKey='';
}
// Divide independent rows among a small number of background workers.
// Each cell still integrates every date in order. Splitting by day instead
// would change accumulation precision. Leave capacity for touch and painting.
function startStudyJobs(input,progress,complete,fail){
  const {grid,samples,sky}=input;
  const cores=navigator.hardwareConcurrency||2;
  const limit=navigator.deviceMemory<4?1:cores>=8?3:cores>=4?2:1;
  const count=samples.length===1?1:Math.min(grid.h,limit);
  const jobs=[],done=new Uint16Array(count),skyBands=new Map();
  const fields=count>1?newStudy(grid.w*grid.h):null;
  let active=true,remaining=count;
  function terminate(){
    active=false;
    for(const worker of jobs)worker.terminate();
  }
  function error(){
    if(!active)return;
    terminate();fail();
  }
  try{
    for(let j=0;j<count;j++){
      const top=Math.floor(j*grid.h/count),bottom=Math.floor((j+1)*grid.h/count);
      const start=top*grid.w,end=bottom*grid.w;
      const worker=studyWorker();
      jobs.push(worker);
      worker.onerror=worker.onmessageerror=error;
      worker.onmessage=({data})=>{
        if(!active)return;
        done[j]=data.done??samples.length;
        if(!data.result){progress(Math.min(...done));return;}
        if(count===1){complete(data.result,data.sky);return;}
        for(const [name,field] of Object.entries(data.result)){
          if(name.endsWith('Clear'))fields[name][0]=field[0];
          else fields[name].set(field,start);
        }
        for(const [phase,part] of data.sky){
          if(!skyBands.has(phase))skyBands.set(phase,new Float32Array(grid.w*grid.h));
          skyBands.get(phase).set(part,start);
        }
        if(!--remaining)complete(fields,[...skyBands]);
      };
      worker.postMessage({...input,
        grid:{...grid,h:bottom-top,y:grid.y+top*grid.step,spans:grid.spans.slice(2*top,2*bottom).map(i=>i-start)},
        sky:sky.map(([phase,field])=>[phase,field.slice(start,end)])
      });
    }
  }catch(e){terminate();throw e;}
  return {terminate};
}
async function refreshHeat(){
  const guide=inGuide()||Boolean(gardenView&&mode==='edit'&&(pending||movingPlant));
  if(gardenView&&mode!=='study'&&!guide)return;
  const busy=$('busy');
  if(mode==='site'||(!guide&&view==='shadows'&&(gardenView||!spot))){
    cancelStudy();busy.textContent='';return;
  }
  const windowMode=guide?'summer':activeMode();
  const samples=datesFor(windowMode,guide?reportDate:dateControlsEnabled()?date:reportDate);
  const objects=model().filter(p=>!movingPlant||p.id!==movingPlant),structures=shadeStructures(),terrain=native.terrain;
  const scene=JSON.stringify([terrain,...shadowGeometry(objects,structures)]);
  const scope=JSON.stringify([studyCacheVersion,gardenLot,rect.x,rect.y,cell,gridW,gridH])+scene;
  const keyFor=days=>scope+JSON.stringify(days);
  const key=keyFor(samples);
  if(pendingStudyKey===key&&guide===pendingGuide)return;
  pendingGuide=guide;
  if(guide&&guideStudy?.key!==key)guideStudy=null;
  cancelStudy();
  const id=request;
  activeKey=key;
  cache=studyCache.get(key)||null;
  function remember(k,result){
    result.key=k;
    studyCache.delete(k);studyCache.set(k,result);
    if(studyCache.size>(mobileQuery.matches?5:12))studyCache.delete(studyCache.keys().next().value);
  }
  function finish(result){
    if(id!==request)return;
    calculation?.terminate();calculation=null;
    pendingStudyKey='';
    cache=result;
    remember(key,cache);
    busy.textContent='';
    if(guide){prepareGuide(cache);updateGardenCard();}
    else{paintHeat();renderSpot();}
    draw();
  }
  if(cache){studyCache.delete(key);finish(cache);return;}
  pendingStudyKey=key;
  busy.textContent='Loading sunlight…';
  const persisted=await readStudy(key);
  if(id!==request)return;
  if(persisted){finish(persisted);return;}
  const shared=await readSharedStudy(key,()=>newStudy(total));
  if(id!==request)return;
  if(shared){void writeStudy(key,shared);finish(shared);return;}
  // Grid and site dimensions are fixed for this document. Compare actual
  // obstacle geometry so edits and draft simulations can never share old sky.
  if(skyScene!==scene){skyScene=scene;skySamples=[];}
  busy.textContent='Calculating '+(samples.length===1?date:'sunlight')+'…';
  let completedDays=0;
  const progress=n=>{busy.textContent='Calculating sunlight · '+Math.round((completedDays+n)/samples.length*100)+'%';};
  function complete(result){
    if(id!==request)return;
    void writeStudy(key,result);
    void writeSharedStudy(key,result);
    finish(result);
  }
  // A year is a day-weighted sum of the four actual seasonal studies.
  // Reuse any completed season and keep each new one even if the user
  // changes views partway through a long annual calculation.
  const annual=windowMode==='year'?newStudy(total):null;
  const batches=annual?['winter','spring','summer','fall'].map(s=>datesFor(s,reportDate)):[samples];
  const weight=days=>days.reduce((s,d)=>s+sampleWeight(d),0);
  const totalDays=weight(samples);
  async function nextBatch(){
    if(id!==request)return;
    const batch=batches.shift(),batchKey=annual?keyFor(batch):key;
    function take(result,fresh){
      if(id!==request)return;
      calculation?.terminate();calculation=null;
      if(!annual){complete(result);return;}
      remember(batchKey,result);
      if(fresh)void writeStudy(batchKey,result);
      const scale=weight(batch)/totalDays;
      for(const [name,dest] of Object.entries(annual)){
        const src=result[name];
        for(let i=0;i<dest.length;i++)dest[i]+=src[i]*scale;
      }
      completedDays+=batch.length;progress(0);
      if(batches.length)void nextBatch();
      else complete(annual);
    }
    if(annual){
      const saved=studyCache.get(batchKey)||await readStudy(batchKey);
      if(id!==request)return;
      if(saved){take(saved,false);return;}
    }
    async function fallback(){
      if(id!==request)return;
      calculation?.terminate();calculation=null;
      const result=newStudy(total),skyCache=new Map(skySamples),days=weight(batch);
      for(const day of batch){
        await new Promise(r=>setTimeout(r,0));
        if(id!==request)return;
        integrateDay(studyGrid,day,objects,structures,terrain,result,sampleWeight(day)/days,5,skyCache);
      }
      take(result,true);
    }
    try{
      calculation=startStudyJobs({grid:studyGrid,samples:batch,objects,structures,terrain,sky:skySamples},
        progress,(result,sky)=>{
          if(id!==request)return;
          skySamples=sky;
          take(result,true);
        },fallback);
    }catch{fallback();}
  }
  launchTimer=setTimeout(nextBatch,view==='day'?55:0);
}
function renderSpot(){
  if(gardenView)gardenReadout=null;
  $('viewSummary').style.removeProperty('--sample');
  const marker=$('selectedLight');
  if(marker)marker.hidden=true;
  if(!spot){$('spot').innerHTML='<p class="muted">Select a planting location to inspect sun exposure.</p>';updateMapActions();return;}
  if(gardenView&&view==='shadows'){
    const light=shadeAt(spot,sun(date,minute),date,model(),shadeStructures(),native.terrain);
    const amount=Math.round((1-light.blocked)*100);
    gardenReadout={
      title:light.night?'Sun below the horizon':amount>90?'Direct sun':amount<10?'In shade':'Filtered sun',
      detail:light.night?timeLabel(minute):timeLabel(minute)+' · '+amount+'% of direct sun'
    };
    $('spot').innerHTML='<div id="shadowReading"></div>';
    renderShadowReading(light);
    updateMapActions(gardenReadout.detail);
    return;
  }
  const i=clamp(Math.floor((spot[0]-rect.x)/cell),0,gridW-1)+gridW*clamp(Math.floor((spot[1]-rect.y)/cell),0,gridH-1);
  if(!cache||cache.key!==activeKey){updateMapActions('Calculating sunlight…');$('spot').innerHTML='<p class="muted">Calculating sun exposure…</p><div id="shadowReading"></div>';renderShadowReading();return;}
  const nearby=observations.filter(o=>Math.hypot(o.point[0]-spot[0],o.point[1]-spot[1])<7);
  const part=$('part').value,type=metric(),v=valuesAt(cache,i),beam=valuesAt(cache,i,part,'beam'),open=valuesAt(cache,i,part,'hours');
  const am=valuesAt(cache,i,'am'),pm=valuesAt(cache,i,'pm');
  const relative=valuesAt(cache,i,part,'relative'),energy=valuesAt(cache,i,part,'energy');
  const diffuse=lightSum(cache,i,part,'Sky'),dapple=valuesAt(cache,i,part,'dapple');
  const pct=type==='relative',split=part!=='both';
  const unit=pct?'%':type==='energy'?' kWh/m²':type==='weighted'?' pts':' h';
  const format=n=>n.toFixed(pct?1:2)+unit;
  const band=labels[category(beam)];
  const label=pct?'Open light':type==='energy'?'Sun + sky':type==='beam'&&!split?band:metricTitle[type];
  if(marker){
    marker.hidden=false;
    marker.style.left=100*heatIndex(v,type)/(heatPalette.length-1)+'%';
    marker.title='Selected spot · '+format(v);
  }
  if(gardenView){
    const partLabel=part==='am'?'Morning':part==='pm'?'Afternoon':band;
    const hoursText=n=>{
      const rounded=Math.round(n*12)*5;
      if(rounded===0&&n>0)return 'Under 5 min';
      if(rounded<60)return rounded+' min';
      return Math.floor(rounded/60)+' h'+(rounded%60?' '+rounded%60+' min':'');
    };
    const detail=hoursText(beam)+' sun equivalent'+(activeMode()==='day'?'':' per day')+
      (dapple>=.083?' including filtered light':'');
    $('viewSummary').style.setProperty('--sample',(100*heatIndex(v,type)/(heatPalette.length-1))+'%');
    gardenReadout=type==='beam'?{title:partLabel,detail}:
      {title:label+' · '+format(v),detail:(split?partLabel+' · ':'')+detail};
  }
  updateMapActions(pct?format(v)+' of open light · '+beam.toFixed(2)+' h':label+' · '+format(v));
  const morning=pct?valuesAt(cache,i,'am','energy'):am,afternoon=pct?valuesAt(cache,i,'pm','energy'):pm;
  $('spot').innerHTML=`<h2>Selected spot · ${activeMode()==='day'?date:'Daily mean'}${split?part==='am'?' · AM':' · PM':''}</h2>
    <strong>${pct?format(v)+' of open light':label+' · '+format(v)}</strong>
    <div class="sunbar" title="Morning and afternoon contributions"><i style="width:${100*morning/(morning+afternoon||1)}%"></i><b style="width:${100*afternoon/(morning+afternoon||1)}%"></b></div>
    <p class="reading">Morning ${format(am)} · Afternoon ${format(pm)}</p>
    <p class="reading">${split?'':band+' · '}${beam.toFixed(2)} h sun equivalent · ${open.toFixed(2)} h unobstructed</p>
    <p class="reading">Dappled light estimate · ${dapple.toFixed(2)} h with 10–90% transmission. Included in sun equivalent.</p>
    <p class="reading">${pct?'':relative.toFixed(1)+'% of open light · '}${energy.toFixed(2)} kWh/m² total<br>${(energy-diffuse).toFixed(2)} direct + ${diffuse.toFixed(2)} sky</p>
    <p class="muted">Clear-sky estimate · check against the garden</p>
    <div id="shadowReading"></div><div id="observedList"></div>

    <form id="observationForm"><label class="field">Yard observation<textarea name="fieldNote" rows="2" required maxlength="450" placeholder="e.g. Brief morning sun, shaded after noon"></textarea></label><button type="submit">Save observation</button></form>`;
  renderShadowReading();
  for(const o of nearby){
    const entry=document.createElement('p');entry.className='reading';
    entry.textContent=o.date+' · '+o.note;$('observedList').append(entry);
  }
  $('observationForm').onsubmit=e=>{
    e.preventDefault();
    const note=e.currentTarget.elements.fieldNote.value.trim();
    if(!note)return;
    observations.push({point:[...spot],date,note});
    save();renderSpot();toast('Yard observation saved');
  };
}
function renderShadowReading(reading){
  const panel=$('shadowReading');
  if(!panel)return;
  panel.replaceChildren();
  if(!spot||view!=='shadows')return;
  const result=reading??shadeAt(spot,sun(date,minute),date,model(),shadeStructures(),native.terrain);
  const title=document.createElement('strong');
  title.textContent=result.night?'Sun below horizon':`${timeLabel(minute)} · ${Math.round(result.blocked*100)}% modeled blockage`;
  panel.append(title);
  updateMapActions(result.night?'Sun below horizon':Math.round(result.blocked*100)+'% shade · '+timeLabel(minute));
  const lines=document.createElement('ul');
  for(const b of new Map(result.structures.map(b=>[b.name,b])).values()){
    const line=document.createElement('li');line.textContent=b.name+(b.kind==='fence'?` · ${b.height} ft, solid`:' · structure');lines.append(line);
  }
  for(const {plant,shade} of result.canopies){
    const line=document.createElement('li');
    line.textContent=`${plant.name} · ${Math.round(shade*100)}% alone · ${plant.evergreen?'evergreen':'seasonal'}`;
    lines.append(line);
  }
  if(lines.children.length)panel.append(lines);
}
function swatch(rgb,text){return `<span class="key"><i style="background:${rgb}"></i>${text}</span>`;}
function legend(){
  const live=view==='shadows',type=metric(),part=$('part').value;
  const windowText=part==='both'?'Sunrise to sunset':part==='am'?'Sunrise to noon':'Noon to sunset';
  const period=activeMode()==='day'?new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(date)):
    ({spring:'Spring · Mar–May',summer:'Summer · Jun–Aug',fall:'Fall · Sep–Nov',winter:'Winter · Jan, Feb & Dec',year:'Annual · Jan–Dec'}[activeMode()]+' '+reportDate.slice(0,4));
  if(live){
    $('legend').innerHTML=swatch('#dbe4bc','Unobstructed')+swatch('#8a987d','Structure shade')+swatch('#a1af8a','Canopy shade')+($('dapple').checked?swatch('#b1ba99','Filtered light'):'');
  }else{
    const stops=heatStops[type]||heatStops.hours;
    const ticks=[0,2,4,6,8,9];
    const suffix=type==='relative'?'%':type==='energy'?' kWh/m²':type==='weighted'?' pts':' h';
    const ramp=heatPalette.map(rgb=>'rgb('+rgb+')').join(',');
    const scale=ticks.map(j=>'<span style="left:'+(100*j/9)+'%">'+stops[j]+'</span>').join('');
    const key=type==='beam'&&part==='both'?
      ['0–½','½–2','2–4','4–6','6+'].map((text,i)=>swatch('rgb('+heatRGB([.2,1.2,3,5,8][i],type)+')',labels[i]+' · '+text+' h')).join(''):'';
    $('legend').innerHTML='<div class="heat-caption"><b>'+(type==='relative'?'Share of open light':type==='energy'?'Solar energy':metricTitle[type])+'</b><span>'+suffix.trim()+'</span></div>'+
      '<div class="spectrum" style="background:linear-gradient(90deg,'+ramp+')"><i id="selectedLight" hidden></i></div><div class="heat-scale">'+scale+'</div>'+key;
  }
  const notes={
    relative:'Direct sun and skylight as a share of open ground for the same dates and hours. Select a spot for its shade band and dappled hours. Use kWh/m² to compare energy.',
    energy:'Clear-sky energy per square meter, including filtered sun and diffuse skylight. Morning and afternoon add to the daily total.',
    weighted:'Relative score using sun angle and transmitted light. Afternoon counts 1.5×, rising to 2× from 2–6 pm in May–September.',
    hours:'Only rays that miss every crown and structure count. Bare branches can filter light even where this reads zero.',
    dapple:'Time with 10–90% of the direct beam passing through crowns. This estimates filtered light. It overlaps sun equivalent hours.',
    beam:'One hour at 50% transmission contributes 0.5 h. Excludes diffuse sky. Shade bands are planting guides.'
  };
  $('legendNote').textContent=live?'Choose a tree in the trace menu to inspect its projected shadow. Darkness shows relative blockage.':notes[type];
  $('timelineHint').textContent=live?'':period+'  ·  '+windowText+'  ·  '+metricTitle[type]+(activeMode()==='day'||type==='relative'?'':' per day');
}
function syncTimelineControls(){
  const live=view==='shadows',locked=!dateControlsEnabled();
  for(const id of ['play','time'])$(id).disabled=!live;
  for(const id of ['dateSlider','date','today'])$(id).disabled=locked;
  $('timeline').classList.toggle('time-locked',!live);
  $('timeline').classList.toggle('date-locked',locked);
  $('heatColorField').hidden=live;
  // A daylight window filters maps only. The tracker always spans the day.
  if(gardenView)$('part').closest('label').hidden=live;
  $('traceField').hidden=!live;
  $('dapple').parentElement.hidden=!live;
  if(!live)stopPlayback();
  updateTimelineSummary();
}

function timeline(keepMinute=true){
  const p=sun(date,720);
  const part=$('part').value;
  // The study window filters the heat field. It must never move the tracker clock.
  const [a,b]=daylightWindow(date,view==='shadows'&&!gardenView?part:'both').map(Math.round);
  $('time').min=a;$('time').max=b;$('time').step=1;
  minute=clamp(Math.round(keepMinute?minute:p.noon),a,b);
  $('time').value=Math.round(minute);
  $('date').value=date;
  const year=Number(date.slice(0,4)),first=Date.UTC(year,0,1);
  $('dateSlider').max=Math.round((Date.UTC(year+1,0,1)-first)/86400000)-1;
  $('dateSlider').value=Math.round((Date.parse(date)-first)/86400000);
  $('daylight').textContent=timeLabel(a)+' – '+timeLabel(b);
  $('clock').textContent=timeLabel(minute);
  updateTimelineSummary();
  const position=sun(date,minute);
  $('sun-alt').textContent=`${position.zone} · ${position.altitude.toFixed(1)}° sun elevation`;
  $('gardenClock').textContent=timeLabel(minute)+' '+position.zone;
  $('gardenTime').setAttribute('aria-valuetext',$('gardenClock').textContent);
  $('gardenSunAngle').textContent=position.altitude>0
    ?`${position.altitude.toFixed(1)}° elevation · ${position.azimuth.toFixed(1)}° azimuth`
    :'Sun below horizon';
  const level=shadowProjection(position),site=shadowProjection(position,native.terrain);
  $('gardenFenceLength').textContent=level&&site
    ?`An 8 ft fence projects ${(8*level.run).toFixed(1)} ft on level ground and ${(8*site.run).toFixed(1)} ft on the average site grade. Distances follow the shadow direction.`
    :level?'At this angle the sun is below the modeled grade.':'Shadow lengths appear when the sun is above the horizon.';
}
function changeDate(value){
  if(!dateControlsEnabled()||!/^\d{4}-\d{2}-\d{2}$/.test(value)||!Number.isFinite(Date.parse(value)))return;
  if(value===date)return;
  date=value;timeline();legend();refreshHeat();renderSpot();draw();
}
function createField(label,key,type='text',step='1',min='0',max='250'){
  return `<label class="field">${label}<input name="${key}" type="${type}" ${type==='number'?`min="${min}" max="${max}" step="${step}" required`:''}></label>`;
}
function selectField(label,key,values){return `<label class="field">${label}<select name="${key}">${values.map(v=>`<option value="${v}">${v[0].toUpperCase()+v.slice(1)}</option>`).join('')}</select></label>`;}
let editorDeferred=false;
function renderEditor(){
  editorDeferred=false;
  const p=editablePlants().find(p=>p.id===selected);
  const f=$('details');
  const isDraft=mode==='plan';
  if(!p){f.replaceChildren();return;}
  if(mode!=='study')$('editor').open=true;
  const draftActions=isDraft?'<div class="draft-plant-actions"><button type="button" id="markPlanted">Mark as planted</button></div>':'';
  const varietyControl=gardenView&&!isDraft?`<div class="garden-variety-control"><div id="editPlantVarietyStatus"></div><button type="button" id="editPlantVariety"></button></div>`:'';
  f.innerHTML=draftActions+varietyControl+createField(gardenView?'Display name':'Name','name')+createField('Botanical name','botanical')+createField('Garden location','location')+
   `<div class="row">${selectField('Symbol','kind',['tree','shrub','mass','grass','fern','perennial'])}${isDraft?'':selectField('Status','status',['existing','proposed'])}
   ${createField('Height (ft)','height','number','any')}${createField('Width (ft)','width','number','any','.01')}
   ${createField('Canopy starts (ft)','crownBase','number','any')}${createField('Mature width (ft)','matureWidth','number','any','.01')}
   ${createField('Leaf-on density (%)','density','number','1','0','100')}${createField('Leaf-off density (%)','leafOffDensity','number','1','0','100')}${createField('Trunk diameter (in)','trunkDiameter','number','any','0','250')}${createField('Shrub override (ft)','clearance','number','any','0','150')}${createField('Tree clearance override (ft)','treeClearance','number','any','0','150')}</div>
   <div class="checks"><label><input name="evergreen" type="checkbox"> Evergreen</label><label><input name="groundCrown" type="checkbox"> Broad, low foliage</label><label><input name="neighbor" type="checkbox"> Outside garden</label><label><input name="estimated" type="checkbox"> Estimated dimensions</label></div>
   <label class="field">Notes<textarea name="note" rows="2"></textarea></label>
   <div class="actions"><button class="primary" type="submit">Save changes</button><button type="button" class="danger" id="deletePlant">Remove</button></div>`;
  const treeFields=['trunkDiameter','clearance','treeClearance'];
  const updateTreeFields=()=>{for(const key of treeFields)f.elements[key].closest('label').hidden=f.elements.kind.value!=='tree';};
  f.elements.kind.onchange=updateTreeFields;
  f.elements.trunkDiameter.required=false;
  f.elements.trunkDiameter.placeholder='Optional';
  f.elements.trunkDiameter.value=p.trunkDiameter??'';
  f.elements.clearance.required=false;
  f.elements.clearance.placeholder='Automatic';
  f.elements.clearance.value=hasShrubClearanceOverride(p)?p.clearance:'';
  f.elements.treeClearance.required=false;
  f.elements.treeClearance.placeholder='Automatic';
  f.elements.treeClearance.value=hasTreeClearanceOverride(p)?p.treeClearance:'';
  for(const key of ['name','botanical','location','kind','status','height','width','crownBase','matureWidth','note'])if(f.elements[key])f.elements[key].value=p[key]??'';
  updateTreeFields();
  f.elements.density.value=Math.round(p.density*100);
  f.elements.leafOffDensity.value=Math.round((p.leafOffDensity??p.density*.17)*100);
  for(const key of ['evergreen','groundCrown','neighbor','estimated'])f.elements[key].checked=!!p[key];
  $('deletePlant').onclick=removeSelectedPlant;
  if(gardenView&&!isDraft){
    updateEditorVariety(p);
    $('editPlantVariety').onclick=()=>showVarietyPicker(p,true);
    const nameField=f.elements.name;
    nameField.placeholder='Name shown on the map';
    const extra=document.createElement('details');
    extra.className='garden-extra';
    const summary=document.createElement('summary');
    summary.textContent='More plant details';
    extra.append(summary);
    const checks=f.querySelector('.checks');
    for(const key of ['kind','status','matureWidth','crownBase','density','leafOffDensity','trunkDiameter','clearance','treeClearance']){
      extra.append(f.elements[key].closest('label'));
    }
    extra.append(checks);
    extra.addEventListener('invalid',()=>{extra.open=true;},true);
    f.insertBefore(extra,f.querySelector('.actions'));
  }
  if(isDraft)$('markPlanted').onclick=()=>{if(f.reportValidity())savePlantDetails(f,true);};

}
function updateEditorVariety(plant){
  const status=$('editPlantVarietyStatus');
  if(!status)return;
  status.textContent=plant.varietyName?'Linked to '+plant.varietyName:'No variety linked';
  $('editPlantVariety').textContent=plant.varietyName?'Change variety':'Link a variety';
  $('details').elements.botanical.readOnly=Boolean(plant.varietyName);
}
$('details').onsubmit=e=>{
  e.preventDefault();
  savePlantDetails(e.currentTarget);
};
function savePlantDetails(form,planted=false){
  if(planted&&!roomForPlant(plants))return;
  const scopedPlants=editablePlants();
  const p=scopedPlants.find(p=>p.id===selected),f=form.elements;
  if(!p)return;
  const formerName=p.name,formerBotanical=p.botanical??'';
  for(const k of ['name','botanical','location','kind','status','note'])if(f[k])p[k]=f[k].value.trim();
  p.name||='Unnamed plant';
  if(f.matureWidth.valueAsNumber!==p.matureWidth)p.matureWidthManual=true;
  for(const k of ['height','width','crownBase','matureWidth'])p[k]=f[k].valueAsNumber;
  p.trunkDiameterCleared=f.trunkDiameter.value==='';
  if(p.trunkDiameterCleared)delete p.trunkDiameter;
  else p.trunkDiameter=f.trunkDiameter.valueAsNumber;
  p.shrubClearanceManual=f.clearance.value!=='';
  p.clearance=p.shrubClearanceManual?f.clearance.valueAsNumber:p.kind==='tree'?4:0;
  if(f.treeClearance.value===''){
    delete p.treeClearance;delete p.treeClearanceManual;
  }else{
    p.treeClearance=f.treeClearance.valueAsNumber;p.treeClearanceManual=true;
  }
  p.crownBase=Math.min(p.crownBase,p.height);f.crownBase.value=p.crownBase;
  p.density=f.density.valueAsNumber/100;
  p.leafOffDensity=f.leafOffDensity.valueAsNumber/100;
  for(const k of ['evergreen','groundCrown','neighbor','estimated'])p[k]=f[k].checked;
  if(gardenView){
    if(!p.varietyName&&plantKey(p.name)!==plantKey(formerName)){
      const item=inventory.find(item=>plantKey(item.name)===plantKey(p.name));
      if(item){
        p.inventoryKey=item.key;
        if(p.botanical===formerBotanical&&item.botanical)p.botanical=item.botanical;
      }else{
        delete p.inventoryKey;
      }
    }
    plantHighlight=plantEntryFor(p);
  }
  if(mode==='plan'&&planted){
    scopedPlants.splice(scopedPlants.indexOf(p),1);
    p.status='existing';
    plants.push(p);
    selected=null;
    closeGardenPanel();save();renderEditor();toast(p.name+' added to the yard');
  }else{
    save();if(gardenView)closeGardenPanel();toast('Plant updated');
  }
}
function undoEntryIndex(){
  const draftId=mode==='plan'?activeDraftId:null;
  if(mode==='plan'&&!draftVisible)return -1;
  return removedPlants.findLastIndex(entry=>entry.draftId===draftId);
}
function removeSelectedPlant(){
  const scopedPlants=editablePlants();
  const index=scopedPlants.findIndex(p=>p.id===selected);
  if(index<0)return;
  const [plant]=scopedPlants.splice(index,1);
  const log=!workingPlan&&mode==='edit'&&!plant.neighbor?eventEco(plant,'removed'):null;
  removedPlants.push({plant,index,logId:log?.id,draftId:mode==='plan'?activeDraftId:null});
  if(removedPlants.length>30)removedPlants.shift();
  if(gardenView){closeGardenPanel();recentRemoval=true;plantHighlight=null;}
  selected=null;save();renderEditor();
  if(!gardenView)toast(`Removed ${plant.name}`);
}
function undoPlantRemoval(){
  const index=undoEntryIndex();
  if(index<0)return;
  if(!roomForPlant(editablePlants()))return;
  const [entry]=removedPlants.splice(index,1);
  editablePlants().splice(entry.index,0,entry.plant);
  if(entry.logId)ecoData.events=ecoData.events.filter(e=>e.id!==entry.logId&&e.siteId!==entry.logId);
  if(gardenView)plantHighlight=plantEntryFor(entry.plant);
  selected=entry.plant.id;save();renderEditor();
  toast(`Restored ${entry.plant.name}`);
}
$('undoDelete').onclick=undoPlantRemoval;
let plantOptionsKey='';
function renderList(){
  const list=$('plantList'),items=editablePlants();
  const key=JSON.stringify(items.map(p=>[p.id,p.name]));
  if(key!==plantOptionsKey){
    const sorted=[...items].sort((a,b)=>gardenNameOrder(a.name,b.name));
    list.replaceChildren(new Option('Choose from map or list',''),...sorted.map(p=>new Option(p.name,p.id)));
    plantOptionsKey=key;
  }
  list.value=selected??'';
  $('undoDelete').disabled=undoEntryIndex()<0;
}
function choose(id){
  selected=id;
  if(id)rootPoint=null;
  if(mode==='edit'){
    const plant=plants.find(p=>p.id===id);
    const cached=plant&&gardenView&&!plant.neighbor&&plantResultsCache?.byKey.get(mappedPlantKey(plant));
    plantHighlight=cached?.entry??plantEntryFor(plant);
    if(gardenView)recentRemoval=false;
  }
  renderList();
  // The compact plant card doesn't use the full hidden editing form.
  if(gardenView&&mode==='edit'&&!gardenDialog.open)editorDeferred=true;
  else renderEditor();
  renderMyPlants();
  updateMapActions();
  draw();
}
function startPlant(values,{keepHighlight=false}={}){
  if(ecoActive)ecologyMode(false);
  rootPoint=null;
  if(gardenView){
    closeGardenPanel();
    selected=null;
    if(!keepHighlight){plantHighlight=null;highlightedPlants.clear();}
    values={...values,status:'existing'};
    $('canopies').checked=true;
  }
  if(mode==='plan'&&!activeDraft()){
    showGardenPanel('draftPanel','Draft layouts');

    $('draftPanel').open=true;
    editDraftName();
    return;
  }
  if(mode==='plan'&&!draftVisible){
    draftVisible=true;
    renderDraftPanel();renderList();
    refreshHeat();
  }
  $('palette').open=true;
  setTool('select');movingPlant=null;pending=values;startTrial();
  updateClearanceControls();
  if(mobileQuery.matches)setSheet(null);
  updateMapActions();draw();
  $('placement').textContent=`Click the map to place ${values.name}, or drag a catalog result onto the map.`;
}
function catalogPlant([name,botanical,height,width,kind,evergreen,sunNeed,waterNeed,nurseryUrl]){
  return {name,botanical,height,width,matureWidth:width,spacingFromLibrary:true,kind,evergreen,status:'proposed',crownBase:kind==='tree'?Math.round(height*.36):0,density:.65,clearance:kind==='tree'?4:0,treeClearance:kind==='tree'?12:0,neighbor:false,estimated:true,sunNeed,waterNeed,note:nurseryUrl?'Mature dimensions from ServeScape. '+nurseryUrl:'Starter estimate. Check the species and cultivar before planting.'};
}
const spacingDefaults={
  perennial:['Flower',4],fern:['Fern',6],grass:['Grass',6],mass:['Ground cover',3],
  shrub:['Shrub',10],tree:['Small tree',12]
};
const spacingChoices=new Map();
const spacingFeet=value=>Number(value.toFixed(1))+' ft';
const spacingLabel=p=>p.name;
const stockKey=p=>p.kind+'-'+plantKey(p.name);
function actualStock(p){return {...p,stock:stockSizes.get(stockKey(p))??p.stock};}
function spacingFor(p,care=careForGardenPlant(p)){
  const [sunNeed,waterNeed]=scheduleNeeds(p,matchedStock(p));
  const soil=ecoProfile(p)?.soil?.split(/, */)||care?.profile.soil||[];
  return {...spacingProfile(p,care),sunNeed:sunNeed||care?.profile.light.join(' / '),
    waterNeed:waterNeed||(care?plantWaterLevel(care.profile):''),soil,
    general:care&&!care.specific&&!p.sunNeed, named:true};
}
let spacingListKind=null;
function populateClearanceChoices(){
  const kind=$('clearanceKind').value,list=$('clearanceTree'),previous=list.value;
  if(spacingListKind===kind&&list.options.length)return;
  const examples=new Map();
  for(const p of plants){
    if(p.neighbor)continue;
    const key=mappedPlantKey(p);
    if(!examples.has(key))examples.set(key,p);
  }
  const [name,stock]=spacingDefaults[kind];
  const defaults=[{kind,name,stock}];
  if(kind==='tree')defaults.push({kind,name:'Medium tree',stock:18},{kind,name:'Large tree',stock:24});
  const names=new Map();
  function include(profile){
    if(profile.kind!==kind)return;
    const key=plantKey(profile.name);
    const previous=names.get(key);
    if(previous){
      profile.sunNeed ||= previous.sunNeed;
      profile.waterNeed ||= previous.waterNeed;
    }
    names.set(key,profile);
  }
  if(kind==='tree'){
    for(const {name,care} of plantCareChoices()){
      if(treeStockDefaults[care.profile.slug])include(spacingFor({name,kind},care));
    }
  }
  for(const row of catalog)if(row[4]===kind)include(spacingFor(catalogPlant(row)));
  for(const entry of myPlantEntries()){
    if(entry.plant.kind!==kind)continue;
    const example=examples.get(entry.key);
    include(spacingFor(example??inventoryPlant(entry,entry.stock[0])));
  }
  spacingChoices.clear();
  const choices=[...defaults,...[...names.values()].sort((a,b)=>a.name.localeCompare(b.name))];
  list.replaceChildren(...choices.map(p=>{
    const key=kind+'-'+plantKey(p.name);
    spacingChoices.set(key,p);
    return new Option(spacingLabel(p),key);
  }));
  if(spacingChoices.has(previous))list.value=previous;
  spacingListKind=kind;
}
function movingForSpacing(){
  return movingPlant?editablePlants().find(p=>p.id===movingPlant):
    move?.active&&!move.forcePan?move.target:null;
}
function clearanceCandidate(){
  const target=pending||movingForSpacing();
  if(!target&&!spacingChoices.size)populateClearanceChoices();
  return actualStock(target?spacingFor(target):spacingChoices.get($('clearanceTree').value));
}
function chooseGardenView(view){
  toggleGardenMenu(false);
  if(view==='plants'){
    $('canopies').checked=true;
    rootPoint=null;
  }
  $('rootMap').checked=view==='roots';
  $('setbacks').checked=view==='space';
  if(view!=='roots')omittedRoots.clear();
  if(view==='space'){
    populateClearanceChoices();selected=null;plantHighlight=null;highlightedPlants.clear();
    void refreshHeat();
  }else if(pendingGuide){cancelStudy();$('busy').textContent='';}
  updateClearanceControls();updateMapActions();draw();
}
function updateClearanceControls(){
  $('gardenViews').hidden=mode!=='edit';
  const view=rootView()?'roots':$('setbacks').checked?'space':'plants';
  for(const button of document.querySelectorAll('[data-garden-view]')){
    button.setAttribute('aria-pressed',String(button.dataset.gardenView===view));
  }
  $('guideTools').hidden=$('spaceOptions').hidden=!$('setbacks').checked||mode!=='edit';
  $('showCrowns').hidden=view!=='plants';
  $('viewCrowns').checked=$('treeCanopies').checked;
  $('setSpace').hidden=view!=='space';
  $('plantViewHint').textContent=view==='space'?'Tap the garden for a rating. Choose a variety to match its light and water needs.':
    view==='roots'?'Tap the soil to compare root pressure, or a tree to preview its removal.':'Tap a plant for care and sunlight details.';
  $('treeCanopies').disabled=spacingView();
  $('rootLegend').hidden=!rootView();
  $('rootHelp').hidden=!$('rootMap').checked;
  $('rootMap').closest('label').hidden=inGuide();
  $('restoreRoots').hidden=!omittedRoots.size;
  $('restoreRoots').textContent=omittedRoots.size+' omitted · Reset';
  const field=$('clearanceField');
  field.hidden=!$('setbacks').checked;
  if(field.hidden)return;
  const candidate=clearanceCandidate();
  $('spaceChoice').textContent=candidate.name+' · '+candidate.stock+' in root ball';
  const active=!!(pending||movingForSpacing());
  for(const label of field.querySelectorAll('label'))label.hidden=active&&!label.contains($('stockDiameter'));
  $('plantTypes').hidden=active;
  for(const button of $('plantTypes').children){
    button.setAttribute('aria-pressed',button.value===$('clearanceKind').value);
  }
  const input=$('stockDiameter');
  if(document.activeElement!==input){
    input.value=stockSizes.get(stockKey(candidate))??'';
    input.placeholder=candidate.stock+' in suggested';
  }
  const guide=candidate.kind==='tree'?'Tree hole · extra room for structural roots':
    candidate.kind==='shrub'?'Shrub hole · allow 4 ft from bark to hole edge':
    'Hand planting · allow 3 ft from bark to pocket edge';
  $('clearanceTip').textContent=guide+'. Move the hole if you find large roots.';
}
function setbackPlants(exclude,baseline=false){
  return [...plants,...visibleDraftPlants()].filter(p=>p!==exclude&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&(!p.neighbor||showMappedNeighbor(p))&&
    (baseline||!rootView()||!omittedRoots.has(p.id)));
}
function rootReport([x,y],exclude,baseline=false){
  const trees=setbackPlants(exclude,true);
  const ranked=trees.map(tree=>({tree,weight:rootInfluence(rootSource(tree),x,y)}))
    .sort((a,b)=>b.weight-a.weight);
  const active=ranked.filter(r=>baseline||!rootView()||!omittedRoots.has(r.tree.id));
  const sum=rows=>rows.reduce((v,r)=>v+r.weight,0);
  const score=sum(active),base=sum(ranked);
  const change=base>score&&rootBand(base)!==rootBand(score)?' (was '+rootBand(base).toLowerCase()+')':'';
  const top=active.filter(r=>r.weight>0&&r.weight>=score*.05).slice(0,2)
    .map(({tree})=>tree.name+' ('+spacingFeet(Math.hypot(tree.x-x,tree.y-y))+')').join(', ');
  return rootBand(score)+' competition'+change+(top?' · '+top:'');
}
// The root texture is clipped to the lot. Include a border for filtering
// down to a phone-sized overview, and keep every source even if off site.
const rootSpan=Array.from({length:gridH},(_,row)=>{
  let start=gridW,end=0;
  for(let y=Math.max(0,row-4);y<=Math.min(gridH-1,row+4);y++){
    for(let x=0;x<gridW;x++)if(onLot[y*gridW+x]){
      start=Math.min(start,x);end=Math.max(end,x+1);
    }
  }
  return [Math.max(0,start-4),Math.min(gridW,end+4)];
});
let rootJob=null;
function rootWork(sources=setbackPlants(movingForSpacing()).map(rootSource)){
  const key=JSON.stringify(sources.map(p=>[p.x,p.y,p.scale2,p.weight]));
  if(key===rootCacheKey){rootJob=null;return null;}
  if(rootJob?.key!==key)rootJob={key,steps:rootSteps(sources,key)};
  return rootJob;
}
// Start small batches when the user opens the chooser. The texture is
// published atomically, and only for the exact set of contributing plants.
function warmRoots(){
  const job=rootWork();
  if(!job)return;
  function advance(deadline){
    if(job!==rootJob||document.hidden||$('gardenOptions').hidden)return;
    const start=performance.now();
    while(deadline.timeRemaining()>2&&performance.now()-start<4){
      if(job.steps.next().done){rootJob=null;return;}
    }
    whenIdle(advance);
  }
  whenIdle(advance);
}
function* rootSteps(sources,key){
    const painter=rootTexture.getContext('2d'),image=painter.createImageData(gridW,gridH);
    const stops=[[0,130,201,188,125],[.06,247,220,139,145],[.25,239,144,68,155],[.5,191,70,64,165],[1,102,37,65,175]];
    // Same root influence at every cell. Reuse each column and row distance.
    const pressure=new Float64Array(total),columns=new Float64Array(gridW);
    let batch=0;
    for(const source of sources){
      if(++batch%16===0)yield;
      const {scale2,weight=1}=source;
      for(let col=0;col<gridW;col++){
        const dx=rect.x+(col+.5)*cell-source.x;
        columns[col]=scale2+dx*dx;
      }
      for(let row=0;row<gridH;row++){
        const dy=rect.y+(row+.5)*cell-source.y,dy2=dy*dy;
        const start=rootSpan[row][0],end=rootSpan[row][1];
        for(let col=start,i=row*gridW+start;col<end;col++,i++){
          const w=scale2/(columns[col]+dy2);
          pressure[i]+=weight*w*w;
        }
      }
    }
    for(let i=0;i<total;i++){
      const v=Math.min(1,pressure[i]);
      let j=1;
      while(stops[j][0]<v)j++;
      const a=stops[j-1],b=stops[j],t=(v-a[0])/(b[0]-a[0]);
      for(let c=0;c<4;c++)image.data[i*4+c]=a[c+1]+(b[c+1]-a[c+1])*t;
    }
    rootTexture.width=gridW;rootTexture.height=gridH;
    painter.putImageData(image,0,0);rootCacheKey=key;
}
function drawRootMap(k){
  const sources=setbackPlants(movingForSpacing()).map(rootSource);
  const job=rootWork(sources);
  if(job){
    while(!job.steps.next().done){ /* finish any remaining sources */ }
    rootJob=null;
  }
  ctx.save();path(ctx,gardenLot);ctx.clip();
  ctx.save();
  for(const roof of roofs){
    path(ctx,roof.points);ctx.rect(rect.x,rect.y,rect.w,rect.h);ctx.clip('evenodd');
  }
  ctx.drawImage(rootTexture,rect.x,rect.y,gridW*cell,gridH*cell);
  ctx.restore();
  ctx.lineWidth=1/k;ctx.strokeStyle='#fff9eb';ctx.fillStyle='#453126';
  if(inGuide()){ctx.restore();return;}
  for(const tree of setbackPlants(null,true))if(omittedRoots.has(tree.id)){
    circle(tree.x,tree.y,4/k);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#754531';ctx.stroke();
  }
  const focus=sources.find(p=>p.tree.id===selected);
  if(focus&&!rootPoint){
    circle(focus.x,focus.y,6/k);ctx.lineWidth=3/k;ctx.strokeStyle='#fff';ctx.stroke();
    ctx.lineWidth=1.4/k;ctx.strokeStyle='#302829';ctx.stroke();
  }
  ctx.restore();
}
let setbackEdges=null;
function setbackOutline(rings){
  // The boundary depends only on world coordinates and radii. Reuse it for
  // pans, zooms, point checks and selection, even when plants are crowded.
  const prev=setbackEdges?.rings;
  if(prev?.length===rings.length&&rings.every((r,i)=>{
    const p=prev[i];
    return r.id===p.id&&r.x===p.x&&r.y===p.y&&r.radius===p.radius;
  }))return setbackEdges.path;
  const path=new Path2D();
  for(const ring of rings)traceSetbackEdge(ring,rings,path);
  setbackEdges={rings,path};
  return path;
}
function traceSetbackEdge(ring,rings,outline){
  const {x,y,radius:r}=ring,turn=2*Math.PI;
  let arcs=[[0,turn]];
  for(const other of rings){
    if(other===ring||Math.abs(other.x-x)>r+other.radius||Math.abs(other.y-y)>r+other.radius)continue;
    const dx=other.x-x,dy=other.y-y,d=Math.hypot(dx,dy),R=other.radius;
    if(d===0&&r===R){if(other.id<ring.id)return;continue;}
    if(d+r<=R)return;
    if(d>=r+R||d+R<=r)continue;
    const half=Math.acos(clamp((d*d+r*r-R*R)/(2*d*r),-1,1));
    const start=(Math.atan2(dy,dx)-half+turn)%turn;
    const end=start+2*half;
    for(const [lo,hi] of end>turn?[[start,turn],[0,end-turn]]:[[start,end]]){
      const next=[];
      for(const [a,b] of arcs){
        if(a<lo)next.push([a,Math.min(b,lo)]);
        if(b>hi)next.push([Math.max(a,hi),b]);
      }
      arcs=next;
      if(!arcs.length)return;
    }
  }
  for(const [a,b] of arcs){
    outline.moveTo(x+r*Math.cos(a),y+r*Math.sin(a));outline.arc(x,y,r,a,b);
  }
}
function drawSetbacks(k){
  const candidate=clearanceCandidate();
  if(!candidate)return;
  ctx.save();path(ctx,gardenLot);ctx.clip();
  const rings=[];
  // Fill once so overlapping trees don't artificially darken the garden.
  ctx.beginPath();
  for(const tree of setbackPlants(movingForSpacing())){
    const {radius}=plantingSetback(tree,candidate);
    if(radius<=0)continue;
    rings.push({x:tree.x,y:tree.y,radius,id:tree.id});
    ctx.moveTo(tree.x+radius,tree.y);
    ctx.arc(tree.x,tree.y,radius,0,Math.PI*2);
  }
  if(!rootView()&&!inGuide()){ctx.fillStyle='#ec843531';ctx.fill();}
  // Stroke the exposed arcs of the union, plus the selected trunk's ring.
  const outline=setbackOutline(rings);
  ctx.lineWidth=2.5/k;ctx.strokeStyle='#fff9e8b8';ctx.stroke(outline);
  ctx.setLineDash([4/k,3/k]);ctx.lineWidth=1.55/k;ctx.strokeStyle='#a0451b';ctx.stroke(outline);
  const focus=rings.find(r=>r.id===selected);
  if(focus){
    ctx.setLineDash([]);circle(focus.x,focus.y,focus.radius);
    ctx.fillStyle='#df602327';ctx.fill();ctx.strokeStyle='#8c3012';ctx.lineWidth=2/k;ctx.stroke();
  }
  ctx.restore();
}
function spacingLimit([x,y],candidate,exclude,baseline=false){
  let limiting=null;
  for(const tree of setbackPlants(exclude,baseline)){
    const {radius}=plantingSetback(tree,candidate);
    if(!radius)continue;
    const distance=Math.hypot(tree.x-x,tree.y-y),margin=distance-radius;
    if(!limiting||margin<limiting.margin)limiting={tree,radius,distance,margin};
  }
  return limiting;
}
function spacingAt(point,candidate,exclude){
  const limiting=spacingLimit(point,candidate,exclude);
  if(!limiting)return '';
  const {tree,radius,distance,margin}=limiting;
  const check=margin<0?'Inside by ':'Outside by ';
  return check+spacingFeet(Math.abs(margin))+' · '+tree.name+'\n'+
    spacingFeet(radius)+' caution ring · '+spacingFeet(distance)+(tree.kind==='tree'?' to trunk center':' to plant center');
}
function finishSetbackPlacement(plant){
  if(!$('setbacks').checked){
    if(rootView()){toast(rootReport([plant.x,plant.y],plant));return true;}
    return false;
  }
  const candidate=spacingFor(plant);
  $('clearanceKind').value=plant.kind;
  populateClearanceChoices();
  const key=plant.kind+'-'+plantKey(candidate.name);
  const list=$('clearanceTree');
  if(!spacingChoices.has(key))list.add(new Option(spacingLabel(candidate),key));
  spacingChoices.set(key,candidate);
  list.value=key;list.selectedOptions[0].textContent=spacingLabel(candidate);
  updateClearanceControls();
  const advice=spacingAt([plant.x,plant.y],actualStock(candidate),plant);
  if(advice)toast(advice);
  draw();
  return !!advice;
}
function updateSpacingReadout(){
  const output=$('spacingReadout'),preview=$('rootPreview');
  const picked=editablePlants().find(p=>p.id===selected);
  const tree=picked?.kind==='tree'?picked:null;
  const placing=pending||movingPlant;
  const inspect=spacingView()&&!placing&&tool==='select';
  preview.hidden=!(rootView()&&inspect&&tree);
  if(!preview.hidden){
    const label=omittedRoots.has(tree.id)?'Restore this tree':'Preview without this tree';
    if(preview.textContent!==label)preview.textContent=label;
  }
  const lines=[];
  if(inspect&&rootView()&&rootPoint)lines.push(rootReport(rootPoint));
  else if(inspect&&rootView()&&picked&&mode!=='study')lines.push(rootReport([picked.x,picked.y],picked));
  if($('setbacks').checked&&tool!=='measure'){
    const candidate=clearanceCandidate();
    if(placing)lines.push(candidate.stock+' in root ball · check the dashed rings before digging');
    else if(mode==='study'&&spot)lines.push(spacingAt(spot,candidate));
    else if(rootPoint){
      if(!inGuide())lines.push(spacingAt(rootPoint,candidate));
      else{
        const limit=spacingLimit(rootPoint,candidate);
        if(limit&&limit.margin<0&&limit.tree.kind==='tree'){
          const {radius,fromBark,reason}=plantingSetback(limit.tree,candidate);
          lines.push(spacingFeet(radius)+' for '+candidate.name+' from trunk center · '+(fromBark==null?reason:spacingFeet(fromBark)+' from bark'));
        }
      }
    }
    else if(tree&&!(rootView()&&omittedRoots.has(tree.id))){
      const {radius,fromBark,reason}=plantingSetback(tree,candidate);
      lines.push(spacingFeet(radius)+' for '+candidate.name+' from trunk center');
      lines.push(fromBark==null?reason:'About '+spacingFeet(fromBark)+' from bark · '+reason);
    }else if(picked&&!tree)lines.push(spacingAt([picked.x,picked.y],actualStock(spacingFor(picked)),picked));
  }
  const text=lines.filter(Boolean).join('\n');
  if(output.textContent!==text)output.textContent=text;
  output.hidden=!text;
}
function add(point,entry=pending){
  if(!entry||!roomForPlant(editablePlants()))return;
  const [x,y]=point;
  const id=newId();
  const plant={...entry,id,x,y,neighbor:!inside(x,y,gardenLot)};
  // A copy shares its variety, never trunk measurements or site overrides.
  if(entry.id){
    delete plant.trunkDiameter;delete plant.trunkDiameterCleared;
    delete plant.treeClearance;delete plant.treeClearanceManual;
    delete plant.shrubClearanceManual;plant.clearance=plant.kind==='tree'?4:0;
  }
  if(mode==='plan')plant.status='proposed';
  editablePlants().push(plant);
  finishSetbackPlacement(plant);
  pending=null;$('placement').textContent='';
  updateClearanceControls();
  if(gardenView)plantHighlight=plantEntryFor(plant);
  selected=id;save();renderEditor();updateMapActions();
  if(gardenView){
    if(plant.name==='Custom plant')showGardenPanel('editor','Name your plant');
    return;
  }
  if(!$('setbacks').checked)toast(mode==='plan'?'Added to '+activeDraft().name:'Plant added');
}
function matchingPlants(entry){
  const row=plantResultsCache?.byKey.get(entry.key);
  if(row?.entry===entry)return row.mapped;
  return plants.filter(p=>!p.neighbor&&mappedPlantKey(p)===entry.key);
}
function mappedPlantKey(plant){
  return plantIdentity(scheduleStock(plant.inventoryKey)??plant);
}
function careForGardenPlant(plant){
  const linked=inventoryByKey.get(plant.inventoryKey);
  return plantCareFor(plant)??(!plant.botanical&&linked?plantCareFor(linked):null);
}
function myPlantEntries(){
  const entries=new Map();
  for(const item of scheduleInventory()){
    const key=plantIdentity(item);
    const entry=entries.get(key)??{key,plant:item,stock:[]};
    entry.stock.push(item);entries.set(key,entry);
  }
  for(const p of plants){
    if(p.neighbor)continue;
    const key=gardenView?mappedPlantKey(p):plantIdentity(p);
    if(!entries.has(key))entries.set(key,{key,plant:{...p,name:plantGroupName(p.varietyName||p.name)},stock:[]});
  }
  return [...entries.values()].sort((a,b)=>gardenNameOrder(a.plant.name,b.plant.name));
}
function plantEntryFor(plant){
  if(!plant||plant.neighbor)return null;
  const key=gardenView?mappedPlantKey(plant):plantIdentity(plant);
  return myPlantEntries().find(entry=>entry.key===key)??null;
}
// Native lazy loading can queue several screens of images inside the sheet.
const listImages=typeof IntersectionObserver==='function'?new IntersectionObserver((entries,observer)=>{
  for(const {target,isIntersecting} of entries){
    if(!isIntersecting||!target.isConnected||!target.dataset.thumb)continue;
    observer.unobserve(target);
    target.loading='eager';
    target.src=target.dataset.thumb;
    delete target.dataset.thumb;
  }
},{root:$('gardenBody'),rootMargin:'200px 0px'}):null;
function plantListButton(p,caption,inList=false){
  const button=document.createElement('button');
  button.type='button';button.className='result';
  const text=document.createElement('span'),name=document.createElement('strong'),info=document.createElement('small');
  name.textContent=p.name;info.textContent=caption;
  text.append(name,info);
  const ref=gardenView&&galleryRef(careForGardenPlant(p));
  if(ref?.photo){
    const image=fieldImage(ref,true,inList);
    image.onerror=()=>image.replaceWith(plantIcon(p));
    button.append(image,text);
  }else button.append(plantIcon(p),text);
  return button;
}
function gardenPlantRow(plant,button,returnPanel,place){
  if(!gardenView)return button;
  const row=document.createElement('div');
  row.className='plant-list-row';
  const care=document.createElement('button');
  care.type='button';
  care.textContent='Care';
  care.className='plant-row-care';
  care.setAttribute('aria-label','Care for '+plant.name);
  care.onclick=()=>showPlantCare(plant,returnPanel,place);
  row.append(button,care);
  return row;
}
function inventoryPlant(entry,stock){
  return {...catalogPlant([entry.plant.name,stock.botanical,stock.height,stock.width,stock.kind,stock.evergreen]),
    spacingFromLibrary:false,inventoryKey:stock.key,location:stock.location??'',status:'existing',
    sunNeed:stock.sunNeed||undefined,waterNeed:stock.waterNeed||undefined,
    note:'From Outdoor Plant Listing. Dimensions are editable estimates.'};
}
function highlightEntry(entry){
  batchMapDraw(()=>showPlantEntry(entry));
}
function showPlantEntry(entry){
  if(gardenView&&(mode!=='edit'||spacingView())){
    setGardenTask('edit');chooseGardenView('plants');
  }
  rootPoint=null;
  cancelMapAction();
  if(gardenView){
    const matches=matchingPlants(entry);
    selected=matches.length===1?matches[0].id:null;
    recentRemoval=false;
    renderList();renderEditor();
  }
  plantHighlight=entry;setTool('select');
  closeGardenPanel();
  renderMyPlants();
  if(gardenView){
    updateMapActions();
    const matches=matchingPlants(entry);
    const card=$('gardenCard').getBoundingClientRect();
    const offscreen=matches.some(p=>{
      const [x,y]=screenPoint(p.x,p.y);
      return x<12||x>frame.width-12||y<12||y>frame.height-12||
        x>=card.left-10&&x<=card.right+10&&y>card.top-10;
    });
    if(offscreen)$('resetView').click();
  }
  draw();
}
let myPlantMapFilter='all';
const plantSortOptions=[['az','Name A–Z'],['za','Name Z–A'],['most','Most in yard'],['least','Fewest in yard']];
for(const id of ['myPlantSort','scheduleSort']){
  for(const [value,label] of plantSortOptions)$(id).add(new Option(label,value));
}
for(const id of ['myPlantType','scheduleType']){
  for(const [value,label] of plantTypeOptions)$(id).add(new Option(label,value));
}
const listedPlantCount=items=>items.reduce((total,item)=>total+(Number(item.qty)||0),0);
const plantedCount=items=>items.filter(p=>!p.neighbor&&p.status==='existing').length;
const passesPlantMap=(filter,onMap)=>filter==='all'||(filter==='on')===onMap;
// Build the garden index once per saved revision. Keep only one DOM row per variety.
let plantResultsCache=null,libraryResultsKey=null;
function gardenResultRows(){
  if(plantResultsCache)return plantResultsCache;
  const mappedByKey=new Map();
  for(const p of plants){
    if(p.neighbor)continue;
    const key=mappedPlantKey(p);
    if(!mappedByKey.has(key))mappedByKey.set(key,[]);
    mappedByKey.get(key).push(p);
  }
  const rows=myPlantEntries().map(entry=>{
    const mapped=mappedByKey.get(entry.key)??[],listed=listedPlantCount(entry.stock);
    const {name,botanical}=entry.plant;
    return {entry,mapped,listed,name,amount:mapped.length?plantedCount(mapped):listed,
      words:plantKey(name+' '+(botanical??'')),node:null};
  });
  const byKey=new Map(rows.map(row=>[row.entry.key,row]));
  return plantResultsCache={rows,byKey,key:null,highlight:plantHighlight?.key};
}
function myPlantRow(row){
  if(row.node)return row.node;
  const {entry,mapped,listed}=row,onPlan=mapped.length;
  const caption=gardenView
    ?onPlan?`${onPlan} on the map`:(listed?`${listed} listed`:'In your inventory')+' · no map location'
    :`${onPlan} mapped${listed?' · '+listed+' listed':''}`;
  const light=gardenView?plantCareFor(entry.plant)?.profile.light.join(' / '):null;
  const button=plantListButton(entry.plant,light?caption+' · '+light:caption,true);
  button.setAttribute('aria-pressed',String(entry.key===plantHighlight?.key));
  button.onclick=()=>highlightEntry(entry);
  if(entry.stock.length){
    button.draggable=!gardenView;
    button.ondragstart=e=>{
      startPlant(inventoryPlant(entry,entry.stock[0]));
      e.dataTransfer.effectAllowed='copy';e.dataTransfer.setData('text/plain',entry.plant.name);
    };
  }
  row.button=button;
  return row.node=gardenPlantRow(entry.plant,button,'myPlants');
}
// Prepare disconnected rows in short idle slices. Images remain lazy until visible.
// Also slice preparation on browsers without requestIdleCallback.
function whenIdle(task){
  if(window.requestIdleCallback)return requestIdleCallback(task);
  return setTimeout(()=>{
    const end=performance.now()+5;
    task({timeRemaining:()=>Math.max(0,end-performance.now())});
  },32);
}
function preparePlantList(){
  if(plants.length>650)return;
  let next=0,cache;
  function prepare(deadline){
    if(document.hidden||move||gesture||gardenDialog.open||!$('schedulePanel').hidden)return;
    if(cache&&cache!==plantResultsCache)return;
    const start=performance.now();
    cache??=gardenResultRows();
    if(cache.key!==null)return;
    while(next<cache.rows.length&&deadline.timeRemaining()>2&&performance.now()-start<4){
      myPlantRow(cache.rows[next++]);
    }
    if(next<cache.rows.length)whenIdle(prepare);
  }
  whenIdle(prepare);
}
function renderMyPlants(){
  highlightedPlants=new Set(plantHighlight?matchingPlants(plantHighlight).map(p=>p.id):[]);
  $('clearHighlight').hidden=!plantHighlight;
  $('placeInventory').hidden=!plantHighlight?.stock?.length;
  const selectedPlant=plants.find(p=>p.id===selected);
  $('assignPlant').hidden=!selectedPlant||!plantHighlight?.stock?.length||highlightedPlants.has(selected);
  if($('myPlants').hidden||!$('gardenBody').contains($('myPlants')))return;
  const results=gardenResultRows();
  const query=plantKey($('mySearch').value),type=$('myPlantType').value,order=$('myPlantSort').value;
  const key=JSON.stringify([query,type,order,myPlantMapFilter]);
  $('plantMatch').textContent=plantHighlight
    ?`${plantHighlight.plant.name} · ${highlightedPlants.size} mapped${highlightedPlants.size?'':' · drag to place or identify a selected symbol'}`:'';
  if(results.highlight!==plantHighlight?.key){
    results.highlight=plantHighlight?.key;
    for(const row of results.rows)row.button?.setAttribute('aria-pressed',String(row.entry.key===results.highlight));
  }
  if(key===results.key)return;
  const entries=results.rows.filter(({entry,mapped,words})=>
    (!query||words.includes(query))&&passesPlantMap(myPlantMapFilter,!!mapped.length)&&
    (mapped.length?mapped:[entry.plant]).some(plant=>matchesPlantType(plant,type)));
  $('myCount').textContent=entries.length+' '+(entries.length===1?'variety':'varieties')+
    (entries.length?' · Select a plant to locate it':'');
  const nodes=sortPlantRows(entries,order).map(myPlantRow);
  listImages?.disconnect();
  $('myResults').replaceChildren(...nodes);
  if(listImages)for(const image of $('myResults').querySelectorAll('img[data-thumb]'))listImages.observe(image);
  if(!entries.length){
    const reset=planButton('Clear filters',()=>{
      $('mySearch').value='';$('myPlantType').value='all';
      $('myMapFilter').querySelector('[data-plant-map=all]').click();
    });
    $('myResults').replaceChildren(planText('No plants match your filters.'),reset);
  }
  results.key=key;
}

function fieldURL(file,small=false){
  if(file.startsWith('https://cdn.shopify.com/s/files/1/0629/8422/4991/'))
    return file+(file.includes('?')?'&':'?')+'width='+(small?144:960);
  return fieldPhotoRoot+file+(small?'-small':'')+'.webp';
}
function fieldImage(ref,small=false,inList=false){
  const img=document.createElement('img');
  img.alt=small?'':ref.botanical+' · '+ref.photo[2];
  img.className=small?'field-thumb':'field-portrait';
  img.decoding='async';
  if(small){img.loading='lazy';img.fetchPriority='low';}
  img.onerror=()=>img.remove();
  img.referrerPolicy='no-referrer';
  const src=fieldURL(ref.cover||ref.slug,small);
  if(inList&&listImages)img.dataset.thumb=src;
  else img.src=src;
  return img;
}
// Only the fixed catalog is indexed. Mapped counts and editable plants stay live.
const fieldIndex=new WeakMap();
function fieldRecord(row){
  if(fieldIndex.has(row))return fieldIndex.get(row);
  const p=catalogPlant(row),profile=plantCareFor(p)?.profile,r=profile?.regional;
  const words=plantKey([p.name,p.botanical,r?.name,r?.names,r?.visitors,r?.themes,r?.bloom,r?.color,r?.types].join(' '));
  const record={p,r,words,name:plantKey(p.name),botanical:plantKey(p.botanical),
    pair:plantKey(row.slice(0,2).join(' ')),exposure:(p.sunNeed||profile?.light.join(' ')||'').toLowerCase(),
    water:p.waterNeed||(profile?plantWaterLevel(profile):'')};
  fieldIndex.set(row,record);
  return record;
}
function fieldMatch({p,r,exposure,water,words},terms,type,light,soil){
  if(type==='evergreen'?!p.evergreen:type==='pollinators'?!r?.visitors?.some(v=>/bees|pollinators|butterflies|hummingbirds/i.test(v)):type&&p.kind!==type)return false;
  if(light&&!exposure.includes(light.toLowerCase())&&!(light==='Part sun'&&exposure.includes('full sun')&&exposure.includes('part shade')))return false;
  if(soil==='clay'&&!r?.texture?.includes('Clay'))return false;
  if(soil==='dry'&&!/dry|drought/i.test(water))return false;
  if(soil==='wet'&&!/wet|flood/i.test(water))return false;
  if(soil==='flood'&&!r?.soil.some(v=>/flood|standing water/i.test(v)))return false;
  if(soil==='moist'&&!/moist/i.test(water))return false;
  return terms.every(q=>words.includes(q));
}
let fieldLimit=28;
function search(more=false){
  if($('palette').hidden||!$('gardenBody').contains($('palette')))return;
  if(!more)fieldLimit=28;
  const name=$('search').value.trim();
  if(linkResult(name)){
    $('results').prepend(planButton('Import product details',()=>lookupLibrary(name),'primary'));return;
  }
  const query=plantKey(name),terms=query?query.split(' '):[];
  const type=$('fieldType').value,light=$('fieldLight').value,soil=$('fieldSoil').value;
  const resultsKey=JSON.stringify([name,type,light,soil,fieldLimit]);
  if(resultsKey===libraryResultsKey)return;
  const entries=catalog.filter(row=>fieldMatch(fieldRecord(row),terms,type,light,soil));
  const rank=row=>{
    const item=fieldRecord(row);
    return !query||item.name===query||item.botanical===query?0:item.pair.includes(query)?1:2;
  };
  entries.sort((a,b)=>rank(a)-rank(b)||a[0].localeCompare(b[0]));
  $('fieldCount').textContent=entries.length+' '+(entries.length===1?'plant':'plants')+' · Southeast library';
  const mapped=new Map();
  for(const plant of plants){
    if(gardenView&&plant.neighbor)continue;
    const key=gardenView?mappedPlantKey(plant):plantIdentity(plant);
    mapped.set(key,(mapped.get(key)||0)+1);
  }
  $('results').replaceChildren(...entries.slice(0,fieldLimit).map(entry=>{
    const p=catalogPlant(entry);
    const group={key:plantIdentity(p),plant:p,stock:[]};
    const count=mapped.get(group.key)||0;
    const [light,water]=scheduleNeeds(p);
    const button=plantListButton(p,`${p.botanical} · ${p.width} ft spread${light?' · '+light:''}${water?' · '+water:''}${count?' · '+count+' mapped':''}`);
    button.draggable=!gardenView;
    const prepare=()=>{plantHighlight=null;renderMyPlants();startPlant(p);draw();};
    button.onclick=()=>{
      if(!gardenView&&mode!=='plan'&&matchingPlants(group).length){
        libraryPicked=p;$('placeLibrary').hidden=false;highlightEntry(group);
        $('placement').textContent='Matching plants are highlighted. Drag this plant or choose Place another.';
      }else prepare();
    };
    button.ondragstart=e=>{prepare();e.dataTransfer.effectAllowed='copy';e.dataTransfer.setData('text/plain',p.name);};
    const row=gardenPlantRow(p,button,'palette',prepare);
    if(gardenView&&entry[8])row.append(plantSourceLink(entry[8],'ServeScape ↗'));
    return row;
  }));
  libraryResultsKey=resultsKey;
  if(entries.length>fieldLimit){
    const next=document.createElement('button');
    next.type='button';
    next.textContent='Show more plants';
    next.onclick=()=>{const before=$('results').scrollTop;fieldLimit+=28;search(true);$('results').scrollTop=before;};
    $('results').append(next);
  }
  if(!more)$('results').scrollTop=0;
  if(!entries.length){
    const results=$('results');
    if($('fieldType').value||$('fieldLight').value||$('fieldSoil').value){
      results.textContent='No matches with these filters. Try a broader search or reset.';
      return;
    }
    const url=gardenView?plantCareSearch({name}):null;
    if(url){
      results.textContent='No match in the plant library.';
      results.append(plantSourceLink(url,'Look up this plant ↗'));
    }else results.textContent='No catalog match. Add a custom plant.';
  }
  if(!type&&!light&&!soil){
    const personal=findProfiles(name).filter(p=>name||p.id);
    if(personal.length){
      if(!entries.length)$('results').replaceChildren();
      $('results').prepend(...personal.slice(0,10).map(p=>profileListRow(p)));
      $('fieldCount').textContent=(personal.length+entries.length)+((personal.length+entries.length)===1?' result':' results')+' · including profiles';
    }
  }
}
$('placeLibrary').onclick=()=>{
  if(libraryPicked)startPlant(libraryPicked);
};
$('mySearch').oninput=renderMyPlants;
$('myPlantSort').onchange=$('myPlantType').onchange=renderMyPlants;
$('myMapFilter').querySelectorAll('[data-plant-map]').forEach(button=>{
  button.onclick=()=>{
    myPlantMapFilter=button.dataset.plantMap;
    setPressed('#myMapFilter button','plantMap',myPlantMapFilter);
    renderMyPlants();
    $('myResults').scrollTop=0;
  };
});
$('placeInventory').onclick=()=>{
  const stock=plantHighlight?.stock?.[0];
  if(stock)startPlant(inventoryPlant(plantHighlight,stock));
};
$('clearHighlight').onclick=()=>{plantHighlight=null;renderMyPlants();draw();};
$('assignPlant').onclick=()=>{
  const p=plants.find(p=>p.id===selected);
  const stock=plantHighlight?.stock?.[0];
  if(!p||!stock)return;
  if(stock.location&&!p.location)p.location=stock.location;
  const care=plantCareFor(stock);
  linkPlantVariety(p,{name:stock.name,botanical:stock.botanical||care?.profile.botanical,inventoryKey:stock.key,care});
  renderEditor();toast('Plant identified');
};
function includeInSchedule(p){return $('scheduleNeighbors').checked||!p.neighbor;}
function scheduleStock(key){
  const row=inventoryByKey.get(key)??mapleRecords.find(r=>r.key===key);
  return row?{...row,...inventoryEdits[key]}:null;
}
function scheduleInventory(){return [...inventory,...mapleRecords].map(row=>scheduleStock(row.key));}
let stockLookup,stockEdits;
function matchedStock(plant){
  if(!stockLookup||stockEdits!==inventoryEdits){
    stockLookup=indexScheduleStock(scheduleInventory());
    stockEdits=inventoryEdits;
  }
  return stockLookup(plant);
}
function scheduleData(){return scheduleSheets(plants.filter(includeInSchedule),scheduleInventory());}
function scheduleField(container,key,label,value,options={}){
  const field=document.createElement('label');
  field.className='field'+(options.wide?' span-all':'');
  field.append(label);
  const input=document.createElement(options.choices?'select':options.multiline?'textarea':'input');
  input.name=key;
  if(options.choices){
    for(const [key,label] of options.choices)input.add(new Option(label,key));
  }else if(options.numeric){
    input.type='number';input.step=options.step??'any';
    if(options.min!==undefined)input.min=options.min;
    if(options.max!==undefined)input.max=options.max;
  }else input.maxLength=options.multiline?2000:160;
  input.required=Boolean(options.required);
  if(options.placeholder)input.placeholder=options.placeholder;
  input.value=value??'';
  field.append(input);container.append(field);
  return input;
}
function applySchedulePlantFields(plant,fields,stock){
  const {name,botanical,status,...properties}=fields;
  if(name!==undefined||botanical!==undefined){
    const identity={name:name??plant.name,botanical:botanical??plant.botanical??''};
    const match=stock.find(p=>plantKey(p.botanical)===plantKey(identity.botanical)&&plantKey(p.name)===plantKey(identity.name));
    applyPlantVariety(plant,{...identity,inventoryKey:match?.key,care:plantCareFor(identity)});
  }
  if(status!==undefined){
    plant.neighbor=status==='offsite';
    if(!plant.neighbor)plant.status=status;
  }
  for(const key of ['sunNeed','waterNeed'])if(properties[key]===''){
    delete plant[key];
    delete properties[key];
  }
  Object.assign(plant,properties);
  plant.crownBase=Math.min(plant.crownBase,plant.height);
}
function showScheduleEditor(record,items=null,stockRecord=false){
  const dialog=$('scheduleEditor'),form=$('scheduleEditForm'),fields=$('scheduleEditFields'),actions=$('scheduleEditActions');
  fields.replaceChildren();
  actions.replaceChildren(actions.querySelector('[type=submit]'));
  const action=(label,fn)=>{
    const button=document.createElement('button');button.type='button';button.textContent=label;
    button.onclick=fn;actions.prepend(button);
  };
  $('scheduleEditorTitle').textContent=items?'Edit plant group':stockRecord?'Edit inventory record':'Edit mapped plant';
  const stock=stockRecord?record:matchedStock(record);
  const add=(key,label,options,value=record[key])=>scheduleField(fields,key,label,value,options);
  const name=add('name','Plant name',{required:true,wide:true});
  const originalNeeds=items?items.map(p=>scheduleNeeds(p,matchedStock(p))):[scheduleNeeds(record,stock)];
  for(const [index,key,label] of [[0,'sunNeed','Sun'],[1,'waterNeed','Water']]){
    const value=originalNeeds.every(n=>n[index]===originalNeeds[0][index])?originalNeeds[0][index]:'';
    add(key,label,{placeholder:items&&!value?'Enter a level for all plants':'Use the plant profile'},value);
  }
  add('kind','Type',{choices:plantKinds.map(kind=>[kind,plantKindLabel(kind)])});
  if(items){
    const note=document.createElement('p');note.className='muted span-all';
    note.textContent=`Changes here apply to all ${items.length} mapped ${items.length===1?'plant':'plants'} in this group.`;
    fields.prepend(note);
    const choices=items.map(p=>[p.id,[p.location,`${p.height} ft tall`,p.id].filter(Boolean).join(' · ')]);
    const member=add('member','Individual plant',{choices,wide:true},items[0].id);
    action('Edit individual plant',()=>showScheduleEditor(items.find(p=>p.id===member.value)));
    action('Place another',()=>{
      dialog.close();setSchedule(false);
      const sample=items.find(p=>p.id===member.value);
      if(gardenView)startPlant({...sample,location:'',note:''});
      else{document.querySelector('[data-mode="edit"]').click();startPlant({...sample,location:'',note:''});}
    });
  }else{
    add('location','Location',{},record.location??stock?.location);
    add('season','Season planted',{},record.season??stock?.season);
    add('year','Year planted',{numeric:true,min:1,max:9999,step:1},record.year??stock?.year);
    add('source','Source',{},record.source??stock?.source);
    add('purchaseSize','Purchase size',{},record.purchaseSize??stock?.purchaseSize);
    if(stockRecord){
      if(record.method){
        add('method','Growing in',{choices:[['pot','Outdoor pot'],['ground','In ground']]});
        add('pot','Pot size',{});
        add('note','Notes',{multiline:true,wide:true});
      }
      add('evergreen','Foliage',{choices:[['false','Deciduous'],['true','Evergreen']]},String(Boolean(record.evergreen)));
      add('qty','Quantity',{numeric:true,min:0,step:1});
      add('cost','Cost as listed',{numeric:true,min:0,step:.01});
    }else{
      add('status','Status',{choices:[['existing','Existing'],['proposed','Proposed'],['offsite','Off-site']]},record.neighbor?'offsite':record.status);
      add('evergreen','Foliage',{choices:[['false','Deciduous'],['true','Evergreen']]},String(record.evergreen));
      for(const [key,label,min,max] of [['height','Height (ft)',0,250],['width','Spread (ft)',.01,250],['matureWidth','Mature spread (ft)',.01,250],['crownBase','Canopy base (ft)',0,250],['x','East (ft)'],['y','South (ft)']]){
        add(key,label,{numeric:true,required:true,min,max});
      }
      add('estimated','Dimensions',{choices:[['false','Confirmed'],['true','Estimated']]},String(Boolean(record.estimated)));
      add('note','Notes',{multiline:true,wide:true});
      action('Remove from plan',()=>{
        if(!confirm(`Remove ${record.name} from the plan?`))return;
        const index=plants.indexOf(record);
        if(index<0)return;
        plants.splice(index,1);
        removedPlants.push({plant:record,index,draftId:null});
        if(removedPlants.length>30)removedPlants.shift();
        if(selected===record.id){selected=null;highlightedPlants.delete(record.id);}
        dialog.close();save();renderEditor();toast('Plant removed');
      });
      action('Show on map',()=>{dialog.close();openPlantOnPlan(record);});
    }
  }
  add('botanical','Botanical name',{wide:true},record.botanical??stock?.botanical);
  const original=new FormData(form);
  name.oninput=()=>name.setCustomValidity('');
  form.onsubmit=e=>{
    e.preventDefault();
    if(!name.value.trim()){name.setCustomValidity('Enter a plant name.');name.reportValidity();return;}
    const changes={};
    for(const [key,value] of new FormData(form)){
      if(key==='member'||original.get(key)===value)continue;
      const control=form.elements.namedItem(key);
      changes[key]=control.type==='number'&&value!==''?control.valueAsNumber:value.trim();
    }
    for(const key of ['evergreen','estimated'])if(key in changes)changes[key]=changes[key]==='true';
    if(stockRecord)inventoryEdits={...inventoryEdits,[record.key]:{...inventoryEdits[record.key],...changes}};
    else for(const plant of items??[record])applySchedulePlantFields(plant,changes,scheduleInventory());
    dialog.close();save();renderEditor();toast('Schedule updated');
  };
  if(!dialog.open)dialog.showModal();
}
$('scheduleEditClose').onclick=()=>$('scheduleEditor').close();
function openPlantOnPlan(p){
  document.querySelector('[data-mode="edit"]').click();
  const entry=myPlantEntries().find(entry=>entry.key===plantIdentity(p))??{key:plantIdentity(p),plant:p,stock:[]};
  highlightEntry(entry);
  if(p.id)choose(p.id);
}
let scheduleSnapshot=null;
// A shared column grid lets the browser skip layout for offscreen rows without
// dropping any records from the table, keyboard navigation or page search.
let scheduleMeasureCache;
function scheduleTracks(results,range,hidden){
  if(!CSS.supports('content-visibility','auto'))return '';
  const font=getComputedStyle($('scheduleTable'));
  const measure=document.createElement('canvas').getContext('2d');
  const px=parseFloat(font.fontSize),widths=range===2?['5.5rem']:['5.5rem','5rem'];
  // Sheets share most column values. Reuse exact glyph widths for this font.
  const signature=px+' '+font.fontFamily;
  if(scheduleMeasureCache?.font!==signature||scheduleMeasureCache.widths.size>4096)
    scheduleMeasureCache={font:signature,widths:new Map()};
  const known=scheduleMeasureCache.widths;
  for(const [index,title] of results.headers.entries()){
    if(hidden.has(index))continue;
    measure.font='700 '+px+'px '+font.fontFamily;
    let width=measure.measureText(title).width;
    const name=index===[1,2,0][range];
    measure.font=(name?'650 ':'400 ')+px+'px '+font.fontFamily;
    for(const values of results.rows){
      const text=String(values[index]??'');
      if(!text)continue;
      const key=(name?'b:':'n:')+text;
      if(!known.has(key))known.set(key,measure.measureText(text).width);
      width=Math.max(width,known.get(key));
    }
    widths.push('calc('+Math.ceil(width/px*100+35)/100+'em + 1.24rem)');
  }
  return widths.join(' ');
}
function mapleScheduleView(sheets){
  // Collection membership follows saved inventory IDs, even for unnamed trees.
  const records=sheets[2].records.filter(r=>r.key.startsWith('maple-'));
  const headers=['Plant','Qty','Growing in','Pot size','Location','Sun','Water','Notes','Botanical name'];
  const rows=records.map(r=>[r.name,r.qty,r.method==='pot'?'Outdoor pot':'In ground',
    r.method==='pot'?r.pot:'',r.location,...scheduleNeeds(r),r.note,r.botanical]);
  const view=scheduleView([sheets[0],null,{headers,rows,records}],2);
  view.rows.forEach(entry=>{
    entry.amount=Number(entry.plant.qty)||0;
    entry.onMap=entry.group?.items.some(p=>p.inventoryKey===entry.plant.key)??false;
  });
  return view;
}
function scheduleView(sheets,range){
  const results=sheets[range];
  const groups=sheets[0].records;
  const byPlant=new Map(groups.flatMap(g=>g.items.map(p=>[p.id,g])));
  const byStock=new Map(groups.flatMap(g=>g.stock.map(p=>[p.key,g])));
  const rows=results.rows.map((values,index)=>{
    const record=results.records[index];
    const group=range===0?record:range===1?byPlant.get(record.id):byStock.get(record.key);
    const plant=range===0?record.plant:record;
    const onMap=range===1||!!group?.items.length;
    const amount=onMap?group?.existing??0:listedPlantCount(group?.stock??[plant]);
    const types=range===0&&record.items.length?record.items:[plant];
    return {values,group,plant,onMap,amount,types,name:plant.name,search:plantKey(values.join(' '))};
  });
  const head=document.createElement('thead'),body=document.createElement('tbody');
  head.setAttribute('role','rowgroup');body.setAttribute('role','rowgroup');
  const headings=head.insertRow();
  const actions=document.createElement('th');actions.scope='col';actions.textContent='Edit';actions.className='schedule-row-edit';headings.append(actions);
  if(range!==2){const cell=document.createElement('th');cell.scope='col';cell.textContent='Symbol';headings.append(cell);}
  const hidden=new Set([...(results.hiddenColumns??[]),results.headers.indexOf('Action')]);
  for(const [column,value] of results.headers.entries()){
    if(hidden.has(column))continue;
    const cell=document.createElement('th');cell.scope='col';cell.textContent=value;headings.append(cell);
  }

  headings.setAttribute('role','row');
  for(const cell of headings.cells)cell.setAttribute('role','columnheader');
  return {rows,head,body,headings,hidden,tracks:scheduleTracks(results,range,hidden),key:null};
}
function scheduleRow(entry,range,hidden){
  if(entry.node)return entry.node;
  const {values,group,plant:p,onMap}=entry;
  const row=document.createElement('tr');
  row.setAttribute('role','row');
  const inventoryRecord=range===2?p:range===0&&!onMap?group.stock[0]:null;
  const edit=row.insertCell();edit.className='schedule-row-edit';
  const button=document.createElement('button');button.type='button';button.textContent='Edit';
  button.setAttribute('aria-label','Edit '+p.name);button.onclick=()=>showScheduleEditor(inventoryRecord??p,range===0&&onMap?group.items:null,!!inventoryRecord);edit.append(button);
  if(range!==2)row.insertCell().append(plantIcon(p));
  values.forEach((value,column)=>{
    if(hidden.has(column))return;
    const cell=row.insertCell();
    const plantName=range===0?column===1:range===1?column===2:column===0;
    if(plantName&&p){
      const link=document.createElement('button');link.type='button';link.className='schedule-link';
      link.textContent=value??'';link.title=onMap?'Show on the plan':'Open plant details';
      link.onclick=()=>openPlantOnPlan(p);cell.append(link);
    }else cell.textContent=value??'';
    if(typeof value==='number')cell.classList.add('numeric');
  });
  for(const cell of row.cells)cell.setAttribute('role','cell');
  return entry.node=row;
}
function scheduleForDisplay(){
  const neighbors=$('scheduleNeighbors').checked;
  if(scheduleSnapshot?.neighbors!==neighbors)scheduleSnapshot={neighbors,sheets:scheduleData(),views:[]};
  return scheduleSnapshot;
}
// Prepare only the next likely sheet, in idle time while its launcher is visible.
// A save or a new navigation cancels this work before more rows are created.
let scheduleIdle=0;
function prepareSchedule(range){
  if(plants.length>650)return;
  if(scheduleIdle){
    if(window.requestIdleCallback)cancelIdleCallback(scheduleIdle);
    else clearTimeout(scheduleIdle);
  }
  const fromList=$('schedulePanel').hidden;
  let snapshot=scheduleSnapshot,index=0;
  function prepare(deadline){
    scheduleIdle=0;
    if(document.hidden||snapshot!==scheduleSnapshot||$('schedulePanel').hidden!==fromList||
       (fromList&&gardenPanel?.section!==$('myPlants')))return;
    if(!snapshot)snapshot=scheduleForDisplay();
    else if(!snapshot.views[range])snapshot.views[range]=scheduleView(snapshot.sheets,range);
    else{
      const {rows,hidden,key}=snapshot.views[range];
      if(key!==null)return;
      const start=performance.now();
      while(index<rows.length&&deadline.timeRemaining()>2&&performance.now()-start<4){
        scheduleRow(rows[index++],range,hidden);
      }
      if(index===rows.length)return;
    }
    scheduleIdle=whenIdle(prepare);
  }
  scheduleIdle=whenIdle(prepare);
}
function renderSchedule(){
  const range=scheduleMode==='groups'?0:scheduleMode==='plants'?1:2;
  const {sheets,views}=scheduleForDisplay();
  const maples=scheduleMode==='maples';
  const view=maples?(views[3]??=mapleScheduleView(sheets)):(views[range]??=scheduleView(sheets,range));
  $('exportSchedule').textContent=maples?'Export all plants':'Export Excel';
  if(!views[(range+1)%3])prepareSchedule((range+1)%3);
  const {head,body,headings,hidden,rows,tracks}=view,table=$('scheduleTable');
  const query=plantKey($('scheduleSearch').value),type=$('scheduleType').value,mapFilter=$('scheduleMap').value,order=$('scheduleSort').value;
  const key=JSON.stringify([query,type,mapFilter,order]);
  let entries=view.entries;
  if(view.key!==key){
    entries=view.entries=rows.filter(row=>(!query||row.search.includes(query))&&passesPlantMap(mapFilter,row.onMap)&&
      row.types.some(plant=>matchesPlantType(plant,type)));
    const nodes=sortPlantRows(entries,order).map(entry=>scheduleRow(entry,range,hidden));
    body.replaceChildren(...nodes);
    view.key=key;
  }
  if(table.tHead!==head){
    table.style.setProperty('--schedule-tracks',tracks);
    table.replaceChildren(head,body);
  }
  $('scheduleNeighborField').hidden=range===2;
  $('scheduleCount').textContent=`${entries.length} ${range===0?'plant groups':range===1?'mapped plants':'inventory records'}`;
  if(maples){
    const total=entries.reduce((sum,row)=>sum+row.amount,0);
    $('scheduleCount').textContent=total+' '+(total===1?'maple':'maples')+' · '+entries.length+' '+(entries.length===1?'entry':'entries');
  }
  if(!entries.length&&!body.rows.length){
    const empty=body.insertRow().insertCell();
    empty.colSpan=headings.cells.length;
    empty.style.gridColumn='1 / -1';
    empty.textContent=maples&&!rows.length?'Add your first maple in My plants → My Maples → Add maple.':range===1&&mapFilter==='off'?'Off-map plants are in the Schedule and Inventory reference views.':'No plants match these filters.';
  }
}
function setSchedule(open){
  $('schedulePanel').hidden=!open;
  document.body.classList.toggle('show-schedule',open);
  document.querySelector('.map-panel').hidden=open;
  document.querySelector('.right-rail').hidden=open;
  document.querySelector('.layout').classList.toggle('is-schedule',open);
  $('showSchedule').setAttribute('aria-pressed',String(open));
  setPressed('[data-mode]','mode',open?'':mode);
  if(open){mapOnly=false;setSheet(null);renderSchedule();}
  syncPanelVisibility();
  if(!open){restorePanelPositions();draw();}
}
function updatePlantPanels(){
  renderMyPlants();
  if(!$('palette').hidden)search();
  if(!$('schedulePanel').hidden)renderSchedule();
}
$('showSchedule').onclick=()=>setSchedule($('schedulePanel').hidden);
document.querySelectorAll('[data-schedule]').forEach(button=>button.onclick=()=>{
  if(button.dataset.schedule==='maples'&&scheduleMode!=='maples'){
    $('scheduleType').value=$('scheduleMap').value='all';
    $('scheduleSearch').value='';
  }
  scheduleMode=button.dataset.schedule;
  setPressed('[data-schedule]','schedule',scheduleMode);
  renderSchedule();
});
$('scheduleSearch').oninput=renderSchedule;
$('scheduleNeighbors').onchange=$('scheduleSort').onchange=$('scheduleType').onchange=$('scheduleMap').onchange=renderSchedule;
$('exportSchedule').onclick=()=>{
  const url=URL.createObjectURL(scheduleWorkbook(scheduleExportSheets(plants.filter(includeInSchedule),scheduleInventory(),newId())));
  const link=document.createElement('a');
  link.href=url;link.download='Garden Atlas - Plant Schedule.xlsx';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
};
const scheduleImportDialog=$('scheduleImportDialog');
let scheduleWorkbookPending=null,scheduleImportRequest=0;
function stageScheduleWorkbook(workbook){
  const stock=scheduleInventory();
  const edits=planScheduleImport(workbook,scheduleSheets(plants,stock));
  const nextPlants=new Map(structuredClone(plants).map(plant=>[plant.id,plant]));
  const nextInventory={...inventoryEdits};
  const edited=new Set(),listed=new Set(),deleted=new Set();
  const priorAdditions=new Set(plants.map(p=>p.scheduleImportKey).filter(Boolean));
  let added=0;
  function changeStock(id,fields){
    nextInventory[id]={...nextInventory[id],...fields};
    listed.add(id);
  }
  for(const edit of edits){
    const {section,id,fields,action,location,members,record}=edit;
    if(section===0){
      const mapped=members?.plants,inventoryIds=members?.inventory;
      if(!Array.isArray(mapped)||!Array.isArray(inventoryIds)||
        !mapped.every(id=>record.items.some(p=>p.id===id))||
        (!mapped.length&&(!inventoryIds.length||!inventoryIds.every(id=>record.stock.some(p=>p.key===id))))){
        throw Error(location+' · This group changed after export. Export a fresh copy.');
      }
      if(mapped.length)for(const id of mapped){
        applySchedulePlantFields(nextPlants.get(id),fields,stock);
        edited.add(id);
      }
      else for(const id of inventoryIds)changeStock(id,fields);
    }else if(section===2)changeStock(id,fields);
    else if(action==='delete'){
      deleted.add(id);
      nextPlants.delete(id);
      edited.delete(id);
    }else{
      if(!id&&priorAdditions.has(edit.importKey))continue;
      const plant=id?nextPlants.get(id):{
        ...catalogPlant([fields.name,fields.botanical??'',fields.height,fields.width,fields.kind,fields.evergreen??false]),
        id:newId(),status:'existing',x:fields.x,y:fields.y,scheduleImportKey:edit.importKey
      };
      applySchedulePlantFields(plant,fields,stock);
      if(!fields.status&&(!id||'x' in fields||'y' in fields))plant.neighbor=!inside(plant.x,plant.y,gardenLot);
      if(id)edited.add(id);
      else added++;
      nextPlants.set(plant.id,plant);
    }
  }
  const next={...project(),plants:[...nextPlants.values()],inventoryEdits:nextInventory};
  if(!validProject(next))throw Error('The changes would create an invalid garden plan or exceed the 3,000-plant map limit.');
  return {next,counts:[edited.size,added,deleted.size,listed.size]};
}
function describeScheduleImport({counts}){
  const actions=['Mapped plants updated','Mapped plants added','Mapped plants removed','Inventory records updated'];
  return counts.flatMap((count,i)=>count?[actions[i]+' · '+count]:[]).join('\n');
}
$('importSchedule').onclick=()=>$('scheduleFile').click();
$('scheduleImportClose').onclick=()=>scheduleImportDialog.close();
scheduleImportDialog.addEventListener('close',()=>{
  scheduleImportRequest++;
  scheduleWorkbookPending=null;
});
$('scheduleFile').onchange=async e=>{
  const file=e.target.files[0];
  e.target.value='';
  if(!file)return;
  const request=++scheduleImportRequest;
  const message=$('scheduleImportMessage'),apply=$('scheduleImportApply');
  scheduleWorkbookPending=null;
  apply.hidden=true;
  message.textContent='Reading the Excel workbook…';
  if(!scheduleImportDialog.open)scheduleImportDialog.showModal();
  try{
    const book=await readScheduleWorkbook(file,['Plant schedule','Plant details','Inventory reference','Export snapshot']);
    if(request!==scheduleImportRequest)return;
    const summary=describeScheduleImport(stageScheduleWorkbook(book));
    message.textContent=summary||'This workbook has no changes to apply.';
    scheduleWorkbookPending=summary?book:null;
    apply.hidden=!summary;
  }catch(error){
    if(request===scheduleImportRequest)message.textContent=error instanceof RangeError?'The Excel file is incomplete or damaged.':error.message;
  }
};
$('scheduleImportApply').onclick=()=>{
  if(!scheduleWorkbookPending)return;
  try{
    const result=stageScheduleWorkbook(scheduleWorkbookPending);
    if(!describeScheduleImport(result)){
      $('scheduleImportMessage').textContent='This workbook has no changes to apply.';
      $('scheduleImportApply').hidden=true;
      return;
    }
    applyGardenProject(result.next,true);
    scheduleImportDialog.close();
    toast('Plant schedule imported');
  }catch(error){
    $('scheduleImportApply').hidden=true;
    $('scheduleImportMessage').textContent=error.message;
  }
};
function plantAt([x,y],hitRadius=7){
  const candidates=editablePlants().map(shown)
    .filter(p=>!gardenView||$('canopies').checked||highlightedPlants.has(p.id))
    .filter(p=>mode==='plan'||!p.neighbor||showMappedNeighbor(p))
    .map(p=>({p,distance:Math.hypot(x-p.x,y-p.y)}));
  const nearest=candidates.reduce((best,item)=>!best||item.distance<best.distance?item:best,null);
  const marker=nearest&&nearest.distance<=Math.max(gardenView?7:hitRadius,mode==='plan'?9:0)/frame.k?nearest:null;
  if(marker)return marker.p;
  if(plantMapActive()&&plantSeason.value==='winter'){
    const radius=Math.max(hitRadius, mobileQuery.matches?17:10)/frame.k;
    const dot=candidates.filter(item=>item.distance<=radius&&winterDot(item.p))
      .sort((a,b)=>a.distance-b.distance)[0];
    if(dot)return dot.p;
  }
  const canopy=(!gardenView||$('canopies').checked)&&candidates.filter(({p,distance})=>!winterDot(p)&&distance<p.width/2&&(p.kind!=='tree'||$('treeCanopies').checked&&!spacingView()))
    .sort((a,b)=>a.p.width-b.p.width||a.distance-b.distance)[0]?.p;
  return canopy||(nearest&&nearest.distance<=hitRadius/frame.k?nearest.p:null);
}
const touchPoints=new Map();
let gesture=null;
let gestureFrame=0,movingCamera=false;
function drawGesture(cameraOnly=false){
  movingCamera=cameraOnly===true&&(!gestureFrame||movingCamera);
  if(gestureFrame)return;
  gestureFrame=requestAnimationFrame(()=>{gestureFrame=0;draw(movingCamera);});
}
function touchCenter(){
  const [a,b]=touchPoints.values();
  return b?{clientX:(a.clientX+b.clientX)/2,clientY:(a.clientY+b.clientY)/2,
    distance:Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY)}:a;
}
// Temporary area measurement. Geometry stays in garden feet, handles in screen pixels.
let areaMode=false,areaBox=null,areaAnchor=null,areaDrag=null;
function areaAxes(angle,x,y){
  const c=Math.cos(angle),s=Math.sin(angle);
  return [x*c-y*s,x*s+y*c];
}
function areaPoint(box,u,v){
  const [x,y]=areaAxes(box.angle,u*box.w/2,v*box.h/2);
  return [box.x+x,box.y+y];
}
function areaRotationPoint(box){
  return areaPoint(box,0,-1-76/(frame.k*box.h));
}
function areaFromDiagonal(start,end,angle){
  const [w,h]=areaAxes(-angle,end[0]-start[0],end[1]-start[1]);
  return {x:(start[0]+end[0])/2,y:(start[1]+end[1])/2,w:Math.abs(w),h:Math.abs(h),angle};
}
function areaNumber(value){
  return value.toLocaleString('en-US',{maximumFractionDigits:value<1?2:1});
}
function areaTotal(box){return areaNumber(box.w*box.h)+' sq ft';}
function drawArea(){
  const b=areaBox;
  if(!b&&!areaAnchor)return;
  ctx.save();
  ctx.setTransform(frame.dpr,0,0,frame.dpr,0,0);
  function handle([x,y],rotate=false){
    ctx.beginPath();ctx.arc(x,y,rotate?12:6,0,2*Math.PI);
    ctx.fillStyle=rotate?'#174e40':'#fffef5';ctx.fill();
    ctx.strokeStyle=rotate?'#fffef5':'#174e40';ctx.lineWidth=2;ctx.stroke();
    if(rotate){
      ctx.fillStyle='white';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.font='bold 18px system-ui';ctx.fillText('↻',x,y);
    }
  }
  if(!b){handle(screenPoint(...areaAnchor));ctx.restore();return;}
  const at=(u,v)=>screenPoint(...areaPoint(b,u,v));
  const corners=areaCorners.map(([u,v])=>at(u,v));
  const rotate=screenPoint(...areaRotationPoint(b));
  ctx.beginPath();ctx.moveTo(...corners[0]);
  for(const p of corners.slice(1))ctx.lineTo(...p);
  ctx.closePath();ctx.fillStyle='rgba(46,151,119,.23)';ctx.fill();
  ctx.moveTo(...at(0,-1));ctx.lineTo(...rotate);
  ctx.lineWidth=4;ctx.strokeStyle='#fffef5';ctx.stroke();
  ctx.lineWidth=2;ctx.strokeStyle='#174e40';ctx.stroke();
  const angle=b.angle+Math.atan2(frame.sin,frame.cos);
  const w=b.w*frame.k,h=b.h*frame.k;
  function label(text,x,y,tilt=0,primary=false){
    ctx.save();
    const [dx,dy]=areaAxes(angle,x,y),[cx,cy]=at(0,0);
    ctx.translate(cx+dx,cy+dy);
    ctx.rotate(tilt+(Math.cos(tilt)<0?Math.PI:0));
    ctx.font=primary?'700 14px system-ui':'600 12px system-ui';
    const width=ctx.measureText(text).width+12,height=primary?25:20;
    ctx.fillStyle=primary?'#174e40':'#fffef5';
    ctx.beginPath();ctx.roundRect(-width/2,-height/2,width,height,6);ctx.fill();
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillStyle=primary?'white':'#174e40';ctx.fillText(text,0,0);
    ctx.restore();
  }
  const dimension=pieceDraft?.key==='gym'?gymDimension:n=>areaNumber(n)+' ft';
  if(pieceDraft?.key==='dome')label('Ø '+dimension(b.w),0,h/2+16,angle);
  else{
    label(dimension(b.w),0,h/2+16,angle);
    label(dimension(b.h),w/2+16,0,angle+Math.PI/2);
  }
  ctx.font='700 14px system-ui';
  const text=areaTotal(b),length=ctx.measureText(text).width+18;
  const room=w>=length&&h>=34;
  if(pieceDraft){}
  else if(room)label(text,0,0,0,true);
  else if(w>=length&&h>=26)label(text,0,0,angle,true);
  else label(text,0,h/2+44,angle,true);
  corners.forEach(p=>handle(p));handle(rotate,true);
  ctx.restore();
}
function beginArea(e){
  if(areaDrag){
    if(e.pointerType==='touch'&&areaDrag.start.pointerType==='touch'){
      touchPoints.set(areaDrag.start.pointerId,areaDrag.start);
      areaBox=areaDrag.box;areaDrag=null;drawGesture();beginTouch(e);
    }
    return true;
  }
  const point=world(e),b=areaBox;
  const distance=p=>Math.hypot(point[0]-p[0],point[1]-p[1])*frame.k;
  const hit=e.pointerType==='mouse'?12:22;
  let kind='draw',corner;
  if(b){
    const [x,y]=areaAxes(-b.angle,point[0]-b.x,point[1]-b.y);
    const near=areaCorners.map(c=>({c,d:distance(areaPoint(b,...c))})).sort((a,b)=>a.d-b.d)[0];
    if(distance(areaRotationPoint(b))<=Math.max(16,hit))kind='rotate';
    else if(near.d<=hit&&near.d<distance([b.x,b.y])){kind='resize';corner=near.c;}
    else if(Math.abs(x)<=b.w/2&&Math.abs(y)<=b.h/2)kind='move';
    else return false;
  }
  areaDrag={kind,start:e,point,box:b,corner};
  map.setPointerCapture(e.pointerId);
  return true;
}
function dragArea(e){
  const {start,point,box:b,kind,corner}=areaDrag;
  const [x,y]=world(e),dx=x-point[0],dy=y-point[1];
  if(!areaDrag.moved&&Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)<3)return;
  areaDrag.moved=true;
  if(kind==='move')areaBox={...b,x:b.x+dx,y:b.y+dy};
  else if(kind==='rotate'){
    const angle=b.angle+Math.atan2(y-b.y,x-b.x)-Math.atan2(point[1]-b.y,point[0]-b.x);
    areaBox={...b,angle};
  }else{
    let next;
    if(kind==='resize'){
      const [u,v]=corner,[ax,ay]=areaPoint(b,u,v);
      const fixed=areaPoint(b,-u,-v);
      if(pieceDraft?.key==='dome'){
        const [ex,ey]=areaAxes(-b.angle,dx,dy);
        const diameter=clamp(b.w+(u*ex+v*ey)/2,.25,250);
        const [mx,my]=areaAxes(b.angle,u*diameter/2,v*diameter/2);
        next={x:fixed[0]+mx,y:fixed[1]+my,w:diameter,h:diameter,angle:b.angle};
      }else next=areaFromDiagonal(fixed,[ax+dx,ay+dy],b.angle);
    }else next=areaFromDiagonal(areaAnchor||point,[x,y],-Math.atan2(frame.sin,frame.cos));
    if(Math.min(next.w,next.h)*frame.k>=3)areaBox=next;
  }
  drawGesture();
}
function finishArea(e){
  const drag=areaDrag;
  if(e.type!=='pointerup')areaBox=drag.box;
  else{
    dragArea(e);
    if(!drag.moved&&drag.kind==='draw'){
      if(!areaAnchor)areaAnchor=drag.point;
      else{
        const next=areaFromDiagonal(areaAnchor,drag.point,-Math.atan2(frame.sin,frame.cos));
        if(Math.min(next.w,next.h)*frame.k>=3)areaBox=next;
      }
    }
    if(areaBox)areaAnchor=null;
  }
  areaDrag=null;updateGardenCard();drawGesture();
}
function resetArea(){
  areaBox=areaAnchor=areaDrag=null;
}
function chooseMeasurement(area){
  if(areaMode===area)return;
  resetArea();areaMode=area;measurement=[];touchMeasure=null;
  updateGardenCard();draw();
}
$('measureDistance').onclick=()=>chooseMeasurement(false);
$('measureArea').onclick=()=>chooseMeasurement(true);
$('removeArea').onclick=()=>{resetArea();updateGardenCard();draw();};

function aimMeasureTouch(e){
  const box=map.getBoundingClientRect();
  const screenX=e.clientX-box.left,screenY=e.clientY-box.top;
  const offset=screenY<66?54:-54;
  const target=mapPoint(clamp(screenX,10,box.width-10),clamp(screenY+offset,10,box.height-10));
  touchMeasure.tip=target;
  touchMeasure.finger=mapPoint(screenX,screenY);
  touchMeasure.points[touchMeasure.index]=target;
  drawGesture();
}
function beginMeasureTouch(e){
  map.setPointerCapture(e.pointerId);
  measurementTouchUI=true;
  const box=map.getBoundingClientRect();
  const distances=measurement.map(p=>{
    const [x,y]=screenPoint(...p);
    return Math.hypot(e.clientX-box.left-x,e.clientY-box.top-y);
  });
  const hit=distances.indexOf(Math.min(...distances));
  const grabbed=hit>=0&&distances[hit]<=24;
  const points=grabbed||measurement.length===1?[...measurement]:[];
  touchMeasure={start:e,points,index:grabbed?hit:points.length,grabbed};
  if(!grabbed)aimMeasureTouch(e);
  else drawGesture();
}
function closeMeasureTouch(e){
  if(e.type==='pointerup'&&touchMeasure.tip){
    aimMeasureTouch(e);
    measurement=touchMeasure.points;
  }
  touchMeasure=null;
  if(gardenView)updateGardenCard();
  drawGesture();
}
function beginTouch(e){
  map.setPointerCapture(e.pointerId);
  touchPoints.set(e.pointerId,e);
  if(touchPoints.size>2)return;
  gesture={start:touchCenter(),zoom,panX,panY,moved:touchPoints.size===2,wasPinch:touchPoints.size===2};
}
function dragTouch(e){
  touchPoints.set(e.pointerId,e);
  if(touchPoints.size>2)return;
  const center=touchCenter();
  const dx=center.clientX-gesture.start.clientX,dy=center.clientY-gesture.start.clientY;
  if(!gesture.moved&&Math.hypot(dx,dy)<8)return;
  gesture.moved=true;
  if(touchPoints.size===2){
    const next=clamp(gesture.zoom*center.distance/Math.max(1,gesture.start.distance),.55,128);
    const bounds=map.getBoundingClientRect(),ratio=next/gesture.zoom;
    panX=gesture.panX+dx+(gesture.start.clientX-bounds.left-frame.centerX-gesture.panX)*(1-ratio);
    panY=gesture.panY+dy+(gesture.start.clientY-bounds.top-frame.centerY-gesture.panY)*(1-ratio);
    zoom=next;
  }else{
    panX=gesture.panX+dx;
    panY=gesture.panY+dy;
  }
  previewMotion();drawGesture(true);
}
function finishTouch(e){
  touchPoints.delete(e.pointerId);
  if(touchPoints.size){
    gesture={start:touchCenter(),zoom,panX,panY,moved:true,wasPinch:true};
    return;
  }
  const tap=gesture&&!gesture.moved&&!gesture.wasPinch&&e.type==='pointerup';
  gesture=null;
  if(tap)activatePoint(world(e),true);
}
map.addEventListener('pointerdown',e=>{
  if(e.button!==0&&e.button!==1)return;
  if(armPlantMove(e))return;
  if(gardenView&&(pending||movingPlant)&&grabTrial(e))return;
  if(areaMode&&e.button===0&&!touchPoints.size&&!keyPan&&beginArea(e))return;
  if(e.pointerType==='touch'){
    if(tool==='measure'&&!areaMode&&!touchPoints.size){
      if(!touchMeasure){beginMeasureTouch(e);return;}
      touchPoints.set(touchMeasure.start.pointerId,touchMeasure.start);
      touchMeasure=null;
    }
    beginTouch(e);return;
  }
  if(tool==='measure')measurementTouchUI=false;
  const point=world(e);
  const target=!gardenView&&!mobileQuery.matches&&tool==='select'&&(mode==='edit'||mode==='plan')&&!pending&&!e.shiftKey&&!keyPan?plantAt(point):null;
  move={x:e.clientX,y:e.clientY,panX,panY,target:target&&editablePlants().find(p=>p.id===target.id),origin:target&&[target.x,target.y],point,active:false,forcePan:tool==='pan'||e.shiftKey||e.button===1||keyPan};
  map.setPointerCapture(e.pointerId);
});
map.addEventListener('pointermove',e=>{
  if(armedMove?.pointerId===e.pointerId){if(Math.hypot(e.clientX-armedMove.clientX,e.clientY-armedMove.clientY)<6)return;beginPlantDrag(e);}
  if(trialDrag?.start.pointerId===e.pointerId){dragTrial(e);return;}
  if(areaDrag?.start.pointerId===e.pointerId){dragArea(e);return;}
  if(touchMeasure?.start.pointerId===e.pointerId){
    const start=touchMeasure.start;
    if(!touchMeasure.grabbed||touchMeasure.tip||Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)>=4)aimMeasureTouch(e);
    return;
  }
  if(touchPoints.has(e.pointerId)){dragTouch(e);return;}
  hover=world(e);
  $('mapCoordinates').textContent=`${Math.abs(hover[0]).toFixed(0)}′ ${hover[0]<0?'W':'E'} · ${Math.abs(hover[1]).toFixed(0)}′ ${hover[1]<0?'N':'S'}`;
  if(!move){if((tool==='measure'&&measurement.length===1)||(mode==='site'&&siteDrawing?.points.length))drawGesture();return;}
  const dx=e.clientX-move.x,dy=e.clientY-move.y;
  if(!move.active&&Math.hypot(dx,dy)<4)return;
  move.active=true;
  if(move.target&&!move.forcePan){
    const [wx,wy]=world(e);
    move.target.x=move.origin[0]+wx-move.point[0];
    move.target.y=move.origin[1]+wy-move.point[1];
  }else{panX=move.panX+dx;panY=move.panY+dy;}
  previewMotion();drawGesture(!move.target||move.forcePan);
});
map.addEventListener('lostpointercapture',e=>{
  if(armedMove?.pointerId===e.pointerId){armedMove=null;return;}
  if(trialDrag?.start.pointerId===e.pointerId){endTrial(e);return;}
  if(areaDrag?.start.pointerId===e.pointerId){finishArea(e);return;}
  if(touchMeasure?.start.pointerId===e.pointerId){closeMeasureTouch(e);return;}
  if(touchPoints.has(e.pointerId))finishTouch(e);
});
map.addEventListener('pointercancel',e=>{
  if(armedMove?.pointerId===e.pointerId){armedMove=null;return;}
  if(trialDrag?.start.pointerId===e.pointerId){endTrial(e);return;}
  if(areaDrag?.start.pointerId===e.pointerId){finishArea(e);return;}
  if(touchMeasure?.start.pointerId===e.pointerId){closeMeasureTouch(e);return;}
  if(touchPoints.has(e.pointerId)){finishTouch(e);return;}
  if(move?.target){[move.target.x,move.target.y]=move.origin;}
  move=null;draw();
});
map.addEventListener('pointerup',e=>{
  if(armedMove?.pointerId===e.pointerId){armedMove=null;return;}
  if(trialDrag?.start.pointerId===e.pointerId){endTrial(e);return;}
  if(areaDrag?.start.pointerId===e.pointerId){finishArea(e);return;}
  if(touchMeasure?.start.pointerId===e.pointerId){closeMeasureTouch(e);return;}
  if(touchPoints.has(e.pointerId)){finishTouch(e);return;}
  if(!move)return;
  const action=move;move=null;
  if(action.active){
    if(action.target){
      if(mode==='plan')action.target.neighbor=!inside(action.target.x,action.target.y,gardenLot);
      selected=action.target.id;save();renderEditor();finishSetbackPlacement(action.target);
    }
    return;
  }
  if(action.forcePan)return;
  activatePoint(world(e));
});
function activatePoint(point,touch=false){
  if(ecoPreview)return;
  if(ecoActive&&mode==='edit'&&tool==='select'&&!pending&&!movingPlant&&!spacingView()){ecoHit(point);return;}
  if(pieceDraft&&areaBox){[areaBox.x,areaBox.y]=point;draw();return;}
  if(gardenView&&mode==='edit'&&(pending||movingPlant)){testLocation(point);return;}
  if(gardenView&&mode==='edit'&&tool==='select'&&!spacingView()&&!pickingBed){
    if(workingPlan&&planLayers.has('remove')){
      const hit=layoutRows.filter(r=>r.plant&&['remove','move'].includes(r.kind)).map(row=>({row,d:Math.hypot(row.old.x-point[0],row.old.y-point[1])})).filter(o=>o.d<Math.max(18/frame.k,o.row.old.width/2)).sort((a,b)=>a.d-b.d)[0];
      const live=hit&&plantAt(point,touch?18:7);
      if(hit&&(!live||Math.hypot(live.x-point[0],live.y-point[1])>hit.d)){reviewPlan([hit.row]);return;}
    }
    const piece=siteItems.toReversed().find(f=>f.kind==='furniture'&&inside(...point,f.paths[0]));
    if(piece){editPiece(piece);return;}
  }
  if(areaMode)return;
  if(pickingBed&&plantMapActive()){focusBed(...point);return;}
  if(gardenView&&(pending||movingPlant)&&!inside(...point,gardenLot)){
    toast('Choose a spot inside the garden.');
    return;
  }
  if(tool==='measure'){measurement=measurement.length===1?[measurement[0],point]:[point];if(gardenView)updateGardenCard();draw();return;}
  if(mode==='site'){sitePoint(point,touch);return;}
  if(mode==='water'){
    spot=inside(...point,gardenLot)&&!buildings.some(b=>inside(...point,b.points))?point:null;
    updateGardenCard();draw();syncGardenHistory();return;
  }
  if(mode!=='study'){
    if(movingPlant){
      const plant=editablePlants().find(p=>p.id===movingPlant);
      cancelMapAction();
      if(!plant)return;
      [plant.x,plant.y]=point;
      plant.neighbor=!inside(...point,gardenLot);
      save();renderEditor();if(!finishSetbackPlacement(plant))toast('Plant moved');
    }else if(pending)add(point);
    else if(spacingView()&&gardenView&&mode==='edit'){
      const [x,y]=point;
      const closest=setbackPlants(null,true).map(p=>({p,d:Math.hypot(p.x-x,p.y-y)})).sort((a,b)=>a.d-b.d)[0];
      rootPoint=null;
      // A phone's normal hit area can swallow an entire flower ring at yard scale.
      const reach=(touch?10:6)/frame.k;
      if(!inGuide()&&closest&&closest.d<=reach)choose(closest.p.id);
      else{rootPoint=inside(x,y,gardenLot)&&!roofs.some(r=>inside(x,y,r.points))?point:null;choose(null);}
    }else choose(plantAt(point,touch&&plantMapActive()?18:touch?12:7)?.id??null);
  }else{
    traceId=null;
    $('traceTree').value='';
    spot=inside(...point,gardenLot)&&!buildings.some(b=>inside(...point,b.points))?point:null;
    if(spot)$('spotPanel').open=true;
    // A tap samples the already active field. Only model or period changes
    // start a study, so inspecting a point cannot restart the calculation.
    renderSpot();draw();
  }
}
map.addEventListener('dragover',e=>{if(pending)e.preventDefault();});
map.addEventListener('drop',e=>{if(pending){e.preventDefault();activatePoint(world(e));}});
map.addEventListener('keydown',e=>{
  if(e.code==='Space'){keyPan=true;e.preventDefault();}
  if(e.key==='Escape'&&!gardenView&&mode!=='site'){cancelMapAction();choose(null);}
  const dir={ArrowUp:[0,30],ArrowDown:[0,-30],ArrowLeft:[30,0],ArrowRight:[-30,0]}[e.key];
  if(dir){e.preventDefault();panX+=dir[0];panY+=dir[1];draw();}
});
window.addEventListener('keyup',e=>{if(e.code==='Space')keyPan=false;});
window.addEventListener('blur',()=>{keyPan=false;});
map.addEventListener('wheel',e=>{
  e.preventDefault();
  const next=clamp(zoom*(e.deltaY<0?1.12:.89),.55,128);
  const box=map.getBoundingClientRect();
  panX+=(e.clientX-box.left-frame.centerX-panX)*(1-next/zoom);
  panY+=(e.clientY-box.top-frame.centerY-panY)*(1-next/zoom);
  zoom=next;previewMotion();drawGesture(true);
},{passive:false});
function stepZoom(factor){
  const next=clamp(zoom*factor,.55,128),ratio=next/zoom;
  const plant=plantMapActive()&&plants.find(p=>p.id===selected);
  const [x,y]=plant?screenPoint(plant.x,plant.y):[frame.centerX,frame.centerY];
  const onMap=x>0&&x<frame.width&&y>0&&y<frame.height;
  panX+=(onMap?x-frame.centerX-panX:-panX)*(1-ratio);
  panY+=(onMap?y-frame.centerY-panY:-panY)*(1-ratio);
  zoom=next;draw();
}
$('zoomIn').onclick=()=>stepZoom(1.25);
$('zoomOut').onclick=()=>stepZoom(.8);
$('resetView').onclick=()=>{showContext=false;$('fitContext').setAttribute('aria-pressed','false');zoom=1;panX=panY=0;draw();};
$('fitContext').onclick=()=>{
  showContext=!showContext;zoom=1;panX=panY=0;
  $('fitContext').setAttribute('aria-pressed',String(showContext));draw();
};
$('plantList').onchange=e=>choose(e.target.value||null);
function resetFieldFilters(){
  fieldLimit=28;
  for(const id of ['fieldType','fieldLight','fieldSoil','search'])$(id).value='';
  libraryPicked=null;$('placeLibrary').hidden=true;search();
}
$('fieldClear').onclick=resetFieldFilters;
for(const id of ['fieldType','fieldLight','fieldSoil'])$(id).onchange=()=>search();
$('search').oninput=()=>{
  libraryPicked=null;$('placeLibrary').hidden=true;search();
};

$('custom').onclick=()=>editEcoProfile({name:$('search').value.trim()});
function changeTime(value,scrubbing=false){
  minute=Number(value);
  timeline();
  if(scrubbing){previewMotion();drawGesture();}
  else draw();
  if(gardenView)renderSpot();
  else renderShadowReading();
}
$('time').oninput=e=>changeTime(e.target.value,true);
$('date').onchange=e=>changeDate(e.target.value);
$('today').onclick=()=>changeDate(today());
function changeDayOfYear(value){
  changeDate(new Date(Date.UTC(Number(date.slice(0,4)),0,1+Number(value))).toISOString().slice(0,10));
}
$('dateSlider').oninput=e=>changeDayOfYear(e.target.value);
$('dateSlider').onchange=$('dateSlider').oninput;
$('part').onchange=()=>changeStudyWindow($('part').value);
$('season').onchange=()=>{
  if(gardenView&&view==='season'){gardenPeriod=$('season').value;updateGardenLight();}
  updateTimelineSummary();legend();refreshHeat();renderSpot();draw();
};
$('heatColor').onchange=()=>{
  legend();paintHeat();renderSpot();if(gardenView)updateGardenLight();draw();
};
for(const id of ['aerial','survey','canopies','treeCanopies','neighbors','setbacks','dapple','proposed','mature']){
  $(id).onchange=()=>{
    if(id==='proposed'||id==='mature'){refreshHeat();renderSpot();}
    if(id==='survey'&&$('survey').checked)$('aerial').checked=false;
    if(id==='aerial'&&$('aerial').checked)$('survey').checked=false;
    if(id==='setbacks'&&gardenView&&mode==='edit'){chooseGardenView($('setbacks').checked?'space':'plants');return;}
    if(id==='setbacks'){if(gardenView&&$('setbacks').checked&&mode!=='edit'){setGardenTask('edit');chooseGardenView('space');return;}if(!spacingView())rootPoint=null;updateClearanceControls();if(gardenView)updateGardenCard();}
    if(id==='dapple'){legend();paintHeat();}
    draw();
  };
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{
  view=b.dataset.view;if(view==='summer')$('season').value='summer';setPressed('[data-view]','view',view);$('seasonField').hidden=view!=='season';
  syncTimelineControls();legend();refreshHeat();renderSpot();draw();
});
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{
  const next=b.dataset.mode;
  if(next!==mode){selected=null;plantHighlight=null;highlightedPlants.clear();}
  if(next!==mode){
    siteDrawing=null;siteEditing=false;siteVertex=null;
    if(inspector.dataset.sheet)setSheet(null);
  }
  mode=next;rootPoint=null;updateClearanceControls();setSchedule(false);
  document.body.classList.toggle('site-editing',mode==='site');
  if(mode==='site'){stopPlayback();setTool('select');}
  renderSiteEditor();
  cancelMapAction();
  $('draftPanel').hidden=mode!=='plan';
  $('editor').hidden=$('palette').hidden=mode!=='edit'&&mode!=='plan';
  $('myPlants').hidden=mode!=='edit';
  $('spotPanel').hidden=mode!=='study';
  $('sunPanel').open=mode==='study';
  updateInspectorSummary();
  if(mode==='site')$('siteEditor').open=true;
  else if(mode!=='study'){
    $('myPlants').open=mode==='edit';
    $('palette').open=$('editor').open=true;
    renderList();renderMyPlants();search();
  }
  renderDraftPanel();renderEditor();updateMapActions();draw();
});
function stopPlayback(){clearInterval(timer);timer=null;$('play').textContent='▶';$('play').ariaLabel='Play daylight timeline';}
$('play').onclick=()=>{
  if(timer){stopPlayback();draw();return;}
  if(view!=='shadows')document.querySelector('[data-view=shadows]').click();
  $('play').textContent='Ⅱ';$('play').ariaLabel='Pause daylight timeline';
  timer=setInterval(()=>{
    minute=minute+6>+$('time').max?+$('time').min:minute+6;timeline();draw();renderShadowReading();
  },90);
};
function downloadGarden(data,filename='garden-atlas.json'){
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  const link=document.createElement('a');link.href=url;link.download=filename;link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$('export').onclick=()=>downloadGarden(project());
function applyGardenProject(data,sync){
  // Prepare migrations before leaving the current workspace. A failed
  // import must never leak part of its contents into the next edit.
  const incoming=upgradePlants(data),notes=readObservations(data);
  if(!validPlants(incoming,plantLimit))throw Error('Invalid imported plants');
  historyPin=null;
  workingPlan=homeYard=null;planLayers.clear();layoutRows=[];previousSave='';gardenUndo=[];
  stopTrial();
  const previous=selected;
  const previousGroup=plantHighlight?.key;
  plants=incoming;
  inventoryEdits=data.inventoryEdits??{};
  mapleRecords=data.mapleRecords??[];
  loadDrafts(data);closeDraftForm();cancelMapAction();
  removedPlants.length=0;restoreSite(data);observations=notes;
  selected=sync?null:editablePlants().some(plant=>plant.id===previous)?previous:null;
  plantHighlight=sync?null:selected?plantEntryFor(plants.find(plant=>plant.id===selected)):
    myPlantEntries().find(entry=>entry.key===previousGroup)??null;
  if(spot&&buildings.some(b=>inside(...spot,b.points)))spot=null;
  renderStructures();renderSiteEditor();save(sync);renderEditor();previousSave=JSON.stringify(project());
}
$('import').onclick=()=>$('file').click();
$('file').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';
  if(!file)return;
  try{
    const backup=JSON.parse(await file.text());
    const data=Number.isInteger(backup?.revision)?backup.project:backup;
    if(!validProject(data))throw new Error('Invalid project');
    if(!confirm('Replace the current browser project with this backup?'))return;
    if(gardenView)dismissGardenCard();
    applyGardenProject(data,true);toast('Project imported');
  }catch{toast('This file is not a Garden Atlas project.');}
};
function setTool(next){
  pieceDraft=null;areaMode=false;resetArea();
  if(next==='measure'&&(pending||movingPlant))cancelMapAction();
  tool=next;measurement=[];touchMeasure=null;measurementTouchUI=false;
  setPressed('[data-tool]','tool',tool);
  map.style.cursor=tool==='pan'?'grab':'crosshair';draw();
}
document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>setTool(b.dataset.tool));
document.addEventListener('keydown',e=>{
  if(e.target.closest('input,textarea,[contenteditable]:not([contenteditable="false"])'))return;
  if(gardenView){
    if(gardenDialog.open||document.querySelector('dialog[open]')||!$('schedulePanel').hidden||e.target.closest('select')||movingPlant||pending)return;
    if(!e.ctrlKey&&!e.metaKey&&(e.key!=='Delete'||e.repeat||e.shiftKey||$('gardenCard').hidden||tool!=='select'))return;
  }
  if(mode==='site'&&siteKey(e))return;
  if((mode==='edit'||mode==='plan')&&(e.ctrlKey||e.metaKey)&&!e.shiftKey&&e.key.toLowerCase()==='z'&&undoEntryIndex()>=0){
    e.preventDefault();undoPlantRemoval();return;
  }
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  if((mode==='edit'||mode==='plan')&&e.key==='Delete'&&selected){
    e.preventDefault();removeSelectedPlant();return;
  }
  if(e.target.closest('select'))return;
  const next={v:'select',h:'pan',m:'measure'}[e.key.toLowerCase()];
  if(next&&!inspector.dataset.sheet)setTool(next);
});
$('stockDiameter').oninput=()=>{
  const field=$('stockDiameter'),key=stockKey(clearanceCandidate());
  if(field.value==='')stockSizes.delete(key);
  else if(field.validity.valid)stockSizes.set(key,field.valueAsNumber);
  else return;
  updateClearanceControls();updateGardenCard();draw();
};
$('stockDiameter').onblur=()=>updateClearanceControls();
$('rootMap').onchange=()=>{
  if(inGuide()){
    const enabled=$('rootMap').checked;
    $('rootMap').checked=false;
    if(enabled||layerOn('guideRoots'))setGuideOverlay(enabled?'guideRoots':null);
    return;
  }
  rootPoint=null;
  if(!$('rootMap').checked)omittedRoots.clear();
  if($('rootMap').checked&&mode!=='edit'&&mode!=='plan'){
    lastPlantView='roots';
    if(gardenView)setGardenTask('edit');else document.querySelector('[data-mode="edit"]').click();
  }
  updateClearanceControls();updateMapActions();draw();
};
$('rootPreview').onclick=()=>{
  if(!rootView()||!selected)return;
  if(omittedRoots.has(selected))omittedRoots.delete(selected);else omittedRoots.add(selected);
  updateClearanceControls();updateMapActions();draw();
};
$('restoreRoots').onclick=()=>{
  omittedRoots.clear();updateClearanceControls();updateMapActions();draw();
};
for(const option of $('clearanceKind').options){
  const button=document.createElement('button');
  button.type='button';button.value=option.value;
  button.textContent=option.value==='perennial'?'Flowers':option.value==='mass'?'Ground covers':option.text;
  button.setAttribute('aria-label',option.text);
  button.onclick=()=>{
    $('clearanceKind').value=option.value;
    $('clearanceKind').dispatchEvent(new Event('change'));
  };
  $('plantTypes').append(button);
}
$('clearanceKind').onchange=()=>{populateClearanceChoices();updateClearanceControls();updateMapActions();draw();};
$('clearanceTree').onchange=()=>{updateClearanceControls();updateMapActions();draw();};
if(!gardenView)populateClearanceChoices();
updateClearanceControls();
function renderStructures(){
  const list=$('structureList'),choice=list.value;
  list.replaceChildren(...buildings.map(b=>new Option(b.name,b.id)));
  if(buildings.some(b=>b.id===choice))list.value=choice;
  const b=buildings.find(b=>b.id===list.value);
  $('structureHeight').disabled=!b;
  $('structureForm').querySelector('button').disabled=!b;
  $('structureHeight').value=b?.height??'';
  $('heightSource').textContent=b?(b.source??'Estimated effective height'):'No buildings on the plan';
}
$('structureList').onchange=renderStructures;
$('structureForm').onsubmit=e=>{
  e.preventDefault();
  const b=buildings.find(b=>b.id===$('structureList').value);
  if(!b)return;
  commitSite(b.id,{...b,height:$('structureHeight').valueAsNumber,source:'User measurement'});
  toast('Structure height updated');
};
function selectedSiteFeature(){
  return buildings.find(b=>b.id===siteSelected)??siteItems.find(f=>f.id===siteSelected);
}
function siteDrawStatus(){
  const hud=$('siteDrawHud'),editing=siteEditing&&selectedSiteFeature();
  hud.hidden=mode!=='site'||!(siteDrawing||editing);cornerTools();
  $('planExitSite').hidden=mode!=='site'||!!siteDrawing||!!editing;
  $('siteBackPoint').hidden=$('siteFinishDraw').hidden=!siteDrawing;
  $('siteCancelDraw').textContent=siteDrawing?'Cancel':'Done';
  const trail=siteDrawing?.kind==='trail';
  $('trailPicker').hidden=!trail&&!areaMaterial(siteDrawing);
  $('trailWidth').closest('label').hidden=!trail;
  $('trailSelect').setAttribute('aria-label',trail?'Path material':'Area material');
  if(siteDrawing){
    const {kind,points}=siteDrawing;
    $('siteBackPoint').disabled=!points.length;
    $('siteFinishDraw').disabled=points.length<(lineKinds.has(kind)?2:3);
    if(kind==='trail'){
      const center=siteDrawing.round?roundGeometry(points,points.map(()=>true),true):points;
      $('siteDrawHint').textContent=!points.length?'Tap the start of the centerline.':
        points.length===1?'Tap the next point on the centerline.':
        'Last segment '+areaNumber(segmentFeet(...points.slice(-2)))+' ft\nTotal '+areaNumber(pathSegments(center).length)+' ft';
    }else if(areaMaterial(siteDrawing)){
      $('siteDrawHint').textContent=!points.length?'Tap the first corner.':points.length<3?
        'Tap the next corner.':points.length+' corners · Tap the start to close or finish.';
    }else $('siteDrawHint').textContent=siteKinds[kind]+' · '+(points.length?
      points.length+' points. Add another corner or finish.' : 'Click or tap the first corner.');
  }else{
    $('siteDrawHint').textContent=siteVertex?'Place the selected point at its new location.':'Select a point on the outline to move it.';
  }
}
function renderSiteEditor(){
  $('siteEditor').hidden=mode!=='site';
  if(mode!=='site')return;
  const feature=selectedSiteFeature(),list=$('siteFeatureList');
  const groups=[['Ground cover',f=>groundKinds.has(f.kind)],['Buildings and fences',f=>f.kind==='roof'||f.kind==='fence'],
    ['Paving and plan geometry',f=>!groundKinds.has(f.kind)&&f.kind!=='roof'&&f.kind!=='fence']];
  list.replaceChildren(new Option('Select a feature',''));
  for(const [label,includes] of groups){
    const group=document.createElement('optgroup');
    group.label=label;
    group.append(...siteItems.filter(includes).map(f=>new Option(f.name,f.id)));
    list.append(group);
  }
  list.value=feature?.id??'';
  const form=$('siteFeatureForm');
  form.hidden=!feature;
  $('siteSelectionHelp').hidden=!!feature;
  if(feature){
    form.elements.featureName.value=feature.name;
    $('siteMaterialField').hidden=!areaMaterial(feature);
    form.elements.featureMaterial.value=areaMaterial(feature)||'';
    $('trailEditField').hidden=feature.kind!=='trail';
    $('trailWidthField').hidden=form.elements.trailSize.disabled=feature.kind!=='trail';
    if(feature.kind==='trail'){
      form.elements.trailMaterial.value=pathFinish(feature);
      form.elements.trailSize.value=trailWidth(feature);
    }
    const hasHeight=feature.kind==='roof'||feature.kind==='fence';
    $('siteHeightField').hidden=!hasHeight;
    form.elements.featureHeight.value=hasHeight?feature.height:'';
  }
  $('siteEditPoints').setAttribute('aria-pressed',String(siteEditing));
  $('siteEditPoints').hidden=feature?.kind==='furniture';
  $('siteEditPoints').textContent=siteEditing?'Done editing points':'Edit points';
  $('siteUndo').disabled=!siteHistory.length;
  $('siteRedo').disabled=!siteFuture.length;
  siteDrawStatus();
}
function siteChangeApplied(){
  rebuildSite();
  if(!selectedSiteFeature())siteSelected=null;
  siteVertex=null;siteEditing=false;
  if(spot&&buildings.some(b=>inside(...spot,b.points)))spot=null;
  renderSiteEditor();renderStructures();save();renderSpot();
}
function commitSite(id,next,keepEditing=false){
  const editing=keepEditing&&siteEditing;
  siteHistory.push({changes:siteChanges,selected:siteSelected});
  if(siteHistory.length>60)siteHistory.shift();
  siteFuture.length=0;
  siteChanges={...siteChanges};
  if(next)siteChanges[id]=next;
  else if(hasSiteGeometry(id))siteChanges[id]=null;
  else delete siteChanges[id];
  siteChangeApplied();
  if(editing){siteEditing=true;renderSiteEditor();draw();}
}
function replaySite(source,destination){
  const snapshot=source.pop();
  if(!snapshot)return;
  destination.push({changes:siteChanges,selected:siteSelected});
  siteChanges=snapshot.changes;siteSelected=snapshot.selected;
  siteDrawing=null;
  siteChangeApplied();
}
function chooseSite(id){
  siteSelected=id;
  siteEditing=false;siteVertex=null;
  renderSiteEditor();updateMapActions();draw();
}
function finishSiteDraw(){
  if(!siteDrawing)return;
  const {kind,points}=siteDrawing,isLine=lineKinds.has(kind);
  if(points.length<(isLine?2:3))return;
  if(!isLine&&polygonArea(points)<1){toast('Draw an area of at least 1 square foot.');return;}
  const material=areaMaterial(siteDrawing);
  const label=material?areaLabel(material):siteKinds[kind];
  const id='site-'+newId(),name=label+' '+(siteItems.filter(f=>f.kind===kind).length+1);
  const feature={kind,name,paths:[points],corners:[points.map(()=>!!siteDrawing.round)]};
  if(material)feature.material=material;
  if(kind==='trail'){
    if(!$('trailWidth').reportValidity())return;
    feature.material=siteDrawing.material;
    feature.width=siteDrawing.width;
  }
  if(kind==='roof')feature.height=12;
  if(kind==='fence')feature.height=8;
  siteDrawing=null;
  commitSite(id,feature);
  chooseSite(id);
  toast(name+' added');
}
function sitePoint(point,touch){
  if(tool==='pan')return;
  const tolerance=(touch?19:10)/frame.k;
  if(siteDrawing){
    const points=siteDrawing.points,isLine=lineKinds.has(siteDrawing.kind);
    if(!isLine&&points.length>=3&&Math.hypot(point[0]-points[0][0],point[1]-points[0][1])<tolerance){
      finishSiteDraw();return;
    }
    const previous=points.at(-1);
    if(points.length<5000&&(!previous||Math.hypot(point[0]-previous[0],point[1]-previous[1])>.25))points.push(point);
    siteDrawStatus();draw();return;
  }
  const feature=selectedSiteFeature();
  if(siteEditing&&feature){
    if(siteVertex){
      const [ring,index]=siteVertex;
      const paths=feature.paths.map((line,i)=>i!==ring?line:line.map((p,j)=>j===index?point:p));
      const points=paths[ring];
      if(!lineKinds.has(feature.kind)&&polygonArea(points)<1){toast('This area needs at least 1 square foot.');return;}
      if(points.some((p,i)=>i>0&&Math.hypot(p[0]-points[i-1][0],p[1]-points[i-1][1])<.25)){
        toast('Place the point away from its neighbor.');return;
      }
      commitSite(feature.id,{...feature,paths},true);return;
    }
    let nearest=tolerance;
    feature.paths.forEach((ring,r)=>ring.forEach(([x,y],i)=>{
      const distance=Math.hypot(point[0]-x,point[1]-y);
      if(distance<nearest){nearest=distance;siteVertex=[r,i];}
    }));
    siteDrawStatus();draw();return;
  }
  const priority=[...siteItems.filter(f=>f.kind==='furniture'),...fences,...buildings.toReversed(),...orderedAreas.toReversed().filter(f=>f.kind!=='ground'),
    ...covers.toReversed(),...roads,...orderedAreas.filter(f=>f.kind==='ground')];
  chooseSite(geometryAt(point,priority,frame.k)?.id??null);
  if(selectedSiteFeature()?.kind==='furniture'){editPiece(selectedSiteFeature());return;}
  if(siteSelected)showGardenPanel('siteEditor','Edit site');
}
function drawSiteEdit(){
  const feature=selectedSiteFeature(),k=frame.k;
  ctx.save();
  ctx.lineWidth=2/k;
  ctx.lineJoin='round';
  ctx.strokeStyle='#254b42';
  if(feature&&!siteDrawing){
    feature.paths.forEach((ring,r)=>{
      ctx.setLineDash([5/k,3/k]);
      ctx.beginPath();ctx.moveTo(...ring[0]);ring.slice(1).forEach(p=>ctx.lineTo(...p));
      if(!lineKinds.has(feature.kind))ctx.closePath();
      ctx.stroke();ctx.setLineDash([]);
      if(siteEditing)ring.forEach(([x,y],i)=>{
        const active=siteVertex?.[0]===r&&siteVertex[1]===i;
        circle(x,y,(active?6:4)/k);ctx.fillStyle=active?'#f1c570':'#f5f7e8';ctx.fill();ctx.stroke();
      });
    });
  }
  if(siteDrawing?.points.length){
    const {points,kind}=siteDrawing;
    const material=areaMaterial(siteDrawing);
    const cursor=(kind==='trail'||material)&&hover&&!mobileQuery.matches&&!move&&segmentFeet(points.at(-1),hover)>.25;
    const preview=cursor?[...points,hover]:points;
    const outline=siteDrawing.round?roundGeometry(preview,preview.map(()=>true),lineKinds.has(kind)):preview;
    if(kind==='trail')trailSurface(outline,siteDrawing.material,siteDrawing.width);
    else if(material&&outline.length>=3){
      ctx.save();ctx.globalAlpha=.9;surface({kind,material,paths:[outline]});ctx.restore();
    }
    ctx.beginPath();ctx.moveTo(...outline[0]);
    outline.slice(1).forEach(p=>ctx.lineTo(...p));
    if(!material&&kind!=='trail'&&hover&&!mobileQuery.matches)ctx.lineTo(...hover);
    if(!material&&!lineKinds.has(kind)&&points.length>1){ctx.fillStyle='#4d786e4f';ctx.fill();}
    ctx.setLineDash([5/k,3/k]);ctx.stroke();ctx.setLineDash([]);
    points.forEach(([x,y],i)=>{
      circle(x,y,(i===0?6:4)/k);ctx.fillStyle=i===0?'#f1c570':'#f5f7e8';ctx.fill();ctx.stroke();
    });
    if(kind==='trail'&&preview.length>1)guideSegment(...preview.slice(-2));
  }
  ctx.restore();
}
function removeSiteSelection(){
  const feature=selectedSiteFeature();
  if(feature){commitSite(feature.id,null);toast(feature.name+' removed');}
}
function stopSiteDrawing(){
  siteDrawing=null;siteEditing=false;siteVertex=null;
  renderSiteEditor();draw();
}
function siteKey(event){
  if(event.target.closest('select,button,summary'))return false;
  const key=event.key.toLowerCase(),modifier=event.ctrlKey||event.metaKey;
  if(modifier&&(key==='z'||key==='y')){
    event.preventDefault();
    if(siteDrawing){
      if(key==='z'&&!event.shiftKey)$('siteBackPoint').click();
    }else if(event.shiftKey||key==='y')replaySite(siteFuture,siteHistory);
    else replaySite(siteHistory,siteFuture);
    return true;
  }
  if(!modifier&&key==='escape'){
    if(siteDrawing||siteEditing)stopSiteDrawing();
    else chooseSite(null);
    return true;
  }
  if(!modifier&&key==='enter'&&siteDrawing){event.preventDefault();finishSiteDraw();return true;}
  if(!modifier&&key==='delete'&&!siteDrawing){event.preventDefault();removeSiteSelection();return true;}
  return false;
}
$('siteFeatureList').onchange=e=>chooseSite(e.target.value||null);
for(const select of [$('trailSelect'),$('siteFeatureForm').elements.trailMaterial]){
  select.replaceChildren(...Object.entries(pathMaterials).map(([id,m])=>new Option(m.label,id)));
}
$('trailWidth').oninput=e=>{
  if(siteDrawing?.kind!=='trail')return;
  if(e.target.validity.valid){siteDrawing.width=e.target.valueAsNumber;drawGesture();}
};
$('trailSelect').onchange=()=>{
  if(!siteDrawing)return;
  const id=$('trailSelect').value;
  if(siteDrawing.kind==='trail')lastTrailMaterial=id;
  else if(areaMaterial(siteDrawing))siteDrawing.kind=pathMaterials[id].kind;
  else return;
  siteDrawing.material=id;
  siteDrawStatus();draw();
};
map.addEventListener('pointerleave',()=>{
  if(siteDrawing?.kind==='trail'||areaMaterial(siteDrawing)){hover=null;drawGesture();}
});
const areaChoices=Object.keys(pathMaterials);
$('siteNewKind').replaceChildren(new Option('Path','trail'),
  ...areaChoices.map(id=>new Option(areaLabel(id),areaChoice(id))),
  ...drawKinds.filter(k=>k!=='trail'&&!areaMaterial({kind:k})).map(k=>new Option(siteKinds[k],k)));
$('siteFeatureForm').elements.featureMaterial.replaceChildren(...areaChoices.map(id=>new Option(areaLabel(id),id)));
$('siteFeatureForm').onsubmit=e=>{
  e.preventDefault();
  const feature=selectedSiteFeature(),form=e.currentTarget.elements;
  if(!feature||!form.featureName.value.trim())return;
  const next={...feature,name:form.featureName.value.trim()};
  const original=areaMaterial(feature);
  if(original&&original!==form.featureMaterial.value){
    next.material=form.featureMaterial.value;
    next.kind=pathMaterials[next.material].kind;
    const suffix=next.name.match(/ (\d+)$/)?.[0];
    if(suffix&&[areaLabel(original),siteKinds[feature.kind]].some(label=>next.name===label+suffix))
      next.name=areaLabel(next.material)+suffix;
  }
  if(next.kind==='trail'){
    next.material=form.trailMaterial.value;
    next.width=form.trailSize.valueAsNumber;
    if(next.material!=='gravel'&&/^Gravel path \d+$/.test(next.name))next.name=next.name.replace('Gravel path','Path');
  }
  if(next.kind==='roof'||next.kind==='fence')next.height=form.featureHeight.valueAsNumber;
  commitSite(feature.id,next);
  toast('Site properties updated');
};
$('siteStartDraw').onclick=()=>{
  closeGardenPanel();
  const choice=$('siteNewKind').value;
  const material=areaChoices.find(id=>areaChoice(id)===choice);
  siteDrawing={kind:material?pathMaterials[material].kind:choice,points:[]};
  if(material)siteDrawing.material=$('trailSelect').value=material;
  if(siteDrawing.kind==='trail'){
    const field=$('trailWidth');
    if(!field.validity.valid)field.value=3;
    siteDrawing.width=field.valueAsNumber;
    siteDrawing.material=$('trailSelect').value=lastTrailMaterial;
  }
  siteEditing=false;siteVertex=null;hover=null;
  if(inspector.dataset.sheet)setSheet(null);
  setTool('select');renderSiteEditor();map.focus({preventScroll:true});
};
$('siteEditPoints').onclick=()=>{
  if(!selectedSiteFeature())return;
  siteEditing=!siteEditing;siteVertex=null;siteDrawing=null;
  if(siteEditing){clearTimeout(toastTimer);$('toast').textContent='';closeGardenPanel();}
  if(siteEditing&&inspector.dataset.sheet)setSheet(null);
  setTool('select');renderSiteEditor();map.focus({preventScroll:true});
};
$('siteDelete').onclick=removeSiteSelection;
$('siteUndo').onclick=()=>replaySite(siteHistory,siteFuture);
$('siteRedo').onclick=()=>replaySite(siteFuture,siteHistory);
$('siteCancelDraw').onclick=stopSiteDrawing;
$('siteFinishDraw').onclick=finishSiteDraw;
$('siteBackPoint').onclick=()=>{siteDrawing?.points.pop();hover=null;siteDrawStatus();draw();};
renderSiteEditor();

renderStructures();
new ResizeObserver(([entry])=>{
  const {width,height}=entry.contentRect;
  observedMapSize=width&&height?{width,height}:null;
  if(width&&height&&(width!==frame.width||height!==frame.height||frame.dpr!==renderPixelRatio()))draw();
}).observe(map);
renderDraftPanel();traceOptions();syncTimelineControls();timeline(false);legend();renderList();

// The map and the tool dialogs share one project and one set of editors.
const gardenDialog=$('gardenDialog');
const gardenMenu=$('gardenMenu');
let gardenPanel=null;
let gardenReadout=null;
let gardenPeriod='day',gardenWindow='both',gardenShadows=false;
if(gardenView)$('heatColor').value='beam';
let scheduleFromPlants=false;
let recentRemoval=false;

// Give each live filter a separate form owner so password managers don't pair it with login fields.
for(const form of document.querySelectorAll('form.plantLookup')){
  form.addEventListener('submit',event=>{
    event.preventDefault();
    form.querySelector('input').blur();
  });
}
function closeGardenPanel(){
  if(!gardenPanel)return;
  const returnTo=gardenPanel.returnTo;
  gardenDialog.close();
  releaseGardenSection();
  if(returnTo?.getClientRects().length)returnTo.focus({preventScroll:true});
}
function releaseGardenSection(){
  const {section,marker,open,hidden}=gardenPanel;
  gardenPanel=null;
  if(section.id==='gardenSharedPanel'){
    const details=section.querySelector('#githubSettings details');
    if(details){details.open=false;details.querySelector('#tokenField').replaceChildren();}
  }
  marker.replaceWith(section);
  section.hidden=hidden;
  if(section instanceof HTMLDetailsElement)section.open=open;
  if(section.id==='clearanceField')updateClearanceControls();
  if(section.id==='layersPanel')$('gardenLayers').setAttribute('aria-expanded','false');
}
function showGardenPanel(id,title,position){
  if(id==='editor'&&editorDeferred)renderEditor();
  toggleOptions(false);
  // A menu item is hidden as soon as the sheet opens. Return keyboard
  // focus to the visible menu trigger, including after nested panels.
  const returnTo=gardenPanel?.returnTo??(!gardenMenu.hidden?$('gardenMore'):null);
  // Keep the modal open through panel changes so focus never jumps back to the map.
  if(gardenPanel)releaseGardenSection();
  const section=$(id),marker=document.createComment('Garden panel');
  if(id==='layersPanel'){
    if($('setbacks').checked)populateClearanceChoices();
    updateClearanceControls();
    if(spacingView())draw();
    $('gardenLayers').setAttribute('aria-expanded','true');
    $('gardenDraftField').hidden=!!workingPlan||!activeDraft();
    $('gardenShowDraft').checked=draftVisible;
    $('gardenDraftName').textContent=activeDraft()?.name??'';
  }
  gardenPanel={section,marker,open:section.open,hidden:section.hidden,returnTo};
  section.before(marker);
  $('gardenBody').replaceChildren(section);
  section.hidden=false;
  if(id==='myPlants'){renderMyPlants();prepareSchedule(0);}
  if(id==='palette')search(true);
  if(section instanceof HTMLDetailsElement)section.open=true;
  $('gardenTitle').textContent=workingPlan&&id!=='planningSheet'?title+' · '+yardName():title;
  if(!gardenDialog.open)gardenDialog.showModal();
  else $('gardenClose').focus({preventScroll:true});
  gardenDialog.scrollTop=0;
  $('gardenBody').scrollTop=position?.body??0;
  section.querySelectorAll('.plant-results').forEach(list=>list.scrollTop=position?.list??0);
  if(position?.focus?.isConnected)position.focus.focus({preventScroll:true});
  else if(!mobileQuery.matches&&['palette','myPlants'].includes(id))section.querySelector('input').focus({preventScroll:true});
}
function plantSourceLink(url,label){
  const link=document.createElement('a');
  link.href=url;
  link.target='_blank';
  link.rel='noopener noreferrer';
  link.textContent=label;
  return link;
}
function availableVarieties(){
  const choices=new Map();
  for(const item of inventory){
    const key=plantKey(item.name)+'|'+plantKey(item.botanical);
    if(choices.has(key))continue;
    const care=plantCareFor(item);
    choices.set(key,{name:item.name,botanical:item.botanical||care?.profile.botanical,
      inventoryKey:item.key,care,source:'My inventory'});
  }
  for(const [name,botanical] of catalog){
    const key=plantKey(name)+'|'+plantKey(botanical);
    if(!choices.has(key))choices.set(key,{name,botanical,care:plantCareFor({name,botanical}),source:'Plant library'});
  }
  for(const choice of plantCareChoices()){
    const key=plantKey(choice.name)+'|'+plantKey(choice.botanical);
    if(!choices.has(key))choices.set(key,{...choice,source:plantCareSource(choice.care.profile).label});
  }
  return [...choices.values()].sort((a,b)=>a.name.localeCompare(b.name));
}
function showVarietyPicker(plant,fromEditor=false){
  const search=$('gardenVarietySearch');
  const results=$('gardenVarietyResults');
  const confirm=$('gardenVarietyConfirm');
  $('ecoChange').onclick=()=>lookupLibrary($('gardenVarietySearch').value,plant);
  const custom=$('gardenCustomVariety');
  const customName=$('gardenCustomVarietyName'),customBotanical=$('gardenCustomVarietyBotanical');
  const choices=availableVarieties();
  const same=plants.filter(p=>!!p.neighbor===!!plant.neighbor&&p.name.trim().toLowerCase()===plant.name.trim().toLowerCase());
  const scope=$('changeScope');
  scope.replaceChildren(new Option('This plant only','one'),new Option('All '+same.length+' named “'+plant.name+'”','all'));
  scope.disabled=same.length<2;
  $('changeContext').textContent='Change in '+yardName();
  const updateConfirm=()=>{confirm.textContent=scope.value==='all'?'Change all '+same.length:'Change plant';};
  scope.onchange=updateConfirm;updateConfirm();
  let choice=null;
  $('gardenVarietyTarget').textContent=plant.varietyName
    ?'Currently linked to '+plant.varietyName+'.'
    :'Choose the variety for '+plant.name+'.';
  search.value='';
  custom.open=false;customName.value='';customBotanical.value='';
  function render(){
    const row=nurseryMatch(search.value.trim());
    const terms=plantKey(search.value).split(' ').filter(Boolean);
    const matches=row?[{name:row[0],botanical:row[1],source:'ServeScape',row,care:plantCareFor(catalogPlant(row))}]:choices.filter(entry=>{
      const text=plantKey([entry.name,entry.botanical,...(entry.aliases??[])].join(' '));
      return terms.every(term=>text.includes(term));
    });
    if(!row&&terms.length&&!matches.length&&terms.some(t=>t.length>2)){
      const hints=choices.filter(entry=>terms.some(t=>t.length>2&&plantKey(entry.name+' '+entry.botanical).includes(t)));
      matches.push(...hints);
    }
    const query=plantKey(search.value);
    const typed=search.value.trim();
    if(row===null&&terms.length>1&&typed.length<=90&&!matches.some(m=>plantKey(m.name)===query||plantKey(m.botanical||'')===query)){
      if(!findProfiles(typed).length)matches.push({name:typed,botanical:'',create:true,source:'Create profile · add details and photo'});
    }
    if(!row)matches.sort((a,b)=>Number(plantKey(b.name).startsWith(query))-Number(plantKey(a.name).startsWith(query)));
    results.replaceChildren(...matches.slice(0,75).map(entry=>{
      const button=document.createElement('button');
      button.type='button';
      button.className='result';
      button.setAttribute('aria-pressed',String(entry===choice));
      const text=document.createElement('span');
      const name=document.createElement('strong');
      const caption=document.createElement('small');
      name.textContent=entry.name;
      caption.textContent=[entry.botanical,entry.source].filter(Boolean).join(' · ');
      text.append(name,caption);
      const ref=galleryRef(entry.care);
      if(ref)button.append(fieldImage(ref,true));
      button.append(text);
      button.onclick=()=>{
        if(entry.create){editEcoProfile({name:typed},plant);return;}
        $('gardenVarietyTarget').textContent=plant.name+' → '+entry.name;
        search.blur();
        results.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
        choice=entry;
        customName.value='';customBotanical.value='';custom.open=false;
        button.setAttribute('aria-pressed','true');
        confirm.disabled=false;
      };
      return button;
    }));
    const personal=findProfiles(typed).filter(p=>typed||p.id);
    if(!matches.length&&!personal.length)results.textContent='No match. Search online or create a profile.';
    results.prepend(...personal.slice(0,8).map(p=>profileListRow(p,plant)));
    confirm.disabled=!choice;
  }
  const back=()=>fromEditor?showGardenPanel('editor','Edit plant'):showPlantCare(plant);
  $('gardenVarietyBack').onclick=back;
  search.oninput=()=>{
    choice=null;
    render();
  };
  customName.oninput=customBotanical.oninput=()=>{
    const name=customName.value.trim(),botanical=customBotanical.value.trim();
    choice=name?{name,botanical,care:plantCareFor({name,botanical})}:null;
    results.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
    confirm.disabled=!choice;
  };
  confirm.onclick=()=>{
    if(!choice||selected!==plant.id||!plants.includes(plant))return;
    const affected=scope.value==='all'?same:[plant];
    if(affected.length>1&&!window.confirm('Change all '+affected.length+' “'+plant.name+'” to “'+choice.name+'” in '+yardName()+'? Positions and measurements stay the same.'))return;
    for(const target of affected)reviseIdentity(target,choice);
    plantHighlight=plantEntryFor(plant);speciesStyles.clear();save();
    if(fromEditor){
      const fields=$('details').elements;
      fields.name.value=plant.name;
      fields.botanical.value=plant.botanical;
      updateEditorVariety(plant);
    }else renderEditor();
    if(fromEditor)back();else closeGardenPanel();
    toast('Changed '+affected.length+' in '+yardName());
  };
  render();
  showGardenPanel('gardenVarietyPanel','Change plant');
  if(!mobileQuery.matches)search.focus();
}
function applyPlantVariety(plant,choice){
  delete plant.profileId;
  delete plant.spacingFromLibrary;
  plant.name=plant.varietyName=choice.name;
  plant.botanical=choice.botanical??'';
  plant.identificationStatus='user';
  delete plant.identificationEvidence;
  if(choice.inventoryKey)plant.inventoryKey=choice.inventoryKey;
  else delete plant.inventoryKey;
  if(choice.care){
    plant.careProfileKey=plantKey(choice.care.profile.botanical);
    plant.careProfileSpecific=choice.care.specific;
  }else{
    delete plant.careProfileKey;
    delete plant.careProfileSpecific;
  }
}
function linkPlantVariety(plant,choice){
  applyPlantVariety(plant,choice);
  plantHighlight=plantEntryFor(plant);
  save();
}
function fieldSize(values){
  return values?.length?[...new Set(values)].map(v=>v<1?Math.round(12*v)+' in':v+' ft').join(' – '):'';
}
// Keep a single active slide across the care card and its fullscreen viewer.
function galleryRef(care){
  const profile=care?.profile;
  return profile?.regional?.gallery?.length?profile.regional:profile?.photoExample;
}
let photoLayout;
function fieldPhoto(panel,ref,specific){
  const slides=ref.gallery.slice(),total=ref.photoCount||slides.length;
  // Only the active photo needs the original. Previews stay available
  // during a swipe, and the full image is reused for zoom and retries.
  function loadSlide(index){
    const image=rail.children[index].querySelector('img');
    if(!image.hasAttribute('src')){
      image.fetchPriority='high';
      image.src=fieldURL(slides[index][6]);
    }
  }
  const el=(tag,cls)=>{const node=document.createElement(tag);node.className=cls;return node;};
  const btn=(cls,label)=>{
    const b=el('button',cls);b.type='button';b.setAttribute('aria-label',label);return b;
  };
  const figure=el('figure','field-figure');
  const rail=el('div','photo-rail');
  const controls=el('div','photo-controls');
  const status=el('span','photo-status');
  const caption=el('figcaption','photo-caption');
  const thumbs=el('div','photo-thumbs');
  const previous=btn('photo-step','Previous photo'),next=btn('photo-step','Next photo');
  previous.textContent='‹';next.textContent='›';
  const overlay=el('dialog','photo-viewer');
  const header=el('header','photo-head'),title=el('strong','photo-title');
  const dismiss=btn('photo-dismiss','Close enlarged photo');
  dismiss.textContent='×';
  const zoom=btn('photo-zoom','Zoom in');
  zoom.textContent='2×';
  header.append(title,zoom,dismiss);
  title.textContent=ref.botanical;
  overlay.setAttribute('aria-label',ref.botanical+' photos');
  status.setAttribute('aria-live','polite');
  rail.setAttribute('role','group');
  rail.setAttribute('aria-label','Plant photos. Swipe or use arrow keys.');
  let current=0,railWidth=0;
  function align(){
    railWidth=rail.clientWidth;
    if(railWidth)rail.scrollLeft=railWidth*current;
  }
  const stage=el('div','photo-stage');
  const enlarge=btn('photo-expand','Enlarge photo');
  enlarge.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/></svg>';
  const pan=el('div','photo-pan');
  pan.hidden=true;
  stage.append(rail,enlarge,pan);
  function resetZoom(){
    pan.hidden=true;pan.replaceChildren();rail.inert=false;
    zoom.textContent='2×';zoom.setAttribute('aria-label','Zoom in');
  }
  function sizeZoom(){
    if(pan.hidden)return;
    const image=pan.firstChild;
    const ratio=image.naturalWidth/image.naturalHeight;
    if(!ratio)return;
    const width=2*Math.min(pan.clientWidth,pan.clientHeight*ratio);
    image.style.width=width+'px';
    image.style.height=width/ratio+'px';
    pan.scrollLeft=(width-pan.clientWidth)/2;
    pan.scrollTop=(width/ratio-pan.clientHeight)/2;
  }
  zoom.onclick=()=>{
    if(!pan.hidden)return resetZoom();
    const img=rail.children[current].querySelector('img');
    if(!img.naturalWidth)return;
    const detail=img.cloneNode();detail.className='photo-detail';
    pan.replaceChildren(detail);pan.hidden=false;rail.inert=true;
    zoom.textContent='1×';zoom.setAttribute('aria-label','Zoom out');
    detail.onload=sizeZoom;sizeZoom();
  };
  pan.onclick=resetZoom;
  function select(index,move=true){
    if(!pan.hidden)resetZoom();
    current=(index+slides.length)%slides.length;
    loadSlide(current);
    if(move)align();
    const [author,license,text,original,id,kind]=slides[current];
    status.textContent=kind+'  ·  '+(current+1)+' / '+total;
    const cc=license.startsWith('by');
    const label=cc?'CC '+license.replace('/',' ').toUpperCase():license.startsWith('zero')?'CC0':'Public domain';
    const url='https://creativecommons.org/'+(cc?'licenses/':'publicdomain/')+license+'/';
    if(license==='linked')caption.replaceChildren(ref.botanical+' · ',plantSourceLink(original,'Photo · '+author+' ↗'));
    else caption.replaceChildren((specific?'':'Example · ')+ref.botanical+(text&&!original?' · '+text:'')+' · ',
      plantSourceLink(original||'https://plants.ces.ncsu.edu/plants/'+ref.slug+'/',author),' · ',
      plantSourceLink(url,label),' · resized');
    for(let i=0;i<slides.length;i++){
      thumbs.children[i].setAttribute('aria-pressed',String(i===current));
      rail.children[i].tabIndex=i===current?0:-1;
    }
  }
  function full(){
    if(overlay.open)return;
    document.body.append(overlay);
    overlay.append(header,figure);
    overlay.showModal();
    dismiss.focus({preventScroll:true});
    select(current);
  }
  overlay.onclose=()=>{
    anchor.append(figure);
    overlay.remove();
    select(current);
    rail.children[current].focus({preventScroll:true});
  };
  dismiss.onclick=()=>overlay.close();
  enlarge.onclick=full;
  previous.onclick=()=>select(current-1);
  next.onclick=()=>select(current+1);
  rail.onscroll=()=>{
    if(!rail.clientWidth||rail.clientWidth!==railWidth)return;
    const pos=Math.round(rail.scrollLeft/rail.clientWidth);
    if(pos!==current&&pos>=0&&pos<slides.length)select(pos,false);
  };
  function keys(e){
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();e.stopPropagation();
    select(current+(e.key==='ArrowLeft'?-1:1));
    if(rail.contains(document.activeElement))rail.children[current].focus({preventScroll:true});
  }
  figure.onkeydown=overlay.onkeydown=keys;
  function addSlide(row,i,small=null){
    const [, ,text,,,kind,file]=row;
    const slide=btn('photo-slide',kind+' · '+(i+1)+' of '+total);
    const img=el('img','field-portrait');
    img.alt=ref.botanical+' · '+(text||kind);
    img.draggable=false;img.decoding='async';
    img.fetchPriority=i===0?'high':'low';
    const preview=btn('photo-thumb','Show '+kind.toLowerCase()+' photo '+(i+1));
    const thumb=img.cloneNode();thumb.alt='';thumb.fetchPriority=img.fetchPriority;
    preview.append(thumb);
    preview.onclick=()=>select(i);
    const failed=el('span','photo-error');failed.textContent='Photo unavailable · Tap to retry';
    // Keep the stage stable until a full-resolution original is decoded.
    slide.style.backgroundSize='contain';
    slide.style.backgroundPosition='center';
    slide.style.backgroundRepeat='no-repeat';
    img.style.opacity='0';
    img.onerror=()=>{slide.style.backgroundImage='';img.hidden=true;slide.append(failed);};
    img.onload=()=>{slide.style.backgroundImage='';img.style.opacity='';img.hidden=false;failed.remove();};
    slide.onclick=()=>{
      if(img.hidden){img.src=fieldURL(file);return;}
      if(overlay.open)overlay.close();
      else{select(i);full();}
    };
    img.referrerPolicy=thumb.referrerPolicy='no-referrer';
    const miniature=small?'data:image/webp;base64,'+small:
      file.startsWith('https:')||file===(ref.cover||ref.slug)?fieldURL(file,true):fieldURL(file);
    if(i>0||!file.startsWith('https:')&&file===(ref.cover||ref.slug)){
      slide.style.backgroundImage='url("'+miniature+'")';
    }
    thumb.src=i===0?fieldURL(file):miniature;
    slide.append(img);
    rail.append(slide);
    thumbs.append(preview);
  }
  slides.forEach((row,i)=>addSlide(row,i));
  controls.append(previous,status,next);
  if(total===1)previous.hidden=next.hidden=thumbs.hidden=true;
  if(ref.album)previous.disabled=next.disabled=true;
  const anchor=el('div','photo-container');
  figure.append(stage,controls,thumbs,caption);
  anchor.append(figure);panel.append(anchor);
  select(0);
  if(ref.album){
    const retry=btn('photo-error','Retry loading more photos');
    retry.textContent='More photos unavailable · Tap to retry';
    async function remaining(){
      retry.remove();
      try{
        const response=await fetch(ref.album,{cache:'force-cache',credentials:'omit',priority:'high'});
        if(!response.ok)throw Error('Photo list unavailable');
        const {lead,rest,thumbs:previews}=await response.json();
        if(!figure.isConnected)return;
        if(!Array.isArray(rest)||rest.length+1!==total||previews?.length!==rest.length)throw Error('Photo list incomplete');
        if(lead&&!rail.firstChild.querySelector('img').complete){
          const thumb='data:image/webp;base64,'+lead;
          rail.firstChild.style.backgroundImage='url("'+thumb+'")';
          const preview=thumbs.firstChild.firstChild;
          if(!preview.complete){
            preview.style.backgroundImage='url("'+thumb+'")';
            preview.style.backgroundSize='cover';
            preview.onload=()=>preview.style.backgroundImage='';
          }
        }
        const offset=slides.length;
        slides.push(...rest);
        rest.forEach((row,i)=>addSlide(row,offset+i,previews[i]));
        previous.disabled=next.disabled=false;
        for(let i=0;i<slides.length;i++){
          rail.children[i].setAttribute('aria-label',slides[i][5]+' · '+(i+1)+' of '+slides.length);
          rail.children[i].tabIndex=i===current?0:-1;
          thumbs.children[i].setAttribute('aria-pressed',String(i===current));
        }
        status.textContent=slides[current][5]+'  ·  '+(current+1)+' / '+slides.length;
      }catch{if(figure.isConnected)figure.append(retry);}
    }
    retry.onclick=remaining;
    void remaining();
  }
  // Rotation can change slide widths without changing the slide index.
  photoLayout=new ResizeObserver(()=>{align();sizeZoom();});
  photoLayout.observe(rail);
}

function seasonalTip(plant,profile){
  const ref=profile.regional,kind=plant.kind||ref?.kind;
  const woody=['tree','shrub'].includes(kind);
  const slug=ref?.slug||profile.slug||'';
  let seasonal=profile.tip;
  if(!seasonal){
    if(/^monarda-|^phlox-paniculata/.test(slug))seasonal='Leave space for air to move between stems. Water at soil level and check lower leaves for powdery mildew during humid weather.';
    else if(/^asclepias-/.test(slug))seasonal='Look for monarch eggs and caterpillars before trimming stems. Mark the clump before winter so you can find it before new shoots emerge.';
    else if(/^vaccinium-/.test(slug))seasonal='Check soil acidity before planting. For fruit, check whether you need a second compatible variety that flowers at the same time.';
    else if(/^ilex-(verticillata|decidua|glabra|opaca|vomitoria)/.test(slug))seasonal='If berries are a priority, choose a female plant and confirm a compatible male blooms nearby at the same time.';
    else if(/^lavandula-|^salvia-rosmarinus/.test(slug))seasonal='Keep the crown dry and give the plant space for air circulation. Check drainage after prolonged rain, especially in winter.';
    else if(/^trillium-|^mertensia-|^dicentra-|^erythronium-/.test(slug))seasonal='Mark the clump in spring. Let foliage fade naturally and avoid digging in the spot during summer dormancy.';
    else if(/^rhododendron|^camellia/.test(slug))seasonal='If shaping is needed, thin selectively just after bloom. Keep the shallow root area mulched and avoid digging around it.';
    else if(/^hydrangea-(paniculata|arborescens)/.test(slug))seasonal='Flowers form on new growth. If needed, prune before new shoots expand in spring.';
    else if(/^hydrangea-(macrophylla|quercifolia|serrata)/.test(slug))seasonal='Keep older flowering stems through winter. Shape just after bloom to protect next year’s buds.';
    else if(kind==='fern')seasonal='Clear damaged fronds carefully before new fiddleheads expand. Leave healthy evergreen fronds through winter.';
    else if(kind==='grass')seasonal=plant.evergreen?'Comb out dead blades in early spring without cutting into the living crown.':'Leave dry stems for winter texture and cut back before spring growth starts.';
    else if(kind==='tree')seasonal='Inspect for rubbing branches and damaged limbs while the structure is visible. Keep the trunk flare uncovered as you refresh mulch.';
    else if(ref?.propagate?.includes('Division')&&!woody)seasonal='If the clump becomes crowded or the center thins out, divide during cool weather away from peak flowering. Water the divisions as new transplants.';
    else if(ref?.visitors?.includes('Songbirds'))seasonal='Consider leaving seed heads or fruit in place for birds. Check seedlings around the parent in spring.';
    else if(ref?.bloom?.length)seasonal='Watch for buds in '+ref.bloom.join(' and ').toLowerCase()+'. Check which stems flower before pruning so you can preserve next season’s buds.';
  }
  return seasonal;
}
function fieldGuide(panel,plant,care){
  const ref=care?.profile.regional;
  const kind=plant.kind||ref?.kind;
  const woody=['tree','shrub'].includes(kind);
  const soil=care.profile.soil||[];
  const water=plant.waterNeed||plantWaterLevel(care.profile);
  const wet=/flood|standing water/i.test(soil.join(' '));
  const clay=ref?.texture?.includes('Clay');
  const block=(title,body)=>{
    if(!body)return;
    const h=document.createElement('h4'),p=document.createElement('p');
    h.textContent=title;p.textContent=body;panel.append(h,p);
  };
  const light=plant.sunNeed||care.profile.light.join(' ');
  const exposure=/deep shade|dappled|part shade/i.test(light)&&!/full sun/i.test(light)
    ?'Favor filtered light or morning sun with afternoon protection. '
    :/full sun/i.test(light)&&!/part|shade/i.test(light)?'Look for at least six hours of direct sun. ':'';
  const drainage=wet?'Occasional flooding or standing water is listed for this plant. Match the duration to its soil needs above.':
    soil.includes('Well-drained')?'Avoid pockets where stormwater sits. Use a broad raised bed if the clay drains slowly.':
    'Check how long water stays after a storm before choosing a low spot.';
  block('In our red clay',exposure+(clay?'Clay is listed as a suitable texture. ':ref?.texture?'Clay isn’t listed among its preferred soils. ':'')+drainage);
  const plantSlug=ref?.slug||care.profile.slug||'';
  const hardyHere=ref?.zones&&Number.parseInt(ref.zones,10)<=7&&Number.parseInt(ref.zones.split('–').at(-1),10)>=8;
  let windowHint='';
  if(/^(solanum-|capsicum-|abelmoschus-|cucumis-|cucurbita-|ipomoea-batatas|ocimum-basilicum|zinnia-|tagetes-)/.test(plantSlug))windowHint='Wait until frost danger passes and the soil warms in spring. ';
  else if(/^(spinacia-|lactuca-|coriandrum-|pisum-)/.test(plantSlug))windowHint='Aim for early spring or a fall crop to avoid peak summer heat. ';
  else if(hardyHere&&(woody||ref?.cycle.includes('Perennial')))windowHint='In Atlanta, aim for fall while the soil is warm and the air is cooling. ';
  const planting=woody?'Dig two to three times as wide as the root ball. Set the root flare at or slightly above grade. Backfill with the excavated soil, water well and keep mulch clear of the stems.':
    'For a nursery transplant, loosen the bed when the soil crumbles easily. Set the plant at its container depth, water it in and leave the crown clear of mulch.';
  const spread=plant.spacingFromLibrary&&plant.width?' Allow for a spread of '+plant.width+' ft when laying out the bed.':'';
  block('Planting',windowHint+planting+spread);
  const drought=/drought|dry/i.test(water);
  block('Water & establishment','Check the root ball and nearby soil separately during the first season. Water slowly at the base when the root ball starts to dry.'+
    (wet?' Watch for prolonged saturation after storms.':' Pause when the soil is still wet.')+
    (drought?' Dry spells are easier to tolerate once roots are established.':/moist/i.test(water)?' Keep moisture even through summer heat.':''));
  const seasonal=seasonalTip(plant,care.profile);
  block('Seasonal care',seasonal);
  if(!ref)return;
  const extra=document.createElement('details');
  extra.className='garden-extra';
  const heading=document.createElement('summary');
  heading.textContent='Growth, bloom & wildlife';
  const facts=document.createElement('dl');facts.className='care-facts';
  for(const [key,values] of [['Habit',ref.form],['Growth',ref.growth],['Foliage',ref.leaf],['Life cycle',ref.cycle],['Flower colors',ref.color],['Attracts',ref.visitors],['Tolerates',ref.resists],['Upkeep',ref.effort],['Propagation',ref.propagate],['Soil textures',ref.texture],['Soil pH',ref.ph]]){
    if(!values?.length)continue;
    const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');
    dt.textContent=key;dd.textContent=values.join(' · ');row.append(dt,dd);facts.append(row);
  }
  extra.append(heading,facts);panel.append(extra);
}
function listPosition(id){
  return {body:$('gardenBody').scrollTop,list:$(id).querySelector('.plant-results')?.scrollTop,
    focus:$(id).contains(document.activeElement)?document.activeElement:null};
}
// A collection entry represents one pot or a batch. Only trees placed on the
// plan enter the light study. The public cultivar index contains no garden data.
function mapleNode(tag,text='',cls=''){
  const el=document.createElement(tag);
  el.className=cls;el.textContent=text;
  return el;
}
function mapleButton(text,fn,cls=''){
  const el=mapleNode('button',text,cls);
  el.type='button';el.onclick=fn;return el;
}
function maplePanel(title,back,label){
  const panel=$('maplePanel');
  const nav=mapleNode('div','','garden-flex maple-nav');
  const button=mapleButton('← '+label,back);
  button.id='mapleBack';nav.append(button);
  panel.replaceChildren(nav);
  showGardenPanel('maplePanel',title);
  return {panel,nav};
}
const mapleTerm=text=>plantKey(text).replaceAll(' ','').replace('yatsabusa','yatsubusa');
function mapleSearch(panel,placeholder){
  const input=mapleNode('input');
  input.type='search';input.placeholder=placeholder;input.setAttribute('aria-label',placeholder);
  panel.append(input);
  return input;
}
function mapleSummary(record){
  return [record.qty>1?record.qty+' trees':'',record.method==='pot'?'Outdoor pot':'In ground',
    record.method==='pot'?record.pot:'',record.location].filter(Boolean).join(' · ');
}
function showMaples(query='',scroll=0){
  const {panel,nav}=maplePanel('My Maples',()=>showGardenPanel('myPlants','Plants in your garden'),'My plants');
  nav.append(mapleButton('+ Add maple',()=>browseMaples(),'primary'));
  const entries=mapleRecords.map(r=>scheduleStock(r.key)).sort((a,b)=>gardenNameOrder(a.name,b.name));
  const mapped=gardenResultRows().rows.filter(row=>row.mapped.length&&
    (/^Acer\b/i.test(row.entry.plant.botanical)||(!row.entry.plant.botanical&&/\bmaple\b/i.test(row.name))));
  const input=mapleSearch(panel,'Search my maples or locations');
  input.value=query;input.hidden=!entries.length;
  const results=mapleNode('div','','maple-list');
  panel.append(results);
  const redraw=()=>{
    results.replaceChildren();
    const q=mapleTerm(input.value);
    const matches=r=>[r.name,r.botanical,r.location,r.note].some(s=>mapleTerm(s).includes(q));
    const filtered=entries.filter(matches);
    const count=filtered.reduce((sum,r)=>sum+Number(r.qty),0);
    results.append(mapleNode('h3','Collection · '+count));
    if(!entries.length){
      const invite=mapleNode('div','','maple-invite');
      invite.append(mapleNode('strong','Start with a plant tag'),mapleNode('p','Find a variety in the '+mapleChoices.length+'-maple guide or enter its name. Save each pot and its location without placing it on the map.'));
      results.append(invite);
    }else if(!filtered.length)results.append(mapleNode('p','No matching entries.','muted'));
    for(const r of filtered){
      const row=plantListButton(r,mapleSummary(r));
      row.onclick=()=>{
        const pos=$('gardenBody').scrollTop;
        const open=()=>showPlantCare(r,'maplePanel',null,{record:r,backLabel:'← My Maples',back:()=>showMaples(input.value,pos),edit:()=>editMaple(r,r,open)});
        open();
      };
      results.append(row);
    }
    const trees=mapped.filter(row=>matches(row.entry.plant));
    if(trees.length){
      results.append(mapleNode('h3','On the map · '+trees.reduce((n,r)=>n+r.mapped.length,0)));
      for(const {entry,mapped} of trees){
        const row=plantListButton(entry.plant,mapped.length+' on the map · View care');
        row.onclick=()=>{
          const pos=$('gardenBody').scrollTop;
          showPlantCare({...entry.plant,method:'ground'},'maplePanel',null,{backLabel:'← My Maples',back:()=>showMaples(input.value,pos)});
        };
        results.append(row);
      }
    }
  };
  input.oninput=redraw;redraw();$('gardenBody').scrollTop=scroll;
}
function browseMaples(q='',trait='',limit=24,scroll=0,swap=null){
  const {panel,nav}=maplePanel(swap?'Change variety':'Add a maple',swap?.back??(()=>showMaples()),swap?'Edit maple':'My Maples');
  const input=mapleSearch(panel,'Search varieties, leaf color or form');
  input.value=q;
  const filters=mapleNode('div','','garden-flex');
  const select=mapleNode('select');select.setAttribute('aria-label','Maple characteristics');
  for(const label of ['','Dwarf','Compact','Upright','Weeping','Lace leaf','Variegated','Coral bark','Reticulated'])
    select.add(new Option(label||'All forms',label));
  select.value=trait;
  const count=mapleNode('span','','muted');
  const results=mapleNode('div','','maple-list');
  filters.append(count,select);panel.append(filters,results);
  function restore(){
    const pos=$('gardenBody').scrollTop;
    return ()=>browseMaples(input.value,select.value,limit,pos,swap);
  }
  if(!swap)nav.append(mapleButton('Enter a name',()=>editMaple({name:input.value.trim(),botanical:'Acer palmatum'},null,restore(),true)));
  function render(){
    const terms=plantKey(input.value).split(' ').map(mapleTerm);
    const refs=mapleChoices.filter(r=>{
      const m=r.maple;
      if(select.value&&!m.traits.includes(select.value))return false;
      const text=mapleTerm([r.name,r.botanical,...m.traits,...Object.entries(m.colors).flat()].join(' '));
      return terms.every(word=>text.includes(word));
    });
    count.textContent=refs.length+' '+(refs.length===1?'variety':'varieties');
    results.replaceChildren();
    if(!refs.length)results.append(mapleNode('p','No match. Try another spelling or use “Enter a name” to save your own label.','muted'));
    function append(start){
      for(const r of refs.slice(start,limit)){
        const m=r.maple;
        const caption=[m.traits.slice(0,2).join(' · '),m.colors.Fall&&m.colors.Fall+' in fall'].filter(Boolean).join(' · ');
        const button=plantListButton({name:m.name,botanical:r.botanical,kind:'tree'},caption||r.botanical);
        button.onclick=()=>{
          const back=restore();
          const open=()=>showPlantCare({...r,name:m.name},'maplePanel',null,{backLabel:'← Varieties',back,swap,edit:()=>editMaple(r,swap?.draft,open)});
          open();
        };
        results.append(button);
      }
      if(refs.length>limit){
        const more=mapleButton('Show more',()=>{more.remove();limit+=24;append(limit-24);});
        results.append(more);
      }
    }
    append(0);
  }
  input.oninput=select.onchange=()=>{limit=24;render();};
  render();$('gardenBody').scrollTop=scroll;
}
function editMaple(plant,record,back,custom=false){
  const {panel}=maplePanel(record?'Edit maple':'Add to collection',back,custom?'Varieties':'Details');
  const form=mapleNode('form','','maple-form');
  panel.append(form);
  function field(label,value='',placeholder='',tag='input'){
    const wrap=mapleNode('label',label,'field');
    const input=mapleNode(tag);
    input.value=value;input.placeholder=placeholder;input.maxLength=tag==='textarea'?2000:160;
    wrap.append(input);form.append(wrap);return input;
  }
  const label=custom||plant.custom?field('Name on tag',plant.name,'Cultivar or nickname'):null;
  if(label)label.required=true;
  else form.append(mapleNode('strong',plant.botanical));
  const method=field('Growing in','','','select');
  method.add(new Option('Outdoor pot','pot'));method.add(new Option('Ground','ground'));
  method.value=record?.method||'pot';
  const pot=field('Pot size',record?.pot,'e.g. 16 in or 5 gal');
  method.onchange=()=>pot.parentElement.hidden=method.value!=='pot';method.onchange();
  const qty=field('Quantity',record?.qty||1);
  qty.type='number';qty.min=1;qty.max=9999;qty.required=true;
  const location=field('Location',record?.location,'e.g. Back deck, east end');
  const note=field('Notes',record?.note,'Repotting date, growth or care reminders','textarea');
  if(record){
    const swap=mapleButton('Change variety',()=>{
      const draft={...record,pot:pot.value,location:location.value,note:note.value,qty:qty.value,method:method.value};
      browseMaples('', '',24,0,{draft,back:()=>editMaple(plant,draft,back)});
    });
    form.insertBefore(swap,method.parentElement);
  }
  const commit=entry=>{
    if(record){
      mapleRecords=mapleRecords.filter(r=>r.key!==record.key);
      inventoryEdits={...inventoryEdits};delete inventoryEdits[record.key];
    }else inventoryEdits={...inventoryEdits};
    if(entry)mapleRecords.push(entry);
    save();showMaples();
  };
  const submit=mapleNode('button',record?'Save changes':'Save maple','primary');
  submit.type='submit';form.append(submit);
  form.onsubmit=e=>{
    e.preventDefault();
    if(label&&!label.value.trim()){label.focus();return;}
    if(!record&&mapleRecords.length>=plantLimit){alert('Collection limit reached.');return;}
    commit({...record,key:record?.key??'maple-'+newId(),name:label?label.value.trim():plant.name,custom:!!label,
      botanical:plant.botanical,kind:'tree',evergreen:false,qty:qty.valueAsNumber,method:method.value,
      pot:pot.value.trim(),location:location.value.trim(),note:note.value.trim(),
      height:record?.height??3,width:record?.width??2});
  };
  if(record)form.append(mapleButton('Remove from collection',()=>{
    if(confirm('Remove '+record.name+' from My Maples and the schedule? Any trees placed on the map will stay.'))commit(null);
  },'maple-remove'));
}
function mapleCare(panel,ref,mode){
  const m=ref?.maple;
  const area=mapleNode('section','','maple-care');
  const tabs=mapleNode('div','','maple-tabs');
  const body=mapleNode('div');
  const shade=m?.traits.includes('Variegated')||m?.exposure.includes('Shade')&&!m.exposure.includes('Full sun');
  const siting=shade?'Choose bright filtered light with shelter from hot afternoon sun.':'Aim for morning sun and afternoon shade in Atlanta. Shelter leaves from drying wind.';
  const tips={
    pot:[
      ['Position',siting+' Keep the pot away from hot pavement and west-facing walls.'+(m?.traits.includes('Weeping')?' Choose a raised position where trailing branches can clear the rim.':m?.traits.includes('Upright')?' Use a stable, broad-based pot as the crown grows.':'')],
      ['Potting', 'Use a container with open drainage holes, just larger than the root ball. Use free-draining, loam-based container mix. Keep the root flare visible and lift the pot on feet.'],
      ['Water','Check moisture daily during hot weather. If the top starts to dry, water until it drains from the bottom. Empty the saucer and check again after heavy rain.'],
      ['Roots & winter','Check for crowded roots each spring. Refresh the mix or move up a pot size about every two years. Shelter the pot from winter wind and insulate the sides during hard freezes.']
    ],
    ground:[
      ['Position',siting+(m?.traits.includes('Weeping')?' Allow room for cascading branches to spread.':m?.ten?' Leave room beyond the ten-year spread.':' Allow room for the mature branches.')],
      ['Red clay','Avoid places that pool after storms. If water drains slowly, use a broad raised bed or choose higher ground.'],
      ['Planting','Aim for fall once the heat eases. Dig a wide, shallow hole, at least twice the root ball’s width. Set the root flare slightly above grade. Backfill with native soil and water thoroughly.'],
      ['Aftercare','Spread 2–3 inches of mulch, keeping it clear of the trunk. Check the root ball and clay separately. Water deeply when starting to dry and pause while wet.']
    ]
  };
  const render=value=>{
    body.replaceChildren();
    for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.method===value));
    for(const [heading,detail] of tips[value]){
      const line=mapleNode('p');
      line.append(mapleNode('strong',heading+' '),detail);body.append(line);
    }
    body.append(plantSourceLink(value==='pot'?'https://www.rhs.org.uk/plants/acer/japanese-maples/growing-guide':'https://site.extension.uga.edu/gardener/2022/02/how-to-plant-trees-and-shrubs-properly/',value==='pot'?'RHS · Japanese maples ↗':'UGA Extension · Planting ↗'));
  };
  for(const [id,text] of [['pot','In pots'],['ground','In ground']]){
    const b=mapleButton(text,()=>render(id));b.dataset.method=id;tabs.append(b);
  }
  render(mode);
  if(m){
    const facts=panel.querySelector('.care-facts');
    for(const [title,text] of [['Form',m.traits.join(' · ')],...Object.entries(m.colors),['Light range',m.exposure.join(' · ')]]){
      if(!text)continue;
      const row=mapleNode('div');row.append(mapleNode('dt',title),mapleNode('dd',text));facts.append(row);
    }
  }
  area.append(mapleNode('h3','Japanese maple care'),tabs,body);
  panel.insertBefore(area,panel.querySelector('.care-facts'));
}
$('myMaples').onclick=()=>showMaples();

function showPlantCare(plant,returnPanel,place,mapleAction){
  const position=returnPanel?listPosition(returnPanel):null;
  const care=careForGardenPlant(plant);
  const panel=$('gardenCarePanel');
  photoLayout?.disconnect();
  panel.replaceChildren();
  const profile=ecoProfile(plant);
  panel.append(badge(plant),planButton('Edit plant profile',()=>editEcoProfile(ecoEditSeed(plant),plants.includes(plant)?plant:null)));
  if(profile){
    if(profile.photo){const img=ecoImage(profile);img.className='personalPhoto';panel.append(img);}
    for(const t of [profile.credit,profile.tip,profile.soil,profile.bloom])if(t)panel.append(planText(t));
    if(profile.source)panel.append(ecoLink(profile.source,'Profile source ↗'));
  }
  const [sunNeed,waterNeed]=scheduleNeeds(plant,matchedStock(plant));
  const botanical=plant.botanical||care?.profile.botanical;
  if(botanical){
    const name=document.createElement('p');
    name.className='care-botanical';
    name.textContent=botanical;
    panel.append(name);
  }
  if(plant.varietyName&&plant.name!==plant.varietyName){
    const linked=document.createElement('p');
    linked.className='muted';
    linked.textContent='Linked to '+plant.varietyName;
    panel.append(linked);
  }
  if(mapleAction?.record){
    const r=mapleAction.record;
    const summary=mapleNode('div','','maple-summary');
    summary.append(mapleNode('strong',mapleSummary(r)));
    if(r.note)summary.append(mapleNode('div',r.note));
    panel.append(summary);
  }
  const ref=care?.profile.regional;
  const links=document.createElement('div');
  links.className='care-links';
  const imageTerm=botanical||plant.varietyName||plant.name;
  const pictures=galleryRef(care);
  if(pictures)fieldPhoto(panel,pictures,!plant.custom&&care.specific&&pictures.botanical===care.profile.botanical);
  if(imageTerm)links.append(plantSourceLink('https://www.google.com/search?tbm=isch&q='+encodeURIComponent(imageTerm+' plant'),pictures?'More photos ↗':'Google Images ↗'));
  if(!pictures)panel.append(links);
  const ranges=ref&&[fieldSize(ref.height),fieldSize(ref.width)].filter(Boolean);
  const size=plant.spacingFromLibrary&&plant.note?.includes('ServeScape')?plant.height+' ft tall × '+plant.width+' ft wide':
    ranges?.length===2?ranges[0]+' tall × '+ranges[1]+' wide':'';
  const facts=document.createElement('dl');
  facts.className='care-facts';
  for(const [label,value] of [
    ['Sun',sunNeed],['Water',waterNeed],['Soil',care?.profile.soil?.join(' · ')],[ref?.maple?(ref.maple.ten?'At 10 years':'Nursery size'):'Mature size',size],['Bloom',ref?.bloom?.join(' · ')],['USDA zones',care?.profile.zones],['Watch for',ref?.concerns?.join(' · ')]
  ]){
    if(!value)continue;
    const row=document.createElement('div');
    const term=document.createElement('dt');
    const description=document.createElement('dd');
    term.textContent=label;
    description.textContent=value;
    row.append(term,description);
    facts.append(row);
  }
  if(facts.children.length)panel.append(facts);
  if(care){
    const {profile,specific}=care;

    if(!specific){
      const note=document.createElement('p');
      note.className='muted';
      note.textContent=profile.general?'General guidance. Check the specific species or variety.':'Guidance for the reference species. The plant’s conditions may differ.';
      panel.append(note);
    }
    if(ref?.maple||/^Acer (palmatum|japonicum|shirasawanum)\b/i.test(profile.botanical)){
      mapleCare(panel,ref,mapleAction?.record?.method??plant.method??(plant.id?'ground':'pot'));
    }else fieldGuide(panel,plant,care);
    if(pictures?.gallery.some(row=>row[1]!=='linked'))links.append(plantSourceLink(fieldPhotoRoot.replace('photos/','photo-credits.html'),'Photo credits ↗'));
    const source=plantCareSource(profile);
    links.append(plantSourceLink(source.url,'More tips from '+source.label+' ↗'));
  }else{
    const search=plantCareSearch(plant);
    const references=plantIdentityReferences(plant);
    const note=document.createElement('p');
    note.textContent=references.length?'This name can refer to several plants. Compare these references to confirm the species.':
      search?'No local care profile for this plant. Look up its name in the Plant Toolbox.':'Link a variety to identify this plant and see its care information.';
    panel.append(note);
    for(const [label,url] of references)links.append(plantSourceLink(url,label+' ↗'));
    if(search)links.append(plantSourceLink(search,'Search NC State Extension ↗'));
  }
  const actions=document.createElement('div');
  actions.className='actions';
  if(returnPanel){
    const back=document.createElement('button');
    back.type='button';
    back.id='gardenCareBack';
    back.textContent=returnPanel==='palette'?'← Plant library':'← My plants';
    back.onclick=()=>showGardenPanel(returnPanel,returnPanel==='palette'?'Add a plant':'Plants in your garden',position);
    if(mapleAction){
      back.textContent=mapleAction.backLabel;
      back.onclick=mapleAction.back;
    }
    actions.append(back);
    if(mapleAction?.edit)actions.append(mapleButton(mapleAction.record?'Edit entry':mapleAction.swap?'Use this variety':'+ Add to collection',mapleAction.edit,'primary'));
  }
  if(returnPanel==='palette'){
    const check=document.createElement('button');
    check.type='button';check.id='checkPlantSpot';check.textContent='Check a spot';
    check.onclick=()=>{
      setGardenTask('edit');
      $('clearanceKind').value=plant.kind;
      chooseGardenView('space');
      $('clearanceTree').value=stockKey(plant);
      updateClearanceControls();updateMapActions();draw();
      toast('Tap the map to check '+plant.name);
    };
    actions.append(check);
  }
  if(place){
    const add=document.createElement('button');
    add.type='button';
    add.className='primary';
    add.textContent='Place on map';
    add.onclick=place;
    actions.append(add);
  }
  if(!returnPanel&&plant.id&&plant.id===selected){
    const link=document.createElement('button');
    link.id='gardenLinkSelectedPlant';
    link.type='button';
    link.className='primary';
    link.textContent=plant.varietyName?'Change variety':'Link a variety';
    link.onclick=()=>showVarietyPicker(plant);
    actions.append(link);
    const edit=document.createElement('button');
    edit.id='gardenEditSelectedPlant';
    edit.type='button';
    edit.textContent='Edit plant';
    edit.onclick=()=>showGardenPanel('editor','Edit plant');
    actions.append(edit);
    if(canInspectPlantLight(plant)){
      const sunlight=document.createElement('button');
      sunlight.type='button';
      sunlight.textContent='Analyze sun';
      sunlight.onclick=()=>analyzePlantSun(plant);
      actions.append(sunlight);
    }
  }
  if(pictures)panel.append(links);
  if(actions.children.length)panel.insertBefore(actions,panel.querySelector('.photo-container,.care-links,.care-facts'));
  if(!mapleAction)showWinterChoice(panel,plant);
  showGardenPanel('gardenCarePanel',plant.name);
}
gardenDialog.oncancel=e=>{e.preventDefault();closeGardenPanel();};
gardenDialog.onclick=e=>{
  const bounds=gardenDialog.getBoundingClientRect();
  if(e.target===gardenDialog&&(e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<bounds.top||e.clientY>bounds.bottom))closeGardenPanel();
};
$('gardenClose').onclick=closeGardenPanel;

function toggleGardenMenu(open){
  if(!open&&gardenMenu.contains(document.activeElement))$('gardenMore').focus({preventScroll:true});
  gardenMenu.hidden=!open;
  $('gardenMore').setAttribute('aria-expanded',String(open));
}
$('gardenMore').onclick=()=>toggleGardenMenu(gardenMenu.hidden);
gardenMenu.addEventListener('click',()=>toggleGardenMenu(false));
document.addEventListener('pointerdown',e=>{
  if(!gardenMenu.hidden&&!e.target.closest('#gardenMenu,#gardenMore'))toggleGardenMenu(false);
});
function keepSelectionVisible(){
  if(!gardenView||$('gardenCard').hidden||gardenDialog.open||pending||movingPlant||pieceDraft)return;
  const plant=plants.find(p=>p.id===selected);
  const point=(mode==='study'||mode==='water')?spot:rootPoint??(plant&&[plant.x,plant.y]);
  if(!point||tool==='measure')return;
  const [x,y]=screenPoint(...point);
  const card=$('gardenCard').getBoundingClientRect();
  const controls=$('gardenTopTools').getBoundingClientRect();
  const lens=$('plantLens').getBoundingClientRect();
  let top=16,bottom=frame.height-15;
  if($('gardenCard').classList.contains('homePlant')&&card.left<25&&card.right<frame.width*.62){
    if(x<card.right+22&&y>card.top-30){panX+=card.right+28-x;draw();}
    return;
  }
  if(x>=card.left-14&&x<=card.right+14)bottom=card.top-24;
  if(x>=controls.left-14&&x<=controls.right+14)top=controls.bottom+24;
  for(const id of ['gardenLibrary','gardenZoom']){
    const box=$(id).getBoundingClientRect();
    if(x>=box.left-14&&x<=box.right+14){
      if(box.top<frame.height/2)top=Math.max(top,box.bottom+16);
      else bottom=Math.min(bottom,box.top-16);
    }
  }
  if(x>=lens.left-14&&x<=lens.right+14)top=Math.max(top,lens.bottom+18);
  if(top>=bottom||y<0||y>frame.height||x<0||x>frame.width)return;
  const shift=clamp(y,top,bottom)-y;
  if(shift){panY+=shift;draw();}
}
function showGardenCard(title,subtitle,action,callback){
  const heading=document.createElement('strong'),detail=document.createElement('small');
  heading.textContent=title;detail.textContent=subtitle;
  $('gardenSummary').replaceChildren(heading,detail);
  $('gardenAction').hidden=!callback;
  $('gardenAction').textContent=action;
  $('gardenAction').onclick=callback;
  $('gardenCard').hidden=false;
  updateSpacingReadout();
  requestAnimationFrame(keepSelectionVisible);
}
function drawGardenPlantMarkers(){
  const {k}=frame;
  ctx.save();
  for(const plant of plants){
    if(!highlightedPlants.has(plant.id))continue;
    const active=plant.id===selected;
    ctx.fillStyle=active?'#6d381c':'#b36024';
    ctx.strokeStyle='#fffdf2';
    ctx.lineWidth=1.8/k;
    circle(plant.x,plant.y,(active?6:4.5)/k);
    ctx.fill();ctx.stroke();
  }
  ctx.restore();
}
function addAnotherGardenPlant(){
  const entry=plantHighlight;
  if(!entry)return;
  const matches=matchingPlants(entry);
  const example=matches.find(p=>p.id===selected)??matches[0];
  const stock=entry.stock[0];
  const source=example??(stock?inventoryPlant(entry,stock):null);
  if(!source)return;
  const note=example?'':source.note;
  startPlant({...source,name:entry.plant.name,location:'',note},{keepHighlight:true});
  draw();
}
let guideStudy=null,pendingGuide=false;
const guideTexture=document.createElement('canvas');
for(const id of guideOverlays)$(id).onclick=()=>setGuideOverlay(layerOn(id)?null:id);
$('guideRings').onclick=()=>{
  $('guideRings').setAttribute('aria-pressed',String(!layerOn('guideRings')));
  draw();
};
// Keep physical beam hours separate from the warm-climate planting index.
const plantingLight=(am,pm)=>am+1.25*pm;
const guideLight=(data,i)=>plantingLight(data.am[i],data.pm[i]);
function prepareGuide(data){
  if(guideStudy===data)return;
  guideStudy=data;
  guideTexture.width=gridW;guideTexture.height=gridH;
  const painter=guideTexture.getContext('2d'),image=painter.createImageData(gridW,gridH);
  for(let i=0;i<total;i++)if(onLot[i])paintHeatPixel(image.data,4*i,guideLight(data,i),'beam');
  painter.putImageData(image,0,0);
}
// Screening assumptions for the property's heavy red clay. Terrain describes
// where water travels. The soil response remains unmeasured at individual spots.
function clayAssessment(candidate,flow,dip,valid,band,pressure){
  const water=candidate.waterNeed||'';
  const soil=candidate.soil??[];
  const wet=/tolerates (?:occasional )?(?:wet|flood)|moist to wet/i.test(water);
  const dry=/tolerates dry|drought tolerant|low water/i.test(water);
  const needsMoisture=/moist|regular|moderate|high water/i.test(water);
  const pooling=valid&&dip>.5;
  const wash=valid&&flow>.75;
  const drying=band>=3||pressure>=.25;
  const notes=[];
  let penalty=0;
  if(pooling){
    notes.push('Red clay may pond here after storms');
    penalty+=wet?0:soil.includes('Well-drained')||dry?3:2;
  }
  if(wash){
    notes.push('Concentrated runoff may wash out new roots');
    penalty+=1;
  }
  if(drying&&!dry&&needsMoisture){
    notes.push('Check moisture as clay dries and cracks');
    penalty+=band===4||pressure>=.5?2:1;
  }
  if(!valid)notes.push('Local drainage unknown');
  if(!notes.length)notes.push('Check clay drainage after rain');
  if(soil.includes('Acidic'))notes.push('Test soil pH for this acid-loving plant');
  return {penalty:Math.min(4,penalty),notes};
}
// A quick map estimate follows the finger. Once it stops, sample the same
// crown point as Analyze. A new drag or cancellation retires stale readings.
let trialReading=null;
function settledLight(point){
  const plant=trialPlant();
  if(!plant||trialDrag)return null;
  if(trialReading?.point===point&&trialReading.plant===plant)return trialReading.top;
  const request=trialReading={point,plant,top:null};
  const live=()=>trialReading===request&&trialPoint===point&&!trialDrag&&trialPlant()===plant;
  const subject={...plant,x:point[0],y:point[1],id:movingPlant||null};
  sampleSummer(subject,false,live,false).then(result=>{
    if(!result||!live())return;
    request.top=result.readings[0];
    showTrial();draw();
  });
  return null;
}
function showGuideRating(point=rootPoint,trial=false){
  if($('toast').textContent.startsWith('Tap the map to check '))$('toast').textContent='';
  const [x,y]=point,c=clearanceCandidate(),exclude=movingForSpacing();
  if(trial&&(!inside(x,y,gardenLot)||buildings.some(b=>inside(x,y,b.points)))){
    showTrialScore(0,'Choose open ground inside the garden.','Buildings and locations outside the garden cannot be planted.',false,true);return;
  }
  const i=clamp(Math.floor((x-rect.x)/cell),0,gridW-1)+gridW*clamp(Math.floor((y-rect.y)/cell),0,gridH-1);
  const pressure=rootPressure(setbackPlants(exclude,true).map(rootSource),x,y);
  const limit=spacingLimit(point,c,exclude);
  const {valid,flow,dip}=terrainReading(x,y);
  const water=!valid?'Runoff unknown':(flow>.75?'High':flow>.42?'Moderate':'Low')+' runoff'+(dip>.5?' in a low spot':dip>.17?' in a slight dip':'');
  const roots=rootBand(pressure).toLowerCase()+' root competition';
  const hard=geometryAt(point,[...siteItems.filter(f=>f.kind==='furniture'),...orderedAreas.filter(f=>['concrete','deck','gravel'].includes(f.kind))],frame.k);
  const spacing=limit?.margin<0?'Inside '+limit.tree.name+' spacing by '+spacingFeet(-limit.margin):'Outside caution rings';
  const sample=trial&&!hard?settledLight(point):null;
  if(!sample&&!guideStudy){
    if(trial){showTrialScore(hard?0:null,hard?'No in-ground planting here':roots+' · '+spacing,water+' · '+roots+' · '+spacing,true,!!hard);return;}
    showGardenCard('Checking summer sun…',water+' · '+roots+' · '+spacing,'',null);return;
  }
  const band=category(sample?plantingLight(sample.am,sample.pm):guideLight(guideStudy,i));
  const target=trial&&trialPlant();
  const zone=target?zoneMatch(ecoProfile(target)?.zones||careForGardenPlant(target)?.profile.zones,ecoData.zone):null;
  const preferred=sunPreferences(c.sunNeed);
  // Include intermediate exposures when a profile lists a range.
  const mismatch=preferred.length?Math.max(0,Math.min(...preferred)-band,band-Math.max(...preferred)):0;
  const clay=clayAssessment(c,flow,dip,valid,band,pressure);
  const missing=[];
  if(!preferred.length)missing.push('sun');
  if(!c.waterNeed)missing.push('water');
  const siteOnly=missing.length>0||!valid;
  const caveat=!valid?'Drainage unknown. ':siteOnly?(c.named?'Missing '+missing.join(' and ')+' needs. ':'Choose a variety for plant fit. '):c.general?'General species guidance. ':'';
  const {score}=placementPoints(limit,pressure,mismatch,clay,hard,zone?.penalty);
  const light=labels[band]+(mismatch?' instead of '+c.sunNeed.toLowerCase():!siteOnly?' suits '+c.name:'');
  const reason=(hard?(hard.trailLines?pathMaterials[hard.material].label:areaMaterial(hard)?areaLabel(areaMaterial(hard)):siteKinds[hard.kind])+' · no in-ground planting. ':caveat)+light+'. '+water+', '+roots+'. '+
    (hard?'':spacing+'. '+clay.notes[0]+'.');
  if(trial){
    const blocked=hard||buildings.some(b=>inside(x,y,b.points))||!inside(x,y,gardenLot);
    const detail=reason+' '+(limit?spacingAt(point,c,exclude)+'. ':'')+
      (sample?'Summer sunlight · '+(sample.am+sample.pm).toFixed(1)+' h equivalent, including '+sample.credit.toFixed(1)+' h from '+sample.filtered.toFixed(1)+' h of dappled light. ':'Summer sunlight · map preview. ')+
      'Hardiness · '+zone.label+'. '+zone.detail+'. '+
      (c.waterNeed?'Water needs · '+c.waterNeed+'. ':'')+'Atlanta fit gives afternoon light 25% extra weight. Sun hours are unweighted. Other factors include drainage, roots and spacing. Unknown needs do not subtract points.';
    const factors=[];
    if(zone.penalty)factors.push('Outside hardiness range');
    if(mismatch)factors.push(light);
    if(limit?.margin<0)factors.push(spacing);
    if(pressure>.15)factors.push(roots);
    if(clay.penalty)factors.push(clay.notes[0]);
    if(!factors.length)factors.push(labels[band],water,roots);
    showTrialScore(blocked?0:score,blocked?'No in-ground planting here':(siteOnly?caveat:'')+factors.slice(0,2).join(' · '),detail,siteOnly,!!blocked);return;
  }

  const summaryText=hard?'No in-ground planting on this surface.':
    [mismatch?light:labels[band]+' in summer',water,roots,limit?.margin<0?'Inside the spacing ring':''].filter(Boolean).join(' · ');
  showGardenCard(score+'/10',summaryText,'Why?',()=>{
    $('guideDetail').textContent=reason+' '+(limit?spacingAt(rootPoint,c)+'. ':'')+
      'Summer sun equivalent averages '+valuesAt(guideStudy,i,'am','beam').toFixed(1)+' h AM and '+valuesAt(guideStudy,i,'pm','beam').toFixed(1)+' h PM. The Atlanta guide gives afternoon exposure 25% extra weight. '+
      (c.waterNeed?'Water preference · '+c.waterNeed+'. ':'')+
      'Heavy red clay · '+clay.notes.slice(1).join('. ')+(clay.notes.length>1?'. ':'')+
      'Check for standing water after storms and hard, cracked ground during dry spells. Soil pH, compaction and infiltration are unmeasured. '+
      'Planning estimate out of 10. Clay and runoff subtract '+clay.penalty+' of up to 4 points. Spacing, roots and light can subtract up to 5, 4 and 5 respectively. Missing preferences are skipped. Decking and concrete score zero.';
    showGardenPanel('guideInfo','Planting Guide · '+c.name);
  });
  const summary=$('gardenSummary');summary.classList.add('guideRating');
  const caption=document.createElement('span');caption.textContent=siteOnly?'Site fit':'Plant fit';
  summary.firstChild.prepend(caption);
  summary.firstChild.setAttribute('aria-label','Planting rating '+score+' out of 10');
}
// Use exactly the plant coordinates rather than the center of a heat-map cell.
// Use the original crown and intersect only the part above the receiver.
function lightAtPlant(plant,height){
  const objects=model().filter(p=>(!plant.id||p.id!==plant.id)&&p.height>height);
  const structures=shadeStructures().filter(s=>s.height>height);
  return {height,objects,structures,am:0,pm:0,direct:0,directCredit:0,filtered:0,credit:0,shade:0};
}
function sunPreferences(value){
  const need=(value||'').toLowerCase().replace(/partial/g,'part').replace(/(?:dappled|filtered)(?: light| shade| sun)?/g,'part shade');
  const preferred=labels.map((l,n)=>[l.toLowerCase(),n]).filter(([l])=>l==='shade'?/(^|[/, ])(full )?shade\b/.test(need.replace(/(deep|part) shade/g,'')):need.includes(l)).map(([,n])=>n);
  if(preferred.includes(0))preferred.push(1);
  return preferred;
}
// Daily direct-beam energy in hours at full transmission. The 10–90%
// interval matches the Sun map. Filtered time overlaps the equivalent total.
function samplePlantLight(entry,part,ray,hours){
  const through=clamp(1-ray.blocked,0,1);
  entry[part]+=through*hours;
  if(through>.9){entry.direct+=hours;entry.directCredit+=through*hours;}
  else if(through>=.1){entry.filtered+=hours;entry.credit+=hours*through;}
  else entry.shade+=hours;
}
function zoneMatch(value,zone){
  const parts=String(value||'').trim().toLowerCase().match(/^(\d{1,2})([ab]?)(?:\s*(?:[-–—]|to)\s*(\d{1,2})([ab]?))?$/);
  const site=zone?'Zone '+zone:'Atlanta estimate · 8a–8b';
  const missing={label:'Unknown',detail:site+'. Add a USDA range to the profile.',penalty:0};
  if(!parts)return missing;
  const lo=2*Number(parts[1])+(parts[2]==='b'),hi=2*Number(parts[3]||parts[1])+((parts[3]?parts[4]:parts[2])!=='a');
  if(lo<2||hi>27||lo>hi)return missing;
  const a=zone?2*parseInt(zone)+(zone.endsWith('b')):16,b=zone?a:17;
  const outside=hi<a||lo>b,partial=!outside&&(a<lo||b>hi);
  return {label:outside?'Outside range':partial?'Check zone':'In range',detail:site+' · Plant '+value,penalty:outside?4:0};
}
function placementPoints(limit,pressure,mismatch,clay,hard,zone=0){
  const space=limit?.margin<0?2+3*Math.min(1,-limit.margin/limit.radius):0;
  const roots=Math.min(4,Math.sqrt(pressure)*3.4),light=Math.min(5,mismatch*2);
  return {space,roots,light,score:hard?0:Math.round(clamp(10-space-roots-light-clay.penalty-zone,0,10))};
}
function placementReport(box,plant,top,ground,height,need,preferred){
  const {x,y}=plant,point=[x,y],total=top.am+top.pm;
  const band=category(plantingLight(top.am,top.pm)),min=Math.min(...preferred),max=Math.max(...preferred);
  const mismatch=preferred.length?Math.max(0,min-band,band-max):0;
  const care=careForGardenPlant(plant),c=spacingFor(plant,care);
  const zone=zoneMatch(ecoProfile(plant)?.zones||care?.profile.zones,ecoData.zone);
  const pressure=rootPressure(setbackPlants(plant,true).map(rootSource),x,y),limit=spacingLimit(point,c,plant,true);
  const {valid,flow,dip}=terrainReading(x,y);
  const clay=clayAssessment(c,flow,dip,valid,band,pressure);
  const hard=geometryAt(point,[...siteItems.filter(f=>f.kind==='furniture'),...orderedAreas.filter(f=>['concrete','deck','gravel'].includes(f.kind))],frame.k);
  const fit=placementPoints(limit,pressure,mismatch,clay,hard,zone.penalty);
  const verdict=!preferred.length?'Needs unknown':band<min?'Too little light':band>max?'Too much light':'Good match';
  const risk=[[fit.light,verdict],[fit.roots,'Root competition'],[fit.space,'Tight spacing'],[zone.penalty,'Outside hardiness range'],[clay.penalty,'Moisture risk']].sort((a,b)=>b[0]-a[0])[0];
  const headline=hard?'Check surface':risk[0]>=.5?risk[1]:'No major concerns';
  const partial=!preferred.length||zone.label==='Unknown'||!valid||!c.waterNeed;
  const hero=ecoNode('div','','fitHero');
  const caption=ecoNode('div');caption.append(ecoNode('span',partial?'Placement · partial estimate':'Placement estimate'),ecoNode('strong',headline));
  hero.append(ecoNode('span',fit.score+' / 10','fitScore'),caption);
  box.replaceChildren(hero);
  function factor(label,value,description){
    const row=ecoNode('section','','fitFactor'),heading=ecoNode('div');
    heading.append(ecoNode('span',label),ecoNode('span',value));row.append(heading,planText(description));box.append(row);return row;
  }
  const light=factor('Sun',verdict,total.toFixed(1)+' h sun equivalent · Atlanta fit · '+labels[band]+(preferred.length?' · Prefers '+need.toLowerCase():''));
  const scale=ecoNode('div','','lightMix');
  scale.setAttribute('aria-hidden','true');
  const values=[];
  for(const [label,value] of [['direct',top.direct],['dappled',top.filtered],['shade',top.shade]]){
    const bar=ecoNode('i');bar.style.flexGrow=value;scale.append(bar);values.push(value.toFixed(1)+' h '+label);
  }
  // Round the three contributions together so the displayed parts sum to the total.
  const units=[top.directCredit,top.credit,Math.max(0,total-top.credit-top.directCredit)].map(n=>n*10);
  const tenths=units.map(Math.floor);
  const order=[0,1,2].sort((a,b)=>(units[b]-tenths[b])-(units[a]-tenths[a]));
  const remainder=Math.round(Number(total.toFixed(1))*10)-tenths.reduce((a,b)=>a+b);
  for(let i=0;i<remainder;i++)tenths[order[i]]++;
  const [direct,filtered,dense]=tenths.map(n=>(n/10).toFixed(1));
  light.append(scale,planText(values.join(' · '),'lightLegend'),
    planText('Sun equivalent · '+direct+' h direct + '+filtered+' h dappled + '+dense+' h through dense shade.','fitCredit'));
  const details=ecoNode('details');
  details.append(ecoNode('summary','Summer light'+(height?' at '+height.toFixed(1)+' ft':' at ground level')),
    planText('Morning '+top.am.toFixed(1)+' h · Afternoon '+(+total.toFixed(1)-top.am.toFixed(1)).toFixed(1)+' h equivalent.'),
    planText('The planting rating gives afternoon exposure 25% more weight. Hours show the unweighted sunlight reaching the plant, excluding its own shade. Tree crowns can filter sunlight. Buildings and fences block it. Dappled means 10–90% gets through. An hour at 50% counts as half an hour. Even dense foliage can transmit a little light.'));
  if(ground)details.append(planText('At ground level · '+(ground.am+ground.pm).toFixed(1)+' h equivalent at this spot.'));
  details.append(planButton('View regular sun map',()=>{closeGardenPanel();inspectPlantLight(plant);}));
  light.append(details);
  const contributors=rootReport(point,plant,true).split(' · ').slice(1).join(' · ');
  factor('Root competition',rootBand(pressure),contributors?'Most influence from '+contributors:'Little influence from nearby mapped plants.');
  const zoneRow=factor('Hardiness zone',zone.label,zone.detail);
  const select=ecoNode('select');select.setAttribute('aria-label','Garden USDA hardiness zone');
  select.append(new Option('Atlanta estimate · 8a–8b',''));
  for(let n=1;n<=13;n++)for(const letter of ['a','b'])select.append(new Option('USDA '+n+letter,n+letter));
  select.value=ecoData.zone||'';
  select.onchange=()=>{ecoData.zone=select.value;save();placementReport(box,plant,top,ground,height,need,preferred);};
  const options=ecoNode('details');options.append(ecoNode('summary','Set garden zone'),select,ecoLink('https://planthardiness.ars.usda.gov/','Find USDA zone ↗'));zoneRow.append(options);
  factor('Spacing',hard?'Check surface':fit.space?'Tight':'Clear',hard?hard.name+' overlaps this spot.':fit.space?'Inside '+limit.tree.name+' spacing by '+spacingFeet(-limit.margin)+'.':'Outside nearby planting setbacks.');
  factor('Soil & water',!valid?'Unknown':clay.penalty?'Check moisture':'Lower risk',clay.notes.join('. ')+'.');
  box.append(planText('Estimates use mapped plants and terrain. Unknown needs do not subtract points.'+(care?.specific===false?' Includes guidance from a related plant.':'')));
}
// Cache numbers only. Geometry keys include the exact receiver and all
// occluders, so moving even one tree immediately changes the next report.
const plantLightCache=new Map();
async function sampleSummer(plant,replacing,live,includeGround=true){
  const point=[plant.x,plant.y],terrain=native.terrain;
  const dates=datesFor('summer',reportDate),days=dates.reduce((sum,date)=>sum+sampleWeight(date),0);
  const base=clamp(Number(plant.crownBase)||0,0,plant.height);
  const height=!replacing&&plant.height>=2.5?base+(plant.height-base)*.65:0;
  const readings=[lightAtPlant(plant,height)];
  if(height&&includeGround)readings.push(lightAtPlant(plant,0));
  const key=JSON.stringify([point,terrain,dates,readings.map(r=>[r.height,...shadowGeometry(r.objects,r.structures)])]);
  if(!live())return;
  if(plantLightCache.has(key))return plantLightCache.get(key);
  const indices=readings.map(r=>angularIndex(point,r.objects));
  let deadline=0;
  for(const day of dates){
    if(performance.now()>=deadline){
      await new Promise(resolve=>requestAnimationFrame(resolve));
      if(!live())return;
      deadline=performance.now()+6;
    }
    for(const part of ['am','pm']){
      const [start,end]=daylightWindow(day,part);
      const dayWeight=sampleWeight(day)/days;
      for(let t=start;t<end;t+=5){
        const span=Math.min(5,end-t),position=sun(day,t+span/2);
        for(let j=0;j<readings.length;j++){
          const entry=readings[j];
          const ray=shadeAt(point,position,day,indices[j](position),entry.structures,terrain,entry.height);
          samplePlantLight(entry,part,ray,span/60*dayWeight);
        }
      }
    }
  }
  const result={readings:readings.map(({objects,structures,...values})=>values),height};
  plantLightCache.set(key,result);
  if(plantLightCache.size>6)plantLightCache.delete(plantLightCache.keys().next().value);
  return result;
}
async function analyzePlantSun(plant,replacing=false){
  if(!plant)return;
  if(!canInspectPlantLight(plant)){
    planningSheet(plant.name,planText('Placement analysis needs a point inside the garden and outside a building.'));
    return;
  }
  const need=spacingFor(plant).sunNeed||'';
  const preferred=sunPreferences(need);
  const box=document.createElement('div');box.className='sunReport';
  box.setAttribute('role','status');box.textContent='Checking summer light…';
  planningSheet((replacing?'Sun · ':'Analyze · ')+plant.name,box);
  const live=()=>box.isConnected&&gardenDialog.open&&$('gardenBody').contains(box);
  const result=await sampleSummer(plant,replacing,live);
  if(!result||!live())return;
  const {readings,height}=result;
  const [top,ground]=readings,total=top.am+top.pm;
  if(replacing){nativeSuggestions(plant,total);return;}
  placementReport(box,plant,top,ground,height,need,preferred);
}
function plantActions(plant){
  const buttons=[
    planButton('Move',()=>$('movePlant').click()),
    planButton('Edit details & size',()=>showGardenPanel('editor','Edit plant')),
    planButton('Edit plant profile',()=>editEcoProfile(ecoEditSeed(plant),plant)),
    planButton('Ecology & replacement',()=>plantEcology(plant))
  ];
  if(plantHighlight)buttons.push(planButton('Add another',()=>{closeGardenPanel();addAnotherGardenPlant();}));
  buttons.push(planButton(workingPlan?'Remove from plan':'Remove from Home',()=>{
    if(selected===plant.id&&confirm('Remove '+plant.name+' from '+yardName()+'?'))removeSelectedPlant();
  },'danger'));
  planningSheet(plant.name,...buttons);
}
function plantTip(plant,profile,light){
  const soil=profile?.soil||[],ref=profile?.regional;
  if(!profile&&!light)return 'Check the identification to get care tips for this plant.';
  if(ref?.maple)return 'Keep mulch clear of the trunk and check soil moisture during hot spells.';
  const seasonal=profile&&seasonalTip(plant,profile);
  if(seasonal)return seasonal.length>100?seasonal.split(/(?<=\.) /)[0]:seasonal;
  if(/shade|dappled/i.test(light)&&!/full sun/i.test(light))return 'Look for morning light and protection from strong afternoon sun.';
  if(soil.includes('Well-drained'))return 'After a storm, check for standing water around the roots.';
  if(plant.kind==='tree'||plant.kind==='shrub')return 'Keep the root flare visible and mulch away from the trunk.';
  if(/moist/i.test(soil.join(' ')))return 'Check soil moisture during hot spells and water at the base.';
  return 'Check the soil before watering. Pause while it’s still wet.';
}
function homePlantCard(plant,dimensions){
  const care=careForGardenPlant(plant),ref=galleryRef(care);
  const [light,water]=scheduleNeeds(plant,matchedStock(plant));
  $('gardenCard').classList.add('homePlant');
  showGardenCard(plant.name,'','Edit',()=>plantActions(plant));
  $('gardenSunHere').hidden=$('gardenChange').hidden=false;
  $('gardenChange').onclick=()=>showVarietyPicker(plant);
  const detail=planButton('',()=>showPlantCare(plant),'plantProfile');
  detail.id='plantProfile';
  const art=document.createElement('span');art.className='profileArt';
  const profile=ecoProfile(plant);
  if(profile?.photo){const img=ecoImage(profile);img.onerror=()=>art.replaceChildren(plantIcon(plant));art.append(img);}
  else if(ref){
    const image=fieldImage(ref,true);image.loading='eager';image.fetchPriority='high';
    image.onerror=()=>art.replaceChildren(plantIcon(plant));
    art.append(image);
    if(!care.specific||ref.botanical!==care.profile.botanical){
      const tag=document.createElement('span');tag.textContent='Example';art.append(tag);
    }
  }else art.append(plantIcon(plant));
  const copy=document.createElement('span');
  const name=document.createElement('strong');name.textContent=plant.name;
  copy.append(name);
  const line=text=>{const el=document.createElement('small');el.textContent=text;copy.append(el);};
  if(plant.varietyName&&plant.varietyName!==plant.name)line(plant.varietyName);
  else if(plant.botanical&&plant.botanical!==plant.name)line(plant.botanical);
  line((winterDot(plant)?'Dormant · ':'')+dimensions);
  if(light||water)line([light,water].filter(Boolean).join(' · '));
  const more=document.createElement('span');more.textContent='Care & details ›';more.className='careLink';copy.append(more);
  detail.append(art,copy);
  const tip=planText(profile?.tip||plantTip(plant,care?.profile,light),'plantTipText');
  $('gardenSummary').replaceChildren(detail,tip);
  if(ecoFlag(plant)||ecoActive){
    const b=planButton(ecoFlag(plant)?'Find replacements ›':'Ecology & options ›',()=>plantEcology(plant),ecoFlag(plant)?'alert':'');
    b.id='ecoPlantButton';b.prepend(badge(plant));$('gardenSummary').insertBefore(b,tip);
  }
}

function updateGardenCard(){
  if(!gardenView)return;
  if(!spot)$('viewSummary').style.removeProperty('--sample');
  const plant=plants.find(p=>p.id===selected);
  const placing=pending||movingPlant;
  document.body.classList.toggle('garden-place',Boolean(placing)||tool==='measure');
  updatePlanUI();
  $('trialActions').hidden=$('pieceActions').hidden=$('planItemActions').hidden=true;
  $('measureChoices').hidden=tool!=='measure'||!!pieceDraft;
  $('measureDistance').setAttribute('aria-pressed',String(!areaMode));
  $('measureArea').setAttribute('aria-pressed',String(areaMode));
  $('removeArea').hidden=!areaMode||!(areaBox||areaAnchor);
  $('gardenCard').classList.remove('homePlant','historyCard');
  $('undoHomeItem').hidden=true;
  $('gardenSummary').classList.remove('guideRating');
  $('gardenCard').hidden=true;
  $('gardenSunHere').hidden=$('gardenChange').hidden=true;
  $('gardenAddAnother').hidden=true;
  $('gardenPlantCare').hidden=true;
  $('gardenPreferredLight').hidden=true;
  if(historyPin){
    if(!plant&&!placing&&!pieceDraft&&mode==='edit'&&tool==='select'&&!workingPlan&&!spacingView()&&!ecoActive&&!plantHighlight&&!spot){
      historyCard(historyPin.r);return;
    }
    historyPin=null;
  }
  if(pieceDraft){
    $('pieceActions').hidden=false;
    $('pieceDelete').hidden=!pieceDraft.id;
    showGardenCard(pieceDraft.name+' · '+furnitureSize(pieceDraft.key,areaBox.w,areaBox.h),'Drag the footprint or corners. Tap a new spot.',workingPlan?'Save in plan':'Save in Home',savePiece);
  }else if(placing&&mode==='edit'){
    showTrial();
  }else if(placing){
    const name=pending?.name??plant?.name;
    showGardenCard(name,movingPlant?'Tap the new location.':'Tap the map to plant here.','',null);
  }else if(areaMode){
    const tip=areaBox?'Drag inside to move, corners to resize or ↻ to rotate.':
      areaAnchor?'Tap the opposite corner.':'Drag a box or tap two opposite corners.';
    showGardenCard(areaBox?areaTotal(areaBox):'Measure area',tip,'Done',dismissGardenCard);
  }else if(tool==='measure'){
    const instructions=measurementTouchUI||mobileQuery.matches
      ?['Touch and slide to aim. Lift to place.','Aim and lift to place the end point.','Drag either marker to adjust. Touch away to start over.']
      :['Click the starting point.','Click the end point.','Click to measure again.'];
    const length=measurement.length===2?Math.hypot(measurement[0][0]-measurement[1][0],measurement[0][1]-measurement[1][1]):0;
    showGardenCard(measurement.length===2?length.toFixed(1)+' ft':'Measure distance',instructions[measurement.length],'Done',dismissGardenCard);
  }else if(mode==='plan'&&selected){
    const draftPlant=editablePlants().find(item=>item.id===selected);
    if(draftPlant)showGardenCard(draftPlant.name,'Draft planting','Edit plant',()=>showGardenPanel('editor','Edit draft plant'));
  }else if(mode==='water'&&spot){
    const [title,detail]=waterReading();
    showGardenCard(title,detail,'',null);
  }else if(mode==='study'&&spot){
    if(!gardenReadout)showGardenCard('Checking the light…','', '',null);
    else showGardenCard(gardenReadout.title,gardenReadout.detail,'Details',()=>showGardenPanel('spotPanel','Light at this spot'));
  }else if(spacingView()&&rootPoint){
    if(rootView())showGardenCard('Root competition here','Estimated from all nearby plants','',null);
    else showGuideRating();
  }else if(mode==='edit'&&plant){
    const feet=value=>Number.isFinite(+value)?Number((+value).toFixed(2)):value;
    const dimensions=feet(plant.height)+' ft tall · '+feet(plant.width)+' ft wide';
    if((!workingPlan||ecoActive)&&!spacingView()){
      homePlantCard(plant,dimensions);return;
    }
    offerPlantCare(plant);
    $('gardenSunHere').hidden=!canInspectPlantLight(plant);
    const unnamed=!plant.varietyName&&!plantCareSearch(plant);
    $('gardenAddAnother').hidden=!plantHighlight||unnamed;
    const matches=highlightedPlants.size;
    const detail=(winterDot(plant)?'Dormant · ':'')+dimensions+(matches>1?' · '+matches+' on the map':'');
    showGardenCard(plant.name,detail,'Change',()=>showVarietyPicker(plant));
    $('planItemActions').hidden=false;
    const record=layoutRows.find(r=>r.plant&&r.id===plant.id);
    $('markSelected').hidden=!record;
    $('cardRemove').textContent=record?.kind==='add'?'Discard':'Remove';
    if(record)$('markSelected').textContent=markNames[record.kind];
  }else if(plantHighlight){
    offerPlantCare(plantHighlight.plant);
    const matches=highlightedPlants.size;
    $('gardenAddAnother').hidden=!matches;
    showGardenCard(plantHighlight.plant.name,matches?matches+' on map · Tap a marker for its sunlight':'No map location yet',
      matches?'':'Place on map',matches?null:addAnotherGardenPlant);
  }else if(recentRemoval&&undoEntryIndex()>=0){
    showGardenCard('Plant removed',removedPlants[undoEntryIndex()].plant.name,'Undo',()=>{
      recentRemoval=false;undoPlantRemoval();
    });
  }
}
function offerPlantCare(plant){
  const careButton=$('gardenPlantCare');
  const light=$('gardenPreferredLight');
  const [sunNeed]=scheduleNeeds(plant,matchedStock(plant));
  careButton.hidden=false;
  careButton.onclick=()=>showPlantCare(plant);
  light.textContent=sunNeed?'Light needs · '+sunNeed:
    plantCareSearch(plant)?'Light needs · Profile unavailable':'Identify this plant to see its care needs';
  light.hidden=false;
}
function dismissGardenCard(){
  historyPin=null;
  rootPoint=null;recentRemoval=false;spot=null;gardenReadout=null;selected=null;traceId=null;
  plantHighlight=null;highlightedPlants.clear();
  cancelMapAction();setTool('select');renderEditor();renderList();renderMyPlants();updateGardenCard();
}
$('gardenDismiss').onclick=dismissGardenCard;
$('gardenAddAnother').onclick=addAnotherGardenPlant;
function updateGardenLight(){
  const live=gardenShadows;
  $('gardenLightMap').setAttribute('aria-pressed',String(!live));
  $('gardenShadowTracker').setAttribute('aria-pressed',String(live));
  $('gardenHeatOptions').hidden=live;
  $('gardenDateRow').hidden=!live&&gardenPeriod!=='day';
  $('gardenShadowTimeline').hidden=!live;
  $('dayScrubber').hidden=!live&&gardenPeriod!=='day';
  $('gardenKey').hidden=live;
  $('gardenPeriod').value=gardenPeriod;
  $('gardenWindow').value=gardenWindow;
  $('gardenDate').value=date;
  $('gardenDateScrub').max=$('dateSlider').max;
  $('gardenDateScrub').value=$('dateSlider').value;
  $('gardenDateScrub').setAttribute('aria-valuetext',$('gardenDate').value);
  $('gardenTime').min=$('time').min;
  $('gardenTime').max=$('time').max;
  $('gardenTime').value=minute;
  $('gardenSpectrum').style.background='linear-gradient(90deg,'+heatPalette.map(rgb=>'rgb('+rgb+')').join(',')+')';
  const type=metric(),band=type==='beam'&&gardenWindow==='both';
  const key=$('gardenKey').firstElementChild;
  key.firstElementChild.textContent=band?'Deep shade':type==='beam'?'Less light':metricTitle[type];
  key.lastElementChild.textContent=band?'Full sun':type==='beam'?'More light':'';
  const ticks=$('sunTicks'),stops=heatStops[type]||heatStops.hours;
  const suffix=type==='relative'?'%':type==='energy'?'':type==='weighted'?' pts':' h';
  ticks.setAttribute('aria-label',metricTitle[type]);
  ticks.dataset.metric=type;
  // Match the palette's actual stops. Sky share and energy are not hours.
  const upper=type==='relative'||type==='weighted'?7:8;
  ticks.children[3].style.left=(upper/9*100)+'%';
  [0,3,5,upper,9].forEach((index,i)=>{
    const n=stops[index];
    ticks.children[i].textContent=index===9&&type!=='relative'?n+'+':(n===.5?'½':n)+suffix;
  });
  updateDock();
}
function studyInGarden(){
  batchMapDraw(applyGardenStudy);
}
function applyGardenStudy(){
  const isSeason=!gardenShadows&&['winter','spring','summer','fall'].includes(gardenPeriod);
  if(isSeason)$('season').value=gardenPeriod;
  $('part').value=gardenShadows?'both':gardenWindow;
  gardenReadout=null;
  const viewName=gardenShadows?'shadows':isSeason?'season':gardenPeriod;
  document.querySelector('[data-view="'+viewName+'"]').click();
  timeline();updateGardenLight();renderSpot();draw();
}
$('gardenLightMap').onclick=()=>{if(gardenShadows){gardenShadows=false;studyInGarden();}};
$('gardenShadowTracker').onclick=()=>{if(!gardenShadows){gardenShadows=true;studyInGarden();}};
$('gardenPeriod').onchange=e=>{gardenPeriod=e.target.value;studyInGarden();};
function changeStudyWindow(value){
  // Both panels and the renderer must describe the same stored AM/PM field.
  if(gardenShadows){$('part').value='both';return;}
  gardenWindow=value;
  $('part').value=value;
  updateTimelineSummary();legend();paintHeat();renderSpot();updateGardenLight();draw();
}
$('gardenWindow').onchange=e=>changeStudyWindow(e.target.value);
$('gardenDate').onchange=e=>{changeDate(e.target.value);updateGardenLight();};
$('gardenToday').onclick=()=>{changeDate(today());updateGardenLight();};
$('gardenDateScrub').oninput=e=>{
  previewMotion();changeDayOfYear(e.target.value);
  updateGardenLight();
};
$('gardenTime').oninput=e=>changeTime(e.target.value,true);
// Derived by work/terrain-bands.py from class 2 terrain. Each sample stores
// flow intensity, local relief and aspect. No survey or global coordinates.
const waterBands=Uint8Array.from(atob('AAAACgADKAADPQACU1IBosIf6Kkc/mgc/zEc/QEb4wAbygAcuw0ctTkbwVIayTkYoAAWUgAWOwAaPgAcRwAdTQAdUQAeWwAecFEek4Eeu2QdyRIbuwAbrwAdtgAdwwAdyhId3S4c5QAZvgAYcAAaUgAfXAAgbQAgff8gkf8g8P8f//8b//MZu44ZgWcadlQZeT4ZfSYZhxMZoAkZxwYZ7wUZ/wUa/wQa/wMa+QIa1QMarwAZjwAZBgAFJAADOwADTgACcn4gyKwe9oEc/08c/ywc8wkb0QAbuAAcqwAcphcbrjUbvjMZqQAXbwAWPQAZOAAcQAAeSQAeUgAfZQAfhUsfrIAeyHUd0TsdyQAdvgAexAAeywAezAAd0B8d3QAbvAAYeAAcaQABeAABhQABkv8gpP8g//8e//8a6P8ZiKsZYocaanYZc1cZdzAZgA8ZlwAavwAa7gYa/w4a/xEZ/wsZ6wAZvwAZoAAZiQAaGgAENQADSwACZSoBoIMf6o4d/2Qc/z0c/CIc3wkbvQAbqgAcoAMcmxIcoSkbrC0aowQYfgAWSAAYNwAdQQAfTgAfYAAgfwAfpkkfx3Ye2n0d3WUd2Tke1QAfzwAfzgAeyQAexwodzwAcwAAbmQAflwABmgABnAABoP8gs/8f//8d//8Zvf8ZVJ4ZUJYaYJwaaoEZb08Zeh8ZkgIauwAa7ggb/xQa/xgZ/w0Y5AAYswAZlQAahQAaIgAEOAACSwABdRkfy1Ie/1sd/0Uc/ywc5RQbwgAbqQAbnAAclgYckxIcliAbmyIamAUZgAAYUgAZPQAeSgAfXgAgfQAgpwUfyEoe22we4HId2XAd02ke1kwe1hQeygAfwgAfvwMexQAdwwAcrgAeqgAgpgABowABov8gyP8f//8b/v8YcGQYNhEaRFQbVqAbYqcaaX0adUUajxsaugob7w4b/xga/xoZ/w0Y4AAYqgAZjAAagQAaMgAEPgADUQABpAAf9xYe/xwd/xcc6AsbxQAbqgAbmwAbkQAcjAAcjAQcjhEckBQbjAQafgAaWAAbSgAgXAAgfAAgqAAfygIf2TIe3U0d1Esdxk8dw2gdyHIdx1MdvyQetRIftBIewAAdvwAcpgAemwAgmgABmQABmv8g8P8f//8ZupkXIwAYKAAaOgAcTVMcWKIbX6AbcHcbjkcbuiYb7x0b/x8a/x0Z/w8Y3AAYogAZgwAafgAaYwAEdAADvAUC+BEg/woe/wAd5QAcwwAcrgAbnwAbkwAciQAchQAchgAciQAcigEciAAcgwAcdwAebAABfwABqwAgzwAf2wAe2AQezhgdwRUduRcduzkdvWAds2gdpVkeok4fqDYevAAcsQAbiAAdegAggAABhwABjf8B//8f//8WKQAVFgAXGgAbMgAcRQAcTFkcU6Mca6Mci3cbt0ob7zIb/yoa/yQZ/xUY2AAYmQAYfQAZfAAatygD/jQC/0MB/z8f/yMd3wYdsgAdpAAcpAAbmQAbiwAcgwAdggAdhAAdhQAdhwAdiQAdiAAdhwAekwAgrwAg1QAf4wAe3AAezQAevgIesgAdtAAduQAdsyUdoUwdjXEdjYgepWsesgAbkwAaZQAdYAAgawABdkkBgP8B//8f//8ULwATFQAUEAAbKwAcOwAdRAAdT4kdZ74dgp8csG0b7ksb/zoa/y4Z/xsY0gAXkAAYeAAafAAa/04f/1Qe/1Mc50YbqC4cgRwdjxsdmxMdogAclAAciAAdhQAeiAAeiQAeiQAeigAeigAdhQAehwAepwAf0gAe5QAe3gAezQAevw8fsygfsCcetQodsgAcnwAchxMdd2QdfLAenaEdpR4aeQAaVwAeWwABZwABcqwBfP8B//8f//8UPDcSIAATEQAYHwAcMAAdPQAeUFUeZLMdcagcoH8b7F4b/0ca/zYZ/yEYywAXhQAYdQAZfQAa/0EbuiwaYxkaShMbWBIcbRcchywdnzkdpiEdlwAekAAflAAflwAflQAflAAfkgAfiwAfhAAfkgAfwwYe5QAd2AAduQAdqgAepjYfqHEfr3cesEscmwccfgAcaQAdYzb/bLAej78cmz0adwAaYAAfZwABcQABev8Bg/8B//8f+P8UPl0TJgATEAAWEgAcJAAeOAAeTAAeWGodW38chHQc6WIb/08a/zwZ/yYYvgMXfAAYdAAZfwAaOQYYJQAZJAAaMQAcWgAcfgAclxkdpkIdq00dpjQeoxYgpQYgpAIgoQcgoBMgnxogmxQBnREBthsg4h0e3QQcrgAbgwAdewAdhjYelpweobkck4YbdicaXQAaUgAcUwD/YXwdg7IclEcbfQAaawAfcwAgfQABh/8BlP8B//8ey/8UNmQTHAATBgAWCgAeHQAfMgAfQwAeSwAdTDUdW1cd6V8c/1Ub/0MZ/ikYpgQXdAAYdgAZgwAaIQAWDwAYFAAcKwAdZwAdkgAcpAAcqCcdqFcdpWcdqF0eqEsfpUEgpEUgp04gsFQgvFUgylYB2lYf20QcqxcadgAaZgAcaAAdcwEdf28dfpkbcGkaXQQZTgAaRwAbTAAdXR0den4dkDMbggAbcAAeeAAghAwgkf8gpP8g//8d5v8TOJcSEwASAAAUBQABHgABLgABOQAfPwAfRgAfbDwe81kd/1ob/0kZ5SUXiwAXbgAYegAaiwAaHAATAgAWCwAeNgAffwAeogAcpQAcogAcnCn/k1wcinf/i3n/kHcelX7/n4X/sIj/voj/x4gdxIAbo2Iadi0ZZgAaYwAbYgAcZAAcZwAcYxMbWAAaUAAaSgAaRQAcUAAdYQAedj4djRQcgwAbcgAeeAAfhQAflP8fqf8e//8c/f8Vdv8SFAAQAgALDgADKQADNwACOwACPgABRQAgmTQf/1Qd/1ob/0MYxBMXeAAXagAZfwAakwAbNAASAAASEwAgVQAfjAQdowEbnwAalgAbiQD/ewD/cSr/aFL/YnP/cpD/hpb/k4j/mHX/lmj/jl8agEwacCcZZQAaXwAaVgAbUQAbUAAbTQAbRgAbRQAcSwAcUQAdWwAeaAAedxIeiQAcgQAcbgAecQAffgAfjP8ep/8d0P8c/P8Z2f8UQF8QBwAKJQAEQAADSwADTwADUQUDYiwB6kgf/1Qd/1Ia/zQYrQAXaAAYZwAZhAAamwAbYAATLAATPAAeaAAdgxEcmg4anQAZiQAZcgAaYwD/XAD/VQD/Twz/U1n/bW3/g0n/ixr/iQD/gQD/dAAaZwAaXgAaVQAaSgAaQgAbQAAcQQAdQwAdSQAeVgAeXgAeZAAfbQAfeAAeggAddwAcZgAdZQAecAAegwAdo/8dyP8c3f8b2v8aqfMXZjcDYgADZQADajsDcF4Dh2sD8GwB/2Ue/1sc/08a8y8XoAAWXgAXaQAZiQAaogAbeAYVVQAXUwAbYAAcbA8cjRYboAAZiQAYZAAZUgD/SwD/RAD/QQD/RAD/WTn/gBn/igD/hgAaeQAbZwAbWgAbUQAbRwAbPQAcOAAdNwAdOQAeQQAfTQAfWwAeYgAeZgAfbQAfdQAedQAdaQAdXQAeXQAeZgAefgAdqwAc0Ecc3f8c0/8ctv8ck7ofjo0DjKoDkMsDrMYC/6sB/4se/3Ac/2Mb+lsa7kUXshYVagAWbgAZjgAaqwAbiwAWagAYWQAaVgAcXA4cfCMcnA8ZiwAXZgAYSwAZPQD/NwD/OgD/RgD/Vzf/fSX/jwAbhgAbcgAcXgAdUQAdSAAePgAeNgAfMwAgMAAgMAAgOAAfRQAfUAAeWAAeXwAeaAAfbwAebQAeXwAeWgAfXQAfZAAehAAdwAAc3gAc3QAcxxQcqqz/k///nP//pv//w/8C//sf/68c/3cb7V4b4V4b5GQa514YwTsWggAVdwAYlAAatAAbnAAXdAAYVwAaTwAcVg0dbTEciS4aiAIYbgAYTgAZNwAdNQD/QQD/TwD/aFv/jE0elhEchQAcbAAeXAAfVAAgTwABSQABRwACRQADPQADMgADMAACMwAgPAAeRQAeTQAeWAAeYAAeZBoeYgofXwAgYQAgbwAgpwAe3AAc5AAczgAcrgD/kwD/j///mv//tP//5v8f//8c/o4a6EMb2TEb1kIb2Vkb12QZuU4XkBYWhAAXnQAavgAbqwAXdQAYTwAaSQAcUQEcYTQcdUIbfigabwAZUgAaPAAfPwD/TAD/XB3/eXX/lGX/jy0ceAAdZgAfYAABYAACYAACXwADXwADXgAEWQAFSgAFOgAFKwADJAABLQAeOAD/OgAdQwAdTgAeWj4fZVkgcEQBlQ8g2AAe6wAc0QAcqgAciwD/gAD/h8v/mv//uP//6f8d+/8a8n0a3hsa0QEb0Bgb1D0byVMao0kYhhwXiAAYpgAZyAAasAAXawAYRQAZQAAbSAAcVhgcaDwcdjcbdAwbXAAbRgAgTQD/VQD/Yyz/fmX/ilAceiEcYQAdWAAfXgABaQACcAADdAADdQADeAAEeg8FcB4GWxkGQQQHLQAGGwADDwAbGwAcKAAdNgAdRhIeW4gfg7Afxo4e5y4c2gAaqwAaggD/bgD/cgD/hQ7/ov//xP8e5P8d+v8b76MZ2CMaygAbzQAbzxgbuC4ZhSYYbAoYfwAZrAAa0QAapgAXXQAXPgAYMgAaOQAbSgAcYg4cdCMcdA0cYwAdVAABWQD/XQD/Yyj/eTcedhUcXwAcSgAeSgAgVQABZgACdAACfwAChgIDjCEDlU0EnWgFl2MGdEYHUB0JLAAMCwAQAgAZDwAdIwAeNgAeTksem6sd0Z8c20YawgAalgAacgD/ZAD/dAD/kgD/ucn/2v//6/8d8/8d8f8b03UZxxobzAAbxwoanAwZaQAZVgAZcAAarQoa2QcaggAXWAAWOgAXIwAZKAAbRAAcZwAcdgAcawAcWQAeVgD/YQD/ZQf/Yyv/bA0eWQAcPwAdNwAfPwABTQABXQEBbAEBewACiAwCkzYCn2UCr4ACxHsDzV4GtDkJTAcNHAAOAwAPAAAeEAAfKAAfTgAeqUcd10wc1gwbuAAblAAcdgAfcQD/hwD/rgD/2AD/7///9P8d7f8d5f8d2v8bx5UayVIarzAZfxAYWgAYTAAaYQAbohsb2xsaXwD/XQAWPQAWDgAXEQAbTwAcdwAdZgAdVwAdSAD/TAD/YAD/aTf/ZTICVAAfLwAeKAAgMgABPwACTwACWwMBZQABcAABfQcBijUBll0BpW8Bt2ogx1Qg4z0AxiMKMwANFQANAwAKCQACHwAgcAAfzAAe5QAd2QAdvgAepAAgmwACnAACpgAg1QAf8wAe9x7/7P//3v8d0f8dz/8cz/8au9sYnYIXeTEXVwAYRQAZTAAbiQsb1h0aRwD/RgAWWAAAAAAAAAAAgQAdVAAdSQAdQAD/PQD/RwD/WyT/aF7/ZTgDSQAEMgADNgADQQACTwACXAcCZQYCawACcAACeAIBgisBj0oBm1Mgok0fpEIfxjsB9zcFtxwLKAAMFAAKFAAFJQACzQAg9QAe8wAe5AAf1AAgzAACygAC0AAC2wAB9QAf+AAe5gAd0Gf/wv//uf8dtv8cv/8atv//o+4Wf2UWVgAXPgAZPAAbYwAczBEbMgD/KwD/FAAATAAAegAACgAAMAAdMAAeMQD/OQD/SQD/Wln/aH3/az4GVQAGSwAEUAADWQADZAQCbhQCdQ4CegQCfQACgQcChSIBjjYglDoglTYfmTMfszYg9Dwg/zUAoBIKJAAJJQAF7AAC/wAf/wAe8QAe5AAf3S0g30wB50IB9CEg/AAg9gAe2AAdugAdqwD/qJj/pP//n///nf//qP//pv//kMcWYiIWOgAYOAAcUAAdwRMdKAD/GAD/FgAAVQAAaAAAGwAAEAAAHQD/KwD/OwD/TQD/XZH/cZb/dEYIVgAHTQAEVQADXwACbgYBeBMBfxYBhxUCixECjBQCiyABjSsBji4gjisgnSsgyy4e3zId2jIc/yYd/wsD/wAD/wAg/wAf6gAe1QAeywAfy1Af1ZEg4ZQf53Ye4T0dyAAcngAckgAcmQD/mgD/lGD/if//hf//iv//l///lP8XfaQWUCAYSwAeZxkfvEEdKQD/DwD/GgD/SQAARgAAEQAACQD/IAD/MgD/QwD/U0j/Y8b/f6v/fVUIXgMITAAGSAADUgABZwAgcwAgfBEBhR4BjSECkCQCkCoBjzABjzIBkzEBtS0g2SYduB0bdhgbVRUcTQwd2wAd2wAexwAetAAepwAepgAfr0sfvaMew6kdr4QclFYchA8biAAakAAakwAbjQD/fwD/cgD/b///ev//hf//hP8Ze/8ZccIbc54eg6QfyaQeOgX/FAD/GAD/NwD/JQD/BgD/IAD/MQD/QAD/TQD/W5L/a+T/i7D/iVsIchcIWgAGTAAFTQABXQAgZQAgbQAgdxkggSoBijMBjzoBlUABoEMBs0EBzzYetR8ZRAQZMgAaMgAcOgAdQwAdSQAdZgAedgAefwAeiwAemB4epHQdmHobgFAbaycbYwUbewAblwAakQAZfAAaZQD/WAD/WwD/bIr/ff//gvX/gd8bf/Ebfv8cif8dx/8cahP/LgX/HAD/IQD/EAD/EwD/LgD/QAD/TQD/WAv/Y8L/cd//kJr/lU0HiBgHdQAGXgAFSwACTAAgUQAgWQAgZAUgbyggfTsBjEYBnU0grk8fuUwetDoaWxUXLAAYHQAbKAAdNAAeQQAeTAAeWwAfbwAeewAeggAehgAdhQscew8bZwAaVgAbTwAcZAAcmgAbmgAYbQAZSQAbQgD/SgD/XwD/dwD/gQD/gQD/f0D/fNL/e///mv8cZBf/PwP/IQD/FgD/DAD/KQD/OQD/SAD/VQD/X1D/aMz/crn/iW3/lyv/lQIGhgAHZwAHQwAENAACOgABQwAgTwAgXRYgbTIgfz8fjkAekDsdfzUcZyYaQQMYHwAYFQAdIwAfNgAfSAAfXwAfdwAfgwAfgQAfeQAecQAdaQAcYwAbVQAbRwAcSgAdXwAdlAAcnAAZagAYOQAbOAD/QQD/UwD/cQD/gAD/fwD/egD/dAD/bqz/cf//VQL/QQD/JgD/GQD/JgD/LwD/QQD/TgD/WQD/Y3b/arT/bYD/gTb/lAD/mgAHkAAIcgAITgAHNgAFLgADNgACQQABTQAgXBUfaR0eaBQdVQQcQgAcNgAbKAAbFAAcFAAgJQABOgAgVgAgdgMfhAAegQAeeQAfbQAfXwAfVQAeTgAdRgAcQgAdTgAeawAdjRUcjQAaYgAZOgAbOQD/QQD/TgD/awD/fwD/fQAbcgAcZwD/YwD/Zbn/RQD/NAD/LAD/OgD/NAD/OQD/QgD/TwD/WgD/Y4L/aY7/dkv/gQf/kgD/nAD/lgAIgAAIYgAIRgAHOgAFNwAEPgACRAABUAAgVQAfSwAeNAAeIwAeHAAfGQAgFgACHgADKAACPAAgYAMebgEcWgAbRgAcSAAeVwAfWQABUwABRwAgPwAfRAAfVQAebQAdgAAceQAaWAAaPAD/OgD/RgD/VAD/bgAdgQAcegAcaAAdXAAdWwD/YwD/MAD/LgD/RAD/TQD/RwD/QQD/RQD/TgD/WDP/YY3/dHf/fS7/hAD/kQD/nAD/mQD/iwAIcwAIWAAHRgAGQQAFQgAEQwACRQABRwAgRwABRQADMgAFIwAEIgAEKgAFLAAGKAAEMAAgSwAcPQAZJwAZIQAbKQAePAAfUAABXQACVgADTQACTAABVwAfZAAdcAAcZwAaSQAbNQAeOgD/TAD/ZwAghwAfkQAegQAfaAAgWgAgWQAfYgD/KAD/OAD/VAD/XgD/VwD/TwD/TAD/UBX/WIr/bKz/fnz/gjD/hwD/kwD/nQD/nQD/kQAIfAAIYgAIUQAHSQAGRQAFPwAEOgACOwACRQACVQADWgAFSwAGQQAGQgAHPAAIJwAJGAAAGwAXGwAXDwAYDQAcHAAfMQAgQwgBXB8CZAkDYAADWgACVgAgXgAeYQAcVwAcPQAdMQAgQAD/WAD/gB8fnAAemwAejAAgggACcQADYgACYgAgNAD/SAD/Yg//bT//ZjX/XTv/WWX/WZ3/bMj/hs7/jaL/il7/iy3/liD/oSP/oiD/lgsJgAAJZgAJVwAIUgAHSQAHPgAGOQAFOAAEPwADUQAEZQAFaQMGYgoHXAgIWAAKRwALHQAOCwARBgASAAAAAAAgEwAgKQAgOgABUiYCZR8DagsEaAADYAACYQAgZAAfUgAfQgABRQACTwD/bgUgmx8fqgAengAglQAClgADkQAEgAAEcwACRwD/WD//cPX/ev//c+r/asL/bbT/hbH/lbn/psr/t8b/qqH/mXj/nGb/qGL/q1D/nCsKgwAKaQAJYQAIXwAIVQAJRAAIPAAHPQAGQgAFTQAFYQAFcQwGdhEHdg4IbgAKVAAMLQAMGQAMEQALCQAKBwAHEAADIQACMwACSSECXyUDaxYEcAUDbwACawABZwAgXQACWwADXAADZAACkgYgtwUeuAAfrQABrQACrwADsR0Eri4EpRIDWwD/Z///f///if//fvr/dKz/i3z/kWX/lWr/oI//u7f/0br/x53/sX//s2z/s1T/nzMJhREJcgAIbQAIbAAJYQAJTgAJQQAIQwAGSgAGVQAGZw0GdBMHfQwIggMIeAAJXQAKQAAKMgAKLQAKJwAJHgAJGgAHIQD/LgD/QRoDVCIEYRUEagMDbQACagABZgACawADcQADeAADjA8BvAkfwwAeugAftwAgvikBxHYCy78C0soD4YoCbqH/d///i///lf//bLH/YFf/aB7/bgX/dAz/fTn/jH7/vKb/3Jz/2Xr/yl7/xUn/tDYImicIhSIIex8IdxAJbAAKVwAJRgAIRwAHUQAGYQAGdB0HfhoIggYJgAAJeAAIcAAIYAMITQwJQgAJPAAJMgAJKgD/KQD/MQD/PR3/ShwFUgwFUgAAUQAAWwACZgACcwD/gw7/ny4Cui8gwg4dsAAdpAAepQAfrkkgu7cgxv8g0/8g5Mgeff//h///ov//ouD/UGT/Bgv/KQD/QAD/UAD/XQD/aUL/eoL/uor/3mr/6Ev/6Dr/2TEGvCwHnygIix0IgAcJcwAJXwAJTQAISgAHVAAGaQAGgx0HkBUJiQAKegAJdAAHewAGfCwHb0sIWk0JSzsJQiUJPRgIOx3/QCz/Sy//USD/TQr/PgD/OAAFRQD/XQD/dgb/li3/qkIfrzUdmwkciAAcegAdgAAehxcek6Efo/8ftf8ewt8dgP//kP//yf//na3/MDL/AgD/AwD/JAD/OQD/SQD/Vw//ZF3/cm7/r07/2Cr/7RoD9R0E5yYGxSYHoRgIiwQIfQAJawAJVwD/TgD/UwAHawAGkAAHngAJigAKcQAJbgAHewAGiR0GiT0HeUYIZEUIWEMIUkIIT0MIVEL/Xjv/Yir/XBb/RgH/KwD/MgD/WQD/eRX/iy0eizgcgikbgQAadgAbaAAcYAAdZwAedVEeieEeo/8eseEccP//iP//3f//mZL/MB3/FAD/AQD/CwD/KQD/PAD/SwD/VzMgYUsgaioBlgECxgAC6QAD+yUF7TsHxDIInB8IiREIegIJZwAJVgD/UwAIbAAImAAIoAAKhAAKagAJZgAHcQAGhAAGjAAGiQcGgRwHcy8HZTUIXDIIYzEIcTAIdy0KcST/WxX/LwX/LAH/VQn/ZhQcZB4cYSQbaR4bdwAabQAZWgAbVAAdXwAecwAei54eoe0dqNMcXv//af//4v//rIj/Ohn/JgD/CgD/AAAAFwAfLwAfQAAgTAAgUx8gWAMBZAACiwADvwAD7zEE/2EG6lwIt0AIlykIiRoIeQAJZQAJYAAJewAJmQAJnAAJiAAJbwAJaAD/cQAIeQAIdgAHgQAGjwAGjhgHeR0JYREKXw8JfRgIoSEAjiQOah7/QBH/Kgb/OAT/RQUaSgcbTgwbVxMbbAQbbwAZUwAaVQAdZwAegAAek0senbEdmrUcVc7/Xv//2///xYf/Wxv/NAD/HAANAQAMAgAgHgAgMgAgPwABSAABUgADWwADawAEkgADy0AE/3kF/3AH1UYIqCEIlAoIiQAIegAIdQD/hwD/mgAJmwAJjgD/fQD/egD/fwAKdwAKagAJcQAHjwAGpA0IjQ8LbQALcgAKqgQKrBAAcRcSWhcTQA7/MQD/LgD/NQAZPAAaQQAbSwIcXg0cbQAbYgAbYAAedQAeiQAekgAdj04dh38cT4v/W///1P//05L/hCb/RAD/LAAMEAAMBAAGEgACJwABNwACRwACVQADXwAEZgAEeAAEokYE6XQE/2wG9EMIwhgInwAHkwAHjxsGjlr/mJf/oa//n6f/lpT/jXj/jEj/hwD/eQALaAAKawAJjwAHrQAJmwsLjAELrQAMugANegAQVgITUQYTRAMTMgD/KAD/JwAYLgAaNgAbQgAcVQccZwccbAAbbgAdfAAeiQAdiAAdfwAddUEdTVr/XP//zv//3ar/oTz/WAALOQALJAAKFQAIGwAFKAADOQADSQADWAAEYwAEagAEcA4EhD4Evl8E/1wF/z8H5xkHuwAHoQUGmjkFo5MFr+cGsv8Iq/8Jo/0Knt8Ll64Li2gMfRUMdgALfQALkwAKqgAKrQALswoMvQYMngAOWgAQSAASSgATRgATNwATJgD/HAAXHwAZKQAbNwAcTAAcXwAcaQAcdwAcgwAdgwAdegAdcAAeax0eUET/Xf//x///5cH/tFT/bQAKRgAKNAAJKgAIKwAGMQAEPgAESwAEWAYEZQsEbA0EbxwEdzcEm0oE40UF/y8G/xIG5AAGwwUFtC4FtXcEw74Fzd4Gx90JttEKqbkMmJgMjHkMh1UMixsMmQAMqAAMrgALuwALwgAMsQYNfwAOVwAPSAAQRQARRQASOwASKAASGAAUDwAYFwAbKgAcQwAcWgAcaQAcfwAchwAcdgAcYAAdWwAeXQkeVUX/X///tv//6sT/xV3/gQ4KVAAJRAAIQAAHPQAGPwAFRwAEUAcEWx4EZicEbysFdTEEejgEijYEuikE8BQF/wAF+gAF5AAFzwAEwioEwGAE0nAG2G0IymoKqV0MikcMhEELklALoUwMrhkMtgAMvQAMvgAMuQANmQANcQAOXAAPUQAPSQAQQwARPAARLwARGwARBwAUBgAcIQAdPwAdWwAdbgAcfgAceQAbVwAbPgAdQgAfTwAfW1v/Y/L/j///6rP/1lMJlQcJcAAHYAAGVwAGUgAFUAAFUwYFWScEYTYEajsEdjwEgDgEhisEixkEoAoE0AAF8wAG+QAF7gAF2wAFygAFxhkG1hsH2xMI1xsJtB0Liw0LhQ0LmzIKtFgLvlEMwxUNwgANuAANoQAMgwANaAAOXwAOWQAOUgAPSAAQPwAQNgAQJQAQCgAQAAAAHAAeQgAdWwAcagAccQAbXgAaNQAbLAAeNwAgSQQgYnj/aNX/fNn/5JUF4jkJpwAHiwAFhwAEggAFeAAFbg4FaSsFaT4FakAFbTUEdiYDgBYDhwEDjAADmAAEvgAF4gAG7gAG7AAG4wAF2gAG2hEH2QMI2QAJ2AAJwQgKmgILlgQLrCILwU8LymgMyFcNvA8NpQANkAAMgAAMaQANYgANYgAOXAAPUQAPRgAPOwAQLQAPGAAPAAAAEQAeOAAcTgAcXAAbXQAaQQAZJgAdKgAgPAABUzYga4X/b7H/ea3/3HUF5h4JsQAHlgAEmAADngAEnQwElCsEiEAFfkkFdD0FbhwFaQAEcQADfAADiQADmAAEuQAF1gAG5AAG6QAG6QAG6iIG6z8I4CEJ2QEJ1wAJyAkKrgoLrQkLvRoLyj8L0mkMzXkNskwOlAX/iQAMhA0MeR0McQ8NbQAOYwAPWAAPSwAPPwAPNQAOKAAOEgAOCQAAIQAbPAAbSwAaSwAaMAAaKAAfOAABSwABaG0gdHgDdon/fYT/01oF6A8IvwAHnQAEmwADpAADqwYDqTAEoEsEk1IFiDwGdggGaAAFaAAEcgADfwADkQADsAAFywAG2wAG5QAF7BAF92MG+38I610J3zEK2R0KzxkKwBALwQYMygwM1S0M3FwMzXIOs1EPnx0Oih0NkEUMjlwNg0gOdRgOZgAPWQAPUAAPRwAOQQAOOwANMAAOGAAQGQAWKQAZOAAaOwAaMAAcNQAgRgABWDgBeZAfeFUDel0DgFsDx0EE6QUHzQAIpwAFnwADpAACqwADsDUErlwFpl8FnTsGhwAHbwAGaAAEawAEcwADggAEnQAFvAAGzgAF2wAF6TYF/YYG/6oH+5UJ520K31EK2DwL0h8M0wAN2AAN4RQN4D4OxkkPsx3/rwAQrggPqkQNnG8OiGUPdCwPZAAPWgAPUwAOTgAOTwANUAANRgAOMgAPHgASIgAXKAAZLAAaKwAcNwAfSQAgW1QghpoedikDdykDeygDsBkE5QAG2wAHswAFpgADpQADqwADskYEtW4FtV0FriUGlgAHeQAGawAFZwAEbQAEeAAFlQAGrQAGvQAGzAQF3UYF+ocG/68H/7IJ86AK6YwL53EM4z8N3wEN4AAN3wANzxAOsQsQpAD/pAARqQARqw8QmUsQglQQcCsPYwAPXAAOVgAOWAANXgANYggNVAAOPwAPJQARHQAUHAAXHAAZHQAcKgAfQAAgVE8fhI0edAYEbwAEcAAEkAAF2gAG3QAHvQAFqwADpwD/qwD/s04EumMFvjkGuQAHpgAHiQAHcwAGawAFbwAFfgAFlzcGqTIHtSwGwTwG0VYG7XgG/5wG/7UI/7wK+rIL9JkM62UN4BgN2AANzAANsgAOlgAPiwD/iQAPiQAPhAAQgwYRfSIRcRYQaAAPYwAOYQANaQANcwcNbRgOWgUPRQAPLwAQGwAREwAUDAAXCgAcHQAfNQAgSz0fgXoefAAFdAAGbwAGlwAGzAAIzQAIuQAGqQAEowD/pgD/rT0EtzMFvgAGwAAGtgAHngAHgwAGdQAFdgAEhUYFnIQFrIcGt34GwXQHzWkH42wH/4cH/6oI/7sK/7MM/pwN6HYO1jwOyAgNuQANnwANgwAOeAD/egANewANcgAObAAQcAARcwAQcgAPcQAOdQANfgcNfhcNbBgPWAEPSQAPOQAPJwAPEwAQBAARAAAeEwAgLwAgRywfgWoekA0GhwAGhAAHpQAIvwAIvwAIswAHpgD/ngD/nQD/py7/sAAGuAAGvwAGvwAGsQAHlwAGggAFewAFg0oElHQEqoYFvZEGyIkG0HUH4W4H/4IH/58I/6gL/5MO83EP3FQPyD8OuDcNrj8Mmj4NfRL/dwD/ewD/fgAMcwANYwAOXQAPaAAPeAAOgwAOiQoNiRgOfB4OZhIPVQAPSwAPQAAPMQAPIAAODgANAQAIDQABKgAgRBwgf1kepCoFnyIGnAAHqgAIuAAIugAIswAHqAD/oAD/pGD/rE//qgD/rQAHuAAGwAAGvAAGqgAGkwAGgwAFfzAFh0sFmmYFtX4FzIAG13YH5nYH/4cI/5kJ/5EN+WYPzisQtwURsg0PrzYNrWQNn3P/iVH/figNhR0MhRgMeAANZgANYgANbQANgAANjgANkAwOhxkOdBwPYg8PVgAOTwAORQAOOAAOLAANHwAMDgAKEQADJgABQA4gfEYes0YFt1kGs1MHszEHuAsHuwQHuCX/sGn/q7L/scoHs47/qiv/qAD/rwAHugAGvwAGtwAGpgAGlBsFiDUFhUoFj2EFqXAFxnMG2XIG8XgH/4UI/40L/30N0EUPpQAPkwAPlgAOqwsNtFINqW8On1UPnDoOmkkNmWUNjFkNfBkNeAANhQANlAANlgANjg0OfhQPbhYPYhMOWwcOVQAOTAAOQAAONwANLgAMGgAKEgAFIwACPAUgezYdykkE0XUE0I8Fxo8GwpIGwqcGwcEGvNUGv9kFyMUFyZkGvVoHrxz/rAD/swAGugAGuwsGsx4GpjQFmkoFkl8Gk24Go3AGvm0G2m0G/28H/3MJ/3cL/20NqzsOjgAOiwAOngANtAAMuiQOsEIPri8PsRYPuCkPv1kOvHMPtFoOricOrQsOqQ0OnBYOihcPeRQPaxMPZBgOXxwOWhEOUQAORwANQAANNgAMIwALFgAHHwADOAIgeicd3yUD42wD558E4q4F2rYF170F1rYF1KEE0IEEzmQE2VoE2k8GyTIGuBT/sgwGtxkGuygGty8GrzoFqFMFpG8FoXkGpnEGumYG314H/1cI/1UJ/1wL/2ANl0gNjwwNnQANswAMvgANtgAOsAsPswAPuwAPxgAP0B0P1kEQ2EgQ1zYP0B8PwxwPriQPmCUPhh8PdxwPbCUOZjUNYTgNWCENTwANRwANPQAMLQALGwAJHgAEOgAgbxUb4wAD5k4D7pED8Z8E7ZcE6YUE5GYE3j8E1BgEzQUE0xkE3y4F3SYFzRYGwB//vj8Gv00GuEAGrzoFrVQFsHUFr3wGr2wHv1cH8EUI/zgJ/zUJ/0EK/1MLrFkMnz8NsRENvgAMvAANrgANqwAOswAOvwAOywAO0AAP0AAQ1AAR2gIR2QAR1QMRzhsRvi8QtDMPqzAPnTgPj0wOgFsOcFMOYjUNUxANSAAMPQAMKwALGgAIOQAdUQAZ3gAD4DoD6XoD8oID9GsE8UgE6x0E5AAE3QAE1QAE0w4E3CQF4BgF2gsF1Cj/014FzXAGwFYGsUQGrVcFtnIFvHIGvV4H0UMI/yoJ/xwJ/xsJ/ykJ/0MKz14LtGUMvlQMwTINuAoNrgANrQANtgANxAANywANyQAOwAAPvAAQvwARwgASxQASywATzSYSzjsRzDoRxz4Ru1ARqmAQl2IQhVIPdjQOaxsOZAsOVwAOPwAQNgAVPAAX2wAE3EED4WkD62YD9EgD9x8D9QAE8QAE7AAE5gEE4SAE4SAF4ggF4QAF4CoE4XD/34gGz2kGuUsGsFEFumMFxmIGz04I6zIJ/xcJ/wgK/wcK/xIJ/ywJ6U8KzG4My3cNxWMNuDoNsBMNsgANuwUMyiAMzjQMwBYNswAOrAAPoQAQnAARnQASpAATrAgUrSYUqiMUqCQUpzUUnkITlkYSjz8RhS0QfBsQcAsQXAARQAASMwAUMQAW1zAD2VID3FwD4kgD6yYD8wAD+AAD+wAE+wIE9xsE8iEE7Q8E6gAE6AEE5zgE6YAE7pUF4G0Hw0EGtTwFvk0F0VIG5EII/icJ/w0K/wAK/wAK/wAK/xIK9TIK4lcM0m4NxGcOukkOticNthUNwSEMz00Mz3wMvXkNrDUNoQAOkAAPfQAQdwASdwATdgAUbQAUXwAVagAWdQ8VdRoUdhsTdRgScRIRbQkQXAARRwARNgASKQATJgAUzEoD01kD1UsD1ikC2wQD5QAD8AAD+gAD/xYE/x8E+REE9AAE8QAE7w0E7k0E8I4E+ZcF7WYHzDAGuSMFvzcE30MG+DkI/yEJ/wkK/wAK/wAK/wAK/wAK+RQK6zQLz08Nv1UOu0IOuiQOvRMNxyEM0E0My4cMuLENpqcNlk4OgAAPbAAQXQARWgATWAAUTwAVRwAVVAAWXQAVUwUTVgMRWwEQYAAQXgAQUwAQRAAQNwAQKwARIAAS'),c=>c.charCodeAt(0));
const waterGrid={x:-176,y:-156,w:61,h:64,step:4};
const waterMaps=new Map();
let waterLayer='flow';
function waterIndex(x,y){
  const {w,h,step,x:x0,y:y0}=waterGrid;
  const i=Math.round((x-x0)/step),j=Math.round((y-y0)/step);
  return i>=0&&i<w&&j>=0&&j<h?3*(j*w+i):-1;
}
// Match the map's interpolated 4 ft terrain samples. Missing cells have
// no weight and must never be mistaken for well-drained soil.
function terrainReading(x,y){
  const none={valid:false,flow:0,dip:0};
  const i=waterIndex(x,y);
  if(i<0||waterBands[i+2]===255)return none;
  const {w,h,step,x:x0,y:y0}=waterGrid;
  const u=(x-x0)/step,v=(y-y0)/step;
  let flow=0,dip=0,sum=0;
  for(let r=Math.floor(v);r<=Math.floor(v)+1;r++){
    for(let c=Math.floor(u);c<=Math.floor(u)+1;c++){
      const n=3*(r*w+c);
      if(c<0||r<0||c>=w||r>=h||waterBands[n+2]===255)continue;
      const weight=(1-Math.abs(u-c))*(1-Math.abs(v-r));
      sum+=weight;flow+=weight*waterBands[n];dip+=weight*waterBands[n+1];
    }
  }
  return sum?{valid:true,flow:flow/(255*sum),dip:dip/(255*sum)}:none;
}
function drawWater(k,layer=waterLayer){
  const {w,h,step,x,y}=waterGrid,flow=layer==='flow';
  if(!waterMaps.has(layer)){
    const raster=document.createElement('canvas');
    raster.width=w;raster.height=h;
    const painter=raster.getContext('2d'),rgba=painter.createImageData(w,h);
    for(let i=0;i<w*h;i++){
      if(waterBands[3*i+2]===255)continue;
      const t=waterBands[3*i+(flow?0:1)]/255;
      rgba.data.set([119-105*t,224-139*t,214-65*t,36+194*t],4*i);
    }
    painter.putImageData(rgba,0,0);waterMaps.set(layer,raster);
  }
  ctx.save();path(ctx,gardenLot);ctx.clip();
  ctx.drawImage(waterMaps.get(layer),x-step/2,y-step/2,w*step,h*step);
  if(!inGuide()&&$('flowArrows').checked){
    const stride=Math.max(3,Math.ceil(32/(step*k)));
    for(let j=2;j<h;j+=stride)for(let i=2;i<w;i+=stride){
      const angle=waterBands[3*(j*w+i)+2];
      if(!angle||angle===255)continue;
      ctx.save();ctx.translate(x+i*step,y+j*step);
      ctx.rotate((angle-1)*Math.PI/16);ctx.scale(1/k,1/k);
      ctx.lineJoin=ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(6,0);ctx.moveTo(2,-3.5);ctx.lineTo(6,0);ctx.lineTo(2,3.5);
      ctx.strokeStyle='#fafffaca';ctx.lineWidth=3.4;ctx.stroke();
      ctx.strokeStyle='#11546d';ctx.lineWidth=1.6;ctx.stroke();ctx.restore();
    }
  }
  ctx.restore();
}
function waterReading(){
  const sample=terrainReading(...spot),flow=waterLayer==='flow';
  $('viewSummary').style.removeProperty('--sample');
  if(!sample.valid)return ['Sparse terrain data','Check the slope here after rain.'];
  const t=flow?sample.flow:sample.dip;
  $('viewSummary').style.setProperty('--sample',100*t+'%');
  return [flow?(t>.75?'More concentrated runoff':t>.42?'Moderate runoff concentration':'Less concentrated runoff'):
    (t>.5?'Local low spot':t>.17?'Slight dip':'Near or above surrounding grade'),
    'Heavy red clay · '+(flow?(t>.75?'Check for washout after storms.':'Check for runoff during heavy rain.'):(t>.5?'Check for ponding after storms.':'Check for cracking during dry spells.'))];
}
function updateDock(){
  const sunMode=mode==='study',water=mode==='water',flow=waterLayer==='flow';
  $('gardenUI').dataset.task=mode;
  $('gardenSettings').hidden=!['edit','study','water'].includes(mode);
  $('optionsTitle').textContent=water?'Water views':sunMode?'Sun views':'Plant views';
  $('gardenWater').setAttribute('aria-pressed',String(water));
  $('waterControls').hidden=!water;
  $('flowView').setAttribute('aria-pressed',String(flow));
  $('lowView').setAttribute('aria-pressed',String(!flow));
  $('waterHint').textContent=flow?'Darker blue shows where more uphill ground drains toward a spot. Tap the map to inspect.':
    'Darker blue marks dips to check after rain. This map cannot predict flooding.';
  const summary=$('viewSummary');
  summary.hidden=!water&&!(sunMode&&!gardenShadows);
  $('gardenTimeRow').hidden=!sunMode||!gardenShadows;
  if(water){
    summary.firstElementChild.textContent=flow?'Runoff':'Low spots';
    summary.lastElementChild.textContent=flow?'More flow':'Deeper dip';
    summary.querySelector('i').style.background='linear-gradient(90deg,#c3ede2,#469eb5,#0e5595)';
  }else if(sunMode){
    summary.firstElementChild.textContent=gardenPeriod==='day'?compactDate.format(new Date(date+'T12:00Z')):$('gardenPeriod').selectedOptions[0].text;
    const modeLabel={relative:'Open light',energy:'kWh/m²',hours:'Direct',dapple:'Dappled',weighted:'Score'}[metric()];
    summary.lastElementChild.textContent=$('gardenWindow').selectedOptions[0].text+(modeLabel?' · '+modeLabel:'');
    summary.querySelector('i').style.background=$('gardenSpectrum').style.background;
  }
}
function toggleOptions(open){
  const restore=!open&&$('gardenOptions').contains(document.activeElement);
  $('gardenOptions').hidden=!open;updatePlanUI();
  if(restore)$('gardenSettings').focus({preventScroll:true});
  $('gardenSettings').setAttribute('aria-expanded',String(open));
  if(open){
    pickingBed=false;updateBotanicalControls();
    toggleGardenMenu(false);
    $('gardenOptions').scrollTop=0;
    updateClearanceControls();updateDock();
    if(mode==='edit'&&plants.length<=650)warmRoots();
  }
}
function chooseWorkspace(task){
  if(mode===task){toggleOptions($('gardenOptions').hidden);return;}
  // Keep the same soil location available for comparing the three maps.
  const at=mode==='water'||mode==='study'?spot:spacingView()?rootPoint:null;
  batchMapDraw(()=>{
    setGardenTask(task);
    if(!at||!inside(...at,gardenLot)||buildings.some(b=>inside(...at,b.points)))return;
    if(task==='water'||task==='study')spot=at;
    else if(task==='edit'&&spacingView())rootPoint=at;
    else return;
    if(task==='study')renderSpot();
    else updateGardenCard();
    draw();
  });
}
$('gardenSettings').onclick=()=>toggleOptions($('gardenOptions').hidden);
$('optionsDone').onclick=()=>toggleOptions(false);
$('viewSummary').onclick=()=>toggleOptions(true);
$('viewCrowns').onchange=()=>$('treeCanopies').click();
$('setSpace').onclick=()=>$('spaceOptions').click();
$('gardenWater').onclick=()=>chooseWorkspace('water');
$('flowArrows').onchange=()=>draw();
for(const [id,key] of [['flowView','flow'],['lowView','low']]){
  $(id).onclick=()=>{waterLayer=key;updateDock();updateGardenCard();draw();};
}
for(const [id,target] of [['sizeFit','gardenFit'],['sizeDown','gardenZoomOut'],['sizeUp','gardenZoomIn']]){
  $(id).onclick=()=>$(target).click();
}
document.addEventListener('pointerdown',event=>{
  if(!$('gardenOptions').hidden&&!event.target.closest('#gardenOptions,#gardenBar,#gardenTimeRow'))toggleOptions(false);
});


let lastPlantView='plants';
function setGardenTask(task){
  batchMapDraw(()=>applyGardenTask(task));
}
function applyGardenTask(task){
  ecoActive=false;ecoPreview=null;$('ecoPreview').hidden=true;
  pickingBed=false;
  toggleOptions(false);
  if(mode==='edit')lastPlantView=rootView()?'roots':$('setbacks').checked?'space':'plants';
  if(task!=='edit'){
    $('rootMap').checked=false;$('setbacks').checked=false;omittedRoots.clear();
  }
  closeGardenPanel();toggleGardenMenu(false);
  stopPlayback();dismissGardenCard();
  clearTimeout(toastTimer);$('toast').textContent='';
  const sunlight=task==='study';
  $('gardenHome').setAttribute('aria-pressed',String(task==='edit'));
  $('gardenTaskTools').hidden=!['site','plan'].includes(task);
  $('gardenTaskTools').textContent=task==='site'?'Edit site':'Draft layouts';
  $('gardenPlants').hidden=false;
  $('gardenAdd').hidden=task==='site';
  $('gardenLight').setAttribute('aria-pressed',String(sunlight));
  $('gardenSunControls').hidden=!sunlight;
  $('gardenUI').classList.toggle('garden-study',sunlight);
  document.querySelector('[data-mode="'+task+'"]').click();
  if(task==='edit'&&lastPlantView!=='plants'&&!spacingView())chooseGardenView(lastPlantView);
  updateDock();
  if(sunlight)studyInGarden();
  else if(inGuide())void refreshHeat();
  else {
    cancelStudy();$('busy').textContent='';
  }
  updateGardenCard();draw();
}
function enterGarden(){
  // Wait for the app modules before revealing the map and measuring its viewport.
  if(pagesGarden)document.body.classList.replace('pages-locked','pages-opening');
  updateSheetViewport();syncMobileLayout();
  setGardenTask('edit');chooseGardenView('plants');
}
let schedulePosition=null;
function openSchedule(fromPlants=false){
  if(workingPlan){toast('Open Home for the inventory and schedule.');return;}
  schedulePosition=fromPlants?listPosition('myPlants'):null;
  batchMapDraw(()=>{setGardenTask('edit');setSchedule(true);});
  scheduleFromPlants=fromPlants;
  $('scheduleBackToPlants').textContent=fromPlants?'← My plants':'← Garden';
  $('scheduleBackToPlants').focus();
}
function leaveSchedule(){
  setSchedule(false);
  if(scheduleFromPlants)showGardenPanel('myPlants','Plants in your garden',schedulePosition);
  else $('gardenMore').focus({preventScroll:true});
  schedulePosition=null;
}
$('gardenTaskTools').onclick=()=>mode==='site'
  ?showGardenPanel('siteEditor','Edit site')
  :showGardenPanel('draftPanel','Draft layouts');
function canInspectPlantLight(plant){
  return plant&&inside(plant.x,plant.y,gardenLot)&&!buildings.some(b=>inside(plant.x,plant.y,b.points));
}
function inspectPlantLight(plant){
  if(!canInspectPlantLight(plant))return;
  gardenShadows=false;
  gardenPeriod='day';
  gardenWindow='both';
  setGardenTask('study');
  spot=[plant.x,plant.y];
  refreshHeat();renderSpot();draw();
}
$('gardenSunHere').onclick=()=>analyzePlantSun(plants.find(p=>p.id===selected));
for(const button of document.querySelectorAll('[data-garden-view]')){
  button.onclick=()=>{
    chooseGardenView(button.dataset.gardenView);
    toggleOptions(false);
  };
}
$('spaceOptions').onclick=()=>{
  toggleOptions(false);toggleGardenMenu(false);
  showGardenPanel('clearanceField','Planting Guide');
};
$('gardenHome').onclick=()=>ecoActive?ecologyMode(false):chooseWorkspace('edit');
$('gardenLight').onclick=()=>chooseWorkspace('study');
$('gardenPlants').onclick=()=>{
  $('mySearch').value='';showGardenPanel('myPlants','Plants in your garden');
};
$('gardenAdd').onclick=addMenu;
function openPlantLibrary(){
  if(mode!=='plan'&&(mode!=='edit'||selected||plantHighlight||pending||movingPlant||tool!=='select'||rootPoint||recentRemoval||pickingBed))setGardenTask('edit');
  resetFieldFilters();
  showGardenPanel('palette','Add a plant');
};
$('gardenNewPlant').onclick=openPlantLibrary;
$('myPlantSchedule').onclick=()=>openSchedule(true);
$('scheduleBackToPlants').onclick=leaveSchedule;
$('gardenShowDraft').onchange=e=>applyDraftSelection(activeDraftId,e.target.checked);
$('gardenLayers').onclick=()=>{
  toggleGardenMenu(false);
  showGardenPanel('layersPanel','Map layers');
};
$('gardenNearNeighbors').onchange=()=>{updateMapActions();draw();};
$('gardenMeasure').onclick=()=>{dismissGardenCard();setTool('measure');updateGardenCard();};
$('gardenSite').onclick=()=>{setGardenTask('site');$('gardenTaskTools').click();};

$('gardenTools').onclick=()=>showGardenPanel('gardenToolList','Garden tools');
const extraTools=[$('sunPanel'),...document.querySelectorAll('.dock-section.notes')];
extraTools.forEach((section,index)=>{
  section.id||='gardenExtra'+index;
  const button=document.createElement('button');
  button.textContent=index===0?'Sunlight settings':section.querySelector('summary').textContent.trim();
  button.onclick=()=>{
    if(index===0&&mode!=='study')setGardenTask('study');
    showGardenPanel(section.id,button.textContent);
  };
  $('gardenToolList').append(button);
});
$('gardenSchedule').onclick=()=>openSchedule();
$('gardenBackup').onclick=()=>$('export').click();
$('gardenRestore').onclick=()=>$('import').click();
$('gardenShared').onclick=()=>showGardenPanel('gardenSharedPanel','Shared garden');
$('gardenSyncExport').onclick=()=>$('export').click();
$('gardenServerExport').onclick=async()=>{
  try{
    const copy=await gardenSync?.download();
    if(!copy?.project){toast('There is no saved server copy yet.');return;}
    downloadGarden(copy.project,'garden-atlas-server-'+copy.revision+'.json');
  }catch{toast('Could not reach the server.');}
};
$('gardenCloudCopy').onclick=()=>{
  if(confirm('Replace your device’s changes with the server copy?'))void gardenSync?.resolve(false);
};
$('gardenDeviceCopy').onclick=()=>{
  if(confirm('Save this device’s copy as the current shared garden? The server keeps its previous version.'))void gardenSync?.resolve(true);
};
async function startGardenSync(){
  if(gardenSync||gardenSyncConnecting)return;
  gardenSyncConnecting=true;
  try{
    gardenSync=await (pagesGarden?.connect??connectGardenSync)({
      getProject:project,hasLocalProject:()=>hasLocalSave,validate:validProject,
      applyProject:data=>applyGardenProject(data,false),
      canApply:()=>!workingPlan&&!pieceDraft&&!gardenDialog.open&&!$('scheduleEditor').open&&!scheduleImportDialog.open&&!pending&&!movingPlant&&!move&&!gesture&&!touchMeasure&&!areaDrag&&!trialDrag&&!siteEditing&&!siteDrawing&&
        !$('draftForm').matches(':focus-within')&&!$('details').matches(':focus-within'),
      onStatus:({label,conflict})=>{
        if(!pagesGarden?.connect)enableSharedStudies();
        $('saved').textContent=label;
        $('gardenSyncStatus').textContent=label;
        if(conflict&&$('gardenSyncConflict').hidden)toast('Shared edits need review. Open More → Shared garden.');
        $('gardenSyncConflict').hidden=!conflict;
        $('gardenShared').hidden=false;
        $('gardenShared').textContent=conflict?'Shared garden · Review edits':'Shared garden';
        $('gardenMore').classList.toggle('garden-sync-review',conflict);
      }
    });
  }finally{gardenSyncConnecting=false;}
}
$('gardenZoomIn').onclick=()=>$('zoomIn').click();
$('gardenZoomOut').onclick=()=>$('zoomOut').click();
function fitAngle(portrait){
  const [[x,y],[x2,y2]]=gardenLot;
  return Math.round((portrait?90:0)-Math.atan2(y-y2,x-x2)*180/Math.PI);
}
$('gardenFit').onclick=()=>{
  showContext=false;$('fitContext').setAttribute('aria-pressed','false');
  changeRotation(fitAngle(frame.height>frame.width),true);
  closeGardenPanel();
};
$('sizeNorth').onclick=()=>{changeRotation(0);closeGardenPanel();};
function updateRotationControls(){
  $('gardenAngle').value=rotation;
  $('gardenAngleLabel').textContent=rotation===0?'North up':Math.abs(rotation)+'° '+(rotation>0?'clockwise':'counterclockwise');
  $('gardenAngle').setAttribute('aria-valuetext',$('gardenAngleLabel').textContent);
  $('gardenNorthArrow').setAttribute('transform','rotate('+rotation+' 12 12)');
  $('gardenNorth').title=rotation===0?'True north up':'Return to true north';
}
function changeRotation(angle,fit=false){
  autoFit=fit;
  rotation=((angle+180)%360+360)%360-180;
  zoom=1;panX=panY=0;
  try{localStorage.setItem(rotationStorage,fit?'fit':rotation);}catch{}
  updateRotationControls();draw();
}
$('gardenNorth').onclick=()=>changeRotation(0);
$('viewPan').onclick=()=>{toggleOptions(false);$('gardenRotate').click();};
$('mapPan').onclick=e=>{
  const button=e.target.closest('button[data-pan]');
  if(!button)return;
  const [x,y]=button.dataset.pan.split(',').map(Number);
  panX-=x*Math.round(frame.width*.18);
  panY-=y*Math.round(frame.height*.18);
  previewMotion();drawGesture();
};
$('gardenRotate').onclick=()=>{
  updateRotationControls();
  showGardenPanel('gardenRotationPanel','Map controls');
};
$('gardenAngle').oninput=e=>changeRotation(Number(e.target.value));
$('gardenLeft').onclick=()=>changeRotation(rotation-90);
$('gardenRight').onclick=()=>changeRotation(rotation+90);
$('gardenRotationDone').onclick=closeGardenPanel;
updateRotationControls();
$('gardenHide').onclick=()=>{
  pickingBed=false;updateBotanicalControls();
  $('gardenUI').classList.add('garden-hidden');$('gardenReveal').hidden=false;
  $('gardenReveal').focus({preventScroll:true});
};
$('gardenReveal').onclick=()=>{
  $('gardenUI').classList.remove('garden-hidden');$('gardenReveal').hidden=true;
  $('gardenMore').focus({preventScroll:true});
};
document.addEventListener('keydown',e=>{
  if(gardenDialog.open||$('scheduleEditor').open||scheduleImportDialog.open||e.key!=='Escape')return;
  gardenBackAction()?.();
});
// Keep a browser history entry while there is an in-app action to back out of.
function gardenBackAction(){
  if(pickingBed)return ()=>{pickingBed=false;updateBotanicalControls();};
  const photoViewer=document.querySelector('.photo-viewer[open]');
  if(photoViewer)return ()=>photoViewer.close();
  if(scheduleImportDialog.open)return ()=>scheduleImportDialog.close();
  if($('scheduleEditor').open)return ()=>$('scheduleEditor').close();
  if(!$('schedulePanel').hidden)return leaveSchedule;
  if(gardenDialog.open){
    const panelId=gardenPanel.section.id;
    if(panelId==='maplePanel')return ()=>$('mapleBack').click();
    if(panelId==='gardenCarePanel'&&$('gardenCareBack'))return ()=>$('gardenCareBack').click();
    if(panelId==='draftPanel'&&!$('draftForm').hidden)return closeDraftForm;
    if(extraTools.includes(gardenPanel.section))return ()=>$('gardenTools').click();
    if(panelId==='gardenVarietyPanel')return ()=>$('gardenVarietyBack').click();
    return closeGardenPanel;
  }
  if(!$('gardenOptions').hidden)return ()=>toggleOptions(false);
  if(!gardenMenu.hidden)return ()=>toggleGardenMenu(false);
  if(!$('gardenReveal').hidden)return ()=>$('gardenReveal').click();
  if(siteDrawing||siteEditing)return stopSiteDrawing;
  if(pending||movingPlant||tool==='measure'||selected||spot||rootPoint||plantHighlight||recentRemoval)return dismissGardenCard;
  if(mode!=='edit')return ()=>setGardenTask('edit');
  if(spacingView())return ()=>chooseGardenView('plants');
  return null;
}
let removingGardenEntry=false;
function syncGardenHistory(){
  if(removingGardenEntry)return;
  if(gardenBackAction()){
    if(!history.state?.gardenStep)history.pushState({gardenStep:true},'');
  }else if(history.state?.gardenStep){
    removingGardenEntry=true;
    history.back();
  }
}
window.addEventListener('popstate',()=>{
  if(!removingGardenEntry&&!history.state?.gardenStep)gardenBackAction()?.();
  removingGardenEntry=false;
  syncGardenHistory();
});
// Home and independent plan workspaces. Never serialize the visible plan as Home.
function validLayouts(list,limit){
  if(list===undefined)return true;
  const seen=new Set();
  const valid=yard=>yard&&validPlants(yard.plants,limit)&&yard.siteChanges&&validSiteChanges(yard.siteChanges)
    &&validHeights(yard.structureHeights);
  return Array.isArray(list)&&list.every(d=>{
    if(!d||typeof d.id!=='string'||!d.id||seen.has(d.id)||typeof d.name!=='string'||!d.name.trim()||d.name.length>70)return false;
    seen.add(d.id);
    const h=d.history;
    if(h!==undefined&&(!h||!Array.isArray(h.steps)||!Number.isInteger(h.at)||h.at<0||h.at>h.steps.length||
      !h.steps.every(step=>step&&typeof step.label==='string'&&Number.isFinite(step.time)&&
        Array.isArray(step.rows)&&step.rows.every(validChangeRecord))))return false;
    return valid(d.base)&&valid(d.work);
  });
}
function currentYard(){return {plants,siteChanges,structureHeights};}
function yardName(){return workingPlan?.name||'Home';}
function rememberWorkspace(){
  if(workingPlan)workingPlan.work=currentYard();
}
function sameRecord(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function yardRecords(yard){
  const rows=new Map(yard.plants.map(p=>['p:'+p.id,p]));
  for(const [id,value] of Object.entries(yard.siteChanges))rows.set('s:'+id,value);
  for(const [id,value] of Object.entries(yard.structureHeights))rows.set('h:'+id,value);
  return rows;
}
function planDiff(d){
  const before=yardRecords(d.base),now=yardRecords(d.work),rows=[];
  for(const key of new Set([...before.keys(),...now.keys()])){
    const old=before.get(key),next=now.get(key);
    if(sameRecord(old,next))continue;
    const plant=key.startsWith('p:'),id=key.slice(2);
    const kind=!plant?'site':!old?'add':!next?'remove':old.x!==next.x||old.y!==next.y?'move':'change';
    rows.push({key,id,old,next,kind,plant,name:displayFurniture(next)?.name||displayFurniture(old)?.name||siteItems.find(f=>f.id===id)?.name||id});
  }
  return rows;
}
function replaceRecord(yard,row,value){
  const {id,key,plant}=row;
  if(plant){
    const index=yard.plants.findIndex(p=>p.id===id);
    if(index>=0)yard.plants.splice(index,1,...(value?[structuredClone(value)]:[]));
    else if(value)yard.plants.push(structuredClone(value));
  }else{
    const dict=key.startsWith('s:')?yard.siteChanges:yard.structureHeights;
    if(value===undefined)delete dict[id];
    else Object.defineProperty(dict,id,{value:structuredClone(value),enumerable:true,writable:true,configurable:true});
  }
}
// History stores only changed records in each plan. Never replay Home or another plan.
let replayingPlan=false;
function planTimeline(d){
  const h=d?.history;
  return h&&Array.isArray(h.steps)&&Number.isInteger(h.at)&&h.at>=0&&h.at<=h.steps.length?h:{steps:[],at:0};
}
function recordPlanEdit(before,d){
  if(!sameRecord(before.base,d.base)){delete d.history;return;}
  const rows=planDiff({base:before.work,work:d.work});
  if(!rows.length)return;
  const h=planTimeline(d);
  h.steps.length=h.at;
  const r=rows[0];
  const verb=r.plant?changeNames[r.kind]:!r.next?'Removed':!r.old?'Added':'Edited';
  const label=verb+' '+r.name+(rows.length>1?' + '+(rows.length-1)+' more':'');
  h.steps.push({label,rows,time:Date.now()});
  if(h.steps.length>30){h.steps.shift();h.trimmed=true;}
  h.at=h.steps.length;d.history=h;
}
// Only completed changes to Home belong here. A plan's working copy
// and its timeline have their own lifecycle. Never store a whole yard per row.

function validJournal(rows){
  if(rows===undefined)return true;
  return Array.isArray(rows)&&rows.length<=200&&rows.every(r=>validChangeRecord(r)&&Number.isFinite(r.time));
}
function validChangeRecord(r){
    if(!r||typeof r.id!=='string'||typeof r.name!=='string'||
        (r.kind==='move'&&(!r.plant||!r.old||!r.next))||
        typeof r.key!=='string'||!['p:','s:','h:'].includes(r.key.slice(0,2))||
        r.key.slice(2)!==r.id||r.plant!==r.key.startsWith('p:')||
        !['add','change','move','remove','site'].includes(r.kind)||!(r.old!==undefined||r.next!==undefined))return false;
    return [r.old,r.next].every(v=>v===undefined||(r.plant?validPlants([v],1)&&v.id===r.id:
      r.key.startsWith('s:')?validSiteChanges({[r.id]:v}):Number.isFinite(v)&&v>=0&&v<=250));
}
function logHomeEdits(before,now){
  if(undoingHome)return;
  const rows=planDiff({base:before,work:now});
  if(!rows.length)return;
  const priorEvents=new Set((before.ecology?.events||[]).map(e=>e.id));
  const linked=new Map(ecoData.events.filter(e=>!priorEvents.has(e.id)&&['removed','planted'].includes(e.type)).map(e=>[e.plantId,e.id]));
  const log=ecoData.journal||[],time=Date.now();
  let base;
  for(const r of rows){
    // A shared library edit is applied to linked records in every workspace.
    // Reversing it on one plant would leave the link inconsistent.
    if(r.plant&&r.next?.profileId&&r.next.profileId===r.old?.profileId&&
        !sameRecord(ecoProfile(r.next),before.ecology?.profiles.find(p=>p.id===r.next.profileId)))continue;
    if(!r.plant){
      base??=siteLayers({});
      const feature=base.find(f=>f.id===r.id||f.name===r.id);
      r.name=displayFurniture(r.next)?.name||displayFurniture(r.old)?.name||feature?.name||r.name;
      if(!r.key.startsWith('h:')){
        const had=r.old===undefined?!!feature:!!r.old,has=r.next===undefined?!!feature:!!r.next;
        r.kind=!has?'remove':!had?'add':'change';
      }
    }
    const entry=structuredClone({...r,time,eventId:r.plant?linked.get(r.id):undefined,plan:workingPlan?.name});
    if(validJournal([entry]))log.push(entry);
  }
  // Limit both count and serialized size, including detailed site polygons.
  let size=0,start=log.length;
  while(start>0&&start>log.length-200){
    size+=JSON.stringify(log[start-1]).length;
    if(size>240000)break;
    start--;
  }
  ecoData.journal=log.slice(start);
  if(start)ecoData.trimmed=true;
}
function historyPoint(r,before=false){
  if(r.legacy)return r;
  const value=before?r.old:r.next;
  if(r.plant)return value||r.old;
  const feature=(r.key.startsWith('s:')&&(value||r.old))||siteLayers({}).find(f=>f.id===r.id||f.name===r.id);
  if(feature?.box)return feature.box;
  const path=feature?.paths?.[0];
  if(!path)return null;
  const [x,y]=path.reduce(([x,y],[a,b])=>[x+a/path.length,y+b/path.length],[0,0]);
  return {x,y};
}
function historyLabel(r){
  const name=r.name==='Growplay Large'&&((r.next||r.old)?.piece==='gym')?'Jungle gym':r.name;
  return changeNames[r.kind]+' '+name;
}
function historyDetail(r){
  if(r.kind==='move')return spacingFeet(Math.hypot(r.old.x-r.next.x,r.old.y-r.next.y))+' from previous spot';
  if(r.kind==='change'&&r.old?.name&&r.old.name!==r.name)return 'Previously '+r.old.name;
  if(r.kind==='change'&&r.plant&&r.old&&r.next){
    const edits=[['height','Height'],['width','Width'],['note','Notes'],['kind','Type'],['botanical','Identity']].filter(([k])=>r.old[k]!==r.next[k]).map(([,label])=>label);
    if(edits.length)return edits.join(' · ');
  }
  return r.kind==='remove'?'Former location':'Recorded location';
}
function homeHistory(){
  const log=ecoData.journal||[],links=new Set(log.map(r=>r.eventId));
  const records=log.slice().reverse();
  for(const e of ecoData.events)if(['removed','planted'].includes(e.type)&&!links.has(e.id)){
    records.push({...e,legacy:true,time:Date.parse(e.date+'T12:00:00')||0,kind:e.type==='removed'?'remove':'add'});
  }
  records.sort((a,b)=>b.time-a.time);
  const nodes=[planText('Home only · Choose a change to see its location or undo it.')];
  if(!records.length)nodes.push(planText('New plantings, removals, moves and site edits will appear here. Draft plans stay separate.'));
  let last='';
  for(const r of records){
    const date=new Date(r.time),day=date.toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric',year:'numeric'});
    if(day!==last){nodes.push(ecoNode('h3',day,'historyDay'));last=day;}
    const when=r.legacy?'Location only':date.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'});
    const line=planLine(historyLabel(r),[when,r.plan,historyDetail(r),r.undone?'Undone':''].filter(Boolean).join(' · '),()=>locateChange(r));
    line.classList.add('historyRow');nodes.push(line);
  }
  if(ecoData.trimmed)nodes.push(planText('Showing recent changes and older restoration locations.'));
  planningSheet('Garden history',...nodes);
}
function historyBlock(r){
  if(r.legacy)return 'Location only · Original details unavailable.';
  if(!ecoData.journal?.includes(r))return 'History changed. Open the latest entry.';
  if(r.undone)return 'Already undone';
  const current=yardRecords(homeYard||currentYard()).get(r.key);
  if(!sameRecord(current,r.next)||ecoData.journal.slice(ecoData.journal.indexOf(r)+1).some(a=>!a.undone&&a.key===r.key))
    return 'Undo newer changes to this item first.';
  if(r.eventId&&ecoData.events.some(e=>e.siteId===r.eventId||e.replaces===r.id&&r.kind==='remove'))
    return 'Later restoration records depend on this change.';
  if(r.kind==='remove'&&r.plant&&(homeYard||currentYard()).plants.length>=plantLimit)return 'Plant limit reached.';
  return '';
}
function locateChange(r){
  const point=historyPoint(r);
  if(!point){reviewHomeUndo(r);return;}
  enterLayout(null);
  historyPin={r,point};
  const [x,y]=screenPoint(point.x,point.y),old=zoom;
  const distance=r.kind==='move'?Math.hypot(r.old.x-r.next.x,r.old.y-r.next.y):0;
  zoom=clamp(Math.min(frame.width,frame.height*.56)/Math.max(28,distance*2.6)/frame.k*old,1,64);
  panX=(panX+frame.centerX-x)*zoom/old;
  panY=(panY+frame.centerY-y)*zoom/old-frame.height*.075;
  updateGardenCard();draw();
}
function paintHistory(){
  if(!historyPin)return;
  const {r,point}=historyPin,k=frame.k;
  ctx.save();
  const pin=(p,dashed)=>{
    ctx.setLineDash(dashed?[5/k,4/k]:[]);
    circle(p.x,p.y,15/k);ctx.lineWidth=6/k;ctx.strokeStyle='#fffef8';ctx.stroke();
    ctx.lineWidth=3/k;ctx.strokeStyle=dashed?'#993a21':'#124e3d';ctx.stroke();
    ctx.setLineDash([]);circle(p.x,p.y,3.5/k);ctx.fillStyle=ctx.strokeStyle;ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=1/k;ctx.stroke();
  };
  if(r.kind==='move'){
    ctx.beginPath();ctx.moveTo(r.old.x,r.old.y);ctx.lineTo(point.x,point.y);
    ctx.strokeStyle='#773a22';ctx.lineWidth=2/k;ctx.setLineDash([5/k,4/k]);ctx.stroke();pin(r.old,true);
  }
  pin(point,r.kind==='remove');ctx.restore();
}
function historyCard(r){
  const block=historyBlock(r);
  $('gardenCard').classList.add('historyCard');
  showGardenCard(historyLabel(r),block||historyDetail(r)+(r.kind==='move'?' · Dashed ring marks the old spot':''),'History',homeHistory);
  const undo=$('undoHomeItem');
  undo.hidden=!!block;undo.onclick=()=>reviewHomeUndo(r);
}
function reviewHomeUndo(r){
  const block=historyBlock(r);
  const description=r.kind==='add'?'Remove '+r.name+' from Home?':r.kind==='remove'?'Restore '+r.name+' to its former location in Home?':
    r.kind==='move'?'Move '+r.name+' back '+spacingFeet(Math.hypot(r.old.x-r.next.x,r.old.y-r.next.y))+' in Home?':
    'Restore the previous details of '+(r.old?.name||r.name)+' in Home?';
  planningSheet('Undo this change?',planText(block||description,'planDest'),
    ...(!block?[planText('Only this item will change. Saved plans stay as they are.'),planButton('Undo in Home',()=>undoHomeItem(r),'primary')]:[]),
    planButton('Cancel',closeGardenPanel),planButton('Garden history',homeHistory));
}
function undoHomeItem(r){
  if(historyBlock(r)){reviewHomeUndo(r);return;}
  const next=structuredClone(homeYard||currentYard());
  replaceRecord(next,r,r.old);
  if(!validProject({...project(),...next})||!validLayouts([{id:'check',name:'Home',work:next,base:next}],plantLimit)){
    toast('Cannot undo safely. Check garden limits.');return;
  }
  if(r.eventId)ecoData.events=ecoData.events.filter(e=>e.id!==r.eventId);
  r.undone=true;
  if(workingPlan)homeYard=next;
  else{plants=next.plants;restoreSite(next);}
  historyPin=null;speciesStyles.clear();undoingHome=true;
  try{save();}finally{undoingHome=false;}
  enterLayout(null);
  if(r.plant&&r.old)choose(r.id);
  toast('Undone in Home · '+r.name);
}

function captureEdit(){
  if(previousSave&&!replayingPlan){
    const prior=JSON.parse(previousSave);
    logHomeEdits(prior,project());
    if(workingPlan){
      const before=prior.layouts.find(d=>d.id===workingPlan.id);
      if(before)recordPlanEdit(before,workingPlan);
    }
    if(JSON.stringify(project())!==previousSave){
      gardenUndo.push({data:previousSave,plan:workingPlan?.id});
      if(gardenUndo.length>10)gardenUndo.shift();
    }
  }
  previousSave=JSON.stringify(project());
}
function restorePoint(index){
  const d=workingPlan,h=planTimeline(d);
  if(!d||index<0||index>h.steps.length||index===h.at)return;
  const next=structuredClone(d.work),dir=index<h.at?-1:1;
  try{
    for(let pos=h.at;pos!==index;pos+=dir){
      const step=h.steps[dir<0?pos-1:pos],records=yardRecords(next);
      for(const r of step.rows){
        if(!/^[psh]:/.test(r.key)||r.key.slice(2)!==r.id||r.plant!==r.key.startsWith('p:')||
          !sameRecord(records.get(r.key),dir<0?r.next:r.old))throw Error();
        replaceRecord(next,r,dir<0?r.old:r.next);
      }
    }
    if(!validLayouts([{...d,work:next}],plantLimit))throw Error();
  }catch{toast('History does not match this plan. Nothing changed.');return;}
  const label=h.steps[dir<0?index:h.at].label;
  const multiple=Math.abs(index-h.at)>1;
  h.at=index;
  closeGardenPanel();dismissGardenCard();
  plants=next.plants;restoreSite(next);d.work=next;
  replayingPlan=true;
  try{save();enterLayout(d);}finally{replayingPlan=false;}
  gardenUndo=[];
  toast(multiple?'Plan restored':(dir<0?'Undid · ':'Redid · ')+label);
}
function showHistory(){
  const d=workingPlan,h=planTimeline(d);
  const controls=document.createElement('div');controls.className='historyActions';
  const undo=planButton('↶ Undo',()=>restorePoint(h.at-1)),redo=planButton('↷ Redo',()=>restorePoint(h.at+1));
  undo.disabled=h.at===0;redo.disabled=h.at===h.steps.length;
  controls.append(undo,redo);
  const nodes=[controls,planText('Last 30 edits since starting or updating Home. Editing after undo replaces later steps. Home stays unchanged.')];
  for(let i=h.steps.length;i>=0;i--){
    const step=h.steps[i-1],label=step?step.label:h.trimmed?'Earliest saved state':'Starting state';
    const when=step?new Date(step.time).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'';
    const b=planLine(label,i===h.at?'Current · '+when:when||'View this point',()=>{
      const changes=h.steps.slice(Math.min(i,h.at),Math.max(i,h.at));
      planningSheet('Restore plan?',planText(d.name+' · '+label,'planDest'),
        planText((i<h.at?'Undo ':'Redo ')+changes.length+' steps. Home stays unchanged.'),
        ...changes.map(s=>planText(s.label)),
        planButton('Restore plan',()=>restorePoint(i),'primary'),planButton('Cancel',showHistory));
    });
    if(i===h.at){b.disabled=true;b.setAttribute('aria-current','step');}
    nodes.push(b);
  }
  planningSheet('History · '+d.name,...nodes);
}
function undoGardenEdit(){
  const last=gardenUndo.pop();
  if(!last)return;
  const data=JSON.parse(last.data);
  if(!validProject(data)){toast('Cannot restore this version');return;}
  const stack=gardenUndo.slice();
  closeGardenPanel();dismissGardenCard();
  applyGardenProject(data,true);
  gardenUndo=stack;
  enterLayout(layouts.find(p=>p.id===last.plan)||null);
  toast('Last change undone');
}
function enterLayout(d){
  closeGardenPanel();rememberWorkspace();
  const home=homeYard||currentYard();
  if(d!==workingPlan)planLayers.clear();
  workingPlan=d;homeYard=d?home:null;
  const yard=d?d.work:home;
  plants=yard.plants;restoreSite(yard);
  removedPlants.length=0;
  guideStudy=null;mapBackings.clear();
  plantResultsCache=null;libraryResultsKey=null;spacingListKind=null;scheduleSnapshot=null;
  lastPlantView='plants';shadowLabels=null;
  batchMapDraw(()=>{
    setGardenTask('edit');chooseGardenView('plants');
    renderStructures();traceOptions();updatePlantPanels();refreshPlanRows();draw();
  });
}
function planButton(label,fn,cls=''){
  const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;b.onclick=fn;return b;
}
function planText(s,cls='planText'){
  const p=document.createElement('p');p.className=cls;p.textContent=s;return p;
}
function planningSheet(title,...nodes){
  $('planningSheet').replaceChildren(...nodes);showGardenPanel('planningSheet',title);
}
function planLine(label,hint,fn){
  const b=planButton('',fn,'planLine');
  const t=document.createElement('strong');t.textContent=label;
  const sub=document.createElement('small');sub.textContent=hint;b.append(t,sub);return b;
}
function planList(){
  const nodes=[planLine('Home',workingPlan?'Return to the current garden':'Current garden · open',()=>enterLayout(null))];
  for(const d of layouts){
    const n=planDiff(d).length;
    const row=document.createElement('div');row.className='planRow';
    row.append(planLine(d.name,(d===workingPlan?'Open · ':'')+n+(n===1?' change':' changes'),()=>enterLayout(d)),
      planButton('Copy',()=>nameLayout(d)),planButton('•••',()=>layoutOptions(d)));
    row.lastChild.setAttribute('aria-label','Manage '+d.name);nodes.push(row);
  }
  nodes.push(planButton('+ New plan',()=>nameLayout(),'primary'),planText('Start from Home or copy a plan. Changes stay in the plan until you apply them.'));
  if(drafts.length){
    nodes.push(planText('Earlier drafts · open as a new plan'));
    for(const d of drafts)nodes.push(planLine(d.name,d.plants.length+' proposed plants',()=>nameLayout(null,false,d)));
  }
  if(workingPlan)nodes.push(planButton('Plan history',showHistory),planButton('My plants in this plan',()=>$('gardenPlants').click()));
  if(gardenUndo.length&&(!workingPlan||!planTimeline(workingPlan).steps.length))nodes.push(planButton('Undo last garden change',undoGardenEdit));
  planningSheet('Home and plans',...nodes);
}
function layoutOptions(d){
  planningSheet(d.name,planButton('Rename',()=>nameLayout(d,true)),planButton('Copy plan',()=>nameLayout(d)),
    planButton('Delete plan',()=>{
      if(!confirm('Delete “'+d.name+'”? Home will stay unchanged.'))return;
      if(d===workingPlan)enterLayout(null);
      layouts=layouts.filter(t=>t!==d);save();planList();
    },'danger'),planButton('Back',planList));
}
function nameLayout(source,rename=false,legacy=null){
  const field=document.createElement('input');field.maxLength=70;field.placeholder='e.g. Back garden';field.setAttribute('aria-label','Plan name');
  field.value=source?rename?source.name:source.name.slice(0,63)+' copy':legacy?.name||'';
  const note=planText(rename?'Choose a new name.':'Starts with '+(source?.name||'Home')+' including paths, beds and plants.');
  const submit=planButton(rename?'Save name':'Open plan',()=>{
    const name=field.value.trim();
    if(!name||name.toLowerCase()==='home'||layouts.some(d=>!(rename&&d===source)&&d.name.toLowerCase()===name.toLowerCase())){
      note.textContent='Choose a unique plan name.';return;
    }
    if(rename){source.name=name;save();planList();return;}
    const base=structuredClone(source?.base||homeYard||currentYard());
    const work=structuredClone(source?.work||base);
    if(legacy)work.plants.push(...legacy.plants.map(p=>({...structuredClone(p),id:newId(),status:'existing'})));
    const d={id:newId(),name,base,work};
    if(!validLayouts([d],plantLimit)){note.textContent='Check plant count and site details.';return;}
    layouts.push(d);save();enterLayout(d);
  },'primary');
  field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submit.click()}};
  planningSheet(rename?'Rename plan':source?'Copy plan':'New plan',field,note,submit,planButton('Cancel',planList));field.focus();field.select();
}
const changeNames={add:'Added',remove:'Removed',move:'Moved',change:'Updated',site:'Site work'};
const markNames={add:'Mark planted',remove:'Mark removed',move:'Mark moved',change:'Apply change',site:'Mark done'};
function refreshPlanRows(){
  rememberWorkspace();
  layoutRows=workingPlan?planDiff(workingPlan):[];
  updatePlanUI();
}
function updatePlanUI(){
  if(!gardenView)return;
  ecoToolbar();
  const inPlan=!!workingPlan;
  $('yardPicker').textContent=(inPlan?'Plan · ':'')+yardName()+' ▾';
  $('yardPicker').title=yardName()+' · Home and plans';
  $('gardenUI').classList.toggle('inPlan',inPlan);
  const mapEdit=inPlan&&!ecoActive&&mode==='edit'&&!spacingView()&&!pending&&!movingPlant&&tool==='select';
  $('planTools').hidden=!mapEdit||!!selected||!!plantHighlight||recentRemoval||!$('gardenOptions').hidden;
  $('planCount').textContent='Changes · '+layoutRows.length;
  const h=planTimeline(workingPlan);
  $('planUndo').disabled=!h.at;
  $('planRedo').disabled=h.at===h.steps.length;
  for(const b of $('planTools').querySelectorAll('[data-compare]'))b.setAttribute('aria-pressed',String(planLayers.has(b.dataset.compare)));
  $('planExitSite').hidden=!(mode==='site'&&!siteDrawing&&!siteEditing);
  $('myPlantSchedule').hidden=inPlan;
}
function viewPlanRow(row){
  closeGardenPanel();setGardenTask('edit');chooseGardenView('plants');
  if(!row.plant){reviewPlan([row]);return;}
  const p=row.next||row.old;
  if(!row.next)planLayers.add('remove');
  const [x,y]=screenPoint(p.x,p.y);panX+=frame.width/2-x;panY+=frame.height*.39-y;
  if(row.next)choose(row.id);
  else{updatePlanUI();draw();reviewPlan([row]);}
}
function reviewPlan(rows){
  const single=rows.length===1,home=yardRecords(homeYard);
  const conflicts=rows.filter(r=>!sameRecord(home.get(r.key),r.old)&&!sameRecord(home.get(r.key),r.next));
  const nodes=[planText(workingPlan.name+' → Home','planDest')];
  for(const [k,v] of Object.entries(changeNames)){
    const matches=rows.filter(r=>r.kind===k);
    if(matches.length)nodes.push(planText(v+' · '+(single?matches[0].name:matches.length)));
  }
  if(single&&rows[0].kind==='remove')nodes.push(planButton('Keep in plan',()=>{
    replaceRecord(workingPlan.work,rows[0],rows[0].old);closeGardenPanel();save();enterLayout(workingPlan);
  }));
  if(conflicts.length){
    nodes.push(planText('Home changed since this plan was made. Resolve each conflict before applying.'));
    for(const r of conflicts){
      const resolve=keepHome=>{
        if(!confirm(keepHome?'Replace this proposed change with the current Home version?':'Keep the plan version for later application to Home?'))return;
        replaceRecord(workingPlan.base,r,home.get(r.key));
        if(keepHome)replaceRecord(workingPlan.work,r,home.get(r.key));
        save();enterLayout(workingPlan);showPlanChanges();
      };
      nodes.push(planText(r.name,'planDest'),planButton('Keep Home',()=>resolve(true)),planButton('Keep plan',()=>resolve(false)));
    }
  }else{
    nodes.push(planText('Confirm completed work only. Other plans stay separate. You can undo this update.'));
    nodes.push(planButton('Update Home',()=>{
      const next=structuredClone(homeYard);
      for(const r of rows)replaceRecord(next,r,r.next);
      if(!validLayouts([{...workingPlan,work:next}],plantLimit)){alert('Cannot apply. Check the 3,000 plant limit and site geometry.');return;}
      for(const r of rows)if(r.plant){
        const prior=home.get(r.key);
        if(prior&&!r.next&&!prior.neighbor)eventEco(prior,'removed');
        if(!prior&&r.next?.replacementFor)eventEco(r.next,'planted');
      }
      homeYard=next;
      for(const r of rows)replaceRecord(workingPlan.base,r,r.next);
      const done=rows.length===layoutRows.length;
      save();enterLayout(done?null:workingPlan);toast('Home updated · Undo in Home and plans');
    },'primary'));
  }
  planningSheet(single?markNames[rows[0].kind]+'?':'Apply entire plan?',...nodes,planButton('Back to changes',showPlanChanges));
}
function showPlanChanges(){
  const rows=layoutRows;
  const nodes=[planText(workingPlan.name+' · '+rows.length+' pending','planDest')];
  if(rows.length)nodes.push(planButton('Apply entire plan to Home',()=>reviewPlan(rows),'primary'));
  for(const k of ['remove','move','add','change','site']){
    for(const r of rows.filter(row=>row.kind===k)){
      const wrapper=document.createElement('div');wrapper.className='planRow';
      wrapper.append(planLine(r.name,changeNames[k]+(k==='move'?' · '+spacingFeet(Math.hypot(r.old.x-r.next.x,r.old.y-r.next.y)):''),()=>viewPlanRow(r)),
        planButton(markNames[k],()=>reviewPlan([r])));
      nodes.push(wrapper);
    }
  }
  planningSheet('Changes',...nodes,planButton('Back to plan',closeGardenPanel));
}
function paintPlan(){
  if(!workingPlan||mode!=='edit'||spacingView()||!planLayers.size||pending||movingPlant)return;
  ctx.save();
  const k=frame.k;
  for(const layer of planLayers)for(const r of layoutRows){
    if(!r.plant||!(r.kind===layer||r.kind==='move'))continue;
    const removal=layer==='remove',p=removal?r.old:r.next;
    const color=r.kind==='move'?'#764914':removal?'#9c402c':'#16583d';
    const radius=Math.max(10,p.width*k/2+3)/k;
    if(r.kind==='move'&&(!removal||!planLayers.has('add'))){
      ctx.beginPath();ctx.moveTo(r.old.x,r.old.y);ctx.lineTo(r.next.x,r.next.y);ctx.strokeStyle=color;ctx.lineWidth=2/k;ctx.setLineDash([4/k,4/k]);ctx.stroke();
    }
    ctx.setLineDash(removal?[7/k,5/k]:[]);
    circle(p.x,p.y,radius);ctx.lineWidth=5/k;ctx.strokeStyle='#fffef7';ctx.stroke();
    ctx.lineWidth=2.5/k;ctx.strokeStyle=color;ctx.stroke();ctx.setLineDash([]);
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(-frame.angle);
    const offset=radius*.71;circle(offset,-offset,8/k);ctx.fillStyle=color;ctx.fill();
    ctx.fillStyle='white';ctx.font='bold '+14/k+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(removal?'−':r.kind==='move'?'↗':'+',offset,-offset);ctx.restore();
  }
  ctx.restore();
}

function trialPlant(){return pending||movingForSpacing();}
function startTrial(point=null){
  trialReading=null;
  trialPoint=point;trialDrag=null;trialScore=null;
  if(!gardenView)return;
  pickingBed=false;
  if(mode!=='edit'){return;}
  if(spacingView())chooseGardenView('plants');
  void refreshHeat();
}
function stopTrial(){
  trialReading=null;
  trialPoint=null;trialDrag=null;trialScore=null;
  if(pendingGuide&&!inGuide()){cancelStudy();$('busy').textContent='';}
}
function showTrial(){
  const p=trialPlant();if(!p)return;
  const name=p.varietyName||p.name;
  const title=yardName()+' · '+name+(ecoFlag(p)?' · '+ecoLabel(p)+' in Georgia':'');
  const button=$('placeConfirm');
  $('trialActions').hidden=false;
  button.textContent=movingPlant?'Move plant':workingPlan?'Add to plan':'Plant in Home';
  button.disabled=!trialPoint;
  $('trialName').textContent=title;
  $('trialReason').hidden=true;
  if(!trialPoint){
    showGardenCard('Try a spot','Tap the map, then drag to compare.','',null);
    return;
  }
  showGuideRating(trialPoint,true);
}
function showTrialScore(score,summary,detail,partial,blocked){
  const confirm=$('placeConfirm');
  confirm.disabled=blocked;
  $('trialReason').hidden=!detail;
  $('trialReason').onclick=()=>{$('guideDetail').textContent=detail;showGardenPanel('guideInfo','Why this score?');};
  const advice=blocked?'Choose another spot':score==null?'Checking summer sun…':score>=8?'Good spot':score>=5?'Some concerns':'Try another spot';
  const rating=score==null?'…':score+'/10';
  trialScore=score;
  const box=$('gardenSummary');
  $('gardenCard').hidden=false;$('gardenAction').hidden=true;
  box.classList.add('guideRating');
  const ratingEl=document.createElement('strong'),label=document.createElement('span');
  label.textContent=!blocked&&(trialDrag||!trialReading?.top)?'Preview':partial?'Site only':'Plant fit';ratingEl.append(label,rating);
  const info=document.createElement('small');info.textContent=advice+' · '+summary;
  box.replaceChildren(ratingEl,info);
}
function drawTrial(){
  if(!trialPoint||!trialPlant())return;
  const p=trialPlant(),[x,y]=trialPoint,k=frame.k;
  const radius=Math.max(13/k,p.width/2);
  ctx.save();
  ctx.globalAlpha=.92;
  globalThis.GardenArt.draw(ctx,plantStyle(p),x,y,radius,radius*k,p.id||'preview','summer');
  ctx.globalAlpha=1;
  circle(x,y,radius+3/k);ctx.lineWidth=5/k;ctx.strokeStyle='white';ctx.stroke();
  ctx.strokeStyle=trialScore===null?'#44594d':trialScore<5?'#9b4229':trialScore<8?'#865017':'#15593f';
  ctx.lineWidth=2.6/k;ctx.stroke();
  circle(x,y,4/k);ctx.fillStyle=ctx.strokeStyle;ctx.fill();ctx.lineWidth=1.5/k;ctx.strokeStyle='white';ctx.stroke();
  ctx.restore();
}
function revealTrial(){
  if(!trialPoint||!trialPlant())return;
  const [x,y]=screenPoint(...trialPoint),bounds=$('gardenCard').getBoundingClientRect();
  const top=91,bottom=(x>bounds.left-25&&x<bounds.right+25?bounds.top:frame.height)-32;
  if(bottom>top){panY+=clamp(y,top,bottom)-y;panX+=clamp(x,28,frame.width-28)-x;drawGesture();}
}
function testLocation(point){
  trialPoint=point;updateGardenCard();drawGesture();
  requestAnimationFrame(revealTrial);
}
function grabTrial(e){
  if(trialDrag){
    if(e.pointerType==='touch'){
      touchPoints.set(trialDrag.start.pointerId,trialDrag.start);trialPoint=trialDrag.point;trialDrag=null;beginTouch(e);updateGardenCard();drawGesture();
    }
    return true;
  }
  if(!trialPoint||touchPoints.size||e.button!==0)return false;
  const [x,y]=world(e),[a,b]=trialPoint;
  if(Math.hypot(x-a,y-b)*frame.k>Math.max(26,Math.min(70,trialPlant().width*frame.k/2+6)))return false;
  trialDrag={point:trialPoint,start:e,dx:a-x,dy:b-y};
  map.setPointerCapture(e.pointerId);return true;
}
function dragTrial(e){
  const [x,y]=world(e);
  trialPoint=[x+trialDrag.dx,y+trialDrag.dy];
  if(!trialFrame)trialFrame=requestAnimationFrame(()=>{
    trialFrame=0;if(trialPoint){showTrial();draw();}
  });
}
function endTrial(e){
  trialReading=null;
  if(e.type==='pointerup')dragTrial(e);else trialPoint=trialDrag.point;
  trialDrag=null;testLocation(trialPoint);
}
function plantTrial(){
  if(!trialPoint||$('placeConfirm').disabled||!trialPlant())return;
  if(pending&&ecoFlag(pending)&&!confirm(ecoLabel(pending)+' in Georgia. Record this plant anyway?'))return;
  const point=trialPoint;
  if(pending&&!roomForPlant(plants))return;
  stopTrial();
  if(pending){add(point);return;}
  const plant=movingForSpacing();
  movingPlant=null;
  if(!plant)return;
  [plant.x,plant.y]=point;plant.neighbor=false;
  selected=plant.id;updateClearanceControls();save();renderEditor();toast('Moved in '+yardName());
}
let armedMove=null;
function armPlantMove(e){
  if(armedMove){
    if(e.pointerType==='touch')touchPoints.set(armedMove.pointerId,armedMove);
    armedMove=null;return false;
  }
  if(!gardenView||mode!=='edit'||tool!=='select'||pending||movingPlant||!selected||e.button!==0||touchPoints.size||spacingView())return false;
  const p=plants.find(p=>p.id===selected);
  const [x,y]=world(e);
  if(!p||Math.hypot(p.x-x,p.y-y)*frame.k>Math.max(9,Math.min(24,p.width*frame.k/2))||plantAt([x,y],14)?.id!==p.id)return false;
  armedMove=e;map.setPointerCapture(e.pointerId);return true;
}
function beginPlantDrag(e){
  const armed=armedMove;armedMove=null;
  const p=plants.find(p=>p.id===selected);
  if(!p)return;
  $('movePlant').click();
  const [x,y]=world(armed);
  trialDrag={start:e,point:trialPoint,dx:p.x-x,dy:p.y-y};
}

// Match the product handle even when the nursery link includes a collection or tracking query.
function nurseryMatch(raw){
  if(!/^https?:\/\//i.test(raw))return null;
  try{
    const url=new URL(raw);
    if(!/^(www\.)?servescape\.com$/.test(url.hostname))return false;
    const handle=url.pathname.match(/\/products\/([\w-]+)\/?$/i)?.[1];
    if(!handle)return false;
    const known=catalog.find(r=>r[8]?.split('?')[0].replace(/\/$/,'').endsWith('/products/'+handle));
    if(known)return known;
    if(handle==='hydrangea-quer-alice')return ['Alice oakleaf hydrangea',"Hydrangea quercifolia 'Alice'",12,10,'shrub',false,'Part sun','','https://servescape.com/products/hydrangea-quer-alice'];
  }catch{}
  return false;
}
function linkResult(raw){
  const row=nurseryMatch(raw);
  if(row===null)return false;
  libraryResultsKey=null;
  $('fieldCount').textContent=row?'ServeScape · library match':'No matching product in the library';
  const out=$('results');out.replaceChildren();
  if(row){
    const p=catalogPlant(row),pic=galleryRef(plantCareFor(p));
    const b=planLine(row[0],row[1]+' · up to '+row[2]+' ft tall × '+row[3]+' ft wide · '+(row[6]||'Light unknown')+' · '+(row[7]||'Water unknown'),()=>startPlant(p));
    if(pic)b.prepend(fieldImage(pic,true));
    out.append(b,planButton('Try a spot',()=>startPlant(p),'primary'),planText('Check the variety against the listing. Photos are from the plant library.'),plantSourceLink(row[8],'View nursery page ↗'));
  }else out.append(planText('Search by name or enter the plant details yourself. This lookup uses indexed ServeScape products.'),planButton('Enter manually',()=>$('custom').click()));
  return true;
}
function reviseIdentity(p,choice){
  const row=choice.row||catalog.find(r=>plantKey(r[0])===plantKey(choice.name)&&plantKey(r[1])===plantKey(choice.botanical));
  const stock=choice.inventoryKey?scheduleStock(choice.inventoryKey):null;
  applyPlantVariety(p,choice);
  for(const k of ['sunNeed','waterNeed','custom','nurseryUrl','spacingFromLibrary'])delete p[k];
  if(row?.[6])p.sunNeed=row[6];
  if(row?.[7])p.waterNeed=row[7];
  if(row?.[8])p.nurseryUrl=row[8];
  if(row||stock){
    const kind=row?.[4]||stock.kind;
    if(plantKinds.includes(kind))p.kind=kind;
    if(typeof (row?.[5]??stock?.evergreen)==='boolean')p.evergreen=row?.[5]??stock.evergreen;
    if(row&&!p.matureWidthManual&&row[3]>0&&row[3]<=250)p.matureWidth=row[3];
  }
  if(p.note?.startsWith('Mature dimensions from ServeScape. '))p.note=p.note.replace(/^Mature dimensions from ServeScape\. https?:\/\/\S+\s*/, '');

}
function beginPlanPath(){
  setGardenTask('site');$('siteNewKind').value='trail';$('siteStartDraw').click();
}
// Arc lengths are in garden feet, so board joints and stone spacing stay
// fixed when the view rotates or zooms. Never restart the pattern at a bend.
function pathSegments(points){
  const spans=[];
  let length=0;
  for(let i=1;i<points.length;i++){
    const [x,y]=points[i-1],dx=points[i][0]-x,dy=points[i][1]-y;
    const size=Math.hypot(dx,dy);
    if(!size)continue;
    spans.push({x,y,start:length,end:length+size,ux:dx/size,uy:dy/size});
    length+=size;
  }
  return {length,spans};
}
function routeStations(route,step,visit){
  const {length,spans}=route;
  if(!length)return;
  const n=clamp(Math.round(length/step),1,4096);
  let j=0;
  for(let i=0;i<n;i++){
    const d=(i+.5)*length/n;
    while(j<spans.length-1&&spans[j].end<d)j++;
    const {x,y,start,ux,uy}=spans[j];
    visit(x+(d-start)*ux,y+(d-start)*uy,ux,uy,i);
  }
}
function trailSurface(points,material,width=3,outlined=false,linesOnly=false){
  if(points.length<2)return;
  const k=frame.k,{kind}=pathMaterials[material],route=pathSegments(points);
  const line=new Path2D();
  line.moveTo(...points[0]);
  for(let i=1;i<points.length;i++)line.lineTo(...points[i]);
  ctx.save();ctx.lineJoin='round';ctx.lineCap='butt';
  if(material==='stones'){
    const stones=new Path2D(),radius=Math.min(width,route.length)/2;
    const gap=clamp(width*.3,.35,1);
    // Fit whole discs between the endpoints and leave space between them.
    const count=Math.max(1,Math.floor((route.length+gap)/(width+gap)));
    routeStations(route,route.length/count,(x,y)=>{
      stones.moveTo(x+radius,y);stones.arc(x,y,radius,0,2*Math.PI);
    });
    ctx.lineWidth=Math.min(.8/k,.22);ctx.strokeStyle=linesOnly?'#243938a6':'#6b685b';
    if(!linesOnly){
      ctx.fillStyle='#e8deca';if(outlined)ctx.globalAlpha=.76;
      ctx.fill(stones);
    }
    ctx.stroke(stones);ctx.restore();return;
  }
  if(linesOnly){
    ctx.lineWidth=.75/k;ctx.strokeStyle='#243938a6';
    path(ctx,pathOutline(points,width));ctx.stroke();ctx.restore();return;
  }
  const edge={deck:'#765037',concrete:'#8b7968',gravel:'#828476',soil:'#826348',chips:'#885b36'}[kind]??groundPaint[kind].edge;
  ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke(line);
  ctx.lineWidth=width-Math.min(width*.22,.28,1/k);
  if(outlined)ctx.globalAlpha=.74;
  if(material==='boards'||material==='pavers'){
    const wood=material==='boards';
    ctx.strokeStyle=wood?'#d7a66e':'#d7c2ac';ctx.stroke(line);
    if(k>=1.55){
      const joints=new Path2D();
      // The center seam and alternating half-width joints form a running bond.
      routeStations(route,wood?.65:.8,(x,y,ux,uy,i)=>{
        const a=wood||i%2?-width/2:0,b=wood||!(i%2)?width/2:0;
        joints.moveTo(x-uy*a,y+ux*a);joints.lineTo(x-uy*b,y+ux*b);
      });
      ctx.strokeStyle=wood?'#885f40':'#887763';ctx.lineWidth=Math.min(.15,.84/k);
      ctx.stroke(joints);if(!wood)ctx.stroke(line);
    }
  }else{
    const pattern=groundTexture(ctx,kind);
    pattern.setTransform(new DOMMatrix().scale(1/Math.max(12,k*.65)));
    ctx.strokeStyle=pattern;ctx.stroke(line);
  }
  ctx.restore();
}
function segmentFeet(a,b){return Math.hypot(b[0]-a[0],b[1]-a[1]);}
function guideSegment(a,b){
  const n=segmentFeet(a,b);
  if(n<=.25)return;
  const [x,y]=screenPoint((a[0]+b[0])/2,(a[1]+b[1])/2);
  const {dpr,width,height}=frame;
  ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.font='600 13px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
  const text=areaNumber(n)+' ft',w=ctx.measureText(text).width+18;
  const [ax,ay]=screenPoint(...a),[bx,by]=screenPoint(...b);
  const side=Math.abs(by-ay)>Math.abs(bx-ax);
  const gap=Math.min(75,siteDrawing.width*frame.k/2+9);
  const left=clamp(side?(x+w+gap>width-4?x-gap-w:x+gap):x-w/2,4,width-w-4);
  const top=clamp(side?y-12:y<gap+36?y+gap:y-gap-25,4,height-30);
  ctx.fillStyle='#174e40';ctx.strokeStyle='#fffef5';ctx.lineWidth=1.4;
  ctx.beginPath();ctx.roundRect(left,top,w,25,12);ctx.fill();ctx.stroke();
  ctx.fillStyle='#fffef5';ctx.fillText(text,left+w/2,top+12.5);ctx.restore();
}
function pathOutline(points,width){
  const left=[],right=[];
  points.forEach(([x,y],i)=>{
    const a=points[i-1],b=points[i+1];
    const incoming=a?Math.atan2(y-a[1],x-a[0]):Math.atan2(b[1]-y,b[0]-x);
    const outgoing=b?Math.atan2(b[1]-y,b[0]-x):incoming;
    const turn=Math.atan2(Math.sin(outgoing-incoming),Math.cos(outgoing-incoming))/2;
    const r=incoming+turn,half=width/2/Math.max(.65,Math.cos(turn));
    const dx=half*Math.sin(r),dy=half*Math.cos(r);
    left.push([x-dx,y+dy]);right.push([x+dx,y-dy]);
  });
  return left.concat(right.reverse());
}
function planDrawing(){
  const start=kind=>{setGardenTask('site');$('siteNewKind').value=kind;$('siteStartDraw').click()};
  const grid=document.createElement('div');grid.className='surfaceGrid';
  for(const id of areaChoices){
    const b=planButton(areaLabel(id),()=>start(areaChoice(id)));
    const sample=document.createElement('canvas');
    sample.width=sample.height=96;sample.setAttribute('aria-hidden','true');
    const pen=sample.getContext('2d');
    const pattern=groundTexture(pen,['stones','pavers'].includes(id)?id:pathMaterials[id].kind);
    pattern.setTransform(new DOMMatrix().scale(.5));
    pen.fillStyle=pattern;pen.fillRect(0,0,96,96);
    b.prepend(sample);grid.append(b);
  }
  planningSheet('Draw · '+yardName(),planLine('Path','Set width and material, then trace the centerline.',beginPlanPath),
    planText('Choose a surface and outline an area.'),grid,
    planButton('Edit site features',()=>$('gardenSite').click()));
}
function initPlanner(){
  ecoSetup();
  $('gardenHistory').onclick=homeHistory;
  $('yardPicker').onclick=$('gardenPlans').onclick=planList;
  $('planCount').onclick=showPlanChanges;
  $('planUndo').onclick=()=>restorePoint(planTimeline(workingPlan).at-1);
  $('planRedo').onclick=()=>restorePoint(planTimeline(workingPlan).at+1);
  $('planHistory').onclick=showHistory;
  $('planDraw').onclick=planDrawing;
  $('planExitSite').onclick=()=>setGardenTask('edit');
  $('planPlant').onclick=openPlantLibrary;
  $('planFurniture').onclick=pieceList;
  $('planViewTools').onclick=()=>toggleOptions(true);
  for(const b of $('planTools').querySelectorAll('[data-compare]'))b.onclick=()=>{
    const layer=b.dataset.compare;
    if(planLayers.has(layer))planLayers.delete(layer);else planLayers.add(layer);
    updatePlanUI();draw();
    if(planLayers.has(layer)&&!layoutRows.some(r=>r.kind===layer||r.kind==='move'))toast(layer==='add'?'No new plants yet':'No removed plants yet');
  };
  $('placeConfirm').onclick=plantTrial;
  $('trialCancel').onclick=dismissGardenCard;
  $('cardMove').onclick=()=>$('movePlant').click();
  $('cardRemove').onclick=removeSelectedPlant;
  $('markSelected').onclick=()=>reviewPlan(layoutRows.filter(r=>r.plant&&r.id===selected));
  $('gardenPlants').setAttribute('aria-label','My plants');
  $('gardenPlants').title='My plants';
  previousSave=JSON.stringify(project());
  refreshPlanRows();
}

// The saved paths retain the control points. Only the display geometry is interpolated.
function roundGeometry(points,flags,open=false){
  if(!flags?.some(Boolean)||points.length<3)return points;
  const n=points.length;
  return points.flatMap(([x,y],i)=>{
    if(!flags[i]||open&&(i===0||i===n-1))return [[x,y]];
    const [ax,ay]=points[(i+n-1)%n],[bx,by]=points[(i+1)%n];
    return Array.from({length:9},(_,j)=>{
      const t=j/8,u=1-t;
      return [x+.45*(u*u*(ax-x)+t*t*(bx-x)),y+.45*(u*u*(ay-y)+t*t*(by-y))];
    });
  });
}
function planShape(f){
  const route=f.kind==='trail';
  if(!route&&!f.corners)return f;
  const paths=f.paths.map((points,i)=>roundGeometry(points,f.corners?.[i],route));
  if(!route)return {...f,paths};
  const material=pathFinish(f);
  return {...f,kind:pathMaterials[material].kind,material,trailLines:paths,paths:paths.map(line=>pathOutline(line,trailWidth(f)))};
}
function smoothChoice(which){
  if(siteDrawing){
    siteDrawing.round=!siteDrawing.round;siteDrawStatus();draw();return;
  }
  const f=selectedSiteFeature();
  if(!f||!siteEditing)return;
  const corners=f.paths.map((ring,r)=>ring.map((_,i)=>!!f.corners?.[r]?.[i]));
  if(which==='one'&&siteVertex){
    const [r,i]=siteVertex;corners[r][i]=!corners[r][i];
  }else for(const ring of corners)ring.fill(which==='round');
  commitSite(f.id,{...f,corners},true);
}
function cornerTools(){
  const f=selectedSiteFeature();
  const eligible=['bed','grass','soil','chips','ivy','gravel','concrete','trail','deck'].includes(siteDrawing?.kind||f?.kind);
  $('cornerTools').hidden=!eligible||(!siteEditing&&!siteDrawing);
  $('roundAll').hidden=!!siteDrawing;$('sharpAll').hidden=!!siteDrawing;
  const one=$('cornerOne');
  one.hidden=!siteDrawing&&!siteVertex;
  if(siteDrawing)one.textContent=siteDrawing.round?'Corners · Smooth':'Corners · Sharp';
  else if(siteVertex)one.textContent=f?.corners?.[siteVertex[0]]?.[siteVertex[1]]?'Sharpen this corner':'Smooth this corner';
}
const pieces=[
 ['sofa','Outdoor couch',7,3],['chair','Chair',2.5,2.5],['table','Table',6,3],
 ['pit','Fire pit',3,3],['gym','Jungle gym',gymSize.w,gymSize.h],['dome','Climbing dome',10,10],['house','Playhouse',5,5],
 ['slide','Slide',8,3],['bench','Bench',5,2],['lounge','Lounger',6,2.5],['custom','Other furniture',4,3]
];
function addMenu(){
  planningSheet('Add · '+yardName(),
    planLine('Plant','Find a plant or paste a ServeScape link',openPlantLibrary),
    planLine('Path, bed or ground cover','Trace a path or outline a deck, patio or bed.',planDrawing),
    planLine('Furniture & play','Chairs, couches, fire pits, play equipment and more',pieceList));
}
// Adapt only the previous stock preset. Leave saved snapshots and custom sizes intact.
function displayFurniture(f){
  if(f?.kind!=='furniture'||f.piece!=='gym'||f.name!=='Growplay Large'||!f.box)return f;
  const item={...f,name:'Jungle gym'};
  if(f.box.w===16&&f.box.h===12){
    item.box={...f.box,...gymSize};
    item.paths=[areaCorners.map(([u,v])=>areaPoint(item.box,u,v))];
  }
  return item;
}
function gymDimension(value){
  const inches=Math.round(value*12);
  return Math.floor(inches/12)+' ft'+(inches%12?' '+inches%12+' in':'');
}
function furnitureSize(key,w,h){
  if(key==='dome')return areaNumber(w)+' ft diameter';
  return key==='gym'?gymDimension(w)+' × '+gymDimension(h):areaNumber(w)+' × '+areaNumber(h)+' ft';
}
function pieceList(){
  const grid=document.createElement('div');grid.className='pieceGrid';
  for(const [key,name,w,h] of pieces){
    const b=planLine(name,furnitureSize(key,w,h),()=>startPiece({key,name,w,h}));
    const c=document.createElement('canvas');c.width=160;c.height=88;
    const pen=c.getContext('2d');pen.translate(80,44);const k=Math.min(140/w,78/h);
    drawPieceIcon(pen,key,w*k,h*k,2);b.prepend(c);grid.append(b);
  }
  planningSheet('Furniture & play',planText('Starting sizes are estimates. Check the actual footprint and allow extra clearance for play or fire.'),grid);
}
// Plan view in inches. Thin out secondary fittings at whole-yard scale.
function drawJungleGym(c,w,h){
  const px=w*Math.hypot(c.getTransform().a,c.getTransform().b);
  const detailed=px>=94,small=px<55;
  c.save();c.translate(-w/2,-h/2);c.scale(w/177,h/71);
  c.lineCap='round';c.lineJoin='round';
  const ink='#293f3b',green='#82b672',steel='#dae1dc';
  const thickness=small?6:4;
  function rail(x,y,X,Y,color=steel,size=thickness){
    c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);
    c.strokeStyle=ink;c.lineWidth=size+1.6;c.stroke();
    c.strokeStyle=color;c.lineWidth=size;c.stroke();
  }
  function joint(x,y,r=3){
    c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=ink;c.fill();
    if(!small){c.fillStyle='#f7f2d8';c.beginPath();c.arc(x,y,r*.48,0,2*Math.PI);c.fill();}
  }
  // End extensions, dip bars, and the transverse end frames.
  rail(4,65,39,65);rail(137,40,173,40);rail(137,64,173,64);
  rail(39,5,39,65);rail(137,5,137,65);
  if(detailed){
    rail(39,14,39,30,green,6);
    rail(137,13,137,31,'#b79c66',6);
    for(const y of [14,22,30])rail(134,y,140,y,green,1.5);
  }
  // One green sling below the upper rail, offset to keep both legible.
  c.fillStyle=green;c.strokeStyle=ink;c.lineWidth=2;
  c.beginPath();c.roundRect(74,11,28,11,4);c.fill();c.stroke();
  for(const x of [76,100])rail(x,5,x,15,'#e7d4a0',1.5);
  rail(39,5,137,5);
  // 98-inch monkey bars with 24-inch rungs, parallel to the swing beam.
  const n=small?4:8;
  for(let i=1;i<n;i++){
    const x=39+98*i/n;
    rail(x,40,x,64,green,small?5:2.7);
  }
  for(const y of [40,64])rail(39,y,137,y,green);
  for(const x of [39,137])for(const y of [5,40,64])joint(x,y,4);
  for(const [x,y] of [[4,65],[173,40],[173,64]])joint(x,y);
  c.restore();
}

// Top view of a geodesic climbing frame. The five upper joints each
// connect to three points on the decagonal base and to the center hub.
function drawClimbingDome(c,w,h){
  const radius=Math.min(w,h)*.49;
  const px=radius*Math.hypot(c.getTransform().a,c.getTransform().b);
  const ring=(n,r)=>Array.from({length:n},(_,i)=>{
    const a=i*2*Math.PI/n-Math.PI/2;
    return [r*Math.cos(a),r*Math.sin(a)];
  });
  const rim=ring(10,1),crown=ring(5,.57),hub=[0,0];
  c.save();c.scale(radius,radius);c.lineJoin=c.lineCap='round';
  const shade=c.createRadialGradient(-.16,-.22,0,0,0,1);
  shade.addColorStop(0,'#fffae6e0');shade.addColorStop(1,'#9aaf928c');
  path(c,rim);c.fillStyle=shade;c.fill();
  const gauge=clamp(1.4/px,.033,.11);
  function rail(points,paint,closed=false){
    c.beginPath();c.moveTo(...points[0]);for(const v of points.slice(1))c.lineTo(...v);
    if(closed)c.closePath();
    c.strokeStyle='#344640';c.lineWidth=gauge*1.52;c.stroke();
    c.strokeStyle=paint;c.lineWidth=gauge;c.stroke();
  }
  rail(rim,'#326e66',true);
  for(const [i,p] of crown.entries()){
    rail([rim[(2*i+9)%10],p,rim[2*i+1]],'#287569');
    if(px>9)rail([rim[2*i],p],'#ce7548');
    rail([p,hub],'#e09552');
  }
  rail(crown,'#468d7f',true);
  for(const [x,y] of [hub,...crown,...(px>14?rim:[])]){
    c.beginPath();c.arc(x,y,gauge*1.36,0,Math.PI*2);c.fillStyle='#30473e';c.fill();
    if(px>20){c.beginPath();c.arc(x,y,gauge*.56,0,Math.PI*2);c.fillStyle='#f6dabe';c.fill();}
  }
  c.restore();
}
function drawPieceIcon(c,key,w,h,stroke){
  if(key==='dome'){drawClimbingDome(c,w,h);return;}
  if(key==='gym'){drawJungleGym(c,w,h);return;}
  c.save();c.strokeStyle='#4a4233';c.lineWidth=stroke;c.lineJoin='round';
  c.scale(w,h);
  function part(x,y,a,b,color='#f5ecd7',ellipse=false){
    c.save();c.scale(1/w,1/h);c.fillStyle=color;c.beginPath();
    if(ellipse)c.ellipse((x+a/2)*w,(y+b/2)*h,w*a/2,h*b/2,0,0,2*Math.PI);
    else c.roundRect(x*w,y*h,w*a,h*b,Math.min(w*a,h*b)*.12);
    c.fill();c.stroke();c.restore();
  }
  const wood='#c79a6c',pad='#fdf5de';
  part(-.5,-.5,1,1,wood,key==='pit');
  if(key==='pit'){part(-.35,-.35,.7,.7,'#584334',true);part(-.19,-.17,.38,.34,'#e89049',true);}
  if(['chair','sofa','lounge'].includes(key)){
    const n=key==='sofa'?3:key==='lounge'?2:1;
    part(-.46,-.45,.92,.21,pad);
    for(let i=0;i<n;i++)part(-.4+i*.8/n,-.19,.8/n,.64,'#e2e7ce');
  }
  if(key==='table'||key==='bench')for(let i=0;i<4;i++)part(-.45,-.43+i*.22,.9,.19,'#e8c493');
  if(key==='house'){part(-.44,-.44,.88,.88,'#b6714f');part(-.04,-.5,.08,1,pad)}
  if(key==='slide'){part(-.43,-.36,.84,.72,'#8fbaa5');part(-.42,-.36,.18,.72,pad)}
  c.restore();
}
function drawPieces(){
  const k=frame.k;
  for(const f of siteItems){
    if(f.kind!=='furniture'||f.id===pieceDraft?.id)continue;
    drawPiece(f.box,f.piece);
  }
  if(pieceDraft&&areaBox)drawPiece(areaBox,pieceDraft.key);
  function drawPiece(b,key){
    ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.angle);
    drawPieceIcon(ctx,key,b.w,b.h,Math.min(1.2/k,Math.min(b.w,b.h)*.06));ctx.restore();
  }
}
// A previous map selection can leave the viewport centered over a roof or
// outside the fence. Only reposition a brand new preview, never a saved item.
function initialPieceBox(piece){
  const [x,y]=mapPoint(frame.width*.5,frame.height*.4);
  const box={x,y,w:piece.w,h:piece.h,angle:-frame.angle};
  const offsets=[[0,0],...areaCorners.map(([u,v])=>areaAxes(box.angle,u*box.w/2,v*box.h/2))];
  const fits=(cx,cy)=>offsets.every(([dx,dy])=>inside(cx+dx,cy+dy,gardenLot)&&
    !roofs.some(b=>inside(cx+dx,cy+dy,b.points)));
  if(fits(x,y))return box;
  let nearest=Infinity;
  for(let cy=rect.y;cy<=rect.b;cy+=2)for(let cx=rect.x;cx<=rect.r;cx+=2){
    const distance=(cx-x)**2+(cy-y)**2;
    if(distance>=nearest||!fits(cx,cy))continue;
    box.x=cx;box.y=cy;nearest=distance;
  }
  return box;
}
function startPiece(piece){
  setGardenTask('edit');chooseGardenView('plants');setTool('measure');
  pieceDraft=piece;areaMode=true;
  areaBox=piece.box?{...piece.box}:initialPieceBox(piece);
  const size=Math.max(areaBox.w,areaBox.h);
  const target=clamp(.35*Math.min(frame.width,frame.height),68,205);
  const ratio=clamp(zoom*target/(size*frame.k),.55,128)/zoom;
  const [sx,sy]=screenPoint(areaBox.x,areaBox.y);
  zoom*=ratio;panX=(panX+frame.centerX-sx)*ratio;panY=(panY+frame.centerY-sy)*ratio-frame.height*.1;
  updateGardenCard();draw();
}
function editPiece(f){
  startPiece({id:f.id,key:f.piece,name:f.name,box:f.box});
}
function sizePiece(){
  const make=(label,key)=>{
    const field=document.createElement('label');field.className='field';field.textContent=label;
    const input=document.createElement('input');input.id='piece'+key;
    if(key==='name'){input.value=pieceDraft.name;input.maxLength=90;}
    else{input.type='number';input.min=.25;input.max=250;input.step='any';input.defaultValue=+areaBox[key].toFixed(2);input.required=true;}
    field.append(input);return field;
  };
  const dome=pieceDraft.key==='dome';
  planningSheet('Furniture size',make('Name','name'),
    ...(dome?[make('Diameter (ft)','w')]:[make('Width (ft)','w'),make('Depth (ft)','h')]),
    ...(pieceDraft.key==='gym'?[planButton('Use '+furnitureSize('gym',gymSize.w,gymSize.h),()=>{
      Object.assign(areaBox,gymSize);pieceDraft.name=$('piecename').value.trim()||pieceDraft.name;
      closeGardenPanel();updateGardenCard();draw();
    })]:[]),
    planText('Footprint only. Verify dimensions and safety clearances before installation.'),
    planButton('Use dimensions',()=>{
      if(!$('piecew').reportValidity()||(!dome&&!$('pieceh').reportValidity()))return;
      // The decimal editor is rounded. Preserve unedited fractional inches.
      for(const key of dome?['w']:['w','h']){
        const input=$('piece'+key);
        if(input.valueAsNumber!==Number(input.defaultValue))areaBox[key]=input.valueAsNumber;
      }
      if(dome)areaBox.h=areaBox.w;
      pieceDraft.name=$('piecename').value.trim()||pieceDraft.name;
      closeGardenPanel();updateGardenCard();draw();
    },'primary'));
}
function savePiece(){
  if(!pieceDraft||!areaBox)return;
  const {id,name,key}=pieceDraft;
  if(Math.min(areaBox.w,areaBox.h)<.25||Math.max(areaBox.w,areaBox.h)>250){sizePiece();return;}
  const points=key==='dome'?Array.from({length:48},(_,i)=>{
    const a=i*Math.PI/24;return areaPoint(areaBox,Math.cos(a),Math.sin(a));
  }):areaCorners.map(([u,v])=>areaPoint(areaBox,u,v));
  if(!points.every(p=>inside(...p,gardenLot))){toast('Keep the footprint inside the garden.');return;}
  const f={name,kind:'furniture',piece:key,paths:[points],box:{...areaBox}};
  dismissGardenCard();commitSite(id||'site-'+newId(),f);toast('Saved in '+yardName());
}
function initExtras(){
  $('roundAll').onclick=()=>smoothChoice('round');$('sharpAll').onclick=()=>smoothChoice('sharp');$('cornerOne').onclick=()=>smoothChoice('one');
  $('pieceSize').onclick=sizePiece;
  $('pieceTurn').onclick=()=>{areaBox.angle+=Math.PI/2;draw()};
  $('pieceDelete').onclick=()=>{const id=pieceDraft.id;if(id&&confirm('Remove this item from '+yardName()+'?')){dismissGardenCard();commitSite(id,null);}};
}

initPlanner();initExtras();
batchMapDraw(enterGarden);
preparePlantList();
const navigationObserver=new MutationObserver(syncGardenHistory);
for(const id of ['gardenOptions','waterControls','rootLegend','spaceOptions','gardenDialog','gardenMenu','gardenReveal','gardenCard','gardenSunControls','gardenTaskTools','siteDrawHud','schedulePanel','scheduleEditor','scheduleImportDialog']){
  navigationObserver.observe($(id),{attributes:true,attributeFilter:['hidden','open']});
}
syncGardenHistory();
void startGardenSync();
window.addEventListener('online',startGardenSync);
