/**
 * Automated Verification Test Suite for GM Motors Website
 */

const fs = require('fs');
const path = require('path');

let testsPassed = 0;
let testsFailed = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`  PASS: ${testName}`);
    testsPassed++;
  } else {
    console.error(`  FAIL: ${testName}`);
    testsFailed++;
  }
}

console.log('Starting GM Motors automated test suite...\n');

// 1. Data Layer Tests
console.log('--- 1. Testing js/products-data.js ---');
try {
  const data = require('./js/products-data.js');
  assert(data.BUSINESS_INFO !== undefined, 'BUSINESS_INFO object exists');
  assert(data.BUSINESS_INFO.phoneDisplay === '077 569 9694', 'Correct phone display: 077 569 9694');
  assert(data.BUSINESS_INFO.whatsappNumber === '94775699694', 'Correct WhatsApp number: 94775699694');
  assert(data.BUSINESS_INFO.address.locality === 'Hikkaduwa East', 'Correct locality: Hikkaduwa East');
  assert(data.BUSINESS_INFO.address.full === 'Fourway Junction, Hikkaduwa East, Hikkaduwa, Southern Province, Sri Lanka', 'Correct full shop address');
  assert(data.BUSINESS_INFO.mapsUrl === 'https://maps.app.goo.gl/N1KxEUKqQTb4CfQ67', 'Maps URL comes from shop configuration');
  assert(data.BUSINESS_INFO.address.city === 'Hikkaduwa', 'Correct city: Hikkaduwa');
  assert(data.CATEGORIES.length >= 6, `Categories loaded (count: ${data.CATEGORIES.length})`);
  assert(data.TRACTOR_MODELS.length >= 6, `Tractor models loaded (count: ${data.TRACTOR_MODELS.length})`);
  assert(data.PRODUCTS.length >= 8, `Products loaded (count: ${data.PRODUCTS.length})`);

  // Test search logic
  const bearingResults = data.filterProducts('6205');
  assert(bearingResults.length > 0 && bearingResults[0].code === '6205', 'Search for "6205" finds NTN 6205 bearing');

  const modelResults = data.filterProducts('', 'all', 'RK 80');
  assert(modelResults.length >= 4, `Filter by model "RK 80" returns compatible parts (count: ${modelResults.length})`);

  const dimResults = data.filterProducts('30x60x12');
  assert(dimResults.length > 0 && dimResults[0].id === 'seal-30-60-12', 'Dimension search "30x60x12" finds matching oil seal');

  const brandResults = data.filterProducts('Mitsuboshi');
  assert(brandResults.length > 0 && brandResults[0].brand.includes('Mitsuboshi'), 'Search for "Mitsuboshi" finds drive belts');

  // Test WhatsApp URL generator
  const p = data.PRODUCTS[0];
  const waUrl = data.buildWhatsAppUrl({ product: p, selectedModel: 'RK 80' });
  assert(waUrl.includes('https://wa.me/94775699694'), 'WhatsApp URL contains verified number 94775699694');
  assert(waUrl.includes(encodeURIComponent(p.name)), 'WhatsApp URL encodes product name');
  assert(waUrl.includes(encodeURIComponent('RK 80')), 'WhatsApp URL encodes selected tractor model');

  const photoWaUrl = data.buildWhatsAppUrl({ type: 'photo', model: 'K75' });
  assert(photoWaUrl.includes('attach%20a%20photo') || photoWaUrl.includes('photo'), 'Photo WhatsApp URL requests photo attachment');
} catch (e) {
  assert(false, `Data layer threw error: ${e.message}`);
}

// 2. HTML Pages Verification
console.log('\n--- 2. Testing HTML Pages ---');
const pages = ['index.html', 'products.html', 'about.html', 'contact.html'];

