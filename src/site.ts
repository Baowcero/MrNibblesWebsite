// Single place for business details. Fill the blanks and the site updates everywhere.
export const site = {
  name: 'Mr Nibbles',
  url: 'https://mrnibblesbakery.com',
  tagline: 'Fresh bread, delivered.',
  description:
    'Mr Nibbles is a bakery in Ogbomoso. Order fresh sliced or unsliced bread in the Mr Nibbles app and have it delivered to your door.',
  location: 'Ogbomoso, Oyo State, Nigeria',
  email: 'support@mrnibblesbakery.com',
  // TODO: fill these in. Leave empty to hide the buttons.
  phone: '',
  whatsapp: '', // international format, digits only, e.g. 2348012345678
  appLinks: { android: '', ios: '' },
  price: '₦1,000',
};

export const whatsappLink = () => (site.whatsapp ? `https://wa.me/${site.whatsapp}` : '');
