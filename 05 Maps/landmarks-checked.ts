// The places a post's map may draw and name (the plan the owner said yes to, 2026-11-24: "a checked list per city with
// real map coordinates", after the AI's own maps put Domino Park in Hialeah and Biscayne Bay on the wrong side of Coral
// Gables). Every point is OpenStreetMap's own, found by name in OSM's search (nominatim.openstreetmap.org, 2026-11-24)
// and kept with its OSM record, so it can be checked again. A landmark not in OSM is not on our maps.
// `frame` is the map's middle and how many meters it shows across, chosen so the landmarks and the water fit.

export interface Landmark {
  name: string;
  /** what the AI draws there, in a few words (never words on it) */
  draw: string;
  lat: number;
  lng: number;
  osm: string;
}
export interface PlaceMap {
  slug: string;
  name: string;
  frame: { lat: number; lng: number; metersAcross: number };
  /** what the place feels like, for the AI's drawing (no names, no words) */
  feel: string;
  landmarks: Landmark[];
}

export const PLACE_MAPS: Record<string, PlaceMap> = {
  aventura: {
    slug: 'aventura',
    name: 'Aventura',
    frame: { lat: 25.9535, lng: -80.1385, metersAcross: 3600 },
    feel: 'tall waterfront condominium towers along the Intracoastal Waterway, marinas with small boats, a golf course, palm-lined boulevards',
    landmarks: [
      { name: 'Aventura Mall', draw: 'a large low shopping mall building with a rounded glass entrance', lat: 25.956946, lng: -80.1430334, osm: 'way/669162095' },
      { name: 'Turnberry Isle', draw: 'a resort hotel beside a golf course with small flags', lat: 25.9615545, lng: -80.1392275, osm: 'node/4314213248' },
      { name: 'Founders Park', draw: 'a small waterside park with palms and a path', lat: 25.9527455, lng: -80.1374687, osm: 'way/204764736' },
    ],
  },
  'coral-gables': {
    slug: 'coral-gables',
    name: 'Coral Gables',
    frame: { lat: 25.7325, lng: -80.268, metersAcross: 4600 },
    feel: 'Mediterranean Revival homes with red tile roofs, tree-lined streets, a historic downtown, lush tropical gardens',
    landmarks: [
      { name: 'Biltmore Hotel', draw: 'a grand Mediterranean hotel with a tall tower and a golf course', lat: 25.7408959, lng: -80.2777056, osm: 'relation/9351650' },
      { name: 'Venetian Pool', draw: 'a rock-walled lagoon pool with a small waterfall and palms', lat: 25.7457795, lng: -80.2731602, osm: 'way/297000205' },
      { name: 'Miracle Mile', draw: 'a short main street of low shops with awnings', lat: 25.7495358, lng: -80.2586471, osm: 'way/627669396' },
      { name: 'University of Miami', draw: 'a university campus with a lake and low buildings', lat: 25.7172725, lng: -80.2787069, osm: 'relation/18035880' },
    ],
  },
  hialeah: {
    slug: 'hialeah',
    name: 'Hialeah',
    frame: { lat: 25.8665, lng: -80.2975, metersAcross: 6600 },
    feel: 'neighborhoods of small single-family homes, a grid of streets, palms, local shops, a canal',
    landmarks: [
      { name: 'Hialeah Park', draw: 'a historic horse racing track oval with a grandstand and flags', lat: 25.8464989, lng: -80.2782776, osm: 'way/463480406' },
      { name: 'Amelia Earhart Park', draw: 'a big park with lakes and trees', lat: 25.8888769, lng: -80.2811507, osm: 'way/146993111' },
      { name: 'Westland Mall', draw: 'a low shopping mall building with a parking lot', lat: 25.8684968, lng: -80.3173241, osm: 'way/435235115' },
      { name: 'Milander Park', draw: 'a city park with ball fields and trees', lat: 25.865484, lng: -80.2849297, osm: 'way/236099865' },
    ],
  },
};
