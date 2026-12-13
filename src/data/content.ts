export const services = [
  {
    id: 'hair-styling',
    name: 'Hair Styling',
    description:
      'Signature blowouts, sculpted updos and effortless waves, finished with a glossing mist for a luminous, camera-ready sheen.',
    price: 'from $75',
    image:
      'https://images.pexels.com/photos/10318048/pexels-photo-10318048.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'hair-coloring',
    name: 'Hair Coloring',
    description:
      'Bespoke balayage, luminous foils and dimensional brunettes — color mapped to your skin tone by our master colorists.',
    price: 'from $140',
    image:
      'https://images.pexels.com/photos/3993297/pexels-photo-3993297.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'facial-treatments',
    name: 'Facial Treatments',
    description:
      'Restorative 24k-gold facials, gentle enzyme peels and deep-hydration rituals performed in our candlelit treatment suites.',
    price: 'from $95',
    image:
      'https://images.pexels.com/photos/12115040/pexels-photo-12115040.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'makeup',
    name: 'Makeup',
    description:
      'Editorial, bridal and evening artistry using luxury skincare-infused cosmetics, tailored to last from first sip to last dance.',
    price: 'from $85',
    image:
      'https://images.pexels.com/photos/33607396/pexels-photo-33607396.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'manicure',
    name: 'Manicure',
    description:
      'Immaculate classic, gel and structured manicures with nurturing cuticle care, served with champagne and quiet sophistication.',
    price: 'from $55',
    image:
      'https://images.pexels.com/photos/7446914/pexels-photo-7446914.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
] as const;

export const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/7750124/pexels-photo-7750124.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Bright, elegant hair salon interior with round mirrors and warm lighting',
  },
  {
    src: 'https://images.pexels.com/photos/10318048/pexels-photo-10318048.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Stylist curling a client’s hair in a modern salon mirror',
  },
  {
    src: 'https://images.pexels.com/photos/12115040/pexels-photo-12115040.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Client receiving a calming facial treatment at the studio',
  },
  {
    src: 'https://images.pexels.com/photos/13068379/pexels-photo-13068379.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Sleek, elegant nail salon corner with modern black and white decor',
  },
  {
    src: 'https://images.pexels.com/photos/33607396/pexels-photo-33607396.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Makeup artist applying cosmetics to a client’s face',
  },
  {
    src: 'https://images.pexels.com/photos/7195809/pexels-photo-7195809.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'White reception counter with fresh flowers in the salon',
  },
  {
    src: 'https://images.pexels.com/photos/10632142/pexels-photo-10632142.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Elegant gold-glittered nails with delicate star details',
  },
  {
    src: 'https://images.pexels.com/photos/13068358/pexels-photo-13068358.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Modern salon with a central beauty product display',
  },
] as const;

export const testimonials = [
  {
    quote:
      'From the champagne welcome to the final mirror moment, everything felt considered. My color has never looked this natural — or drawn this many compliments.',
    name: 'Amara Whitfield',
    detail: 'Color client for 3 years',
  },
  {
    quote:
      'I booked the bridal package for my wedding and the team was flawless — calm, precise and endlessly kind. The makeup lasted fourteen hours.',
    name: 'Sofia Marchetti',
    detail: 'Bridal party, June 2025',
  },
  {
    quote:
      'The facial suite is my monthly reset. My skin has honestly never glowed like this, and the space itself feels like a small holiday.',
    name: 'Daniel Okafor',
    detail: 'Skincare member since 2024',
  },
] as const;

export const openingHours = [
  { days: 'Monday – Friday', hours: '9:00 AM – 8:00 PM' },
  { days: 'Saturday', hours: '9:00 AM – 6:00 PM' },
  { days: 'Sunday', hours: '10:00 AM – 4:00 PM' },
] as const;
