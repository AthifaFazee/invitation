import React from 'react';
import { GalleryPhoto } from '../../types';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface GalleryLightboxProps {
  photo: GalleryPhoto;
  allPhotos: GalleryPhoto[];
  onClose: () => void;
  onSelectPhoto: (photo: GalleryPhoto) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  photo,
  allPhotos,
  onClose,
  onSelectPhoto,
}) => {
  const currentIndex = allPhotos.findIndex((p) => p.id === photo.id);
  const prevPhoto = currentIndex > 0 ? allPhotos[currentIndex - 1] : null;
  const nextPhoto = currentIndex < allPhotos.length - 1 ? allPhotos[currentIndex + 1] : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#062c24] to-[#031311] border-2 border-palace-gold/50 rounded-3xl p-4 sm:p-6 shadow-gold-glow text-center">
        {/* Close button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Category Header */}
        <div className="flex items-center justify-center gap-2 mb-2 text-palace-gold">
          <ImageIcon className="w-4 h-4" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold">
            {photo.category} • Memory Gallery
          </span>
        </div>

        {/* Framed Image Display */}
        <div className="relative rounded-2xl overflow-hidden border-2 border-palace-gold/40 shadow-lg mb-4 bg-black">
          <img
            src={photo.image}
            alt={photo.title}
            className="w-full h-auto max-h-[50vh] object-contain mx-auto"
          />
        </div>

        {/* Photo Title & Caption */}
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-palace-ivory mb-1">
          {photo.title}
        </h3>
        <p className="text-xs sm:text-sm text-palace-ivory-muted max-w-lg mx-auto mb-4 font-light leading-relaxed">
          {photo.caption}
        </p>

        {/* Photo Navigation */}
        <div className="flex items-center justify-between border-t border-palace-gold/20 pt-3">
          {prevPhoto ? (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onSelectPhoto(prevPhoto);
              }}
              className="flex items-center gap-1.5 text-xs text-palace-gold hover:text-palace-ivory transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
          ) : (
            <div />
          )}

          <span className="text-[11px] text-palace-ivory-muted font-mono">
            {currentIndex + 1} of {allPhotos.length}
          </span>

          {nextPhoto ? (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onSelectPhoto(nextPhoto);
              }}
              className="flex items-center gap-1.5 text-xs text-palace-gold hover:text-palace-ivory transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
};