pages.forEach(page => {
  const filePath = path.join(__dirname, page);
  assert(fs.existsSync(filePath), `File exists: ${page}`);
  const content = fs.readFileSync(filePath, 'utf8');

  assert(content.includes('0775699694'), `${page}: Contains verified display phone 0775699694`);
  assert(content.includes('+94775699694') || content.includes('94775699694'), `${page}: Contains international phone / WhatsApp link`);
  assert(content.includes('Fourway Junction') && content.includes('Hikkaduwa'), `${page}: Contains verified address (Fourway Junction, Hikkaduwa)`);
  assert(content.includes('https://gmmotors04.netlify.app'), `${page}: Contains canonical production domain`);
  assert(content.includes('mobile-top-header'), `${page}: Includes mobile top header`);
  assert(content.includes('mobile-drawer'), `${page}: Includes mobile drawer`);
  assert(content.includes('mobile-bottom-bar'), `${page}: Includes unified mobile bottom action bar`);
  assert(content.includes('desktop-nav'), `${page}: Includes unified desktop top navigation`);
  assert(content.includes('js/shop-info.js'), `${page}: Loads centralized shop configuration`);
  assert(!content.includes('Hikkaluwa East'), `${page}: No misspelled locality remains`);
  assert(content.includes('js/products-data.js'), `${page}: References js/products-data.js`);

  // Verify no placeholder "#" links in navigation or footer
  const placeholderLinks = (content.match(/href="#"/g) || []).length;
  // back-to-top or emptyWaBtn may use href="#" dynamically handled by JS, but general social/nav shouldn't
  assert(placeholderLinks <= 2, `${page}: Minimal/no placeholder href="#" links (found: ${placeholderLinks})`);
});

// 3. Contact & Map Verification
console.log('\n--- 3. Testing Contact Page Details ---');
const contactContent = fs.readFileSync(path.join(__dirname, 'contact.html'), 'utf8');
assert(contactContent.includes('6.1414084') && contactContent.includes('80.1355102'), 'contact.html: Embedded map contains exact verified coordinates (6.1414084, 80.1355102)');
assert(contactContent.includes('https://maps.app.goo.gl/N1KxEUKqQTb4CfQ67'), 'contact.html: Directions link points to verified Google Maps business place');
assert(contactContent.includes('contactForm'), 'contact.html: Includes inquiry preparation form');
assert(contactContent.includes('id="tractorModel" required'), 'contact.html: Requires tractor model');
assert(contactContent.includes('id="quantity"'), 'contact.html: Collects requested quantity');

const homeContent = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
assert(homeContent.includes('name="q"') && homeContent.includes('action="products.html"'), 'index.html: Hero search submits to catalogue');
['1997', '29+', '12+', '100%'].forEach(value => assert(homeContent.includes(`class="stat-value">${value}</div>`), `index.html: Shows fixed ${value} trust metric`));

// 4. Stylesheet Verification
console.log('\n--- 4. Testing css/style.css ---');
const cssContent = fs.readFileSync(path.join(__dirname, 'css/style.css'), 'utf8');
assert(cssContent.includes('.mobile-bottom-bar'), 'style.css: Defines .mobile-bottom-bar');
assert(cssContent.includes('env(safe-area-inset-bottom'), 'style.css: Supports safe-area-inset-bottom');
assert(cssContent.includes('.whatsapp-float') && cssContent.includes('display: none !important'), 'style.css: Hides floating WhatsApp button on mobile to avoid overlap');
assert(cssContent.includes('prefers-reduced-motion'), 'style.css: Supports prefers-reduced-motion');

// 5. SEO & Robots/Sitemap Verification
console.log('\n--- 5. Testing SEO Assets ---');
assert(fs.existsSync(path.join(__dirname, 'robots.txt')), 'robots.txt exists');
assert(fs.existsSync(path.join(__dirname, 'sitemap.xml')), 'sitemap.xml exists');
const sitemapContent = fs.readFileSync(path.join(__dirname, 'sitemap.xml'), 'utf8');
assert(sitemapContent.includes('https://gmmotors04.netlify.app/products.html'), 'sitemap.xml contains products.html canonical URL');

console.log(`\n========================================`);
console.log(`Test Summary: ${testsPassed} PASSED, ${testsFailed} FAILED`);
console.log(`========================================\n`);

process.exit(testsFailed > 0 ? 1 : 0);
