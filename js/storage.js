// =========================================================================
// MÓDULO DE ALMACENAMIENTO LOCAL (localStorage)
// Persiste sitios visitados, peajes pagados y checklist pre-salida en el móvil
// =========================================================================

window.CabreraApp = window.CabreraApp || {};

window.CabreraApp.storage = (function () {
    const STORAGE_KEY = 'cabrera2026_travel_state_v1';

    const defaultData = {
        visitedPlaces: [],
        paidTolls: [],
        preTripChecked: [],
        customChecklistItems: []
    };

    function load() {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) return { ...defaultData };
            const parsed = JSON.parse(raw);
            return {
                visitedPlaces: Array.isArray(parsed.visitedPlaces) ? parsed.visitedPlaces : [],
                paidTolls: Array.isArray(parsed.paidTolls) ? parsed.paidTolls : [],
                preTripChecked: Array.isArray(parsed.preTripChecked) ? parsed.preTripChecked : [],
                customChecklistItems: Array.isArray(parsed.customChecklistItems) ? parsed.customChecklistItems : []
            };
        } catch (err) {
            return { ...defaultData };
        }
    }

    function save(data) {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (err) {
            // Ignorar silenciosamente si el navegador bloquea localStorage
        }
    }

    let current = load();

    function toggleInList(listName, id) {
        const list = current[listName];
        const idx = list.indexOf(id);
        if (idx === -1) {
            list.push(id);
        } else {
            list.splice(idx, 1);
        }
        save(current);
        return idx === -1;
    }

    function isVisited(placeId) {
        return current.visitedPlaces.includes(placeId);
    }

    function toggleVisited(placeId) {
        return toggleInList('visitedPlaces', placeId);
    }

    function getVisitedCount() {
        return current.visitedPlaces.length;
    }

    function getVisitedCount() {
        return current.visitedPlaces.length;
    }

    function getVisitedCount() {
        return current.visitedPlaces.length;
    }

    function isTollPaid(tollId) {
        return current.paidTolls.includes(tollId);
    }

    function toggleTollPaid(tollId) {
        return toggleInList('paidTolls', tollId);
    }

    function isPreTripChecked(itemId) {
        return current.preTripChecked.includes(itemId);
    }

    function togglePreTripChecked(itemId) {
        return toggleInList('preTripChecked', itemId);
    }

    function getCustomChecklistItems() {
        return current.customChecklistItems;
    }

    function addCustomChecklistItem(texto) {
        const clean = String(texto || '').trim();
        if (!clean) return null;
        const item = {
            id: 'custom-' + Date.now(),
            texto: clean,
            custom: true
        };
        current.customChecklistItems.push(item);
        save(current);
        return item;
    }

    function removeCustomChecklistItem(itemId) {
        current.customChecklistItems = current.customChecklistItems.filter(i => i.id !== itemId);
        current.preTripChecked = current.preTripChecked.filter(id => id !== itemId);
        save(current);
    }

    function resetAll() {
        current = {
            visitedPlaces: [],
            paidTolls: [],
            preTripChecked: [],
            customChecklistItems: []
        };
        save(current);
    }

    return {
        isVisited,
        toggleVisited,
        getVisitedCount,
        isTollPaid,
        toggleTollPaid,
        isPreTripChecked,
        togglePreTripChecked,
        getCustomChecklistItems,
        addCustomChecklistItem,
        removeCustomChecklistItem,
        resetAll
    };
})();
