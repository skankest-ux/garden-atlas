import {pagesGarden} from './pages-bridge.js';
export const {lot,aerial,catalog}=pagesGarden.data;
const {zero,east,south}=pagesGarden.data.surveyBasis;
export function survey(x,y){
  return zero.map((origin,i)=>origin+x*(east[i]-origin)+y*(south[i]-origin));
}
