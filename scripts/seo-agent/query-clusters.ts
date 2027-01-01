export type QueryCluster =
  | "venetia_biography" | "venetia_asquith" | "venetia_edwin"
  | "marriage_conversion" | "later_life_family" | "letters_archive"
  | "edwin_biography" | "edwin_politics" | "precipice"
  | "mosquito_bowl" | "gilded_age" | "jane_cumming" | "age_of_innocence" | "monte_cristo"
  | "out_of_scope";

const VENETIA_CORE_CLUSTERS = new Set<QueryCluster>([
  "venetia_biography",
  "venetia_asquith",
  "venetia_edwin",
  "marriage_conversion",
  "later_life_family",
  "letters_archive",
  "edwin_biography",
  "edwin_politics",
  "precipice",
]);

export const IGNORED_QUERIES = new Set<string>([
  "asquith family",
]);

export const isIgnoredQuery = (query: string) => IGNORED_QUERIES.has(query.toLowerCase().trim());

export function clusterQuery(query: string): QueryCluster {
  const q = query.toLowerCase().trim();
  if (isIgnoredQuery(q)) return "out_of_scope";
  const hasVenetia = /venetia|venitia|venita|benetia|venecia|ventia|stanley/.test(q);
  const hasEdwin = /edwin|montagu|montague/.test(q);
  if (/mosquito bowl|butkovich|mclaughry|schreiner|bauman|george murphy.*(okinawa|mosquito)/.test(q)) return "mosquito_bowl";
  if (/gilded age|peggy scott|bertha russell|george russell/.test(q)) return "gilded_age";
  if (/jane cumming|jane cummins|jane pirie|marianne woods|scotch verdict/.test(q)) return "jane_cumming";
  if (/age of innocence|ellen olenska|newland archer|may welland|edith wharton|manson.mingott|mary mason jones/.test(q)) return "age_of_innocence";
  if (/monte cristo|pierre picaud|francois picaud|françois picaud|chateau d.if|château d.if|abbe faria|abbé faria|edmond dantes|edmond dantès|mercedes herrera|mercédès herrera/.test(q)) return "monte_cristo";
  if (/precipice|robert harris/.test(q)) return "precipice";
  if (/letter|correspond|archive/.test(q) && /(asquith|venetia|stanley)/.test(q)) return "letters_archive";
  if (/marri|wedding|husband|wife|convert|jew|synagogue/.test(q) && (hasVenetia || hasEdwin)) return "marriage_conversion";
  if (/child|daughter|son|grand|after 1915|later life|death|died/.test(q) && hasVenetia) return "later_life_family";
  if (hasVenetia && /asquith/.test(q)) return "venetia_asquith";
  if (/asquith/.test(q) && /(lover|affair|mistress|scandal|love)/.test(q)) return "venetia_asquith";
  if (hasVenetia && hasEdwin) return "venetia_edwin";
  if (hasVenetia) return "venetia_biography";
  if (hasEdwin && /india|declaration|secretary|politic|liberal|cabinet/.test(q)) return "edwin_politics";
  if (hasEdwin) return "edwin_biography";
  return "out_of_scope";
}

export const isRelevantQuery = (query: string) => VENETIA_CORE_CLUSTERS.has(clusterQuery(query));
