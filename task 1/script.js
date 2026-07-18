const images = [
    { id: 10, title: 'Morning Forest', cat: 'nature', seed: 10 },
    { id: 20, title: 'Glass Towers', cat: 'city', seed: 20 },
    { id: 30, title: 'Spectrum Flow', cat: 'abstract', seed: 30 },
    { id: 40, title: 'Santorini Blue', cat: 'travel', seed: 40 },
    { id: 50, title: 'Mountain Lake', cat: 'nature', seed: 50 },
    { id: 60, title: 'Neon Streets', cat: 'city', seed: 60 },
    { id: 70, title: 'Color Burst', cat: 'abstract', seed: 70 },
    { id: 80, title: 'Desert Dunes', cat: 'travel', seed: 80 },
    { id: 90, title: 'Wild Meadow', cat: 'nature', seed: 90 },
    { id: 100, title: 'Bridge at Dawn', cat: 'city', seed: 100 },
    { id: 110, title: 'Fluid Art', cat: 'abstract', seed: 110 },
    { id: 120, title: 'Amalfi Coast', cat: 'travel', seed: 120 },
    { id: 130, title: 'Autumn Path', cat: 'nature', seed: 130 },
    { id: 140, title: 'Skyline Glow', cat: 'city', seed: 140 },
    { id: 150, title: 'Geometric Dreams', cat: 'abstract', seed: 150 },
    { id: 160, title: 'Bali Terraces', cat: 'travel', seed: 160 },
];

/* Heights vary to create masonry feel */
const heights = [260, 200, 320, 240, 280, 220, 300, 260, 200, 340, 260, 220, 280, 200, 320, 240];

const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbTitle = document.getElementById('lb-title');
const lbCat = document.getElementById('lb-cat');
const lbCounter = document.getElementById('lb-counter');

let currentIndex = 0;
let visibleImages = [...images];

/* Build gallery */
function buildGallery(list) {
    gallery.innerHTML = '';
    list.forEach((img, i) => {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        div.dataset.index = i;
        div.innerHTML = `
        <img src="https://picsum.photos/seed/${img.seed}/600/${heights[i % heights.length]}"
             alt="${img.title}" loading="lazy" />
        <div class="gallery-overlay">
          <div>
            <p class="overlay-cat">${img.cat}</p>
            <p class="overlay-text">${img.title}</p>
          </div>
        </div>`;
        div.addEventListener('click', () => openLightbox(i, list));
        gallery.appendChild(div);
    });
}

/* Filter */
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.cat;
        visibleImages = cat === 'all' ? [...images] : images.filter(i => i.cat === cat);
        buildGallery(visibleImages);
    });
});

/* Lightbox */
function openLightbox(index, list) {
    currentIndex = index;
    updateLightbox(list);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function updateLightbox(list) {
    const img = list[currentIndex];
    lbImg.src = `https://picsum.photos/seed/${img.seed}/1200/800`;
    lbTitle.textContent = img.title;
    lbCat.textContent = img.cat;
    lbCounter.textContent = `${currentIndex + 1} / ${list.length}`;
}

function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
}

document.getElementById('lb-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

document.getElementById('lb-prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
    updateLightbox(visibleImages);
});

document.getElementById('lb-next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % visibleImages.length;
    updateLightbox(visibleImages);
});

/* Keyboard navigation */
document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
        currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
        updateLightbox(visibleImages);
    }
    if (e.key === 'ArrowRight') {
        currentIndex = (currentIndex + 1) % visibleImages.length;
        updateLightbox(visibleImages);
    }
});

/* Init */
buildGallery(images);