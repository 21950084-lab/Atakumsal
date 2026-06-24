export interface Place {
  id: string;
  name: string;
  category: 'yemek' | 'bisiklet' | 'spor' | 'sanat' | 'plaj' | 'park';
  distance: string; // e.g. "450m"
  distanceVal: number; // in meters for sorting
  image: string;
  description: string;
  neighborhoodId: string;
  rating: number;
  workingHours: string;
  amenities: string[];
}

export interface Neighborhood {
  id: string;
  name: string;
  about: string;
  distanceFromStart: number; // in meters, e.g. 900
  nextNeighborhoodName: string;
  nextNeighborhoodDistance: number; // e.g. 970
  places: Place[];
  color?: string; // custom route/identity color (e.g. #82a3bc for Denizevleri)
}

export type ActiveTab = 'kesfet' | 'rehber' | 'favoriler';
