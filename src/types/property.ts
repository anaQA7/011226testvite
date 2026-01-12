export interface Property {
  id: string;
  title: string;
  type: string;
  location: {
    city: string;
    country: string;
    lat: number;
    lng: number;
  };
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  guests: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  description: string;
  host: {
    name: string;
    avatar: string;
    verified: boolean;
  };
  isSuperhost: boolean;
  availableDates: string[];
}

export interface FilterState {
  dateRange: {
    from: Date | undefined;
    to: Date | undefined;
  };
  guests: number;
  propertyTypes: string[];
  priceRange: [number, number];
  amenities: string[];
}
