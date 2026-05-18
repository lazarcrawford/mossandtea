/* ============================================
   Moss & Tea — Irina Crawford Photography
   Interactions
   ============================================ */

const galleryChapters = {
    gaze: {
        text: 'The Gaze gathers intimate portraits of women — direct, tender, and fully present. These images hold the interior life without performance: light on skin, quiet refusal, adornment, and the soft power of being seen.'
    },
    duet: {
        text: 'The Accord follows connection: couples, engagements, and the quiet choreography between people. Irina photographs relationships as living spaces — hands, glances, and the space between two bodies.'
    },
    threshold: {
        text: 'The Threshold widens to place and memory: Tulum light, desert ridges, film studies, still lifes, and the small relics left when presence moves on. These are the textures and traces that ground the work.'
    }
};

const galleryImages = [
    { file: '4869.jpg', category: 'gaze', caption: 'The Gaze — 4869', alt: 'Photograph by Irina Crawford: 4869.jpg', layout: '' },
    { file: '4870.jpg', category: 'gaze', caption: 'The Gaze — 4870', alt: 'Photograph by Irina Crawford: 4870.jpg', layout: 'wide' },
    { file: 'Abby07.jpg', category: 'gaze', caption: 'The Gaze — Abby07', alt: 'Photograph by Irina Crawford: Abby07.jpg', layout: '' },
    { file: 'Abigail20130306_15S.jpg', category: 'gaze', caption: 'The Gaze — Abigail20130306 15S', alt: 'Photograph by Irina Crawford: Abigail20130306_15S.jpg', layout: '' },
    { file: 'Alex04.jpg', category: 'gaze', caption: 'The Gaze — Alex04', alt: 'Photograph by Irina Crawford: Alex04.jpg', layout: 'wide' },
    { file: 'Alex07.jpg', category: 'gaze', caption: 'The Gaze — Alex07', alt: 'Photograph by Irina Crawford: Alex07.jpg', layout: '' },
    { file: 'Alex09.jpg', category: 'gaze', caption: 'The Gaze — Alex09', alt: 'Photograph by Irina Crawford: Alex09.jpg', layout: '' },
    { file: 'Alex15.jpg', category: 'gaze', caption: 'The Gaze — Alex15', alt: 'Photograph by Irina Crawford: Alex15.jpg', layout: '' },
    { file: 'Alexis049.jpg', category: 'gaze', caption: 'The Gaze — Alexis049', alt: 'Photograph by Irina Crawford: Alexis049.jpg', layout: '' },
    { file: 'Aned_28.jpg', category: 'gaze', caption: 'The Gaze — Aned 28', alt: 'Photograph by Irina Crawford: Aned_28.jpg', layout: '' },
    { file: 'Aned_29BW.jpg', category: 'gaze', caption: 'The Gaze — Aned 29Bw', alt: 'Photograph by Irina Crawford: Aned_29BW.jpg', layout: '' },
    { file: 'Aned_37.jpg', category: 'gaze', caption: 'The Gaze — Aned 37', alt: 'Photograph by Irina Crawford: Aned_37.jpg', layout: '' },
    { file: 'Archive22.jpg', category: 'threshold', caption: 'The Threshold — Archive22', alt: 'Photograph by Irina Crawford: Archive22.jpg', layout: '' },
    { file: 'Archive24.jpg', category: 'threshold', caption: 'The Threshold — Archive24', alt: 'Photograph by Irina Crawford: Archive24.jpg', layout: '' },
    { file: 'Archive27.jpg', category: 'threshold', caption: 'The Threshold — Archive27', alt: 'Photograph by Irina Crawford: Archive27.jpg', layout: '' },
    { file: 'BB09.jpg', category: 'gaze', caption: 'The Gaze — Bb09', alt: 'Photograph by Irina Crawford: BB09.jpg', layout: '' },
    { file: 'BB12.jpg', category: 'gaze', caption: 'The Gaze — Bb12', alt: 'Photograph by Irina Crawford: BB12.jpg', layout: '' },
    { file: 'Braina05.jpg', category: 'gaze', caption: 'The Gaze — Braina05', alt: 'Photograph by Irina Crawford: Braina05.jpg', layout: '' },
    { file: 'Braina11BW.jpg', category: 'gaze', caption: 'The Gaze — Braina11Bw', alt: 'Photograph by Irina Crawford: Braina11BW.jpg', layout: 'wide' },
    { file: 'Braina14.jpg', category: 'gaze', caption: 'The Gaze — Braina14', alt: 'Photograph by Irina Crawford: Braina14.jpg', layout: '' },
    { file: 'Braina16.jpg', category: 'gaze', caption: 'The Gaze — Braina16', alt: 'Photograph by Irina Crawford: Braina16.jpg', layout: 'wide' },
    { file: 'Braina19.jpg', category: 'gaze', caption: 'The Gaze — Braina19', alt: 'Photograph by Irina Crawford: Braina19.jpg', layout: '' },
    { file: 'Braina20.jpg', category: 'gaze', caption: 'The Gaze — Braina20', alt: 'Photograph by Irina Crawford: Braina20.jpg', layout: '' },
    { file: 'Circle08.jpg', category: 'threshold', caption: 'The Threshold — Circle08', alt: 'Photograph by Irina Crawford: Circle08.jpg', layout: '' },
    { file: 'Circle11.jpg', category: 'threshold', caption: 'The Threshold — Circle11', alt: 'Photograph by Irina Crawford: Circle11.jpg', layout: 'wide' },
    { file: 'DJ_Couple029.jpg', category: 'duet', caption: 'The Duet — Dj Couple029', alt: 'Photograph by Irina Crawford: DJ_Couple029.jpg', layout: 'wide' },
    { file: 'DJ_Couple038.jpg', category: 'duet', caption: 'The Duet — Dj Couple038', alt: 'Photograph by Irina Crawford: DJ_Couple038.jpg', layout: '' },
    { file: 'DJ_Couple069.jpg', category: 'duet', caption: 'The Duet — Dj Couple069', alt: 'Photograph by Irina Crawford: DJ_Couple069.jpg', layout: '' },
    { file: 'DJ_Couple089.jpg', category: 'duet', caption: 'The Duet — Dj Couple089', alt: 'Photograph by Irina Crawford: DJ_Couple089.jpg', layout: '' },
    { file: 'DJ_Couple100.jpg', category: 'duet', caption: 'The Duet — Dj Couple100', alt: 'Photograph by Irina Crawford: DJ_Couple100.jpg', layout: '' },
    { file: 'DJ_Couple113.jpg', category: 'duet', caption: 'The Duet — Dj Couple113', alt: 'Photograph by Irina Crawford: DJ_Couple113.jpg', layout: '' },
    { file: 'Damian&Ahra_Engagement01.jpg', category: 'duet', caption: 'The Duet — Damian&Ahra Engagement01', alt: 'Photograph by Irina Crawford: Damian&Ahra_Engagement01.jpg', layout: 'wide' },
    { file: 'Damian&Ahra_Engagement02.jpg', category: 'duet', caption: 'The Duet — Damian&Ahra Engagement02', alt: 'Photograph by Irina Crawford: Damian&Ahra_Engagement02.jpg', layout: '' },
    { file: 'E30.jpg', category: 'threshold', caption: 'The Threshold — E30', alt: 'Photograph by Irina Crawford: E30.jpg', layout: '' },
    { file: 'Haley19.jpg', category: 'gaze', caption: 'The Gaze — Haley19', alt: 'Photograph by Irina Crawford: Haley19.jpg', layout: '' },
    { file: 'IMG_0277.JPG', category: 'threshold', caption: 'The Threshold — Img 0277', alt: 'Photograph by Irina Crawford: IMG_0277.JPG', layout: '' },
    { file: 'IMG_0290.JPG', category: 'threshold', caption: 'The Threshold — Img 0290', alt: 'Photograph by Irina Crawford: IMG_0290.JPG', layout: '' },
    { file: 'IMG_0349.jpg', category: 'threshold', caption: 'The Threshold — Img 0349', alt: 'Photograph by Irina Crawford: IMG_0349.jpg', layout: '' },
    { file: 'IMG_5820.JPG', category: 'threshold', caption: 'The Threshold — Img 5820', alt: 'Photograph by Irina Crawford: IMG_5820.JPG', layout: '' },
    { file: 'IMG_7029.JPG', category: 'threshold', caption: 'The Threshold — Img 7029', alt: 'Photograph by Irina Crawford: IMG_7029.JPG', layout: '' },
    { file: 'IMG_7030.JPG', category: 'threshold', caption: 'The Threshold — Img 7030', alt: 'Photograph by Irina Crawford: IMG_7030.JPG', layout: '' },
    { file: 'IMG_7037.JPG', category: 'threshold', caption: 'The Threshold — Img 7037', alt: 'Photograph by Irina Crawford: IMG_7037.JPG', layout: '' },
    { file: 'IMG_8273.JPG', category: 'threshold', caption: 'The Threshold — Img 8273', alt: 'Photograph by Irina Crawford: IMG_8273.JPG', layout: '' },
    { file: 'IMG_8608.JPG', category: 'threshold', caption: 'The Threshold — Img 8608', alt: 'Photograph by Irina Crawford: IMG_8608.JPG', layout: '' },
    { file: 'IMG_8996.jpg', category: 'threshold', caption: 'The Threshold — Img 8996', alt: 'Photograph by Irina Crawford: IMG_8996.jpg', layout: '' },
    { file: 'IMG_9082.JPG', category: 'threshold', caption: 'The Threshold — Img 9082', alt: 'Photograph by Irina Crawford: IMG_9082.JPG', layout: 'wide' },
    { file: 'Kristina_18.jpg', category: 'gaze', caption: 'The Gaze — Kristina 18', alt: 'Photograph by Irina Crawford: Kristina_18.jpg', layout: '' },
    { file: 'Makenna03.jpg', category: 'gaze', caption: 'The Gaze — Makenna03', alt: 'Photograph by Irina Crawford: Makenna03.jpg', layout: 'wide' },
    { file: 'Makenna04.jpg', category: 'gaze', caption: 'The Gaze — Makenna04', alt: 'Photograph by Irina Crawford: Makenna04.jpg', layout: '' },
    { file: 'Makenna06.jpg', category: 'gaze', caption: 'The Gaze — Makenna06', alt: 'Photograph by Irina Crawford: Makenna06.jpg', layout: '' },
    { file: 'Makenna08.jpg', category: 'gaze', caption: 'The Gaze — Makenna08', alt: 'Photograph by Irina Crawford: Makenna08.jpg', layout: 'wide' },
    { file: 'Makenna09.jpg', category: 'gaze', caption: 'The Gaze — Makenna09', alt: 'Photograph by Irina Crawford: Makenna09.jpg', layout: '' },
    { file: 'Makenna13.jpg', category: 'gaze', caption: 'The Gaze — Makenna13', alt: 'Photograph by Irina Crawford: Makenna13.jpg', layout: '' },
    { file: 'P1.jpg', category: 'threshold', caption: 'The Threshold — P1', alt: 'Photograph by Irina Crawford: P1.jpg', layout: '' },
    { file: 'Paul&Lauren30.jpg', category: 'duet', caption: 'The Duet — Paul&Lauren30', alt: 'Photograph by Irina Crawford: Paul&Lauren30.jpg', layout: '' },
    { file: 'R_G3A2047.jpg', category: 'threshold', caption: 'The Threshold — R G3A2047', alt: 'Photograph by Irina Crawford: R_G3A2047.jpg', layout: 'wide' },
    { file: 'R_G3A2245.jpg', category: 'threshold', caption: 'The Threshold — R G3A2245', alt: 'Photograph by Irina Crawford: R_G3A2245.jpg', layout: '' },
    { file: 'R_G3A2251.jpg', category: 'threshold', caption: 'The Threshold — R G3A2251', alt: 'Photograph by Irina Crawford: R_G3A2251.jpg', layout: '' },
    { file: 'R_G3A2461.jpg', category: 'threshold', caption: 'The Threshold — R G3A2461', alt: 'Photograph by Irina Crawford: R_G3A2461.jpg', layout: '' },
    { file: 'R_G3A2819.jpg', category: 'threshold', caption: 'The Threshold — R G3A2819', alt: 'Photograph by Irina Crawford: R_G3A2819.jpg', layout: 'wide' },
    { file: 'RenZo16.jpg', category: 'gaze', caption: 'The Gaze — Renzo16', alt: 'Photograph by Irina Crawford: RenZo16.jpg', layout: '' },
    { file: 'RenZo21.jpg', category: 'gaze', caption: 'The Gaze — Renzo21', alt: 'Photograph by Irina Crawford: RenZo21.jpg', layout: '' },
    { file: 'RenZo38.jpg', category: 'gaze', caption: 'The Gaze — Renzo38', alt: 'Photograph by Irina Crawford: RenZo38.jpg', layout: '' },
    { file: 'Sample06.JPG', category: 'threshold', caption: 'The Threshold — Sample06', alt: 'Photograph by Irina Crawford: Sample06.JPG', layout: '' },
    { file: 'Sample13.JPG', category: 'threshold', caption: 'The Threshold — Sample13', alt: 'Photograph by Irina Crawford: Sample13.JPG', layout: '' },
    { file: 'Sample17.JPG', category: 'threshold', caption: 'The Threshold — Sample17', alt: 'Photograph by Irina Crawford: Sample17.JPG', layout: 'wide' },
    { file: 'Sample18.JPG', category: 'threshold', caption: 'The Threshold — Sample18', alt: 'Photograph by Irina Crawford: Sample18.JPG', layout: 'wide' },
    { file: 'Sample31.jpg', category: 'threshold', caption: 'The Threshold — Sample31', alt: 'Photograph by Irina Crawford: Sample31.jpg', layout: '' },
    { file: 'Tulum_January2020_01.jpg', category: 'threshold', caption: 'The Threshold — Tulum January2020 01', alt: 'Photograph by Irina Crawford: Tulum_January2020_01.jpg', layout: '' },
    { file: 'Tulum_January2020_19.jpg', category: 'threshold', caption: 'The Threshold — Tulum January2020 19', alt: 'Photograph by Irina Crawford: Tulum_January2020_19.jpg', layout: '' },
    { file: 'Tulum_January2020_58.jpg', category: 'threshold', caption: 'The Threshold — Tulum January2020 58', alt: 'Photograph by Irina Crawford: Tulum_January2020_58.jpg', layout: '' },
    { file: 'Tulum_January2020_59.jpg', category: 'threshold', caption: 'The Threshold — Tulum January2020 59', alt: 'Photograph by Irina Crawford: Tulum_January2020_59.jpg', layout: '' },
    { file: 'Tulum_January2020_61.jpg', category: 'threshold', caption: 'The Threshold — Tulum January2020 61', alt: 'Photograph by Irina Crawford: Tulum_January2020_61.jpg', layout: 'wide' },
    { file: 'Tulum_January2020_67.jpg', category: 'threshold', caption: 'The Threshold — Tulum January2020 67', alt: 'Photograph by Irina Crawford: Tulum_January2020_67.jpg', layout: '' },
    { file: 'Will09_BW.jpg', category: 'gaze', caption: 'The Gaze — Will09 Bw', alt: 'Photograph by Irina Crawford: Will09_BW.jpg', layout: '' },
    { file: 'Will10.jpg', category: 'gaze', caption: 'The Gaze — Will10', alt: 'Photograph by Irina Crawford: Will10.jpg', layout: 'wide' },
    { file: 'Will14.jpg', category: 'gaze', caption: 'The Gaze — Will14', alt: 'Photograph by Irina Crawford: Will14.jpg', layout: '' },
    { file: '_G3A0229.jpg', category: 'threshold', caption: 'The Threshold —  G3A0229', alt: 'Photograph by Irina Crawford: _G3A0229.jpg', layout: 'wide' },
    { file: '_G3A0668.jpg', category: 'threshold', caption: 'The Threshold —  G3A0668', alt: 'Photograph by Irina Crawford: _G3A0668.jpg', layout: '' },
    { file: '_G3A0742.jpg', category: 'threshold', caption: 'The Threshold —  G3A0742', alt: 'Photograph by Irina Crawford: _G3A0742.jpg', layout: 'wide' },
    { file: '_G3A1169.jpg', category: 'threshold', caption: 'The Threshold —  G3A1169', alt: 'Photograph by Irina Crawford: _G3A1169.jpg', layout: '' },
    { file: '_G3A2032-Recovered.jpg', category: 'threshold', caption: 'The Threshold —  G3A2032 Recovered', alt: 'Photograph by Irina Crawford: _G3A2032-Recovered.jpg', layout: '' },
    { file: '_G3A3600.jpg', category: 'threshold', caption: 'The Threshold —  G3A3600', alt: 'Photograph by Irina Crawford: _G3A3600.jpg', layout: '' },
    { file: '_G3A3610.jpg', category: 'threshold', caption: 'The Threshold —  G3A3610', alt: 'Photograph by Irina Crawford: _G3A3610.jpg', layout: 'wide' },
    { file: '_G3A3693.jpg', category: 'threshold', caption: 'The Threshold —  G3A3693', alt: 'Photograph by Irina Crawford: _G3A3693.jpg', layout: '' },
    { file: '_G3A3714.jpg', category: 'threshold', caption: 'The Threshold —  G3A3714', alt: 'Photograph by Irina Crawford: _G3A3714.jpg', layout: '' },
    { file: '_G3A4518.jpg', category: 'threshold', caption: 'The Threshold —  G3A4518', alt: 'Photograph by Irina Crawford: _G3A4518.jpg', layout: 'wide' },
    { file: '_G3A5407B.jpg', category: 'threshold', caption: 'The Threshold —  G3A5407B', alt: 'Photograph by Irina Crawford: _G3A5407B.jpg', layout: '' },
    { file: '_G3A6641 copy.jpg', category: 'threshold', caption: 'The Threshold —  G3A6641', alt: 'Photograph by Irina Crawford: _G3A6641 copy.jpg', layout: 'wide' },
    { file: '_G3A6721 copy.jpg', category: 'threshold', caption: 'The Threshold —  G3A6721', alt: 'Photograph by Irina Crawford: _G3A6721 copy.jpg', layout: '' },
    { file: '_G3A6840.jpg', category: 'threshold', caption: 'The Threshold —  G3A6840', alt: 'Photograph by Irina Crawford: _G3A6840.jpg', layout: '' },
    { file: '_G3A7470.jpg', category: 'threshold', caption: 'The Threshold —  G3A7470', alt: 'Photograph by Irina Crawford: _G3A7470.jpg', layout: '' },
    { file: '_G3A7538 copy.jpg', category: 'threshold', caption: 'The Threshold —  G3A7538', alt: 'Photograph by Irina Crawford: _G3A7538 copy.jpg', layout: '' },
    { file: '_G3A7589.jpg', category: 'threshold', caption: 'The Threshold —  G3A7589', alt: 'Photograph by Irina Crawford: _G3A7589.jpg', layout: '' },
    { file: '_G3A7868.jpg', category: 'threshold', caption: 'The Threshold —  G3A7868', alt: 'Photograph by Irina Crawford: _G3A7868.jpg', layout: '' },
    { file: '_G3A8074.jpg', category: 'threshold', caption: 'The Threshold —  G3A8074', alt: 'Photograph by Irina Crawford: _G3A8074.jpg', layout: '' },
    { file: '_G3A8113b.jpg', category: 'threshold', caption: 'The Threshold —  G3A8113B', alt: 'Photograph by Irina Crawford: _G3A8113b.jpg', layout: '' },
    { file: '_G3A8536.jpg', category: 'threshold', caption: 'The Threshold —  G3A8536', alt: 'Photograph by Irina Crawford: _G3A8536.jpg', layout: 'wide' },
    { file: '_MG_1382-1S.jpg', category: 'threshold', caption: 'The Threshold —  Mg 1382 1S', alt: 'Photograph by Irina Crawford: _MG_1382-1S.jpg', layout: '' },
    { file: '_MG_1589B.jpg', category: 'threshold', caption: 'The Threshold —  Mg 1589B', alt: 'Photograph by Irina Crawford: _MG_1589B.jpg', layout: 'wide' },
    { file: '_MG_4789.jpg', category: 'threshold', caption: 'The Threshold —  Mg 4789', alt: 'Photograph by Irina Crawford: _MG_4789.jpg', layout: 'wide' },
    { file: '_MG_8849.jpg', category: 'threshold', caption: 'The Threshold —  Mg 8849', alt: 'Photograph by Irina Crawford: _MG_8849.jpg', layout: 'wide' },
    { file: '_MG_8857.jpg', category: 'threshold', caption: 'The Threshold —  Mg 8857', alt: 'Photograph by Irina Crawford: _MG_8857.jpg', layout: '' },
    { file: '_MG_9233S.jpg', category: 'threshold', caption: 'The Threshold —  Mg 9233S', alt: 'Photograph by Irina Crawford: _MG_9233S.jpg', layout: 'wide' },
    { file: 'berit03.jpg', category: 'gaze', caption: 'The Gaze — Berit03', alt: 'Photograph by Irina Crawford: berit03.jpg', layout: '' },
    { file: 'berit12.jpg', category: 'gaze', caption: 'The Gaze — Berit12', alt: 'Photograph by Irina Crawford: berit12.jpg', layout: '' },
    { file: 'berit21.jpg', category: 'gaze', caption: 'The Gaze — Berit21', alt: 'Photograph by Irina Crawford: berit21.jpg', layout: 'wide' },
    { file: 'carter03.jpg', category: 'gaze', caption: 'The Gaze — Carter03', alt: 'Photograph by Irina Crawford: carter03.jpg', layout: '' },
    { file: 'carter09.jpg', category: 'gaze', caption: 'The Gaze — Carter09', alt: 'Photograph by Irina Crawford: carter09.jpg', layout: '' },
    { file: 'carter_film1.jpg', category: 'threshold', caption: 'The Threshold — Carter Film1', alt: 'Photograph by Irina Crawford: carter_film1.jpg', layout: 'wide' },
    { file: 'carter_film3.jpg', category: 'threshold', caption: 'The Threshold — Carter Film3', alt: 'Photograph by Irina Crawford: carter_film3.jpg', layout: '' },
    { file: 'carter_film7.jpg', category: 'threshold', caption: 'The Threshold — Carter Film7', alt: 'Photograph by Irina Crawford: carter_film7.jpg', layout: 'wide' },
    { file: 'dreamnorway.jpg', category: 'threshold', caption: 'The Threshold — Dreamnorway', alt: 'Photograph by Irina Crawford: dreamnorway.jpg', layout: 'wide' },
    { file: 'giannina02.jpg', category: 'gaze', caption: 'The Gaze — Giannina02', alt: 'Photograph by Irina Crawford: giannina02.jpg', layout: 'wide' },
    { file: 'giannina15.jpg', category: 'gaze', caption: 'The Gaze — Giannina15', alt: 'Photograph by Irina Crawford: giannina15.jpg', layout: '' },
    { file: 'hannah19.jpg', category: 'gaze', caption: 'The Gaze — Hannah19', alt: 'Photograph by Irina Crawford: hannah19.jpg', layout: 'wide' },
    { file: 'maxine_06B.jpg', category: 'gaze', caption: 'The Gaze — Maxine 06B', alt: 'Photograph by Irina Crawford: maxine_06B.jpg', layout: '' },
    { file: 'maxine_08.jpg', category: 'gaze', caption: 'The Gaze — Maxine 08', alt: 'Photograph by Irina Crawford: maxine_08.jpg', layout: '' },
    { file: 'maxine_23.jpg', category: 'gaze', caption: 'The Gaze — Maxine 23', alt: 'Photograph by Irina Crawford: maxine_23.jpg', layout: '' },
    { file: 'nhmla03.jpg', category: 'threshold', caption: 'The Threshold — Nhmla03', alt: 'Photograph by Irina Crawford: nhmla03.jpg', layout: '' },
    { file: 'sanpedro01.jpg', category: 'threshold', caption: 'The Threshold — Sanpedro01', alt: 'Photograph by Irina Crawford: sanpedro01.jpg', layout: '' },
    { file: 'the big picture3.jpg', category: 'threshold', caption: 'The Threshold — The Big Picture3', alt: 'Photograph by Irina Crawford: the big picture3.jpg', layout: '' },
    { file: 'the big picture5.jpg', category: 'threshold', caption: 'The Threshold — The Big Picture5', alt: 'Photograph by Irina Crawford: the big picture5.jpg', layout: '' },
    { file: 'the big picture6.jpg', category: 'threshold', caption: 'The Threshold — The Big Picture6', alt: 'Photograph by Irina Crawford: the big picture6.jpg', layout: '' },
];

