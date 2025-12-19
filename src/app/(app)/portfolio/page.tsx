"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { X } from "lucide-react";

const categories = [
  "all",
  "wedding",
  "corporate",
  "drone",
  "music",
  "product",
  "portrait",
  "real estate",
  "fashion",
];

export default function PortfolioPage() {
  const [filter, setFilter] = useState("all");
  const [selectedImage, setSelectedImage] = useState<ImagePlaceholder | null>(null);

  const filteredImages =
    filter === "all"
      ? PlaceHolderImages.filter(img => img.id.startsWith('portfolio-'))
      : PlaceHolderImages.filter(
          (img) => img.imageHint.includes(filter) && img.id.startsWith('portfolio-')
        );

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold text-primary">Portfolio</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Explore our collection of creative work.
        </p>
      </div>

      <div className="flex justify-center flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={filter === category ? "default" : "outline"}
            onClick={() => setFilter(category)}
            className="capitalize"
          >
            {category}
          </Button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <AnimatePresence>
          {filteredImages.map((image) => (
            <motion.div
              key={image.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              <Card className="overflow-hidden group hover:shadow-xl transition-shadow">
                <CardContent className="p-0">
                  <div className="aspect-w-3 aspect-h-4 relative">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      data-ai-hint={image.imageHint}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                     <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <p className="text-white font-bold text-lg opacity-0 group-hover:opacity-100 transition-opacity capitalize">{image.imageHint}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      <Dialog open={!!selectedImage} onOpenChange={(isOpen) => !isOpen && setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 border-0">
            {selectedImage && (
                 <div className="relative">
                    <Image
                        src={selectedImage.imageUrl.replace(/\d+\/\d+$/, '1200/800')}
                        alt={selectedImage.description}
                        data-ai-hint={selectedImage.imageHint}
                        width={1200}
                        height={800}
                        className="rounded-lg object-contain"
                    />
                 </div>
            )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
