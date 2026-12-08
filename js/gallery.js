// =========================================================================
// MÓDULO DE GALERÍA / CARRUSEL DE FOTOS POR SITIO
// Combina fotos locales/propias (place.fotos) + Wikimedia Commons API (CORS)
// con respaldo a Google Imágenes y Google Maps para sitios muy locales.
// =========================================================================

window.CabreraApp = window.CabreraApp || {};

window.CabreraApp.galleryModule = (function () {
    const CACHE_PREFIX = 'cabrera2026_photos_v1_';
    const memoryCache = {};

    let currentPlace = null;
    let currentPhotos = [];
    let currentIndex = 0;
    let touchStartX = 0;

    function isValidPhotoTitle(title) {
        const lower = String(title || '').toLowerCase();
        const validExt = /\.(jpe?g|png|webp)$/.test(lower);
        const banned = /(map|mapa|flag|bandera|escudo|coat_of_arms|logo|icon|seal|locator|diagram|chart|plan)/i.test(lower);
        return validExt && !banned;
    }

    function stripHtml(html) {
        if (!html) return '';
        const div = document.createElement('div');
        div.innerHTML = html;
        return (div.textContent || div.innerText || '').trim();
    }

    function parseWikiResponse(json) {
        if (!json || !json.query || !json.query.pages) return [];
        const pages = Object.values(json.query.pages);
        const results = [];

        pages.forEach(page => {
            if (!page.title || !isValidPhotoTitle(page.title)) return;
            const info = page.imageinfo && page.imageinfo[0];
            if (!info || !info.thumburl) return;

            const meta = info.extmetadata || {};
            const desc = stripHtml(meta.ImageDescription && meta.ImageDescription.value);
            const author = stripHtml(meta.Artist && meta.Artist.value);
            const cleanTitle = page.title.replace(/^File:/i, '').replace(/\.[^.]+$/, '').replace(/_/g, ' ');

            results.push({
                url: info.thumburl,
                fullUrl: info.url || info.thumburl,
                caption: desc && desc.length < 140 ? desc : cleanTitle,
                credit: author ? `Wikimedia Commons • ${author.slice(0, 60)}` : 'Wikimedia Commons'
            });
        });

        return results;
    }

    async function fetchWikimediaBySearch(query) {
        const params = new URLSearchParams({
            action: 'query',
            generator: 'search',
            gsrsearch: query,
            gsrnamespace: '6',
            gsrlimit: '8',
            prop: 'imageinfo',
            iiprop: 'url|extmetadata',
            iiurlwidth: '900',
            format: 'json',
            origin: '*'
        });

        const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`);
        if (!res.ok) return [];
        const json = await res.json();
        return parseWikiResponse(json);
    }

    async function fetchWikimediaByGeo(lat, lng) {
        const params = new URLSearchParams({
            action: 'query',
            generator: 'geosearch',
            ggsprimary: 'all',
            ggsnamespace: '6',
            ggsradius: '6000',
            ggscoord: `${lat}|${lng}`,
            ggslimit: '8',
            prop: 'imageinfo',
            iiprop: 'url|extmetadata',
            iiurlwidth: '900',
            format: 'json',
            origin: '*'
        });

        const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`);
        if (!res.ok) return [];
        const json = await res.json();
        return parseWikiResponse(json);
    }

    async function getPhotosForPlace(place) {
        const cacheKey = CACHE_PREFIX + place.id;
        if (memoryCache[place.id]) return memoryCache[place.id];

        try {
            const cached = window.sessionStorage.getItem(cacheKey);
            if (cached) {
                const parsed = JSON.parse(cached);
                memoryCache[place.id] = parsed;
                return parsed;
            }
        } catch (e) {
            // Ignorar error de sessionStorage
        }

        // 1. Fotos personalizadas definidas en js/data.js (tienen prioridad)
        const customPhotos = Array.isArray(place.fotos)
            ? place.fotos.map(item => (typeof item === 'string'
                ? { url: item, fullUrl: item, caption: place.nombre, credit: 'Foto del viaje' }
                : item))
            : [];

        let wikiPhotos = [];
        try {
            if (place.fotoQuery) {
                wikiPhotos = await fetchWikimediaBySearch(place.fotoQuery);
            }
            if (wikiPhotos.length < 2) {
                const geoPhotos = await fetchWikimediaByGeo(place.lat, place.lng);
                const seen = new Set(wikiPhotos.map(p => p.url));
                geoPhotos.forEach(gp => {
                    if (!seen.has(gp.url)) {
                        seen.add(gp.url);
                        wikiPhotos.push(gp);
                    }
                });
            }
        } catch (err) {
            wikiPhotos = [];
        }

        const combined = [...customPhotos, ...wikiPhotos].slice(0, 6);
        memoryCache[place.id] = combined;

        try {
            window.sessionStorage.setItem(cacheKey, JSON.stringify(combined));
        } catch (e) {
            // Ignorar error de almacenamiento
        }

        return combined;
    }

    function renderSlide() {
        const imgEl = document.getElementById('gallery-img');
        const captionEl = document.getElementById('gallery-caption');
        const creditEl = document.getElementById('gallery-credit');
        const counterEl = document.getElementById('gallery-counter');
        const dotsEl = document.getElementById('gallery-dots');
        const prevBtn = document.getElementById('gallery-prev');
        const nextBtn = document.getElementById('gallery-next');
        const contentEl = document.getElementById('gallery-content');
        const emptyEl = document.getElementById('gallery-empty');

        if (!currentPhotos.length) {
            if (contentEl) contentEl.classList.add('hidden');
            if (emptyEl) emptyEl.classList.remove('hidden');
            return;
        }

        if (contentEl) contentEl.classList.remove('hidden');
        if (emptyEl) emptyEl.classList.add('hidden');

        const photo = currentPhotos[currentIndex];
        if (imgEl) {
            imgEl.src = photo.url;
            imgEl.alt = photo.caption || (currentPlace ? currentPlace.nombre : 'Foto del lugar');
        }
        if (captionEl) captionEl.textContent = photo.caption || currentPlace.nombre;
        if (creditEl) creditEl.textContent = photo.credit || '';
        if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${currentPhotos.length}`;

        const hasMultiple = currentPhotos.length > 1;
        if (prevBtn) prevBtn.classList.toggle('hidden', !hasMultiple);
        if (nextBtn) nextBtn.classList.toggle('hidden', !hasMultiple);

        if (dotsEl) {
            dotsEl.innerHTML = currentPhotos.map((_, idx) => `
                <button type="button" data-idx="${idx}" aria-label="Ir a foto ${idx + 1}" class="gallery-dot h-2 rounded-full transition-all cursor-pointer ${idx === currentIndex ? 'w-6 bg-blue-500' : 'w-2 bg-slate-300 hover:bg-slate-400'}"></button>
            `).join('');

            dotsEl.querySelectorAll('.gallery-dot').forEach(dot => {
                dot.addEventListener('click', () => {
                    currentIndex = Number(dot.dataset.idx);
                    renderSlide();
                });
            });
        }
    }

    function prevSlide() {
        if (currentPhotos.length <= 1) return;
        currentIndex = (currentIndex - 1 + currentPhotos.length) % currentPhotos.length;
        renderSlide();
    }

    function nextSlide() {
        if (currentPhotos.length <= 1) return;
        currentIndex = (currentIndex + 1) % currentPhotos.length;
        renderSlide();
    }

    function close() {
        const modal = document.getElementById('modal-gallery');
        if (modal) modal.classList.add('hidden');
    }

    async function open(place) {
        const modal = document.getElementById('modal-gallery');
        const titleEl = document.getElementById('gallery-place-title');
        const subtitleEl = document.getElementById('gallery-place-subtitle');
        const loadingEl = document.getElementById('gallery-loading');
        const contentEl = document.getElementById('gallery-content');
        const emptyEl = document.getElementById('gallery-empty');
        const googleImgsLink = document.getElementById('gallery-google-images');
        const googleMapsLink = document.getElementById('gallery-google-maps');

        if (!modal || !place) return;

        currentPlace = place;
        currentPhotos = [];
        currentIndex = 0;

        if (titleEl) titleEl.textContent = `#${place.id} • ${place.nombre}`;
        if (subtitleEl) subtitleEl.textContent = place.subcategoria || '';

        const googleQuery = encodeURIComponent(`${place.nombre} República Dominicana`);
        if (googleImgsLink) googleImgsLink.href = `https://www.google.com/search?tbm=isch&q=${googleQuery}`;
        if (googleMapsLink) googleMapsLink.href = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;

        if (loadingEl) loadingEl.classList.remove('hidden');
        if (contentEl) contentEl.classList.add('hidden');
        if (emptyEl) emptyEl.classList.add('hidden');

        modal.classList.remove('hidden');

        const photos = await getPhotosForPlace(place);
        if (!currentPlace || currentPlace.id !== place.id) return;

        currentPhotos = photos;
        currentIndex = 0;

        if (loadingEl) loadingEl.classList.add('hidden');
        renderSlide();
    }

    function bindEvents() {
        const modal = document.getElementById('modal-gallery');
        const closeBtn = document.getElementById('close-modal-gallery');
        const prevBtn = document.getElementById('gallery-prev');
        const nextBtn = document.getElementById('gallery-next');
        const stageEl = document.getElementById('gallery-stage');

        if (closeBtn) closeBtn.addEventListener('click', close);
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);

        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) close();
            });
        }

        if (stageEl) {
            stageEl.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            stageEl.addEventListener('touchend', (e) => {
                const diff = e.changedTouches[0].screenX - touchStartX;
                if (Math.abs(diff) > 40) {
                    if (diff < 0) nextSlide();
                    else prevSlide();
                }
            }, { passive: true });
        }

        document.addEventListener('keydown', (e) => {
            if (!modal || modal.classList.contains('hidden')) return;
            if (e.key === 'Escape') close();
            if (e.key === 'ArrowLeft') prevSlide();
            if (e.key === 'ArrowRight') nextSlide();
        });
    }

    document.addEventListener('DOMContentLoaded', bindEvents);

    return {
        open,
        close,
        bindEvents
    };
})();
