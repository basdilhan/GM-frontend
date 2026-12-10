(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.GM_SHOP_INFO = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  return {
    name: 'GM Motors',
    phoneDisplay: '077 569 9694',
    phoneTel: '+94775699694',
    whatsappNumber: '94775699694',
    email: 'samudu104@gmail.com',
    address: 'Fourway Junction, Hikkaduwa East, Hikkaduwa, Southern Province, Sri Lanka',
    mapsUrl: 'https://maps.app.goo.gl/N1KxEUKqQTb4CfQ67',
    mapsEmbedUrl: 'https://maps.google.com/maps?q=6.1414084,80.1355102+(GM+Motors)&t=&z=16&ie=UTF8&iwloc=B&output=embed',
    openingHours: '8:00 AM – 6:30 PM',
    openingHoursSchema: 'Mo-Su 08:00-18:30',
    opensAtHour: 8,
    closesAtHour: 18.5,
    founded: 1997
  };
}));