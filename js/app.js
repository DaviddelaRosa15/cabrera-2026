// =========================================================================
// MÓDULO PRINCIPAL DE LA APLICACIÓN (Controlador y Estado)
// Coordina filtros, búsqueda, eventos de interfaz y sincronización con el mapa
// =========================================================================

window.CabreraApp = window.CabreraApp || {};

window.CabreraApp.app = (function () {
    const state = {
        activeDay: "todos",
        activeCat: "todas",
        searchQuery: "",
        showRoutes: true,
        selectedPlaceId: null,
        mobileShowingMap: false
    };

    function normalizeText(text) {
        return String(text || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase();
    }

    function getFilteredPlaces() {
        const { lugares } = window.CabreraApp.data;
        const q = normalizeText(state.searchQuery.trim());

        return lugares.filter(p => {
            const matchDay = state.activeDay === "todos" || p.dia === state.activeDay;
            const matchCat = state.activeCat === "todas" || p.categoria === state.activeCat;
            const matchSearch = !q ||
                normalizeText(p.nombre).includes(q) ||
                normalizeText(p.nota).includes(q) ||
                normalizeText(p.comida).includes(q) ||
                normalizeText(p.subcategoria).includes(q);

            return matchDay && matchCat && matchSearch;
        });
    }

    function renderAll() {
        const { mapModule, uiModule } = window.CabreraApp;
        const filtered = getFilteredPlaces();

        mapModule.renderMarkers(filtered, (placeId) => {
            state.selectedPlaceId = placeId;
            uiModule.highlightCard(placeId, true);
        });

        mapModule.drawRoutes(state.activeDay, state.showRoutes);
        uiModule.renderPlacesList(filtered, state.selectedPlaceId, focusPlace);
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

    function bindEvents() {
        const { mapModule, uiModule } = window.CabreraApp;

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

        // Modal de Peajes y Elantra 2020
        const modalPeajes = document.getElementById('modal-peajes');
        const openModalBtn = document.getElementById('btn-modal-peajes');
        const closeModalTop = document.getElementById('close-modal-peajes');
        const closeModalBottom = document.getElementById('close-modal-peajes-bottom');

        const openModal = () => {
            if (!modalPeajes) return;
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