function renderArchiveGallery() {
    const gallery = document.getElementById('gallery');
    if (!gallery) return;

    gallery.innerHTML = galleryImages.map((image, index) => {
        return `
            <button class="gallery__item" type="button" data-category="${image.category}" data-lightbox="${index + 1}" data-src="images/irina/${image.file}" data-caption="${image.caption}">
                <img src="images/irina/${image.file}" alt="${image.alt}" loading="lazy">
                <span class="gallery__overlay">
                    <span>${image.caption}</span>
                </span>
            </button>
        `;
    }).join('');

    // Justified layout engine: read each image's natural aspect ratio
    // and set it as a CSS custom property so flex-grow creates flush rows
    gallery.querySelectorAll('.gallery__item img').forEach((img) => {
        const applyRatio = () => {
            const ratio = img.naturalWidth / img.naturalHeight;
            if (ratio && isFinite(ratio)) {
                img.closest('.gallery__item').style.setProperty('--ratio', ratio.toFixed(3));
            }
        };
        if (img.complete && img.naturalWidth > 0) {
            applyRatio();
        } else {
            img.addEventListener('load', applyRatio, { once: true });
        }
    });
}

function applyGalleryFilter(filter) {
    const copy = document.getElementById('portfolioChapterCopy');
    const gallery = document.getElementById('gallery');
    const chapter = galleryChapters[filter] || galleryChapters.gaze;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('[data-gallery-filter]').forEach((button) => {
        const active = button.dataset.galleryFilter === filter;
        button.classList.toggle('portfolio__tab--active', active);
        button.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const reveal = () => {
        if (!gallery) return;
        gallery.dataset.activeCategory = filter;

        const visibleItems = [];
        document.querySelectorAll('#gallery [data-category]').forEach((item) => {
            const visible = item.dataset.category === filter;
            item.hidden = !visible;
            item.classList.remove('gallery__item--enter');
            if (visible) visibleItems.push(item);
        });

        visibleItems.forEach((item, index) => {
            item.style.setProperty('--enter-delay', `${Math.min(index * 35, 280)}ms`);
            requestAnimationFrame(() => item.classList.add('gallery__item--enter'));
        });

        gallery.classList.remove('gallery--switching');
    };

    if (gallery && !reduceMotion && gallery.dataset.activeCategory && gallery.dataset.activeCategory !== filter) {
        gallery.classList.add('gallery--switching');
        window.setTimeout(reveal, 180);
    } else {
        reveal();
    }

    if (copy) copy.textContent = chapter.text;
}

// renderArchiveGallery and initial filter moved inside DOMContentLoaded

document.addEventListener('DOMContentLoaded', () => {

    // --- Nav scroll effect ---
    const nav = document.getElementById('nav');
    const hero = document.getElementById('hero');

    function updateNav() {
        const scrollY = window.scrollY;
        const heroBottom = hero ? hero.offsetHeight : 0;

        if (scrollY > 50) {
            nav.classList.add('nav--scrolled');
            nav.classList.remove('nav--transparent');
        } else {
            nav.classList.remove('nav--scrolled');
            nav.classList.add('nav--transparent');
        }
    }

    // Initial state
    if (window.scrollY <= 50) {
        nav.classList.add('nav--transparent');
    }

    window.addEventListener('scroll', updateNav, { passive: true });

    // --- Mobile nav toggle ---
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav__links');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('nav__links--open');
        });
    }

    // Close mobile nav on link click
    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav__links--open');
        });
    });

    // --- Smooth scroll for nav links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // --- Contact form handler ---
    const form = document.getElementById('contactForm');
    if (form) {
        const status = document.getElementById('contactStatus');

        function setStatus(message, type = '') {
            if (!status) return;
            status.textContent = message;
            status.className = `form__status ${type ? `form__status--${type}` : ''}`;
        }

        function mailtoFallback(values) {
            const mailtoLink = `mailto:hello@mossandtea.com?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(
                `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`
            )}`;
            window.location.href = mailtoLink;
        }

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            btn.disabled = true;
            setStatus('');

            const values = {
                name: form.elements.name.value.trim(),
                email: form.elements.email.value.trim(),
                subject: form.elements.subject.value.trim() || 'Photography Inquiry',
                message: form.elements.message.value.trim(),
            };

            try {
                const resp = await fetch('/api/inquiries', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(values),
                });
                const data = await resp.json().catch(() => ({}));
                if (!resp.ok || !data.ok) {
                    throw new Error(data.message || data.error || 'Inquiry endpoint unavailable');
                }
                form.reset();
                setStatus('Thank you. Your note was sent.', 'success');
            } catch (err) {
                setStatus('Opening your email app as a backup.', 'error');
                mailtoFallback(values);
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        });
    }

    // --- Fade-in on scroll (Intersection Observer) ---
    const fadeElements = document.querySelectorAll('.section__header, .about__grid, .services__grid, .contact__grid');

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';

                requestAnimationFrame(() => {
                    entry.target.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                });

                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        fadeObserver.observe(el);
    });

    // --- Portfolio chapter filters ---
    document.querySelectorAll('[data-gallery-filter]').forEach((button) => {
        button.addEventListener('click', () => applyGalleryFilter(button.dataset.galleryFilter));
    });

    renderArchiveGallery();
    applyGalleryFilter('gaze');


});
