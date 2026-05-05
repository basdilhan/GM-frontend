const fs = require('fs');
const path = require('path');

const files = ['index.html', 'products.html', 'about.html', 'contact.html'];

files.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');

        // Use regex for flexible matching to catch any spacing/newline differences
        const brandRegex1 = /<i class="fas fa-tractor text-accent"><\/i>\s*<span>Agri<\/span>Tech Parts/g;
        const replace1 = '<img src="images/GM.png" alt="GM Motors Logo" height="40" class="me-2" style="object-fit: contain;">\n        <span>GM</span> Motors';

        const brandRegex2 = /<i class="fas fa-tractor text-warning"><\/i>\s*<span>Agri<\/span>Tech Parts/g;
        const replace2 = '<img src="images/GM.png" alt="GM Motors Logo" height="40" class="me-2" style="object-fit: contain;">\n        <span>GM</span> Motors';

        content = content.replace(brandRegex1, replace1);
        content = content.replace(brandRegex2, replace2);

        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${file}`);
    }
});
