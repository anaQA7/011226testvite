import { Property } from "@/types/property";
import { X, Star, Users, Bed, Bath, Share2, Heart, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useState } from "react";

interface QuickViewModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
  onWishlistToggle: (propertyId: string) => void;
  isWishlisted: boolean;
}

export function QuickViewModal({
  property,
  isOpen,
  onClose,
  onWishlistToggle,
  isWishlisted,
}: QuickViewModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!property) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-50 max-h-[90vh] overflow-hidden"
          >
            <div className="bg-white rounded-t-3xl shadow-2xl max-w-6xl mx-auto overflow-hidden">
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
                <div className="flex items-center gap-4">
                  <h2 className="text-2xl font-bold font-['Fraunces'] text-[#2B2B2B]">
                    {property.title}
                  </h2>
                  {property.isSuperhost && (
                    <Badge className="bg-[#E8F3F1] text-[#2B2B2B] border-none">
                      Superhost
                    </Badge>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="rounded-full hover:bg-gray-100"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* Content */}
              <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
                <div className="grid md:grid-cols-2 gap-6 p-6">
                  {/* Image Carousel */}
                  <div className="space-y-4">
                    <div className="relative h-96 rounded-2xl overflow-hidden">
                      <img
                        src={property.images[currentImageIndex]}
                        alt={property.title}
                        className="w-full h-full object-cover"
                      />

                      {/* Navigation Arrows */}
                      {property.images.length > 1 && (
                        <>
                          <button
                            onClick={prevImage}
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-smooth"
                          >
                            <ChevronLeft className="h-5 w-5" />
                          </button>
                          <button
                            onClick={nextImage}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-smooth"
                          >
                            <ChevronRight className="h-5 w-5" />
                          </button>
                        </>
                      )}

                      {/* Image Counter */}
                      <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                        {currentImageIndex + 1} / {property.images.length}
                      </div>
                    </div>

                    {/* Thumbnail Strip */}
                    <div className="flex gap-2 overflow-x-auto pb-2">
                      {property.images.map((image, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden transition-all ${
                            index === currentImageIndex ? "ring-2 ring-[#FF5A5F]" : "opacity-60 hover:opacity-100"
                          }`}
                        >
                          <img src={image} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-6">
                    {/* Location & Rating */}
                    <div>
                      <p className="text-gray-600 mb-2">
                        {property.location.city}, {property.location.country}
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Star className="h-5 w-5 fill-[#FF5A5F] text-[#FF5A5F]" />
                          <span className="font-semibold text-lg">{property.rating}</span>
                          <span className="text-gray-500">({property.reviewCount} reviews)</span>
                        </div>
                      </div>
                    </div>

                    {/* Property Stats */}
                    <div className="flex items-center gap-6 text-gray-600 py-4 border-y border-gray-100">
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5" />
                        <span>{property.guests} guests</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Bed className="h-5 w-5" />
                        <span>{property.bedrooms} bedrooms</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Bath className="h-5 w-5" />
                        <span>{property.bathrooms} bathrooms</span>
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <h3 className="font-semibold text-lg mb-2 font-['Fraunces']">About this place</h3>
                      <p className="text-gray-600 leading-relaxed">{property.description}</p>
                    </div>

                    {/* Amenities */}
                    <div>
                      <h3 className="font-semibold text-lg mb-3 font-['Fraunces']">Amenities</h3>
                      <div className="flex flex-wrap gap-2">
                        {property.amenities.map((amenity) => (
                          <Badge
                            key={amenity}
                            variant="outline"
                            className="px-3 py-1 bg-[#E8F3F1] border-[#E8F3F1] text-[#2B2B2B]"
                          >
                            {amenity}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Host Info */}
                    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                      <Avatar className="h-14 w-14">
                        <AvatarImage src={property.host.avatar} />
                        <AvatarFallback>{property.host.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-semibold text-[#2B2B2B]">Hosted by {property.host.name}</p>
                        {property.host.verified && (
                          <p className="text-sm text-gray-500">Verified Host</p>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4">
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => onWishlistToggle(property.id)}
                        className="flex-1 rounded-xl transition-smooth hover:bg-[#E8F3F1]"
                      >
                        <Heart
                          className={`h-5 w-5 mr-2 transition-smooth ${
                            isWishlisted ? "fill-[#FF5A5F] text-[#FF5A5F]" : ""
                          }`}
                        />
                        {isWishlisted ? "Saved" : "Save"}
                      </Button>
                      <Button
                        variant="outline"
                        size="lg"
                        className="flex-1 rounded-xl transition-smooth hover:bg-[#E8F3F1]"
                      >
                        <Share2 className="h-5 w-5 mr-2" />
                        Share
                      </Button>
                    </div>

                    {/* Booking Section */}
                    <div className="bg-[#E8F3F1] rounded-2xl p-6 space-y-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold font-['JetBrains_Mono'] text-[#2B2B2B]">
                          ${property.price}
                        </span>
                        <span className="text-gray-600">per night</span>
                      </div>
                      <Button
                        size="lg"
                        className="w-full bg-[#FF5A5F] hover:bg-[#FF5A5F]/90 text-white rounded-xl h-14 text-lg font-semibold transition-smooth"
                      >
                        Reserve
                      </Button>
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full rounded-xl transition-smooth hover:bg-white"
                      >
                        <MessageCircle className="h-5 w-5 mr-2" />
                        Contact Host
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
