import { CityLocation } from '../types/airQuality';

export const SUPPORTED_CITIES: CityLocation[] = [
  {
    id: 'delhi',
    name: 'Delhi NCR',
    state: 'Delhi',
    country: 'India',
    latitude: 28.6139,
    longitude: 77.2090,
    cpcbStation: 'Anand Vihar / Mandir Marg CAAQMS',
    populationTier: 'Mega City (33M+)',
    typicalAqiRange: [180, 420],
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    latitude: 19.0760,
    longitude: 72.8777,
    cpcbStation: 'Bandra Kurla Complex (BKC) CAAQMS',
    populationTier: 'Tier 1 Coastal Metro (21M+)',
    typicalAqiRange: [110, 260],
  },
  {
    id: 'nashik',
    name: 'Nashik',
    state: 'Maharashtra',
    country: 'India',
    latitude: 19.9975,
    longitude: 73.7898,
    cpcbStation: 'Ambad MIDC / Gangapur CAAQMS',
    populationTier: 'Tier 2 Industrial/Horticultural (2.2M+)',
    typicalAqiRange: [85, 175],
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    latitude: 12.9716,
    longitude: 77.5946,
    cpcbStation: 'BTM Layout / City Railway CAAQMS',
    populationTier: 'Tech Hub Metro (14M+)',
    typicalAqiRange: [60, 140],
  },
];

export const DEFAULT_CITY = SUPPORTED_CITIES[0]; // Delhi NCR
