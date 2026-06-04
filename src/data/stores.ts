export type Store = {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
  lat: number;
  lng: number;
};

export const stores: Store[] = [
  {
    id: "1",
    name: "Medik Downtown",
    address: "45 Healthcare Blvd",
    city: "New York, NY",
    phone: "+1 (212) 555-0101",
    hours: "Mon-Sat 8AM-8PM",
    lat: 40.7128,
    lng: -74.006,
  },
  {
    id: "2",
    name: "Medik Westside",
    address: "120 Medical Park Dr",
    city: "Los Angeles, CA",
    phone: "+1 (310) 555-0102",
    hours: "Mon-Fri 9AM-7PM",
    lat: 34.0522,
    lng: -118.2437,
  },
  {
    id: "3",
    name: "Medik Lakeside",
    address: "88 Clinic Road",
    city: "Chicago, IL",
    phone: "+1 (312) 555-0103",
    hours: "Mon-Sat 9AM-6PM",
    lat: 41.8781,
    lng: -87.6298,
  },
  {
    id: "4",
    name: "Medik Bay Area",
    address: "200 Pharma Street",
    city: "San Francisco, CA",
    phone: "+1 (415) 555-0104",
    hours: "Mon-Fri 8AM-6PM",
    lat: 37.7749,
    lng: -122.4194,
  },
];
