// The Pages edition initializes this bridge after authenticating. The local
// edition leaves it unset and continues to use its own origin and files.
export let pagesGarden=null;
export function usePagesGarden(runtime){
  pagesGarden=runtime;
}
export function gardenFetch(path,options){
  return pagesGarden?pagesGarden.request(path,options):fetch(new URL(path,location.href),options);
}
