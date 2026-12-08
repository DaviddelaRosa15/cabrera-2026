// =========================================================================
// MÓDULO DE MAPA (Leaflet)
// Encargado de inicializar el mapa, marcadores, popups y polilíneas de ruta
// =========================================================================

window.CabreraApp = window.CabreraApp || {};

window.CabreraApp.mapModule = (function () {
    let map = null;
    let markersLayer = null;
    let routesLayer = null;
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

        return map;
    }

    function createCustomIcon(place) {
        const { dayConfig } = window.CabreraApp.data;
        const color = dayConfig[place.dia].color;
        const symbol = place.icono ? place.icono : place.id;

        return L.divIcon({
            className: '',
            html: `<div class="custom-pin" style="background-color: ${color};"><span class="custom-pin-inner">${symbol}</span></div>`,
            iconSize: [34, 34],
            iconAnchor: [17, 34],
            popupAnchor: [0, -32]
        });
    }

    function createPopupHTML(place) {
        const { dayConfig, catConfig, elantraConfig } = window.CabreraApp.data;
        const dCfg = dayConfig[place.dia];
        const cCfg = catConfig[place.categoria];
        const eCfg = elantraConfig[place.elantraNivel];
        const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;
        const wazeUrl = `https://waze.com/ul?ll=${place.lat},${place.lng}&navigate=yes`;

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
                    <div class="grid grid-cols-2 gap-2 pt-1">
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

    function renderMarkers(places, onMarkerClick) {
        markersLayer.clearLayers();
        Object.keys(markerMap).forEach(k => delete markerMap[k]);

        places.forEach(place => {
            const marker = L.marker([place.lat, place.lng], {
                icon: createCustomIcon(place)
            }).bindPopup(createPopupHTML(place), {
                maxWidth: 320
            });

            marker.on('click', () => {
                if (typeof onMarkerClick === 'function') {
                    onMarkerClick(place.id);
                }
            });

            marker.addTo(markersLayer);
            markerMap[place.id] = marker;
        });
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
        renderMarkers,
        drawRoutes,
        flyToPlace,
        fitAllVisible,
        invalidateSize
    };
})();
