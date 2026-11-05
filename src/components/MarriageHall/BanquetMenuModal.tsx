import React from 'react';
import { X, Utensils, Sparkles, Check } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface BanquetMenuModalProps {
  onClose: () => void;
}

const MENU_COURSES = [
  {
    category: 'Welcome Drinks & Sharbat',
    items: [
      { name: 'Royal Zafrani & Rose Sharbat', desc: 'Saffron-infused cold milk infused with aromatic organic rose petals.' },
      { name: 'Fresh Mint & Lime Cooler', desc: 'Crisp crushed mint leaves with chilled sparkling citrus.' },
    ],
  },
  {
    category: 'Royal Appetizers',
    items: [
      { name: 'Mughlai Murgh Malai Tikka', desc: 'Tender chicken skewers marinated in rich cream, cardamom, and white pepper.' },
      { name: 'Melt-in-Mouth Galouti Kebab', desc: 'Minced lamb spiced with 32 royal spices on miniature coin parathas.' },
      { name: 'Crispy Saffron Paneer Tikka (Veg)', desc: 'Char-grilled cottage cheese with bell peppers and roasted cumin.' },
    ],
  },
  {
    category: 'Grand Banquet Mains',
    items: [
      { name: 'Awadhi Shahi Dum Biryani', desc: 'Slow-cooked fragrant aged basmati rice layered with saffron, herbs, and tender meat.' },
      { name: 'Nawabi Mutton Korma', desc: 'Velvety slow-simmered rich gravy infused with brown onions, almonds, and kewra.' },
      { name: 'Dal Bukhara / Shahi Makhani (Veg)', desc: 'Black lentils slow-cooked overnight with churned butter and fresh cream.' },
      { name: 'Artisan Bread Basket', desc: 'Freshly baked Garlic Butter Naan, Sheermal, and fluffy Roomali Roti.' },
    ],
  },
  {
    category: 'Royal Confections & Tea',
    items: [
      { name: 'Shahi Tukda with Edible Gold Vark', desc: 'Crispy saffron-soaked bread immersed in rabri and garnished with pistachios.' },
      { name: 'Warm Gulab Jamun & Kesar Kulfi', desc: 'Golden dumplings served alongside rich malai pistachio kulfi.' },
      { name: 'Traditional Kashmiri Kahwah', desc: 'Green tea leaves brewed with crushed green cardamom, cinnamon, and slivered almonds.' },
    ],
  },
];

export const BanquetMenuModal: React.FC<BanquetMenuModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-xl bg-gradient-to-b from-[#062c24] via-[#08382e] to-[#031311] border-2 border-palace-gold/60 rounded-3xl p-6 sm:p-8 shadow-gold-glow text-center my-6">
        {/* Close Button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center justify-center gap-2 mb-2 text-palace-gold">
          <Utensils className="w-4 h-4 text-palace-gold" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold">
            Wedding Banquet Reception
          </span>
          <Sparkles className="w-4 h-4 text-palace-gold" />
        </div>

        <h3 className="font-display text-2xl sm:text-3xl font-bold text-palace-ivory mb-1">
          Royal Feast Menu
        </h3>
        <p className="text-xs text-palace-ivory-muted max-w-md mx-auto mb-6">
          A bespoke culinary celebration prepared with 100% Halal fine ingredients and traditional Muslim hospitality.
        </p>

        {/* Menu Courses List */}
        <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1 text-left mb-6">
          {MENU_COURSES.map((course, idx) => (
            <div key={`course-${idx}`} className="p-4 rounded-2xl bg-black/35 border border-palace-gold/30">
              <h4 className="font-display text-xs font-bold text-palace-gold uppercase tracking-wider mb-2.5 pb-1 border-b border-palace-gold/20 flex items-center justify-between">
                <span>{course.category}</span>
                <Sparkles className="w-3 h-3 text-palace-gold/70" />
              </h4>

              <div className="space-y-2">
                {course.items.map((item, ii) => (
                  <div key={`item-${ii}`} className="flex items-start gap-2 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-palace-gold mt-1.5 flex-shrink-0" />
                    <div>
                      <strong className="text-palace-ivory font-semibold block">{item.name}</strong>
                      <span className="text-[11px] text-palace-ivory-muted">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Dietary assurance note */}
        <div className="p-3 rounded-xl bg-palace-emerald/60 border border-palace-gold/30 text-[11px] text-palace-gold-light mb-6">
          ✨ 100% Certified Halal • Vegetarian, Vegan & Nut-Free options clearly marked at each buffet station.
        </div>

        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="w-full sm:w-auto px-8 py-3 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-xs tracking-wider shadow-gold-glow hover:brightness-110 transition-all"
        >
          Return to Wedding Hall
        </button>
      </div>
    </div>
  );
};
