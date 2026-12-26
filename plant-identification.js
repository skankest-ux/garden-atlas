import {plantKey} from './plant-tools.js?v=8476f0132229';

const largeRedOaks=new Set(['T18A','T18B','SK141','SK10','SK8','SK24','SK4','SK317','SK324','SK332','Rear-woods-1','Rear-woods-2']);
const carportHollies=new Set(['SK187','SK188','SK286']);
const ornamentalTrees=new Map([
  ['SK15',['Yoshino cherry','Prunus x yedoensis']],
  ['SK12',['Yoshino cherry','Prunus x yedoensis']],
  ['SK9',['Flowering dogwood','Cornus florida']],
  ['SK19',['Flowering dogwood','Cornus florida']],
  ['SK20',['Flowering dogwood','Cornus florida']],
  ['SK11',['Eastern redbud','Cercis canadensis']],
  ['SK5',['Eastern redbud','Cercis canadensis']],
  ['SK6',['Eastern redbud','Cercis canadensis']],
  ['SK25',['Flowering dogwood','Cornus florida']],
  ['SK287',['Flowering dogwood','Cornus florida']],
  ['SK288',['Flowering dogwood','Cornus florida']],
  ['SK21',['Flowering dogwood','Cornus florida']],
  ['SK313',['Flowering dogwood','Cornus florida']],
  ['SK14',['Eastern redbud','Cercis canadensis']],
  ['SK17',['Eastern redbud','Cercis canadensis']],
  ['SK18',['Eastern redbud','Cercis canadensis']],
  ['SK13',['Japanese maple','Acer palmatum']],
  ['SK22',['Crape myrtle','Lagerstroemia']],
  ['SK27',['Flowering dogwood','Cornus florida']],
  ['SK26',['Japanese maple','Acer palmatum']],
  ['SK140',['Japanese maple','Acer palmatum']]
]);

function identity(name,botanical,evidence,options={}){
  return {name,varietyName:name,botanical,identificationEvidence:evidence,
    identificationStatus:options.status??'estimated',
    careProfileKey:plantKey(options.guide??botanical),careProfileSpecific:!options.guide};
}
function reviewedIdentity(plant){
  const {id,name,kind,neighbor,evergreen,height,note=''}=plant;
  if(largeRedOaks.has(id))return identity('Red oak','Quercus sect. Lobatae',
    'Owner identifies the large trees as red oaks. The exact red oak species is unconfirmed. The care guide is for Southern red oak.',
    {status:'owner',guide:'Quercus falcata'});
  if(id==='NW3')return identity('Hybrid water oak','Quercus hybrid (water oak)',
    'Owner identifies the tall tree beyond the north fence between the house and ADU. The exact parentage is unknown. The care guide is for water oak.',
    {status:'owner',guide:'Quercus nigra'});
  if(carportHollies.has(id))return identity('Nellie R. Stevens holly',"Ilex 'Nellie R. Stevens'",
    'Owner confirms holly. This cultivar is a size and habit match for the roughly 20 ft evergreen screen at the carport. Compare leaves or nursery records to confirm.');
  if(id==='SK16')return identity('Southern magnolia','Magnolia grandiflora',
    'Owner identifies a magnolia. Its size and dense evergreen canopy fit Southern magnolia.');
  if(id==='SK3')return identity('Crape myrtle','Lagerstroemia',
    'Owner and survey identify crape myrtle. Exact species or cultivar is unknown.',{status:'owner'});
  if(id==='Garden-nuttall-oak')return identity('Nuttall oak','Quercus texana',
    'Owner identified the young Nuttall oak.',{status:'owner'});
  if(/south neighbor cherry laurel/i.test(name))return identity('Carolina cherry laurel','Prunus caroliniana',
    'Owner identifies cherry laurel. Carolina cherry laurel is a candidate based on its evergreen habit and height. Verify before using the species-level care guidance.');
  if(ornamentalTrees.has(id))return identity(...ornamentalTrees.get(id),
    id==='SK22'?'The front-yard location and roughly 15 ft height fit the young crape myrtle in the owner notes. Verify the exact tree.':
    'Provisional match from modeled height, canopy spread, and the garden inventory or common landscape trees. These clues cannot establish species or cultivar.');
  // A remote lidar crown may contain multiple trees and does not identify species.
  if(/^L\d+$/.test(id))return null;
  if(kind==='tree'){
    const species=evergreen
      ?(height>=30?['Eastern redcedar','Juniperus virginiana']:['Southern wax myrtle','Myrica cerifera'])
      :height>=35?['Red maple','Acer rubrum']:['Flowering dogwood','Cornus florida'];
    return identity(...species,'Provisional match by height, crown size and modeled foliage habit. Verify from leaves or bark.');
  }
  if(neighbor)return null;
  if(kind==='perennial')return identity('Coral bells','Heuchera',
    'Provisional group match for the small repeated planting symbols. Several coral bells appear in the inventory. Verify individual plants on site.');
  if(kind==='shrub'){
    const species=evergreen
      ?(height>=7&&note.includes('Conifer')?['Buddhist pine','Podocarpus macrophyllus']:
        height>=5?['Japanese aralia','Fatsia japonica']:['Japanese holly fern','Cyrtomium falcatum'])
      :height>=8?['Panicle hydrangea','Hydrangea paniculata']:
        height>=4?['Oakleaf hydrangea','Hydrangea quercifolia']:
        height>=2.5?['Summersweet','Clethra alnifolia']:['Coral bells','Heuchera'];
    return identity(...species,'Provisional match based on modeled height, canopy, foliage category and the inventory. The drawing symbol does not establish an identification.');
  }
  return null;
}

export function identifyMappedPlants(plants,baseline){
  const seeds=new Map(baseline.map(plant=>[plant.id,plant]));
  return plants.map(plant=>{
    const seed=seeds.get(plant.id);
    if(seed?.trunkDiameter&&plant.kind==='tree'&&plant.trunkDiameter===undefined&&!plant.trunkDiameterCleared){
      plant={...plant,trunkDiameter:seed.trunkDiameter};
    }
    if(!seed||plant.name!==seed.name||plant.varietyName||plant.botanical||plant.inventoryKey)return plant;
    const assessment=reviewedIdentity(seed);
    return assessment?{...plant,...assessment}:plant;
  });
}
