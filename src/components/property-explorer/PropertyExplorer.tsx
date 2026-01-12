import { useState, useMemo } from "react";
import { Property, FilterState } from "@/types/property";
import { mockProperties } from "@/data/mockProperties";
import { SearchInput } from "./SearchInput";
import { FilterBar } from "./FilterBar";
import { MapView } from "./MapView";
import { PropertyCard } from "./PropertyCard";
import { QuickViewModal } from "./QuickViewModal";
import { Map, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

type ViewMode = "split" | "map" | "list";

export function PropertyExplorer() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<FilterState>({
    dateRange: { from: undefined, to: undefined },
    guests: 1,
    propertyTypes: [],
    priceRange: [0, 1000],
    amenities: [],
  });
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [highlightedPropertyId, setHighlightedPropertyId] = useState<string | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [wishlistedIds, setWishlistedIds] = useState<Set<string>>(new Set());

  // Filter properties based on search and filters
  const filteredProperties = useMemo(() => {
    return mockProperties.filter((property) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          property.title.toLowerCase().includes(query) ||
          property.location.city.toLowerCase().includes(query) ||
          property.location.country.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Property type filter
      if (filters.propertyTypes.length > 0 && !filters.propertyTypes.includes(property.type)) {
        return false;
      }

      // Price range filter
      if (property.price < filters.priceRange[0] || property.price > filters.priceRange[1]) {
        return false;
      }

      // Guests filter
      if (property.guests < filters.guests) {
        return false;
      }

      // Amenities filter
      if (filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every((amenity) =>
          property.amenities.includes(amenity)
        );
        if (!hasAllAmenities) return false;
      }

      return true;
    });
  }, [searchQuery, filters]);

  const handleWishlistToggle = (propertyId: string) => {
    setWishlistedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(propertyId)) {
        newSet.delete(propertyId);
      } else {
        newSet.add(propertyId);
      }
      return newSet;
    });
  };

  const handleCardClick = (property: Property) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const handlePinClick = (property: Property) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  return (
    <div className="h-screen flex flex-col bg-[#FDFBF7] noise-texture">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100 px-6 py-4 z-20">
        <div className="max-w-7xl mx-auto flex items-center gap-4 justify-between">
          <div className="flex items-center gap-6 flex-1">
            <h1 className="text-2xl font-bold font-['Fraunces'] text-[#2B2B2B] whitespace-nowrap">
              Explore Stays
            </h1>
            <SearchInput value={searchQuery} onChange={setSearchQuery} />
          </div>

          {/* Mobile View Toggle */}
          <div className="flex lg:hidden gap-2">
            <Button
              variant={viewMode === "map" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("map")}
              className="rounded-full"
            >
              <Map className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="rounded-full"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="max-w-7xl mx-auto mt-4">
          <FilterBar filters={filters} onFiltersChange={setFilters} />
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden relative">
        {/* Desktop: Split View */}
        <div className="hidden lg:flex h-full">
          {/* Map Section - 55% */}
          <div className="w-[55%] h-full border-r border-gray-200">
            <MapView
              properties={filteredProperties}
              onPinClick={handlePinClick}
              onPinHover={setHighlightedPropertyId}
              highlightedPropertyId={highlightedPropertyId}
            />
          </div>

          {/* Cards Section - 45% */}
          <div className="w-[45%] h-full overflow-y-auto p-6 bg-[#FDFBF7]">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                {filteredProperties.length} {filteredProperties.length === 1 ? "property" : "properties"} found
              </p>
            </div>

            <motion.div
              layout
              className="grid grid-cols-1 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredProperties.map((property, index) => (
                  <motion.div
                    key={property.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <PropertyCard
                      property={property}
                      onCardClick={handleCardClick}
                      onWishlistToggle={handleWishlistToggle}
                      isWishlisted={wishlistedIds.has(property.id)}
                      isHighlighted={highlightedPropertyId === property.id}
                      onMouseEnter={() => setHighlightedPropertyId(property.id)}
                      onMouseLeave={() => setHighlightedPropertyId(null)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredProperties.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No properties match your filters</p>
                <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria</p>
              </div>
            )}
          </div>
        </div>

        {/* Mobile: Toggle View */}
        <div className="lg:hidden h-full">
          {viewMode === "map" && (
            <MapView
              properties={filteredProperties}
              onPinClick={handlePinClick}
              onPinHover={setHighlightedPropertyId}
              highlightedPropertyId={highlightedPropertyId}
            />
          )}
          {viewMode === "list" && (
            <div className="h-full overflow-y-auto p-4">
              <div className="mb-4">
                <p className="text-sm text-gray-600">
                  {filteredProperties.length} {filteredProperties.length === 1 ? "property" : "properties"} found
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {filteredProperties.map((property, index) => (
                  <motion.div
                    key={property.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <PropertyCard
                      property={property}
                      onCardClick={handleCardClick}
                      onWishlistToggle={handleWishlistToggle}
                      isWishlisted={wishlistedIds.has(property.id)}
                      isHighlighted={highlightedPropertyId === property.id}
                    />
                  </motion.div>
                ))}
              </div>
              {filteredProperties.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No properties match your filters</p>
                  <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        property={selectedProperty}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setTimeout(() => setSelectedProperty(null), 300);
        }}
        onWishlistToggle={handleWishlistToggle}
        isWishlisted={selectedProperty ? wishlistedIds.has(selectedProperty.id) : false}
      />
    </div>
  );
}
