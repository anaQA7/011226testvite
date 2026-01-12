import { Property } from "@/types/property";
import { MapPin } from "lucide-react";
import { motion } from "framer-motion";

interface MapViewProps {
  properties: Property[];
  onPinClick: (property: Property) => void;
  onPinHover: (propertyId: string | null) => void;
  highlightedPropertyId: string | null;
}

export function MapView({ properties, onPinClick, onPinHover, highlightedPropertyId }: MapViewProps) {
  // Simple static map background - in a real app, this would be an interactive map (Google Maps, Mapbox, etc.)
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-blue-50 to-green-50 overflow-hidden">
      {/* Map Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#94a3b8" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Simulated Map with Property Pins */}
      <div className="relative w-full h-full">
        {properties.map((property, index) => {
          // Calculate pseudo-random positions based on property ID
          const hash = property.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
          const x = 15 + ((hash * 13) % 70);
          const y = 15 + ((hash * 17) % 70);

          const isHighlighted = highlightedPropertyId === property.id;

          return (
            <motion.div
              key={property.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              style={{
                position: "absolute",
                left: `${x}%`,
                top: `${y}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onPinClick(property)}
                onMouseEnter={() => onPinHover(property.id)}
                onMouseLeave={() => onPinHover(null)}
                className={`relative transition-all duration-200 ${
                  isHighlighted ? "z-50" : "z-10"
                }`}
              >
                {/* Price Bubble */}
                <div
                  className={`bg-white rounded-full px-4 py-2 shadow-lg transition-all duration-200 ${
                    isHighlighted
                      ? "bg-[#FF5A5F] text-white scale-110 shadow-xl"
                      : "hover:shadow-xl"
                  }`}
                >
                  <span className="font-semibold font-['JetBrains_Mono'] text-sm">
                    ${property.price}
                  </span>
                </div>

                {/* Pin Point */}
                <div className="absolute left-1/2 -translate-x-1/2 -bottom-2">
                  <MapPin
                    className={`h-5 w-5 transition-colors duration-200 ${
                      isHighlighted ? "text-[#FF5A5F]" : "text-gray-400"
                    }`}
                    fill="currentColor"
                  />
                </div>

                {/* Tooltip on Hover */}
                {isHighlighted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 pointer-events-none"
                  >
                    <div className="bg-white rounded-lg shadow-xl p-3 min-w-[200px]">
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-full h-24 object-cover rounded-md mb-2"
                      />
                      <p className="font-semibold text-sm text-[#2B2B2B] font-['Fraunces']">
                        {property.title}
                      </p>
                      <p className="text-xs text-gray-500">{property.type}</p>
                    </div>
                  </motion.div>
                )}
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      {/* Map Controls (decorative) */}
      <div className="absolute bottom-6 right-6 bg-white rounded-lg shadow-lg p-2 flex flex-col gap-2">
        <button className="w-10 h-10 hover:bg-gray-100 rounded flex items-center justify-center transition-smooth">
          <span className="text-xl font-bold">+</span>
        </button>
        <button className="w-10 h-10 hover:bg-gray-100 rounded flex items-center justify-center transition-smooth">
          <span className="text-xl font-bold">−</span>
        </button>
      </div>
    </div>
  );
}
