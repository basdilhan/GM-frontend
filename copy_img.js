const fs = require('fs');
try {
    fs.copyFileSync(
        'C:/Users/samudu/.gemini/antigravity/brain/c05043a6-59e4-4c05-9669-3d7a959de3e8/gm_motors_hero_1773119271380.png',
        'images/gm_motors_hero.png'
    );

    // Also update index.html to use new image
    let html = fs.readFileSync('index.html', 'utf8');
    html = html.replace('images/sl_shop_hero.png', 'images/gm_motors_hero.png');
    fs.writeFileSync('index.html', html, 'utf8');

    // Update about.html (hero too)
    let about = fs.readFileSync('about.html', 'utf8');
    about = about.replace("url('images/sl_shop_hero.png')", "url('images/gm_motors_hero.png')");
    fs.writeFileSync('about.html', about, 'utf8');

    console.log('Done!');
} catch (e) {
    console.error(e.message);
}
