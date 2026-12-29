import {plantKey,plantGroupName} from './plant-tools.js?v=8476f0132229';

import {mapleLibrary} from './maples.js?v=66f420822833';
export const mapleChoices=mapleLibrary;
import {regionalPlants,referenceGalleries} from './flora.js?v=0c58ca934932';
// Growing conditions summarized from linked Extension and cultivar profiles.
// Use exact, reviewed aliases. A * marks a cultivar using parent guidance.
const plantCareProfiles = [
  {"botanical": "Amelanchier", "slug": "amelanchier", "light": ["Deep shade", "Full sun", "Part shade"], "general": true, "aliases": ["Serviceberry"], "soil": ["Well-drained", "Moist"], "zones": "4a–9b", "tip": "Give it some direct light if flowers and berries are a priority. Remove root suckers if you want a tree form."},
  {"botanical": "Cercis canadensis", "slug": "cercis-canadensis", "light": ["Full sun", "Part shade"], "aliases": ["Eastern redbud", "*Redbud - Rising Sun"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "4a–9b", "tip": "Choose its permanent spot early, since redbuds are sensitive to root disturbance. Water regularly while it establishes."},
  {"botanical": "Cornus florida", "slug": "cornus-florida", "light": ["Full sun", "Part shade"], "aliases": ["Flowering dogwood", "*Cherokee Princess Dogwood"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "5a–9b", "tip": "In the Piedmont, favor a site sheltered from hot afternoon sun. Mulch to keep the roots cool."},
  {"botanical": "Acer palmatum", "slug": "acer-palmatum", "light": ["Dappled light"], "aliases": ["Japanese maple"], "soil": ["Well-drained", "Moist"], "zones": "5a–8b", "tip": "Choose filtered light and shelter from drying winds. Keep the root zone evenly moist."},
  {"botanical": "Prunus caroliniana", "slug": "prunus-caroliniana", "light": ["Full sun", "Part shade"], "aliases": ["Cherry laurel"], "soil": ["Well-drained", "Moist", "Tolerates occasional flooding", "Tolerates occasional dryness"], "zones": "7a–10b", "tip": "Give it room for a dense evergreen crown or prune it to maintain a hedge."},
  {"botanical": "Hydrangea quercifolia", "slug": "hydrangea-quercifolia", "light": ["Full sun", "Part shade"], "aliases": ["Oakleaf hydrangea"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "5a–9b", "tip": "It flowers on stems from the prior year. If you need to prune for shape, do it just after flowering."},
  {"botanical": "Ilex glabra", "slug": "ilex-glabra", "light": ["Full sun", "Part shade"], "aliases": ["Inkberry"], "soil": ["Well-drained", "Moist", "Tolerates occasional wet soil"], "zones": "4a–11b"},
  {"botanical": "Rhododendron", "slug": "rhododendron", "light": ["Dappled light", "Deep shade", "Part shade"], "general": true, "aliases": ["Azalea", "Rhododendron"], "soil": ["Well-drained", "Moist"], "zones": "4a–8b", "tip": "Choose filtered light out of harsh afternoon sun. Give the shallow roots acidic soil and good drainage."},
  {"botanical": "Hosta", "slug": "hosta", "light": ["Dappled light", "Deep shade", "Part shade"], "general": true, "aliases": ["Hosta"], "soil": ["Well-drained", "Moist"], "zones": "3a–9b", "tip": "In hot Southern gardens, favor morning light or dappled shade. Blue-leaved varieties often need more shade."},
  {"botanical": "Polystichum acrostichoides", "slug": "polystichum-acrostichoides", "light": ["Dappled light", "Deep shade", "Part shade"], "aliases": ["Christmas fern"], "soil": ["Well-drained", "Moist"], "zones": "3a–9b", "tip": "Use it on a well-drained woodland slope. The clumps fill in slowly."},
  {"botanical": "Echinacea purpurea", "slug": "echinacea-purpurea", "light": ["Full sun", "Part shade"], "aliases": ["Purple coneflower"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "3a–8b"},
  {"botanical": "Schizachyrium scoparium", "slug": "schizachyrium-scoparium", "light": ["Full sun"], "aliases": ["Little bluestem"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "3a–9b"},
  {"botanical": "Phlox subulata", "slug": "phlox-subulata", "light": ["Dappled light", "Full sun"], "aliases": ["Creeping phlox", "*Creeping Phlox White Delight", "*Creeping Phlox Emerald Blue"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "3a–9b", "tip": "Full sun gives the best flowering. A light trim after bloom helps keep the mat dense."},
  {"botanical": "Salvia rosmarinus", "slug": "salvia-rosmarinus", "light": ["Full sun"], "aliases": ["Rosemary", "Rosmarinus officinalis"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "8a–10b"},
  {"botanical": "Solanum lycopersicum", "slug": "solanum-lycopersicum", "light": ["Full sun"], "aliases": ["Tomato"], "soil": ["Well-drained", "Moist"]},
  {"botanical": "Quercus texana", "slug": "quercus-texana", "light": ["Full sun"], "aliases": ["Nuttall oak", "Young Nuttall oak", "Nuttall Oak, Texas Red Oak"], "soil": ["Well-drained", "Tolerates occasional wet soil"], "zones": "6a–9b", "tip": "Allow space for a large canopy. This oak is suited to low, moist sites."},
  {"botanical": "Magnolia grandiflora", "slug": "magnolia-grandiflora", "light": ["Full sun", "Part shade"], "aliases": ["Southern magnolia"], "soil": ["Well-drained", "Moist"], "zones": "6a–10b"},
  {"botanical": "Lagerstroemia indica", "slug": "lagerstroemia-indica", "light": ["Full sun"], "aliases": ["Crape myrtle"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness", "Tolerates occasional wet soil"], "zones": "6a–9b", "tip": "Give the canopy plenty of direct light to encourage flowers."},
  {"botanical": "Chrysogonum virginianum", "slug": "chrysogonum-virginianum", "light": ["Deep shade", "Part shade"], "aliases": ["Green and gold", "*Green and Gold, Goldstar"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "5a–9b"},
  {"botanical": "Dryopteris ludoviciana", "slug": "dryopteris-ludoviciana", "light": ["Dappled light", "Deep shade", "Part shade"], "aliases": ["Southern Wood Fern"], "soil": ["Moist", "Tolerates occasional wet soil"], "zones": "6a–10b"},
  {"botanical": "Polystichum polyblepharum", "slug": "polystichum-polyblepharum", "light": ["Dappled light", "Deep shade", "Part shade"], "aliases": ["Tassel Fern"], "soil": ["Well-drained"], "zones": "5a–8b"},
  {"botanical": "Cyrtomium falcatum", "slug": "cyrtomium-falcatum", "light": ["Dappled light", "Deep shade", "Part shade"], "aliases": ["Japanese Holly Fern"], "soil": ["Well-drained", "Moist"], "zones": "7a–10b"},
  {"botanical": "Ophiopogon japonicus", "slug": "ophiopogon-japonicus", "light": ["Dappled light", "Full sun", "Part shade"], "aliases": ["Mondo grass", "*Dwarf Mondo Grass"], "soil": ["Well-drained", "Moist"], "zones": "6a–10b"},
  {"botanical": "Ajuga reptans", "slug": "ajuga-reptans", "light": ["Dappled light", "Deep shade", "Full sun", "Part shade"], "aliases": ["*Ajuga Bronze Beauty Bugleweed", "*Ajuga Black Scallop"], "soil": ["Well-drained", "Tolerates occasional wet soil"], "zones": "3a–10b"},
  {"botanical": "Athyrium niponicum", "slug": "athyrium-niponicum", "light": ["Dappled light", "Deep shade", "Part shade"], "aliases": ["*Fern - Japanese Painted", "Japanese Painted Fern"], "soil": ["Well-drained"], "zones": "4a–9b"},
  {"botanical": "Hydrangea paniculata", "slug": "hydrangea-paniculata", "light": ["Full sun", "Part shade"], "aliases": ["*Hydrangea - Limelight", "Panicle hydrangea"], "soil": ["Well-drained", "Moist", "Tolerates occasional wet soil"], "zones": "3a–8b", "tip": "This species flowers on new growth. Prune in late winter or early spring if needed."},
  {"botanical": "Heuchera", "slug": "heuchera", "light": ["Full sun", "Part shade"], "general": true, "aliases": ["Coral bells", "*Heuchera Paris (hybrid)", "*Heuchera Gold Zebra", "*Heuchera Forever Red", "*Heuchera Citronelle", "*Heuchera Purple Palace", "*Heuchera Blackout", "*Heuchera Twist of Lime", "*Heuchera Primo Pistachio Ambrosia", "*Heuchera Midnight Rose", "*Heuchera Caramel", "*Heuchera Monrovia Northern Exposure Silver"], "soil": ["Well-drained", "Moist"], "zones": "3a–9b"},
  {"botanical": "Lamprocapnos spectabilis", "slug": "lamprocapnos-spectabilis", "light": ["Deep shade", "Part shade"], "aliases": ["Bleeding heart", "*Gold Heart Dicentra Spectabilis"], "soil": ["Well-drained", "Moist"], "zones": "3a–9b"},
  {"botanical": "Carex oshimensis", "slug": "carex-oshimensis", "light": ["Full sun", "Part shade"], "aliases": ["*Everillo", "*Everillo Sedge"], "zones": "5a–9b"},
  {"botanical": "Chasmanthium latifolium", "slug": "chasmanthium-latifolium", "light": ["Dappled light", "Part shade"], "aliases": ["River oat grass"], "soil": ["Moist", "Tolerates occasional wet soil"], "zones": "5a–9b"},
  {"botanical": "Aspidistra elatior", "slug": "aspidistra-elatior", "light": ["Dappled light", "Deep shade"], "aliases": ["*Aspidstra Milky Way", "Aspidstra Cast Iron", "Cast Iron Plants"], "soil": ["Well-drained", "Tolerates occasional dryness"], "zones": "7a–11b"},
  {"botanical": "Fatsia japonica", "slug": "fatsia-japonica", "light": ["Deep shade", "Part shade"], "aliases": ["*Fatsia japonica Spider Web"], "soil": ["Well-drained", "Moist", "Tolerates occasional wet soil"], "zones": "7b–10b"},
  {"botanical": "Illicium floridanum", "slug": "illicium-floridanum", "light": ["Dappled light", "Deep shade", "Part shade"], "aliases": ["Florida Anise", "*Florida Anise Miss Scarlett"], "soil": ["Well-drained", "Moist", "Tolerates occasional wet soil"], "zones": "7a–10b"},
  {"botanical": "Farfugium japonicum", "slug": "farfugium-japonicum", "light": ["Dappled light", "Deep shade", "Part shade"], "aliases": ["Giant Leopard Plant"], "soil": ["Well-drained", "Moist", "Tolerates occasional wet soil"], "zones": "7a–9b"},
  {"botanical": "Osmundastrum cinnamomeum", "slug": "osmundastrum-cinnamomeum", "light": ["Dappled light", "Deep shade", "Full sun", "Part shade"], "aliases": ["Fern - Cinnamon", "Cinnamon fern", "Osmunda cinnamomea"], "soil": ["Well-drained", "Moist", "Tolerates occasional wet soil"], "zones": "4a–9b"},
  {"botanical": "Lobelia cardinalis", "slug": "lobelia-cardinalis", "light": ["Dappled light", "Full sun", "Part shade"], "aliases": ["Cardinal flower"], "soil": ["Moist", "Tolerates occasional wet soil"], "zones": "3a–9b", "tip": "Choose a site that stays moist, such as a rain garden or pond edge."},
  {"botanical": "Aesculus parviflora", "slug": "aesculus-parviflora", "light": ["Dappled light", "Deep shade", "Part shade"], "aliases": ["Buckeye Bottlebrush"], "soil": ["Well-drained", "Moist", "Tolerates occasional wet soil"], "zones": "5a–9b"},
  {"botanical": "Osmanthus fragrans", "slug": "osmanthus-fragrans", "light": ["Full sun", "Part shade"], "aliases": ["*Apricot Echo Tea Olive"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "8a–11b"},
  {"botanical": "Podocarpus macrophyllus", "slug": "podocarpus-macrophyllus", "light": ["Dappled light", "Full sun", "Part shade"], "aliases": ["*Maki Shrubby Yew Podocarpus"], "soil": ["Well-drained"], "zones": "7a–9b"},
  {"botanical": "Lamium maculatum", "slug": "lamium-maculatum", "light": ["Dappled light", "Deep shade", "Part shade"], "aliases": ["*Lamium Beacon Silver"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "3a–8b"},
  {"botanical": "Bignonia capreolata", "slug": "bignonia-capreolata", "light": ["Dappled light", "Full sun", "Part shade"], "aliases": ["Bignonia capreolata - Crossvine", "Crossvine"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness", "Tolerates occasional wet soil"], "zones": "5a–9b"},
  {"botanical": "Hydrangea barbara", "slug": "hydrangea-barbara", "light": ["Dappled light", "Deep shade", "Full sun", "Part shade"], "aliases": ["Decumaria barbara - Climbing Hydrangea", "Decumaria barbara"], "soil": ["Moist", "Tolerates occasional flooding"], "zones": "6a–8b"},
  {"botanical": "Arisaema triphyllum", "slug": "arisaema-triphyllum", "light": ["Deep shade", "Part shade"], "aliases": ["Arisaema triphyllum - Jack-in-the-Pulpit"], "soil": ["Well-drained", "Moist", "Tolerates occasional wet soil"], "zones": "4a–9b"},
  {"botanical": "Prunus x yedoensis", "slug": "prunus-x-yedoensis", "light": ["Full sun", "Part shade"], "aliases": ["Yoshino cherry tree"], "soil": ["Well-drained", "Moist"], "zones": "5a–8b"},
  {"botanical": "Lysimachia nummularia", "slug": "lysimachia-nummularia", "light": ["Dappled light", "Full sun", "Part shade"], "aliases": ["Creeping Jenny"], "soil": ["Moist", "Tolerates occasional flooding", "Tolerates occasional dryness", "Tolerates occasional wet soil"], "zones": "3a–8b"},
  {"botanical": "Rudbeckia hirta", "slug": "rudbeckia-hirta", "light": ["Full sun", "Part shade"], "aliases": ["Black-eyed Susan", "Black Eyed Susan"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "3a–8b"},
  {"botanical": "Camellia sasanqua", "slug": "camellia-sasanqua", "light": ["Full sun", "Part shade"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness", "Tolerates occasional wet soil"], "zones": "7a–9b"},
  {"botanical": "Ficus carica", "slug": "ficus-carica", "light": ["Full sun", "Part shade"], "soil": ["Well-drained", "Moist"], "zones": "7a–10b"},
  {"botanical": "Cryptomeria japonica", "slug": "cryptomeria-japonica", "light": ["Dappled light", "Full sun", "Part shade"], "soil": ["Well-drained"], "zones": "5a–9b"},
  {"botanical": "Gardenia jasminoides", "slug": "gardenia-jasminoides", "light": ["Dappled light", "Full sun", "Part shade"], "aliases": ["*Klem's Hardy Gardenia"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness", "Tolerates occasional wet soil"], "zones": "7b–11b"},
  {"botanical": "Clethra alnifolia", "slug": "clethra-alnifolia", "light": ["Full sun", "Part shade"], "aliases": ["*Hummingbird Clethra"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness", "Tolerates occasional wet soil"], "zones": "3a–9b", "tip": "Try it in a moist spot where the summer flowers can be enjoyed close up."},
  {"botanical": "Coreopsis tinctoria", "slug": "coreopsis-tinctoria", "light": ["Full sun"], "aliases": ["Plains Coreopsis Tinctoria"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "2a–11b"},
  {"botanical": "Conoclinium coelestinum", "slug": "conoclinium-coelestinum", "light": ["Full sun", "Part shade"], "aliases": ["Blue Mist Flower"], "soil": ["Moist", "Tolerates occasional flooding"], "zones": "5a–10b"},
  {"botanical": "Begonia grandis", "slug": "begonia-grandis", "light": ["Dappled light", "Deep shade", "Part shade"], "aliases": ["Hardy begonia"], "soil": ["Well-drained", "Moist", "Tolerates occasional wet soil"], "zones": "6a–9b"},
  {"botanical": "Iris sibirica", "slug": "iris-sibirica", "light": ["Full sun", "Part shade"], "aliases": ["Siberian iris"], "soil": ["Well-drained", "Moist", "Tolerates occasional wet soil"], "zones": "3a–8b"},
  {"botanical": "Aloe vera", "slug": "aloe-vera", "light": ["Full sun", "Part shade"], "soil": ["Well-drained", "Tolerates occasional dryness"], "zones": "10a–12b"},
  {"botanical": "Liriope muscari", "slug": "liriope-muscari", "light": ["Deep shade", "Full sun", "Part shade"], "aliases": ["*Variegated Liriope"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "5a–10b"},
  {"botanical": "Salvia guaranitica", "slug": "salvia-guaranitica", "light": ["Full sun", "Part shade"], "aliases": ["Blue Anise Sage"], "soil": ["Well-drained", "Moist"], "zones": "7b–10b"},
  {"botanical": "Phlox paniculata", "slug": "phlox-paniculata", "light": ["Full sun", "Part shade"], "aliases": ["Wild Purple Phlox Paniculata"], "soil": ["Well-drained", "Moist"], "zones": "4a–8b"},
  {"botanical": "Spigelia marilandica", "slug": "spigelia-marilandica", "light": ["Dappled light", "Deep shade", "Part shade"], "aliases": ["*Spigelia Little Redhead"], "soil": ["Well-drained", "Moist", "Tolerates occasional wet soil"], "zones": "5a–9b"},
  {"botanical": "Berberis eurybracteata", "slug": "berberis-eurybracteata", "light": ["Full sun", "Part shade"], "aliases": ["*Mahonia Soft Caress", "*Soft Caress Mahonia", "Mahonia eurybracteata"], "soil": ["Well-drained"], "zones": "7a–10b"},
  {"botanical": "Abelia x grandiflora", "slug": "abelia-x-grandiflora", "light": ["Full sun", "Part shade"], "aliases": ["*Abelia Funshine", "Glossy abelia"], "soil": ["Well-drained", "Moist"], "zones": "6a–9b"},
  {"botanical": "Abelia chinensis", "slug": "abelia-chinensis", "light": ["Full sun", "Part shade"], "soil": ["Well-drained", "Moist"], "zones": "7a–9b"},
  {"botanical": "Hydrangea serrata", "slug": "hydrangea-serrata", "light": ["Dappled light", "Full sun", "Part shade"], "aliases": ["*Hydrangea - Grayswood"], "soil": ["Well-drained", "Moist"], "zones": "6a–9b"},
  {"botanical": "Hydrangea macrophylla", "slug": "hydrangea-macrophylla", "light": ["Dappled light", "Deep shade", "Part shade"], "soil": ["Well-drained", "Tolerates occasional wet soil"], "zones": "6a–11b"},
  {"botanical": "Lantana camara", "slug": "lantana-camara", "light": ["Full sun"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "7a–11b"},
  {"botanical": "Gaillardia", "slug": "gaillardia", "light": ["Full sun"], "general": true, "aliases": ["Blanket flower gaillardia"], "soil": ["Well-drained"], "zones": "3a–9b"},
  {"botanical": "Liatris", "slug": "liatris", "light": ["Full sun", "Part shade"], "general": true, "aliases": ["Liatris blazing star"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "3a–9b"},
  {"botanical": "Liatris spicata", "slug": "liatris-spicata", "light": ["Full sun"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness", "Tolerates occasional wet soil"], "zones": "3a–8b"},
  {"botanical": "Iris x germanica", "slug": "iris-x-germanica", "light": ["Full sun", "Part shade"], "aliases": ["Bearded German iris", "Bearded iris"], "soil": ["Well-drained", "Tolerates occasional dryness"]},
  {"botanical": "Astilbe japonica", "slug": "astilbe-japonica", "light": ["Dappled light", "Deep shade", "Part shade"], "aliases": ["*Europa Japanese Astilbe"], "soil": ["Well-drained", "Moist"], "zones": "4a–9b"},
  {"botanical": "Leucothoe axillaris", "slug": "leucothoe-axillaris", "light": ["Dappled light", "Deep shade", "Part shade"], "aliases": ["*Margie Leucothoe"], "soil": ["Well-drained", "Moist", "Tolerates occasional wet soil"], "zones": "5a–9b"},
  {"botanical": "Illicium parviflorum", "slug": "illicium-parviflorum", "light": ["Dappled light", "Deep shade", "Part shade"], "aliases": ["*Florida Sunshine Anise"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness", "Tolerates occasional wet soil"], "zones": "6a–9b"},
  {"botanical": "Tradescantia", "slug": "tradescantia", "light": ["Dappled light", "Full sun", "Part shade"], "general": true, "aliases": ["Spiderwort"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "4a–12b"},
  {"botanical": "Forsythia", "slug": "forsythia", "light": ["Full sun", "Part shade"], "general": true, "soil": ["Well-drained"], "zones": "5a–8b"},
  {"botanical": "Rudbeckia fulgida", "slug": "rudbeckia-fulgida", "light": ["Full sun"], "aliases": ["Orange Coneflower"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "3a–9b"},
  {"botanical": "Tricyrtis formosana", "slug": "tricyrtis-formosana", "light": ["Deep shade", "Part shade"], "aliases": ["*Tricyrtis Samurai"], "soil": ["Well-drained", "Moist", "Tolerates occasional wet soil"], "zones": "4a–9b"},
  {"botanical": "Fothergilla 'Mount Airy'", "slug": "fothergilla-mount-airy", "light": ["Full sun", "Part shade"], "aliases": ["Fothergilla major 'Mount Airy' - Mount Airy Fothergilla"], "soil": ["Well-drained", "Moist"], "zones": "5a–9b"},
  {"botanical": "Fothergilla latifolia", "slug": "fothergilla-latifolia", "light": ["Full sun", "Part shade"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness", "Tolerates occasional wet soil"], "zones": "4a–8b"},
  {"botanical": "Dahlia", "slug": "dahlia", "light": ["Full sun", "Part shade"], "general": true, "aliases": ["*Dahlia - Blue Boy Crazylove", "*Dahlia - Alfred Grille", "*Dahlia - Motto"], "soil": ["Well-drained", "Moist"], "zones": "7a–10b"},
  {"botanical": "Lilium", "slug": "lilium", "light": ["Full sun", "Part shade"], "general": true, "aliases": ["*Lililum - Royal Sunset", "*Red lily - backyard, house left"], "soil": ["Well-drained"], "zones": "3a–8b"},
  {"botanical": "Asarum arifolium", "slug": "asarum-arifolium", "light": ["Dappled light", "Part shade"], "aliases": ["Little Brown Jug", "Hexastylis arifolia"], "soil": ["Well-drained", "Moist"], "zones": "5a–9b"},
  {"botanical": "Eurybia divaricata", "slug": "eurybia-divaricata", "light": ["Dappled light", "Deep shade", "Part shade"], "aliases": ["White Wood Aster Divaricatus"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "3a–8b"},
  {"botanical": "Salvia azurea", "slug": "salvia-azurea", "light": ["Full sun", "Part shade"], "aliases": ["Blue Sage Salvia Azurea"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "5a–9b"},
  {"botanical": "Veronica peduncularis", "slug": "veronica-peduncularis", "light": ["Full sun", "Part shade"], "zones": "5b–9b"},
  {"botanical": "Eutrochium fistulosum", "slug": "eutrochium-fistulosum", "light": ["Full sun", "Part shade"], "aliases": ["Hollow Joe Pye Weed"], "soil": ["Moist", "Tolerates occasional wet soil"], "zones": "4a–8b"},
  {"botanical": "Hypericum calycinum", "slug": "hypericum-calycinum", "light": ["Full sun", "Part shade"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "5a–10b"},
  {"botanical": "Alstroemeria", "slug": "alstroemeria", "light": ["Full sun", "Part shade"], "general": true, "aliases": ["Peruvian lily - front yard, right side"], "soil": ["Well-drained", "Moist"], "zones": "7a–10b"},
  {"botanical": "Cornus amomum", "slug": "cornus-amomum", "light": ["Deep shade", "Full sun", "Part shade"], "aliases": ["Silky dogwood"], "soil": ["Moist", "Tolerates occasional wet soil"], "zones": "5a–8b"},
  {"botanical": "Rudbeckia laciniata", "slug": "rudbeckia-laciniata", "light": ["Full sun", "Part shade"], "aliases": ["Cutleaf Coneflower"], "soil": ["Well-drained", "Moist"], "zones": "3a–9b"},
  {"botanical": "Dianthus chinensis", "slug": "dianthus-chinensis", "light": ["Full sun", "Part shade"], "aliases": ["Chinese Pink Dianthus"], "soil": ["Well-drained", "Tolerates occasional dryness"], "zones": "6a–9b"},
  {"botanical": "Amsonia hubrichtii", "slug": "amsonia-hubrichtii", "light": ["Full sun", "Part shade"], "aliases": ["*butterscotch amsonia"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "5a–8b"},
  {"botanical": "Viola tricolor", "slug": "viola-tricolor", "light": ["Full sun", "Part shade"], "aliases": ["*white johnny jump up"], "soil": ["Moist"], "zones": "2a–9b"},
  {"botanical": "Dicliptera squarrosa", "slug": "dicliptera-squarrosa", "light": ["Full sun", "Part shade"], "aliases": ["Humingbird Plant / dicliptera suberecta", "Dicliptera suberecta"], "soil": ["Well-drained", "Tolerates occasional dryness"], "zones": "7a–10b"},
  {"botanical": "Cornus sericea", "slug": "cornus-sericea", "light": ["Full sun", "Part shade"], "aliases": ["*Cornus stolonifera 'Farrow'", "Cornus stolonifera"], "soil": ["Well-drained", "Moist", "Tolerates occasional flooding", "Tolerates occasional dryness", "Tolerates occasional wet soil"], "zones": "2a–7b"},
  {"botanical": "Leucothoe fontanesiana", "slug": "leucothoe-fontanesiana", "light": ["Dappled light", "Deep shade", "Part shade"], "soil": ["Moist", "Tolerates occasional dryness", "Tolerates occasional wet soil"], "zones": "4a–6b"},
  {"botanical": "Liriope", "slug": "liriope", "light": ["Deep shade", "Full sun", "Part shade"], "general": true, "soil": ["Well-drained"], "zones": "4a–10b"},
  {"botanical": "Sedum sarmentosum", "slug": "sedum-sarmentosum", "light": ["Full sun"], "aliases": ["Stringy stonecrop / sedum"], "soil": ["Well-drained", "Tolerates occasional dryness"], "zones": "3a–9b"},
  {"botanical": "Crinum", "slug": "crinum", "light": ["Full sun", "Part shade"], "general": true, "aliases": ["Crinum lily"], "soil": ["Well-drained", "Moist"], "zones": "7a–10b"},
  {"botanical": "Abelia x grandiflora 'Rose Creek'", "slug": "abelia-x-grandiflora-rose-creek", "light": ["Full sun", "Part shade"], "aliases": ["Rose Creek Abelia", "Abelia x chinensis 'Rose Creek'"], "soil": ["Well-drained", "Moist", "Tolerates occasional dryness"], "zones": "6a–9b"},
  {"botanical": "Abelia x grandiflora 'Kaleidoscope'", "slug": "abelia-x-grandiflora-kaleidoscope", "light": ["Full sun", "Part shade"], "soil": ["Well-drained"], "zones": "6a–9b"},
  {"botanical": "Vaccinium", "aliases": ["Blueberry"], "general": true, "light": ["Full sun", "Part shade"], "soil": ["Acidic", "Well-drained", "Moist"], "tip": "Pick full sun for the best berry crop. Check the soil pH before choosing a spot.", "url": "https://site.extension.uga.edu/fultonag/2026/12/growing-backyard-blueberries-sweet-and-simple/", "publisher": "UGA Extension"},
  {"botanical": "Lagerstroemia", "aliases": ["Crape myrtle", "Front crape myrtle"], "general": true, "light": ["Full sun"], "tip": "Pick a variety that fits the space at maturity. Severe topping can cause weak shoots and delay flowering.", "url": "https://site.extension.uga.edu/bartow/crape-myrtle-murder-mystery/", "publisher": "UGA Extension"},
  {"botanical": "Fragaria × ananassa", "aliases": ["Strawberry"], "general": true, "light": ["Full sun"], "soil": ["Well-drained", "Retains moisture"], "tip": "Choose an open, sunny bed with soil that holds moisture without staying soggy.", "url": "https://site.extension.uga.edu/colquittag/files/2023/10/strawberries.pdf", "publisher": "UGA Extension"},
  {"botanical": "Veronica peduncularis 'Georgia Blue'", "aliases": ["Veronica umbrosa 'Georgia Blue'", "Veronica Umbrosia Georgia Blue"], "light": ["Full sun"], "soil": ["Well-drained"], "tip": "Trim back the spent growth after the growing season.", "url": "https://www.rhs.org.uk/plants/98116/veronica-peduncularis-georgia-blue/details", "publisher": "Royal Horticultural Society"},
  {"botanical": "Buddleja × 'Pugster White'", "aliases": ["Pugster White® Butterfly Bush"], "light": ["Full sun"], "soil": ["Well-drained"], "zones": "5–9", "tip": "Keep it out of soggy soil. It reblooms without removing the spent flowers.", "url": "https://www.provenwinnerscolorchoice.com/plant/pugster-white-butterfly-bush/", "publisher": "Proven Winners"},
  {"botanical": "Hibiscus hybrid 'Holy Grail'", "aliases": ["Summerific® Holy Grail Hibiscus"], "light": ["Full sun", "Part sun"], "soil": ["Moist", "Well-drained"], "tip": "Keep it watered in summer. This hardy hibiscus can be slow to emerge in spring.", "url": "https://www.provenwinners.com/p/10988", "publisher": "Proven Winners"},
  {"botanical": "Rubus 'Natchez'", "aliases": ["Rubus fruticosus 'Natchez'", "Natchez Thornless Blackberry"], "light": ["Full sun"], "tip": "Allow room for the upright to spreading canes of this early thornless blackberry.", "url": "https://www.agristarts.com/index.cfm/fuseaction/plants.plantDetail/plant_id/10/typeID/115/index.htm", "publisher": "AgriStarts"},
  {
    botanical:'Lantana', general:true, light:['Full sun'], soil:['Well-drained'],
    tip:'Established plants tolerate drought. Water during prolonged dry spells to keep them blooming.',
    url:'https://hgic.clemson.edu/factsheet/lantana/',publisher:'Clemson Extension'
  },
  {
    botanical:'Prunella vulgaris', aliases:['Self heal medicinal','Self-heal'],general:true,
    light:['Full sun','Part shade'],tip:'Use it as a low cover between taller plants. The flowers attract bees.',
    url:'https://plantfinder.nativeplanttrust.org/plant/Prunella-vulgaris', publisher:'Native Plant Trust'
  },
  {
    botanical:'Pelargonium', aliases:['Citronella geranium','Pelargonium citrosum'],general:true,
    light:['Full sun'],soil:['Well-drained'],tip:'Use a pot with drainage so you can bring it under cover before frost.',
    url:'https://www.rhs.org.uk/plants/pelargonium/growing-guide',publisher:'Royal Horticultural Society'
  },
  {
    botanical:'Louisiana iris hybrids',aliases:['Louisiana flag iris','Louisiana iris'],general:true,
    light:['Full sun','Part shade'],soil:['Moist','Tolerates wet soil'],
    tip:'Choose a spot that stays moist. Rain gardens and pond margins can work well.',
    url:'https://www.lsuagcenter.com/profiles/averywilliams/articles/page1778080943914',publisher:'LSU AgCenter'
  },
  {
    botanical:'Adiantum hispidulum',aliases:['Fern - Rosy Australian Maidenhair','Rosy maidenhair fern'],
    light:['Part shade','Deep shade'],soil:['Moist','Well-drained'],
    tip:'Choose a sheltered spot where the soil holds moisture without staying waterlogged.',
    url:'https://www.rhs.org.uk/plants/445/adiantum-hispidulum/details',publisher:'Royal Horticultural Society'
  },
  {
    botanical:'Agarista populifolia',aliases:['Florida Leucothoe','Florida hobblebush'],
    light:['Part shade','Deep shade'],soil:['Acidic','Moist','Rich in organic matter'],zones:'7a–9b',
    tip:'Leave room for the shrub to widen as it sends up new shoots around the original plant.',
    url:'https://hgic.clemson.edu/factsheet/florida-leucothoe/',publisher:'Clemson Extension'
  },
  {
    botanical:'Acanthus',aliases:["Bear's Breeches",'Bear’s breeches / Acanthus'],general:true,
    light:['Full sun','Part shade'],soil:['Well-drained'],
    tip:'Give it room to spread and avoid sites that stay wet through winter.',
    url:'https://www.rhs.org.uk/plants/acanthus',publisher:'Royal Horticultural Society'
  },
  {
    botanical:'Amaranthus',aliases:['Red Amaranth','Red Amaranth - front yard, right side'],general:true,
    light:['Full sun'],soil:['Well-drained'],
    tip:'Use a warm, sunny spot for strong foliage color. Wait until frost danger is past.',
    url:'https://www.rhs.org.uk/plants/amaranthus',publisher:'Royal Horticultural Society'
  },
  {
    botanical:'Fragaria vesca',aliases:['Alpine strawberry'],light:['Full sun','Part shade'],
    soil:['Moist','Well-drained'],
    tip:'Choose sun for the best light. Woodland varieties such as Golden Alexandra can grow and fruit in part shade.',
    url:'https://www.rhs.org.uk/garden-inspiration/grow-your-own/crops-for-shade',publisher:'Royal Horticultural Society'
  },
  {
    botanical:'Aster and related genera',aliases:['Aster','Asters'],general:true,
    light:['Full sun','Part shade'],tip:'Most asters flower more heavily in sun. Choose a woodland type for a shadier spot.',
    url:'https://www.rhs.org.uk/plants/aster/growing-guide',publisher:'Royal Horticultural Society'
  },
  {
    botanical:'Colocasia, Alocasia and Xanthosoma',aliases:['Elephant ears','Elephant ears - front yard, right side'],general:true,
    light:['Part shade','Full sun varies by variety'],
    tip:'Many elephant ears take part shade. Dark-leaved types often color best in more sun. Check the variety before choosing a spot.',
    url:'https://hort.extension.wisc.edu/articles/elephant-ears-colocasia-alocasia-and-xanthosoma/',publisher:'UW–Madison Extension'
  },
  {
    botanical:'Achillea',aliases:['Pink yarrow','Yarrow'],general:true,
    light:['Full sun'],soil:['Well-drained','Tolerates dry soil'],
    tip:'Choose an open, sunny spot. Avoid ground that stays soggy.',
    url:'https://www.rhs.org.uk/plants/achillea',publisher:'Royal Horticultural Society'
  },
  {
    botanical:"Persicaria microcephala 'Red Dragon'",aliases:['Red dragon persecaria','Persicaria Red Dragon'],
    light:['Full sun','Part shade'],soil:['Moist','Well-drained'],
    tip:'Use it for foliage color in a border where the soil stays evenly moist.',
    url:'https://www.rhs.org.uk/plants/152665/persicaria-microcephala-red-dragon/details',publisher:'Royal Horticultural Society'
  },
  {
    botanical:'Consolida ajacis',aliases:['Rocket Larkspur','Delphinium ajacis'],
    light:['Full sun'],
    url:'https://navigate.botanicgardens.org/weboi/oecgi2.exe/INET_ECM_DispPl?DETAIL=1&NAMENUM=34954',publisher:'Denver Botanic Gardens'
  },
  {
    botanical:"Iris 'Cast a Spell'",aliases:['Small World ‘Cast a Spell’ iris'],
    light:['Full sun'],soil:['Well-drained'],
    tip:'Use an open sunny spot for this tall bearded iris. Avoid burying the rhizome deeply.',
    url:'https://www.rhs.org.uk/plants/228164/iris-cast-a-spell-tb/details',publisher:'Royal Horticultural Society'
  },
  {
    botanical:"Ilex 'Nellie R. Stevens'",aliases:['Nellie R. Stevens holly','Carport holly','Holly'],
    slug:'ilex-nellie-r-stevens',light:['Full sun','Part shade'],soil:['Acidic','Well-drained'],
    tip:'In a hot spot, some afternoon protection can help reduce leaf scorch.'
  },
  {
    botanical:'Ilex vomitoria',aliases:['Yaupon holly'],slug:'ilex-vomitoria',
    light:['Full sun','Part shade','Deep shade'],tip:'A brighter site produces denser foliage and tends to improve fruiting.'
  },
  {
    botanical:'Quercus nigra',aliases:['Water oak'],slug:'quercus-nigra',
    light:['Full sun','Part shade'],soil:['Moist','Adapts to a range of soils']
  },
  {
    botanical:'Juniperus virginiana',aliases:['Eastern redcedar'],slug:'juniperus-virginiana',
    light:['Full sun','Part shade'],soil:['Well-drained']
  },
  {
    botanical:'Myrica cerifera',aliases:['Southern wax myrtle','Morella cerifera'],slug:'myrica-cerifera',
    light:['Full sun','Part shade'],soil:['Moist','Tolerates wet or dry soil after establishment']
  },
  {
    botanical:'Acer rubrum',aliases:['Red maple'],slug:'acer-rubrum',
    light:['Full sun','Part shade'],soil:['Moist']
  },
  {
    botanical:'Quercus rubra',aliases:['Northern red oak'],slug:'quercus-rubra',
    light:['Full sun','Part shade'],soil:['Moist','Well-drained']
  },
  {
    botanical:'Quercus falcata',aliases:['Southern red oak'],slug:'quercus-falcata',
    light:['Full sun','Part shade'],soil:['Acidic','Moist','Well-drained']
  }
];

const toolboxOrigin='https://plants.ces.ncsu.edu';
const possibleIdentities=new Map([
  ['asparagus fern',[
    ['Asparagus densiflorus','https://hort.extension.wisc.edu/articles/asparagus-fern-asparagus-densiflorus/'],
    ['Asparagus setaceus','https://plant-directory.ifas.ufl.edu/plant-directory/asparagus-setaceus/']
  ]],
  ['creeping st john s wort',[
    ['Hypericum reptans','https://www.rhs.org.uk/plants/hypericum'],
    ['Hypericum calycinum',toolboxOrigin+'/plants/hypericum-calycinum/']
  ]],
  ['spider lily',[
    ['Hymenocallis','https://plants.ces.ncsu.edu/plants/hymenocallis-crassifolia/'],
    ['Lycoris','https://plants.ces.ncsu.edu/plants/lycoris/']
  ]],
  ['evening primrose',[
    ['Common evening primrose','https://www.rhs.org.uk/plants/86498/oenothera-biennis/details'],
    ['Showy evening primrose',toolboxOrigin+'/plants/oenothera-speciosa/']
  ]],
  ['red oak',[
    ['Northern red oak',toolboxOrigin+'/plants/quercus-rubra/'],
    ['Southern red oak',toolboxOrigin+'/plants/quercus-falcata/']
  ]],
  ['magnolia',[
    ['Compare magnolia species','https://hgic.clemson.edu/factsheet/magnolia/'],
    ['Southern magnolia',toolboxOrigin+'/plants/magnolia-grandiflora/']
  ]]
]);
// Keep the gardener's reviewed names and cultivar notes ahead of broader profiles.
plantCareProfiles.push({
  botanical:"Azalea x 'Gumpo White'",aliases:['Gumpo White Azalea'],light:['Part sun'],soil:['Well-drained','Moist'],
  tip:'Give this shallow-rooted azalea morning sun and shelter from the strongest afternoon heat. Thin stray stems after flowering.',
  url:'https://servescape.com/products/azalea-gumpo-white',publisher:'ServeScape'
});
// Cultivar dimensions are a nursery projection, never a mature crown for the map.
const originalProfiles = [...plantCareProfiles];
// Preserve first-match precedence when two profiles share a botanical name.
const originalByBotanical=new Map();
for(const profile of originalProfiles){
  const key=plantKey(profile.botanical);
  if(!originalByBotanical.has(key))originalByBotanical.set(key,profile);
}
const indexedMaples=new Map(mapleLibrary.map(r=>[plantKey(r.botanical),r]));
for(const prior of regionalPlants){
  const ref=indexedMaples.get(plantKey(prior.botanical));
  if(!ref)continue;
  // Preserve existing local covers and source slugs for photo attribution.
  if(prior.gallery?.length){
    ref.gallery=[...prior.gallery,...ref.gallery.filter(row=>!prior.gallery.some(p=>p[6]===row[6]))];
    ref.photo=ref.gallery[0];ref.cover=prior.cover||prior.slug;ref.slug=prior.slug;
  }
}
for (const ref of [...regionalPlants.filter(r=>!indexedMaples.has(plantKey(r.botanical))),...mapleLibrary]) {
  const existing=originalByBotanical.get(plantKey(ref.botanical));
  if(existing){
    existing.regional=ref;
    existing.zones ||= ref.zones;
    if(!existing.soil?.length||existing.soil.every(v=>v==='Well-drained'))existing.soil=[...new Set([...(existing.soil??[]),...ref.soil])];
    if(!existing.light?.length)existing.light=ref.light;
  }else{
    plantCareProfiles.push({botanical:ref.botanical,aliases:[ref.name],slug:ref.slug,
      light:ref.light,soil:ref.soil,zones:ref.zones,regional:ref,general:!ref.slug.includes('-')});
  }
}
// A photo reference is intentionally separate from size and care data.
const pictureExamples={
  'Fragaria × ananassa':'fragaria-x-ananassa',
  "Veronica peduncularis 'Georgia Blue'":'veronica-peduncularis',
  "Buddleja × 'Pugster White'":'buddleja-davidii',
  "Hibiscus hybrid 'Holy Grail'":'hibiscus-moscheutos',
  "Rubus 'Natchez'":'rubus-fruticosus',
  'Lantana':'lantana-camara','Louisiana iris hybrids':'louisiana-iris',
  'Acanthus':'acanthus-mollis','Amaranthus':'amaranthus-cruentus',
  'Aster and related genera':'symphyotrichum-novae-angliae',
  'Colocasia, Alocasia and Xanthosoma':'colocasia-esculenta',
  "Iris 'Cast a Spell'":'iris-x-germanica'
};
for(const p of originalProfiles){
  if(p.regional)continue;
  const slug=pictureExamples[p.botanical];
  p.photoExample=slug?[...regionalPlants,...referenceGalleries].find(r=>r.slug===slug):
    referenceGalleries.find(r=>r.botanical===p.botanical);
}
export function expandPlantCatalog(list){
  const existing=new Set(list.map(row=>plantKey(row[1])));
  for(const ref of regionalPlants){
    if(!ref.place || ref.slug==='thuja-green-giant' || existing.has(plantKey(ref.botanical)))continue;
    // Map symbols represent the upper end of the mature size range.
    list.push([ref.name,ref.botanical,Math.max(...ref.height),Math.max(...ref.width),ref.kind,!!ref.leaf?.includes('Evergreen')]);
  }
}
const careByName=new Map();
const careByProfileKey=new Map();
for(const profile of plantCareProfiles){
  const key=plantKey(profile.botanical);
  careByProfileKey.set(key,profile);
  careByName.set(key,{profile,specific:!profile.general});
  for(const alias of profile.aliases??[]){
    const cultivar=alias.startsWith('*');
    if(originalProfiles.includes(profile)||(!careByName.has(plantKey(alias))&&!possibleIdentities.has(plantKey(alias))))careByName.set(plantKey(alias),{profile,specific:!cultivar&&!profile.general});
  }
}
for(const [key,profile] of careByProfileKey)careByName.set(key,{profile,specific:!profile.general});
careByName.set(plantKey("Thuja standishii x plicata 'Green Giant'"),careByName.get(plantKey("Thuja 'Green Giant'")));
const parentsByGenus=new Map();
for(const profile of [...plantCareProfiles].sort((a,b)=>b.botanical.length-a.botanical.length)){
  const prefix=plantKey(profile.botanical)+' ',genus=prefix.slice(0,prefix.indexOf(' '));
  if(!parentsByGenus.has(genus))parentsByGenus.set(genus,[]);
  parentsByGenus.get(genus).push({prefix,profile});
}

export function plantCareFor(plant){
  const linked=careByProfileKey.get(plant.careProfileKey);
  if(linked)return {profile:linked,specific:!linked.general&&plant.careProfileSpecific!==false};
  const botanical=plantKey(plant.botanical);
  const direct=careByName.get(botanical);
  if(direct)return direct;
  if(botanical){
    const genus=botanical.split(' ',1)[0];
    const parent=parentsByGenus.get(genus)?.find(row=>botanical.startsWith(row.prefix))?.profile;
    if(parent)return {profile:parent,specific:false};
    // A supplied scientific name takes precedence over an ambiguous common name.
    return null;
  }
  return careByName.get(plantKey(plantGroupName(plant.name)))??null;
}
export function plantWaterLevel(profile){
  if(profile.slug==='camellia-reticulata'||profile.slug==='salvia-splendens')return 'Regular';
  const soil=profile.soil??[];
  return [soil.some(value=>value==='Moist')?'Moist':'',
    soil.some(value=>/dry|drought/i.test(value))||profile.regional?.resists?.some(v=>['Drought','Dry Soil'].includes(v))?'Tolerates dry soil':'',
    soil.some(value=>/wet|flood|standing water/i.test(value))?'Tolerates wet soil':''].filter(Boolean).join(' / ');
}
export function plantCareChoices(){
  return plantCareProfiles.map(profile=>{
    const aliases=(profile.aliases??[]).filter(alias=>!alias.startsWith('*'));
    const name=aliases[0]??profile.botanical;
    return {name,botanical:profile.botanical,aliases,
      care:{profile,specific:!profile.general}};
  });
}
// Defaults for planning a nursery-stock purchase, in inches. An actual
// root ball measurement always supersedes the size class. No crown data.
export const treeStockDefaults={
  'quercus-texana':24,'quercus-rubra':24,'quercus-falcata':24,'quercus-nigra':24,
  'magnolia-grandiflora':24,'acer-rubrum':20,'prunus-x-yedoensis':18,
  'cercis-canadensis':14,'cornus-florida':14,'acer-palmatum':12,'amelanchier':14,
  'prunus-caroliniana':16,'lagerstroemia-indica':16,'ilex-nellie-r-stevens':16,
  'ilex-vomitoria':12,'juniperus-virginiana':16
};
export function spacingProfile(plant,care=plantCareFor(plant)){
  const kind=plant.kind;
  const slug=care?.profile.slug??(plantKey(plant.botanical)==='lagerstroemia'?'lagerstroemia-indica':null);
  const stock=kind==='tree'?treeStockDefaults[slug]??18:
    ({shrub:10,grass:6,fern:6,mass:3,perennial:4})[kind]??6;
  return {kind,name:plant.name,stock};
}
export function hasTreeClearanceOverride(p){
  return Number.isFinite(p.treeClearance)&&(p.treeClearanceManual||p.treeClearance!==12);
}
export function hasShrubClearanceOverride(p){
  return Number.isFinite(p.clearance)&&(p.shrubClearanceManual||p.clearance!==4);
}
// A screening model for establishment today. Diameter classes are rough
// fallbacks, never inferred from canopy spread. Proposed trees are young stock.
export function rootSource(tree){
  // Relative pressure, scaled to a short, local zone for smaller plantings.
  // Width is a proxy for establishment, not a measured root system.
  if(tree.kind&&tree.kind!=='tree'){
    const shrub=tree.kind==='shrub',mass=tree.kind==='mass';
    const width=Math.max(.4,Number(tree.width)||(shrub?4:1.5));
    const scale=shrub?Math.min(5,.85+.42*width):Math.min(mass?2.5:1.6,.45+.3*width);
    const weight=shrub?Math.min(.48,.16+.04*width):Math.min(mass?.09:.14,.04+.026*width);
    return {tree,x:tree.x,y:tree.y,scale2:scale*scale,weight};
  }
  const measured=Number.isFinite(tree.trunkDiameter)&&tree.trunkDiameter>0;
  const diameter=measured?tree.trunkDiameter:tree.status==='proposed'?2:
    tree.height>=70?26:tree.height>=40?18:tree.height>=20?10:tree.height>0?4:12;
  const scale=5*diameter/12;
  return {tree,x:tree.x,y:tree.y,diameter,measured,scale2:scale*scale};
}
// Smooth, additive proximity index. Five diameters is a length scale,
// not a measured root extent. Unitless weights and bands are display choices.
export function rootInfluence(source,x,y){
  const dx=x-source.x,dy=y-source.y;
  const w=source.scale2/(source.scale2+dx*dx+dy*dy);
  return (source.weight??1)*w*w;
}
export function rootPressure(sources,x,y){
  let sum=0;
  for(const source of sources)sum+=rootInfluence(source,x,y);
  return sum;
}
export function rootBand(value){
  return value>=.5?'Very high':value>=.25?'High':value>=.06?'Moderate':'Lower';
}
// Planning assumptions, in feet. Trunk radius approximates the bark line
// from DBH, so the gardener still needs to check the flare and surface roots.
// Penn State's soft landings guidance describes hand-planted plugs. UGA's
// shade guidance concerns major roots, not a universal shrub spacing rule.
// Reserve the conservative five-diameter buffer for new tree excavation.
export function plantingSetback(tree,candidate){
  if(tree.kind&&tree.kind!=='tree'){
    const shrub=tree.kind==='shrub';
    const stock=candidate.stock??spacingProfile(candidate).stock;
    const hole=stock/(candidate.kind==='tree'||candidate.kind==='shrub'?12:24);
    const width=Math.max(.4,Number(tree.width)||(shrub?4:1.5));
    const pocket=shrub?Math.min(4,.5+width*.32):Math.min(1.5,.2+width*.22);
    return {radius:pocket+hole,reason:'Plant base and planting hole'};
  }
  if(candidate.kind==='tree'&&hasTreeClearanceOverride(tree))return {radius:tree.treeClearance,reason:'Tree override'};
  if(candidate.kind==='shrub'&&hasShrubClearanceOverride(tree))return {radius:tree.clearance,reason:'Shrub override'};
  const {diameter,measured}=rootSource(tree);
  const stock=candidate.stock??spacingProfile(candidate).stock;
  const bark=diameter/24;
  const woody=candidate.kind==='tree'||candidate.kind==='shrub';
  const holeRadius=woody?stock/12:stock/24;
  const buffer=candidate.kind==='tree'?Math.max(bark+4,5*diameter/12):
    bark+(woody?4:3);
  const radius=buffer+holeRadius;
  return {radius,fromBark:radius-bark,
    reason:(measured?diameter+' in trunk':'Estimated trunk')+' · '+stock+' in root ball'};
}
export function plantCareSource(profile){
  if(profile.regional?.maple)return {url:profile.regional.maple.url,label:'Maple Ridge Nursery'};
  return {
    url:profile.url??toolboxOrigin+'/plants/'+profile.slug+'/',
    label:profile.publisher??'NC State Extension'
  };
}
function careLookupName(plant){
  const name=String(plant.botanical||plant.name||'').trim();
  if(!name||/^(?:(?:tree|shrub|small planting|rear woodland canopy) \d+|unnamed plant|custom plant)$/i.test(name))return '';
  return plant.botanical?name:plantGroupName(name)
    .replace(/^(?:rear|front|carport)\s+/i,'')
    .replace(/\s+-\s+(?:front yard|backyard).*$/i,'');
}
export function plantCareSearch(plant){
  const query=careLookupName(plant);
  return query?toolboxOrigin+'/find_a_plant/?'+new URLSearchParams({q:query}):null;
}
export function plantIdentityReferences(plant){
  return possibleIdentities.get(plantKey(careLookupName(plant)))??[];
}
