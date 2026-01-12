import { Property } from "@/types/property";
import { Star, Heart, Users, Bed, Bath } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

interface PropertyCardProps {
  property: Property;
  onCardClick: (property: Property) => void;
  onWishlistToggle: (propertyId: string) => void;
  isWishlisted: boolean;
  isHighlighted?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export function PropertyCard({
  property,
  onCardClick,
  onWishlistToggle,
  isWishlisted,
  isHighlighted,
  onMouseEnter,
  onMouseLeave,
}: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className={`bg-white rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.08)] cursor-pointer transition-smooth ${
        isHighlighted ? "ring-2 ring-[#FF5A5F]" : ""
      }`}
      onClick={() => onCardClick(property)}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Image Section */}
      <div className="relative h-64 overflow-hidden group">
        <img
          src={property.images[currentImageIndex]}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Image Navigation Dots */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {property.images.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImageIndex(index);
                }}
                className={`h-1.5 rounded-full transition-all ${
                  index === currentImageIndex ? "w-6 bg-white" : "w-1.5 bg-white/60"
                }`}
              />
            ))}
          </div>
        )}

        {/* Wishlist Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation();
            onWishlistToggle(property.id);
          }}
          className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white transition-smooth"
        >
          <Heart
            className={`h-5 w-5 transition-smooth ${
              isWishlisted ? "fill-[#FF5A5F] text-[#FF5A5F]" : "text-gray-600"
            }`}
          />
        </motion.button>

        {/* Superhost Badge */}
        {property.isSuperhost && (
          <Badge className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#2B2B2B] border-none">
            Superhost
          </Badge>
        )}
      </div>

      {/* Content Section */}
      <div className="p-5">
        {/* Location & Rating */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-[#2B2B2B] font-['Fraunces'] leading-tight mb-1">
              {property.title}
            </h3>
            <p className="text-sm text-gray-500">
              {property.location.city}, {property.location.country}
            </p>
          </div>
          <div className="flex items-center gap-1 ml-2 flex-shrink-0">
            <Star className="h-4 w-4 fill-[#FF5A5F] text-[#FF5A5F]" />
            <span className="text-sm font-medium">{property.rating}</span>
            <span className="text-sm text-gray-500">({property.reviewCount})</span>
          </div>
        </div>

        {/* Property Details */}
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{property.guests}</span>
          </div>
          <div className="flex items-center gap-1">
            <Bed className="h-4 w-4" />
            <span>{property.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="h-4 w-4" />
            <span>{property.bathrooms}</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-1 pt-3 border-t border-gray-100">
          <span className="text-xl font-semibold font-['JetBrains_Mono'] text-[#2B2B2B]">
            ${property.price}
          </span>
          <span className="text-sm text-gray-500">/ night</span>
        </div>
      </div>
    </motion.div>
  );
}
