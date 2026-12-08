// =========================================================================
// MÓDULO DE MAPA (Leaflet)
// Mapa base, marcadores, popups interactivos, rutas por día y GPS en vivo
// =========================================================================

window.CabreraApp = window.CabreraApp || {};

window.CabreraApp.mapModule = (function () {
    let map = null;
    let markersLayer = null;
    let routesLayer = null;
    let userLocationLayer = null;
    const markerMap = {};

    function init(containerId = 'map') {
        map = L.map(containerId, {
            zoomControl: true
        }).setView([19.25, -69.80], 9);

        const esriStreets = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
            maxZoom: 19,
            attribution: 'Tiles &copy; Esri &mdash; Source: Esri, HERE, Garmin, USGS, NGA'
        });

        const esriTopo = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
            maxZoom: 19,
            attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, Intermap'
        });

        const esriSatellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            maxZoom: 19,
            attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics'
        });

        const osmStandard = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        });

        esriStreets.addTo(map);

        L.control.layers(
            {
                '🗺️ Mapa Vial': esriStreets,
                '🏔️ Topográfico': esriTopo,
                '🛰️ Satélite': esriSatellite,
                '🌍 OpenStreetMap': osmStandard
            },
            null,
            { position: 'topright' }
        ).addTo(map);

        markersLayer = L.layerGroup().addTo(map);
        routesLayer = L.layerGroup().addTo(map);
        userLocationLayer = L.layerGroup().addTo(map);

        return map;
    }

    // Fórmula Haversine para distancia en km entre dos coordenadas
    function calculateDistanceKm(lat1, lng1, lat2, lng2) {
        const toRad = (deg) => (deg * Math.PI) / 180;
        const R = 6371;
        const dLat = toRad(lat2 - lat1);
        const dLng = toRad(lng2 - lng1);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
            Math.sin(dLng / 2) * Math.sin(dLng / 2);
        return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
    }

    function formatDistance(km) {
        if (km == null || Number.isNaN(km)) return '';
        if (km < 1) return `${Math.round(km * 1000)} m`;
        return `${km.toFixed(1)} km`;
    }

    function createCustomIcon(place, isVisited) {
        const { dayConfig } = window.CabreraApp.data;
        const color = dayConfig[place.dia].color;
        const symbol = place.icono ? place.icono : place.id;
        const visitedBadge = isVisited ? '<span class="pin-visited-badge">✓</span>' : '';

        return L.divIcon({
            className: '',
            html: `<div class="custom-pin ${isVisited ? 'is-visited' : ''}" style="background-color: ${color};"><span class="custom-pin-inner">${symbol}</span>${visitedBadge}</div>`,
            iconSize: [34, 34],
            iconAnchor: [17, 34],
            popupAnchor: [0, -32]
        });
    }

    function createPopupHTML(place, isVisited, distanceKm) {
        const { dayConfig, catConfig, elantraConfig } = window.CabreraApp.data;
        const dCfg = dayConfig[place.dia];
        const cCfg = catConfig[place.categoria];
        const eCfg = elantraConfig[place.elantraNivel];
        const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;
        const wazeUrl = `https://waze.com/ul?ll=${place.lat},${place.lng}&navigate=yes`;

        const distanceRow = distanceKm != null
            ? `<div class="inline-flex items-center gap-1 bg-blue-50 text-blue-700 border border-blue-200 font-semibold px-2 py-0.5 rounded-md text-[11px]">📏 A ${formatDistance(distanceKm)} de tu ubicación</div>`
            : '';

        const photosBtn = !place.sinFotos
            ? `<button type="button" data-popup-action="photos" data-id="${place.id}" class="flex items-center justify-center gap-1 bg-slate-800 hover:bg-slate-700 text-white font-semibold py-1.5 px-2 rounded-lg transition cursor-pointer"><span>📷</span> Fotos</button>`
            : '';

        return `
            <div class="font-sans text-slate-800">
                <div class="px-3.5 py-2.5 text-white" style="background-color: ${dCfg.color};">
                    <div class="flex items-center gap-1.5 text-[11px] font-semibold opacity-95 mb-0.5">
                        <span>#${place.id}</span>
                        <span>•</span>
                        <span>${dCfg.label}</span>
                        <span>•</span>
                        <span>${cCfg.icon} ${cCfg.label}</span>
                    </div>
                    <h3 class="font-bold text-sm leading-snug pr-4">${place.nombre}</h3>
                </div>
                <div class="p-3.5 space-y-2 text-xs">
                    ${distanceRow}
                    <div class="flex items-start gap-1.5">
                        <span>🕒</span>
                        <span><strong>Horario:</strong> ${place.horario}</span>
                    </div>
                    <div class="flex items-start gap-1.5">
                        <span>💵</span>
                        <span><strong>Costo:</strong> ${place.costo}</span>
                    </div>
                    <div class="flex items-start gap-1.5">
                        <span>🍽️</span>
                        <span><strong>Comida:</strong> ${place.comida}</span>
                    </div>
                    <div class="p-2 rounded-lg border ${eCfg.classes}">
                        <div class="font-bold flex items-center gap-1">${eCfg.icon} ${eCfg.label}</div>
                        <p class="mt-0.5 leading-snug">${place.elantraNota}</p>
                    </div>
                    <p class="text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100 leading-snug">
                        <strong>👨‍👩‍👧‍👦 Nota familiar:</strong> ${place.nota}
                    </p>
                    <div class="grid ${place.sinFotos ? 'grid-cols-1' : 'grid-cols-2'} gap-1.5 pt-0.5">
                        <button type="button" data-popup-action="visited" data-id="${place.id}" class="flex items-center justify-center gap-1 font-semibold py-1.5 px-2 rounded-lg border transition cursor-pointer ${isVisited ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'}">
                            ${isVisited ? '✅ Visitado' : '⬜ Marcar visitado'}
                        </button>
                        ${photosBtn}
                    </div>
                    <div class="grid grid-cols-2 gap-1.5">
                        <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 !text-white font-semibold py-2 px-2.5 rounded-lg transition text-center no-underline">
                            <span>📍</span> Google Maps
                        </a>
                        <a href="${wazeUrl}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-1.5 bg-sky-500 hover:bg-sky-600 !text-white font-semibold py-2 px-2.5 rounded-lg transition text-center no-underline">
                            <span>🚙</span> Waze
                        </a>
                    </div>
                </div>
            </div>
        `;
    }

    function renderMarkers(places, options = {}) {
        const {
            isVisitedFn,
            getDistanceFn,
            onMarkerClick,
            onToggleVisited,
            onOpenPhotos
        } = options;

        markersLayer.clearLayers();
        Object.keys(markerMap).forEach(k => delete markerMap[k]);

        places.forEach(place => {
            const isVisited = typeof isVisitedFn === 'function' ? isVisitedFn(place.id) : false;
            const distanceKm = typeof getDistanceFn === 'function' ? getDistanceFn(place) : null;

            const marker = L.marker([place.lat, place.lng], {
                icon: createCustomIcon(place, isVisited)
            }).bindPopup(() => {
                const currentVisited = typeof isVisitedFn === 'function' ? isVisitedFn(place.id) : false;
                const currentDist = typeof getDistanceFn === 'function' ? getDistanceFn(place) : null;
                return createPopupHTML(place, currentVisited, currentDist);
            }, {
                maxWidth: 320
            });

            marker.on('click', () => {
                if (typeof onMarkerClick === 'function') {
                    onMarkerClick(place.id);
                }
            });

            marker.on('popupopen', (e) => {
                const popupEl = e.popup.getElement();
                if (!popupEl) return;

                const visitedBtn = popupEl.querySelector('[data-popup-action="visited"]');
                if (visitedBtn && typeof onToggleVisited === 'function') {
                    visitedBtn.addEventListener('click', () => {
                        onToggleVisited(place.id, true);
                    });
                }

                const photosBtn = popupEl.querySelector('[data-popup-action="photos"]');
                if (photosBtn && typeof onOpenPhotos === 'function') {
                    photosBtn.addEventListener('click', () => {
                        onOpenPhotos(place);
                    });
                }
            });

            marker.addTo(markersLayer);
            markerMap[place.id] = marker;
        });
    }

    function setUserLocation(lat, lng, accuracy = 50, centerMap = true) {
        if (!map || !userLocationLayer) return;
        userLocationLayer.clearLayers();

        if (accuracy && accuracy < 2000) {
            L.circle([lat, lng], {
                radius: accuracy,
                color: '#2563eb',
                fillColor: '#3b82f6',
                fillOpacity: 0.14,
                weight: 1.5
            }).addTo(userLocationLayer);
        }

        const userIcon = L.divIcon({
            className: '',
            html: '<div class="user-location-pulse"><span class="user-location-core"></span></div>',
            iconSize: [22, 22],
            iconAnchor: [11, 11]
        });

        L.marker([lat, lng], { icon: userIcon, zIndexOffset: 1000 })
            .bindPopup('<div class="p-2.5 text-xs font-semibold text-slate-800">📍 Tu ubicación actual</div>')
            .addTo(userLocationLayer);

        if (centerMap) {
            map.invalidateSize();
            map.flyTo([lat, lng], 12, { duration: 0.9 });
        }
    }

    function drawRoutes(activeDay, showRoutes) {
        routesLayer.clearLayers();
        if (!showRoutes) return;

        const { lugares, dayConfig, rutasPorDia } = window.CabreraApp.data;
        const getCoords = (ids) => ids
            .map(id => lugares.find(x => x.id === id))
            .filter(Boolean)
            .map(p => [p.lat, p.lng]);

        rutasPorDia.forEach(ruta => {
            if (activeDay === "todos" || activeDay === ruta.day) {
                L.polyline(getCoords(ruta.ids), {
                    color: dayConfig[ruta.day].color,
                    weight: 3.5,
                    opacity: 0.72,
                    dashArray: '8, 8',
                    lineJoin: 'round'
                }).addTo(routesLayer);
            }
        });
    }

    function flyToPlace(place) {
        const marker = markerMap[place.id];
        if (!map || !marker) return;

        map.invalidateSize();
        map.flyTo([place.lat, place.lng], 14, { duration: 0.9 });
        marker.openPopup();
    }

    function reopenPopup(placeId) {
        const marker = markerMap[placeId];
        if (marker) {
            marker.openPopup();
        }
    }

    function fitAllVisible() {
        if (!map) return;
        const visibleMarkers = Object.values(markerMap);
        if (visibleMarkers.length === 0) return;

        const group = L.featureGroup(visibleMarkers);
        map.fitBounds(group.getBounds().pad(0.12), { maxZoom: 14 });
    }

    function invalidateSize() {
        if (map) {
            map.invalidateSize();
        }
    }

    return {
        init,
        calculateDistanceKm,
        formatDistance,
        renderMarkers,
        setUserLocation,
        drawRoutes,
        flyToPlace,
        reopenPopup,
        fitAllVisible,
        invalidateSize
    };
})();
