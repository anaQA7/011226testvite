import { Calendar, Users, Home, DollarSign, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { FilterState } from "@/types/property";
import { useState } from "react";
import { format } from "date-fns";

interface FilterBarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

const propertyTypes = ["Villa", "Apartment", "House", "Cabin", "Loft", "Cottage", "Bungalow", "Penthouse"];
const amenitiesList = ["WiFi", "Pool", "Kitchen", "Parking", "Air Conditioning", "Gym", "Hot Tub", "Beach Access"];

export function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const [guestCount, setGuestCount] = useState(filters.guests);

  const hasActiveFilters = 
    filters.dateRange.from || 
    filters.guests > 1 || 
    filters.propertyTypes.length > 0 || 
    filters.priceRange[0] > 0 || 
    filters.priceRange[1] < 1000 ||
    filters.amenities.length > 0;

  return (
    <div className="bg-white shadow-lg rounded-2xl p-4 flex items-center gap-3 overflow-x-auto">
      {/* Dates Filter */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={`rounded-full px-6 h-12 transition-smooth hover:bg-[#E8F3F1] ${
              filters.dateRange.from ? "bg-[#E8F3F1] border-[#FF5A5F]" : ""
            }`}
          >
            <Calendar className="h-4 w-4 mr-2" />
            {filters.dateRange.from ? (
              filters.dateRange.to ? (
                <>
                  {format(filters.dateRange.from, "MMM d")} - {format(filters.dateRange.to, "MMM d")}
                </>
              ) : (
                format(filters.dateRange.from, "MMM d")
              )
            ) : (
              "Dates"
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <CalendarComponent
            mode="range"
            selected={{ from: filters.dateRange.from, to: filters.dateRange.to }}
            onSelect={(range) =>
              onFiltersChange({
                ...filters,
                dateRange: { from: range?.from, to: range?.to },
              })
            }
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>

      {/* Guests Filter */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={`rounded-full px-6 h-12 transition-smooth hover:bg-[#E8F3F1] ${
              filters.guests > 1 ? "bg-[#E8F3F1] border-[#FF5A5F]" : ""
            }`}
          >
            <Users className="h-4 w-4 mr-2" />
            {filters.guests > 1 ? `${filters.guests} Guests` : "Guests"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Number of Guests</label>
              <div className="flex items-center gap-4 mt-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    const newValue = Math.max(1, guestCount - 1);
                    setGuestCount(newValue);
                    onFiltersChange({ ...filters, guests: newValue });
                  }}
                >
                  -
                </Button>
                <span className="font-medium font-['JetBrains_Mono']">{guestCount}</span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    const newValue = Math.min(16, guestCount + 1);
                    setGuestCount(newValue);
                    onFiltersChange({ ...filters, guests: newValue });
                  }}
                >
                  +
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {/* Property Type Filter */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={`rounded-full px-6 h-12 transition-smooth hover:bg-[#E8F3F1] ${
              filters.propertyTypes.length > 0 ? "bg-[#E8F3F1] border-[#FF5A5F]" : ""
            }`}
          >
            <Home className="h-4 w-4 mr-2" />
            {filters.propertyTypes.length > 0 ? `${filters.propertyTypes.length} Types` : "Property Type"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-72">
          <div className="space-y-3">
            <label className="text-sm font-medium">Property Types</label>
            <div className="grid grid-cols-2 gap-3">
              {propertyTypes.map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox
                    id={type}
                    checked={filters.propertyTypes.includes(type)}
                    onCheckedChange={(checked) => {
                      const newTypes = checked
                        ? [...filters.propertyTypes, type]
                        : filters.propertyTypes.filter((t) => t !== type);
                      onFiltersChange({ ...filters, propertyTypes: newTypes });
                    }}
                  />
                  <label htmlFor={type} className="text-sm cursor-pointer">
                    {type}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {/* Price Range Filter */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={`rounded-full px-6 h-12 transition-smooth hover:bg-[#E8F3F1] ${
              filters.priceRange[0] > 0 || filters.priceRange[1] < 1000 ? "bg-[#E8F3F1] border-[#FF5A5F]" : ""
            }`}
          >
            <DollarSign className="h-4 w-4 mr-2" />
            {filters.priceRange[0] > 0 || filters.priceRange[1] < 1000
              ? `$${filters.priceRange[0]} - $${filters.priceRange[1]}`
              : "Price Range"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80">
          <div className="space-y-4">
            <label className="text-sm font-medium">Price Range per Night</label>
            <Slider
              min={0}
              max={1000}
              step={50}
              value={filters.priceRange}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, priceRange: value as [number, number] })
              }
              className="w-full"
            />
            <div className="flex justify-between text-sm font-['JetBrains_Mono']">
              <span>${filters.priceRange[0]}</span>
              <span>${filters.priceRange[1]}</span>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {/* Amenities Filter */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={`rounded-full px-6 h-12 transition-smooth hover:bg-[#E8F3F1] ${
              filters.amenities.length > 0 ? "bg-[#E8F3F1] border-[#FF5A5F]" : ""
            }`}
          >
            <Wind className="h-4 w-4 mr-2" />
            {filters.amenities.length > 0 ? `${filters.amenities.length} Amenities` : "Amenities"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-72">
          <div className="space-y-3">
            <label className="text-sm font-medium">Amenities</label>
            <div className="grid grid-cols-2 gap-3">
              {amenitiesList.map((amenity) => (
                <div key={amenity} className="flex items-center space-x-2">
                  <Checkbox
                    id={amenity}
                    checked={filters.amenities.includes(amenity)}
                    onCheckedChange={(checked) => {
                      const newAmenities = checked
                        ? [...filters.amenities, amenity]
                        : filters.amenities.filter((a) => a !== amenity);
                      onFiltersChange({ ...filters, amenities: newAmenities });
                    }}
                  />
                  <label htmlFor={amenity} className="text-sm cursor-pointer">
                    {amenity}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          onClick={() =>
            onFiltersChange({
              dateRange: { from: undefined, to: undefined },
              guests: 1,
              propertyTypes: [],
              priceRange: [0, 1000],
              amenities: [],
            })
          }
          className="rounded-full px-6 h-12 text-[#FF5A5F] hover:bg-[#FF5A5F]/10"
        >
          Clear All
        </Button>
      )}
    </div>
  );
}
