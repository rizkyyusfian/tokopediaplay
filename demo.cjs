// Only the loopback portfolio database. Leave existing video records unchanged.
const mongoose = require('mongoose');
const Video = require('./models/videoModel');
async function seed() {
    await mongoose.connect('mongodb://127.0.0.1:27018/tokopediaplay', {serverSelectionTimeoutMS: 5000});
    const title = 'Demo • Kopi Nusantara';
    const image = 'data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><rect width="600" height="360" fill="#173f37"/><circle cx="300" cy="141" r="80" fill="#f2dfbb"/><circle cx="300" cy="141" r="66" fill="#693f2b"/><text x="300" y="290" text-anchor="middle" font-family="sans-serif" font-size="34" fill="#f2dfbb">Kopi Nusantara</text></svg>');
    if (!await Video.exists({title})) {
        await Video.create({title, imageThumbnailUrl:image, videoUrl:'https://youtu.be/M7lc1UVf-VE',
            productList:[{name:'Kopi 250 g • Demo', price:75000, imageLink:image, link:'https://example.org'}]});
    }
    for (const [title, name, price, bg, art] of [
        ['Teh Melati', 'Jasmine tea • 100 g', 45000, '#824227',
         '<path fill="#ffcd90" d="M170 67q160 0 130 160Q170 200 170 67"/><path fill="#ffdcb4" d="M425 45Q300 62 305 227Q420 190 425 45"/>'],
        ['Susu Oat', 'Oat drink • 1 L', 39000, '#354b82',
         '<path fill="#ffdda1" d="M266 56h68v45l35 38v86H231v-86l35-38Z"/><path fill="#e69768" d="M260 42h80v28h-80zM231 149h138v50H231z"/>'],
    ]) {
        if (await Video.exists({title})) continue;
        const image = 'data:image/svg+xml,' + encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><rect width="600" height="360" fill="${bg}"/>${art}<text x="300" y="290" text-anchor="middle" font-family="sans-serif" font-size="34" fill="#fff4d9">${title}</text></svg>`);
        await Video.create({title, imageThumbnailUrl:image, videoUrl:'https://youtu.be/M7lc1UVf-VE',
            productList:[{name, price, imageLink:image, link:'https://example.org'}]});
    }
    console.log('Video demo tersedia');
}
seed().catch(e => { console.error(e.message); process.exitCode=1; }).finally(()=>mongoose.disconnect());
