// =========================================================================
// MÓDULO PRINCIPAL DE LA APLICACIÓN (Controlador y Estado)
// Coordina filtros, búsqueda, GPS, checklist, galería y sincronización
// =========================================================================

window.CabreraApp = window.CabreraApp || {};

window.CabreraApp.app = (function () {
    const state = {
        activeDay: "todos",
        activeCat: "todas",
        activeElantra: "todos",
        kidFriendlyOnly: false,
        pendingOnly: false,
        sortByDistance: false,
        searchQuery: "",
        showRoutes: true,
        selectedPlaceId: null,
        mobileShowingMap: false,
        userLocation: null
    };

    let toastTimer = null;

    function normalizeText(text) {
        return String(text || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase();
    }

    function showToast(message, durationMs = 3200) {
        const toastEl = document.getElementById('gps-toast');
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.remove('hidden');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.add('hidden');
        }, durationMs);
    }

    function getDistanceForPlace(place) {
        if (!state.userLocation) return null;
        return window.CabreraApp.mapModule.calculateDistanceKm(
            state.userLocation.lat,
            state.userLocation.lng,
            place.lat,
            place.lng
        );
    }

    function getFilteredPlaces() {
        const { data, storage } = window.CabreraApp;
        const q = normalizeText(state.searchQuery.trim());

        const filtered = data.lugares.filter(p => {
            const matchDay = state.activeDay === "todos" || p.dia === state.activeDay;
            const matchCat = state.activeCat === "todas" || p.categoria === state.activeCat;
            const matchElantra = state.activeElantra === "todos" || p.elantraNivel === state.activeElantra;
            const matchKid = !state.kidFriendlyOnly || Boolean(p.aptoNina);
            const matchPending = !state.pendingOnly || !storage.isVisited(p.id);
            const matchSearch = !q ||
                normalizeText(p.nombre).includes(q) ||
                normalizeText(p.nota).includes(q) ||
                normalizeText(p.comida).includes(q) ||
                normalizeText(p.subcategoria).includes(q);

            return matchDay && matchCat && matchElantra && matchKid && matchPending && matchSearch;
        });

        if (state.sortByDistance && state.userLocation) {
            return filtered.slice().sort((a, b) => getDistanceForPlace(a) - getDistanceForPlace(b));
        }

        return filtered;
    }

    function handleToggleVisited(placeId, reopenPopup = false) {
        const { storage, mapModule } = window.CabreraApp;
        storage.toggleVisited(placeId);
        renderAll();
        if (reopenPopup) {
            mapModule.reopenPopup(placeId);
        }
    }

    function handleOpenPhotos(placeOrId) {
        const { data, galleryModule } = window.CabreraApp;
        const place = typeof placeOrId === 'object'
            ? placeOrId
            : data.lugares.find(p => p.id === Number(placeOrId));
        if (place && galleryModule) {
            galleryModule.open(place);
        }
    }

    function renderAll() {
        const { mapModule, uiModule, storage } = window.CabreraApp;
        const filtered = getFilteredPlaces();

        mapModule.renderMarkers(filtered, {
            isVisitedFn: (id) => storage.isVisited(id),
            getDistanceFn: getDistanceForPlace,
            onMarkerClick: (placeId) => {
                state.selectedPlaceId = placeId;
                uiModule.highlightCard(placeId, true);
            },
            onToggleVisited: handleToggleVisited,
            onOpenPhotos: handleOpenPhotos
        });

        mapModule.drawRoutes(state.activeDay, state.showRoutes);

        uiModule.renderPlacesList(
            filtered,
            state.selectedPlaceId,
            {
                onCardSelect: focusPlace,
                onToggleVisited: (id) => handleToggleVisited(id, false),
                onOpenPhotos: handleOpenPhotos
            },
            { userLocation: state.userLocation }
        );
    }

    function focusPlace(id) {
        const { data, mapModule, uiModule } = window.CabreraApp;
        const place = data.lugares.find(p => p.id === id);
        if (!place) return;

        state.selectedPlaceId = id;
        uiModule.highlightCard(id, false);

        if (window.innerWidth < 768 && !state.mobileShowingMap) {
            state.mobileShowingMap = true;
            uiModule.setMobileView(true, () => mapModule.invalidateSize());
        }

        setTimeout(() => {
            mapModule.flyToPlace(place);
        }, 120);
    }

    function requestUserLocation() {
        const { mapModule, uiModule } = window.CabreraApp;

        if (!navigator.geolocation) {
            showToast('Tu navegador no soporta geolocalización GPS.');
            return;
        }

        uiModule.updateGpsStatus('loading', 'Ubicando...');
        showToast('Obteniendo tu ubicación GPS...');

        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const { latitude, longitude, accuracy } = pos.coords;
                state.userLocation = { lat: latitude, lng: longitude, accuracy };

                uiModule.updateGpsStatus('active', 'GPS activo');

                if (window.innerWidth < 768 && !state.mobileShowingMap) {
                    state.mobileShowingMap = true;
                    uiModule.setMobileView(true, () => mapModule.invalidateSize());
                }

                mapModule.setUserLocation(latitude, longitude, accuracy, true);
                renderAll();
                showToast('📍 Ubicación activada. Distancias calculadas en cada sitio.');
            },
            (err) => {
                uiModule.updateGpsStatus('idle', 'Mi ubicación');
                let msg = 'No se pudo obtener tu ubicación.';
                if (err.code === 1) msg = 'Permiso de ubicación denegado en el navegador.';
                else if (err.code === 2) msg = 'Señal GPS no disponible en este momento.';
                else if (err.code === 3) msg = 'Tiempo de espera agotado buscando señal GPS.';
                showToast(msg, 4000);
            },
            {
                enableHighAccuracy: true,
                timeout: 12000,
                maximumAge: 30000
            }
        );
    }

    function bindEvents() {
        const { mapModule, uiModule, storage } = window.CabreraApp;

        // Botón GPS Mi ubicación
        const gpsBtn = document.getElementById('btn-gps-locate');
        if (gpsBtn) {
            gpsBtn.addEventListener('click', requestUserLocation);
        }

        // Filtros de Día
        document.querySelectorAll('.day-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                state.activeDay = btn.dataset.day;
                uiModule.updateDayButtons(state.activeDay);
                renderAll();
                mapModule.fitAllVisible();
            });
        });

        // Filtros de Categoría
        document.querySelectorAll('.cat-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                state.activeCat = btn.dataset.cat;
                uiModule.updateCategoryButtons(state.activeCat);
                renderAll();
            });
        });

        // Filtros Semáforo Elantra 2020
        document.querySelectorAll('.elantra-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                state.activeElantra = btn.dataset.elantra;
                uiModule.updateElantraButtons(state.activeElantra);
                renderAll();
            });
        });

        // Filtro rápido: Ideal para la niña
        const kidBtn = document.getElementById('btn-filter-nina');
        if (kidBtn) {
            kidBtn.addEventListener('click', () => {
                state.kidFriendlyOnly = !state.kidFriendlyOnly;
                uiModule.updateToggleChip('btn-filter-nina', state.kidFriendlyOnly, ['bg-pink-600', 'text-white', 'border-pink-600']);
                renderAll();
            });
        }

        // Filtro rápido: Solo pendientes
        const pendingBtn = document.getElementById('btn-filter-pending');
        if (pendingBtn) {
            pendingBtn.addEventListener('click', () => {
                state.pendingOnly = !state.pendingOnly;
                uiModule.updateToggleChip('btn-filter-pending', state.pendingOnly, ['bg-emerald-600', 'text-white', 'border-emerald-600']);
                renderAll();
            });
        }

        // Ordenar por cercanía (checkbox visible al activar GPS)
        const sortCheckbox = document.getElementById('toggle-sort-distance');
        if (sortCheckbox) {
            sortCheckbox.addEventListener('change', (e) => {
                state.sortByDistance = e.target.checked;
                renderAll();
            });
        }

        // Buscador
        const searchInput = document.getElementById('search-input');
        const clearSearchBtn = document.getElementById('clear-search');

        if (searchInput && clearSearchBtn) {
            searchInput.addEventListener('input', (e) => {
                state.searchQuery = e.target.value;
                clearSearchBtn.classList.toggle('hidden', !state.searchQuery);
                renderAll();
            });

            clearSearchBtn.addEventListener('click', () => {
                searchInput.value = '';
                state.searchQuery = '';
                clearSearchBtn.classList.add('hidden');
                renderAll();
                searchInput.focus();
            });
        }

        // Toggle líneas de ruta
        const toggleRoutes = document.getElementById('toggle-routes');
        if (toggleRoutes) {
            toggleRoutes.addEventListener('change', (e) => {
                state.showRoutes = e.target.checked;
                mapModule.drawRoutes(state.activeDay, state.showRoutes);
            });
        }

        // Botón Ver todo el mapa
        const btnFitBounds = document.getElementById('btn-fit-bounds');
        if (btnFitBounds) {
            btnFitBounds.addEventListener('click', () => {
                if (window.innerWidth < 768 && !state.mobileShowingMap) {
                    state.mobileShowingMap = true;
                    uiModule.setMobileView(true, () => mapModule.invalidateSize());
                }
                setTimeout(() => {
                    mapModule.invalidateSize();
                    mapModule.fitAllVisible();
                }, 150);
            });
        }

        // Modal de Peajes, Checklist y Elantra
        const modalPeajes = document.getElementById('modal-peajes');
        const openModalBtn = document.getElementById('btn-modal-peajes');
        const closeModalTop = document.getElementById('close-modal-peajes');
        const closeModalBottom = document.getElementById('close-modal-peajes-bottom');

        const openModal = () => {
            if (!modalPeajes) return;
            uiModule.renderPeajesModal();
            modalPeajes.classList.remove('hidden');
            if (closeModalTop) closeModalTop.focus();
        };

        const closeModal = () => {
            if (!modalPeajes) return;
            modalPeajes.classList.add('hidden');
        };

        if (openModalBtn) openModalBtn.addEventListener('click', openModal);
        if (closeModalTop) closeModalTop.addEventListener('click', closeModal);
        if (closeModalBottom) closeModalBottom.addEventListener('click', closeModal);

        if (modalPeajes) {
            modalPeajes.addEventListener('click', (e) => {
                if (e.target === modalPeajes) closeModal();
            });
        }

        // Pestañas del modal
        document.querySelectorAll('.modal-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                uiModule.setModalTab(btn.dataset.tab);
            });
        });

        // Agregar ítem personalizado al checklist
        const addChecklistForm = document.getElementById('add-checklist-form');
        const newChecklistInput = document.getElementById('new-checklist-input');
        if (addChecklistForm && newChecklistInput) {
            addChecklistForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const val = newChecklistInput.value.trim();
                if (!val) return;
                storage.addCustomChecklistItem(val);
                newChecklistInput.value = '';
                uiModule.renderPeajesModal();
            });
        }

        // Reiniciar todo el progreso guardado
        const resetBtn = document.getElementById('btn-reset-progress');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                if (window.confirm('¿Reiniciar todos los sitios visitados, peajes pagados y el checklist?')) {
                    storage.resetAll();
                    uiModule.renderPeajesModal();
                    renderAll();
                }
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalPeajes && !modalPeajes.classList.contains('hidden')) {
                closeModal();
            }
        });

        // Toggle vista móvil (Índice vs Mapa)
        const mobileToggleBtn = document.getElementById('mobile-toggle-btn');
        if (mobileToggleBtn) {
            mobileToggleBtn.addEventListener('click', () => {
                state.mobileShowingMap = !state.mobileShowingMap;
                uiModule.setMobileView(state.mobileShowingMap, () => mapModule.invalidateSize());
            });
        }

        // Ajuste responsivo al cambiar tamaño de pantalla
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768) {
                state.mobileShowingMap = false;
                uiModule.setMobileView(false);
            }
            mapModule.invalidateSize();
        });
    }

    function init() {
        const { mapModule, uiModule } = window.CabreraApp;
        mapModule.init('map');
        uiModule.renderPeajesModal();
        bindEvents();
        renderAll();
        mapModule.fitAllVisible();
    }

    document.addEventListener('DOMContentLoaded', init);

    return {
        state,
        renderAll,
        focusPlace
    };
})();
