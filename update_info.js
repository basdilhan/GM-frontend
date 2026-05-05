const fs = require('fs');
const path = require('path');

const files = ['index.html', 'products.html', 'about.html', 'contact.html'];

const replacements = {
    // Info Updates
    '123 Industrial Way, Farmville District': '<a href="https://maps.app.goo.gl/N1KxEUKqQTb4CfQ67" target="_blank" style="color: inherit; text-decoration: none;">GM Motors Location (Map)</a>',
    '123 Industrial Way<br>Farmville District, FD 45678': '<a href="https://maps.app.goo.gl/N1KxEUKqQTb4CfQ67" target="_blank" style="color: inherit; text-decoration: none;">GM Motors (View on Map)</a>',
    '+1 (555) 123-4567': '0775699694',
    '+1 (555) 987-6543': '0775699694',
    'Mon-Sat, 8am-6pm': '8.00 am to 6.30 pm',

    // About Page updates
    '<div class="display-4 fw-bold me-3" style="color: var(--accent-color);">15+</div>\\n                                <div>\\n                                    <h5 class="mb-0 text-light">Years of Experience</h5>': '<div class="display-4 fw-bold me-3" style="color: var(--accent-color);">1997</div>\\n                                <div>\\n                                    <h5 class="mb-0 text-light">Established In</h5>',

    // Brands highlight on index
    'bearings, and heavy-duty mechanical elements.': 'bearings, and heavy-duty mechanical elements.<br><br><span style="color: var(--accent-color);"><strong>Top Brands:</strong></span> Original Japan Products (NTN, NSK, Mitsubishi products).<br><strong>Email:</strong> samudu104@gmail.com',
    'We stock only tested, durable components': 'We specialize in original Japan products (NTN, NSK, Mitsubishi products) and tested, durable components',

    // Map iFrame in contact.html
    '<iframe\\n                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.83543450937!2d144.95373531550418!3d-37.81720997975171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sEnvato!5e0!3m2!1sen!2sus!4v1614246835265!5m2!1sen!2sus"\\n                            width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy">\\n                        </iframe>': '<iframe\\n                            src="https://maps.google.com/maps?q=GM%20Motors%20Sri%20Lanka&t=&z=13&ie=UTF8&iwloc=&output=embed"\\n                            width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy">\\n                        </iframe>'
};

files.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');

        for (let [key, value] of Object.entries(replacements)) {
            const actualKey = key.replace(/\\n/g, '\n');
            const actualValue = value.replace(/\\n/g, '\n');
            content = content.split(actualKey).join(actualValue);
        }

        // Add watermark class to body
        if (!content.includes('class="watermark-body"')) {
            content = content.replace('<body>', '<body class="watermark-body">');
        }

        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${file}`);
    }
});
