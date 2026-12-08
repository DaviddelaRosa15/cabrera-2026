// =========================================================================
// MÓDULO DE INTERFAZ (UI)
// Renderizado de tarjetas, filtros avanzados, modal con pestañas y móvil
// =========================================================================

window.CabreraApp = window.CabreraApp || {};

window.CabreraApp.uiModule = (function () {
    function formatRD(amount) {
        return `RD$${Number(amount).toLocaleString('en-US')}`;
    }

    function renderPlacesList(filtered, selectedPlaceId, callbacks = {}, context = {}) {
        const { dayConfig, catConfig, elantraConfig, lugares } = window.CabreraApp.data;
        const { storage, mapModule } = window.CabreraApp;
        const userLocation = context.userLocation || null;

        const countEl = document.getElementById('results-count');
        const listEl = document.getElementById('places-list');
        const progressTextEl = document.getElementById('visited-progress-text');
        const progressBarEl = document.getElementById('visited-progress-bar');

        if (countEl) {
            countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'sitio' : 'sitios'}`;
        }

        if (progressTextEl && progressBarEl) {
            const total = lugares.length;
            const visitedTotal = storage.getVisitedCount();
            const pct = total > 0 ? Math.round((visitedTotal / total) * 100) : 0;
            progressTextEl.textContent = `${visitedTotal}/${total} visitados (${pct}%)`;
            progressBarEl.style.width = `${pct}%`;
        }

        if (!listEl) return;

        if (filtered.length === 0) {
            listEl.innerHTML = `
                <div class="text-center py-10 px-4 text-slate-500">
                    <div class="text-3xl mb-2">🔎</div>
                    <p class="font-semibold text-sm">No se encontraron sitios con esos filtros.</p>
                    <p class="text-xs mt-1">Prueba limpiando el buscador o cambiando los filtros activos.</p>
                </div>
            `;
            return;
        }

        listEl.innerHTML = filtered.map(place => {
            const dCfg = dayConfig[place.dia];
            const cCfg = catConfig[place.categoria];
            const eCfg = elantraConfig[place.elantraNivel];
            const isSelected = selectedPlaceId === place.id;
            const isVisited = storage.isVisited(place.id);
            const distanceKm = userLocation
                ? mapModule.calculateDistanceKm(userLocation.lat, userLocation.lng, place.lat, place.lng)
                : null;

            const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;
            const wazeUrl = `https://waze.com/ul?ll=${place.lat},${place.lng}&navigate=yes`;

            const kidBadge = place.aptoNina
                ? `<span class="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-pink-50 text-pink-700 border border-pink-200">👧 Ideal niña</span>`
                : '';

            const distanceBadge = distanceKm !== null
                ? `<span class="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">📏 ${mapModule.formatDistance(distanceKm)}</span>`
                : '';

            const photosBtn = !place.sinFotos
                ? `<button type="button" data-action="card-photos" data-id="${place.id}" class="flex items-center justify-center gap-1 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs py-1.5 px-2.5 rounded-lg transition cursor-pointer"><span>📸</span> Fotos</button>`
                : '';

            return `
                <article id="card-${place.id}" data-id="${place.id}" tabindex="0" role="button" aria-label="Ver ${place.nombre} en el mapa" class="place-card rounded-xl p-3.5 border transition cursor-pointer hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${isVisited ? 'bg-emerald-50/40' : 'bg-white'} ${isSelected ? 'border-blue-500 ring-2 ring-blue-500/30 shadow-md' : 'border-slate-200'}">
                    <div class="flex items-start justify-between gap-2 mb-1.5">
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span class="text-[11px] font-bold px-2 py-0.5 rounded-md ${dCfg.badgeClass}">#${place.id} • ${dCfg.label}</span>
                            <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">${cCfg.icon} ${cCfg.label}</span>
                            ${kidBadge}
                            ${distanceBadge}
                        </div>
                        <button type="button" data-action="card-visited" data-id="${place.id}" title="${isVisited ? 'Desmarcar visitado' : 'Marcar como visitado'}" aria-label="${isVisited ? 'Desmarcar visitado' : 'Marcar como visitado'}" class="shrink-0 text-xs font-semibold px-2 py-1 rounded-lg border transition cursor-pointer ${isVisited ? 'bg-emerald-100 text-emerald-800 border-emerald-300 hover:bg-emerald-200' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'}">
                            ${isVisited ? '✅ Visitado' : '☐ Visitar'}
                        </button>
                    </div>

                    <h3 class="font-bold text-sm leading-snug mb-1 ${isVisited ? 'text-slate-600 line-through decoration-emerald-500/60' : 'text-slate-900'}">${place.nombre}</h3>
                    <div class="text-xs text-slate-500 font-medium mb-2">🕒 ${place.horario}</div>

                    <div class="space-y-1 text-xs text-slate-700 mb-2.5">
                        <div><span class="font-semibold text-slate-800">💵 Costo:</span> ${place.costo}</div>
                        <div><span class="font-semibold text-slate-800">🍽️ Comida:</span> ${place.comida}</div>
                    </div>

                    <div class="text-[11px] px-2.5 py-1.5 rounded-lg border ${eCfg.classes} mb-2">
                        <span class="font-bold">${eCfg.icon} ${eCfg.label}:</span> ${place.elantraNota}
                    </div>

                    <p class="text-xs text-slate-600 leading-relaxed mb-3">
                        <span class="font-semibold text-slate-700">👨‍👩‍👧‍👦 Familia:</span> ${place.nota}
                    </p>

                    <div class="grid ${place.sinFotos ? 'grid-cols-2' : 'grid-cols-3'} gap-1.5 pt-2 border-t border-slate-100">
                        <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs py-1.5 px-2 rounded-lg transition text-center no-underline">
                            <span>📍</span> Maps
                        </a>
                        <a href="${wazeUrl}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-1 bg-sky-500 hover:bg-sky-600 text-white font-semibold text-xs py-1.5 px-2 rounded-lg transition text-center no-underline">
                            <span>🚙</span> Waze
                        </a>
                        ${photosBtn}
                    </div>
                </article>
            `;
        }).join('');

        listEl.querySelectorAll('.place-card').forEach(card => {
            const id = Number(card.dataset.id);

            card.addEventListener('click', (e) => {
                if (e.target.closest('a, button')) return;
                if (typeof callbacks.onCardSelect === 'function') callbacks.onCardSelect(id);
            });

            card.addEventListener('keydown', (e) => {
                if (e.target !== card) return;
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (typeof callbacks.onCardSelect === 'function') callbacks.onCardSelect(id);
                }
            });

            const visitedBtn = card.querySelector('[data-action="card-visited"]');
            if (visitedBtn && typeof callbacks.onToggleVisited === 'function') {
                visitedBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    callbacks.onToggleVisited(id);
                });
            }

            const photosBtn = card.querySelector('[data-action="card-photos"]');
            if (photosBtn && typeof callbacks.onOpenPhotos === 'function') {
                photosBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    callbacks.onOpenPhotos(id);
                });
            }
        });
    }

    function highlightCard(id, scrollIntoView = false) {
        document.querySelectorAll('.place-card').forEach(card => {
            const isMatch = Number(card.dataset.id) === id;
            card.classList.toggle('border-blue-500', isMatch);
            card.classList.toggle('ring-2', isMatch);
            card.classList.toggle('ring-blue-500/30', isMatch);
            card.classList.toggle('shadow-md', isMatch);
            card.classList.toggle('border-slate-200', !isMatch);
        });

        if (scrollIntoView) {
            const el = document.getElementById(`card-${id}`);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    function renderPeajesModal(onChange) {
        const { peajes, checklistPreSalida, consejosElantra } = window.CabreraApp.data;
        const { storage } = window.CabreraApp;

        // 1. Pestaña Peajes
        const tramosContainer = document.getElementById('peajes-tramos-list');
        const notaEl = document.getElementById('peajes-nota');

        if (tramosContainer) {
            let pagado = 0;
            let total = 0;

            const tramosHTML = peajes.tramos.map(tramo => {
                const tramoSubtotal = tramo.estaciones.reduce((acc, est) => acc + est.monto, 0);
                total += tramoSubtotal;

                const estacionesHTML = tramo.estaciones.map(est => {
                    const checked = storage.isTollPaid(est.id);
                    if (checked) pagado += est.monto;

                    return `
                        <label class="flex items-center justify-between gap-2 py-1.5 px-2 rounded-lg hover:bg-slate-100 cursor-pointer transition">
                            <span class="flex items-center gap-2">
                                <input type="checkbox" data-toll-id="${est.id}" ${checked ? 'checked' : ''} class="toll-checkbox w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300 cursor-pointer">
                                <span class="text-xs sm:text-sm ${checked ? 'line-through text-slate-400' : 'text-slate-700'}">${est.nombre}</span>
                            </span>
                            <span class="text-xs font-semibold ${checked ? 'text-emerald-600' : 'text-slate-700'}">${formatRD(est.monto)}</span>
                        </label>
                    `;
                }).join('');

                return `
                    <div class="p-3">
                        <div class="flex justify-between font-semibold text-xs sm:text-sm mb-1.5 ${tramo.colorClass}">
                            <span>${tramo.titulo}</span>
                            <span>${formatRD(tramoSubtotal)}</span>
                        </div>
                        <div class="space-y-0.5">${estacionesHTML}</div>
                    </div>
                `;
            }).join('');

            const pendiente = Math.max(0, total - pagado);

            tramosContainer.innerHTML = `
                ${tramosHTML}
                <div class="p-3 bg-slate-900 text-white rounded-b-xl space-y-1.5">
                    <div class="flex justify-between items-center text-xs text-slate-300">
                        <span>Pagado hasta ahora</span>
                        <span class="font-semibold text-emerald-400">${formatRD(pagado)}</span>
                    </div>
                    <div class="flex justify-between items-center text-xs text-slate-300">
                        <span>Pendiente por pagar</span>
                        <span class="font-semibold text-amber-300">${formatRD(pendiente)}</span>
                    </div>
                    <div class="flex justify-between items-center font-bold text-base pt-1.5 border-t border-slate-700">
                        <span>Total ida y vuelta</span>
                        <span class="text-amber-400">${formatRD(total)}</span>
                    </div>
                </div>
            `;

            tramosContainer.querySelectorAll('.toll-checkbox').forEach(cb => {
                cb.addEventListener('change', () => {
                    storage.toggleTollPaid(cb.dataset.tollId);
                    renderPeajesModal(onChange);
                    if (typeof onChange === 'function') onChange();
                });
            });
        }

        if (notaEl) notaEl.textContent = `* ${peajes.nota}`;

        // 2. Pestaña Checklist Pre-salida
        const checklistContainer = document.getElementById('checklist-items-list');
        const checklistCounter = document.getElementById('checklist-counter');

        if (checklistContainer) {
            const allItems = [...checklistPreSalida, ...storage.getCustomChecklistItems()];
            const doneCount = allItems.filter(item => storage.isPreTripChecked(item.id)).length;
            if (checklistCounter) {
                checklistCounter.textContent = `${doneCount}/${allItems.length} listos`;
            }

            checklistContainer.innerHTML = allItems.map(item => {
                const checked = storage.isPreTripChecked(item.id);
                const deleteBtn = item.custom
                    ? `<button type="button" data-delete-item="${item.id}" aria-label="Eliminar ítem" class="text-slate-400 hover:text-red-600 text-xs font-bold px-1.5 py-0.5 cursor-pointer">✕</button>`
                    : '';
                return `
                    <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl border transition ${checked ? 'bg-emerald-50/70 border-emerald-200' : 'bg-white border-slate-200 hover:bg-slate-50'}">
                        <label class="flex items-start gap-2.5 flex-1 cursor-pointer">
                            <input type="checkbox" data-check-id="${item.id}" ${checked ? 'checked' : ''} class="presalida-checkbox mt-0.5 w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300 cursor-pointer">
                            <span class="text-xs sm:text-sm leading-snug ${checked ? 'line-through text-slate-400' : 'text-slate-700'}">${item.texto}</span>
                        </label>
                        ${deleteBtn}
                    </div>
                `;
            }).join('');

            checklistContainer.querySelectorAll('.presalida-checkbox').forEach(cb => {
                cb.addEventListener('change', () => {
                    storage.togglePreTripChecked(cb.dataset.checkId);
                    renderPeajesModal(onChange);
                    if (typeof onChange === 'function') onChange();
                });
            });

            checklistContainer.querySelectorAll('[data-delete-item]').forEach(btn => {
                btn.addEventListener('click', () => {
                    storage.removeCustomChecklistItem(btn.dataset.deleteItem);
                    renderPeajesModal(onChange);
                    if (typeof onChange === 'function') onChange();
                });
            });
        }

        // 3. Pestaña Elantra 2020
        const consejosContainer = document.getElementById('consejos-elantra-list');
        if (consejosContainer) {
            consejosContainer.innerHTML = consejosElantra.map(c => `
                <li class="flex items-start gap-2 ${c.classes} border p-2.5 rounded-xl">
                    <span class="text-base leading-none">${c.icon}</span>
                    <span><strong>${c.titulo}</strong> ${c.texto}</span>
                </li>
            `).join('');
        }
    }

    function setModalTab(tabName) {
        document.querySelectorAll('.modal-tab-btn').forEach(btn => {
            const isActive = btn.dataset.tab === tabName;
            btn.setAttribute('aria-selected', String(isActive));
            btn.classList.toggle('bg-slate-900', isActive);
            btn.classList.toggle('text-white', isActive);
            btn.classList.toggle('bg-slate-100', !isActive);
            btn.classList.toggle('text-slate-600', !isActive);
        });

        document.querySelectorAll('.modal-tab-panel').forEach(panel => {
            panel.classList.toggle('hidden', panel.dataset.panel !== tabName);
        });
    }

    function updateGpsStatus(status, labelText) {
        const btn = document.getElementById('btn-gps-locate');
        const label = document.getElementById('gps-btn-label');
        const sortWrap = document.getElementById('sort-distance-wrap');

        if (label && labelText) label.textContent = labelText;

        if (btn) {
            btn.classList.remove('bg-slate-700', 'hover:bg-slate-600', 'bg-blue-600', 'hover:bg-blue-700');
            if (status === 'active') {
                btn.classList.add('bg-blue-600', 'hover:bg-blue-700');
            } else {
                btn.classList.add('bg-slate-700', 'hover:bg-slate-600');
            }
        }

        if (sortWrap) {
            sortWrap.classList.toggle('hidden', status !== 'active');
        }
    }

    function updateDayButtons(activeDay) {
        document.querySelectorAll('.day-btn').forEach(btn => {
            const isTarget = btn.dataset.day === activeDay;
            btn.setAttribute('aria-pressed', String(isTarget));
            btn.classList.remove('ring-2', 'ring-offset-1', 'ring-slate-900', 'bg-slate-800', 'text-white');

            if (btn.dataset.day === 'todos') {
                btn.classList.add('bg-white', 'text-slate-700', 'border', 'border-slate-200');
            }

            if (isTarget) {
                if (activeDay === 'todos') {
                    btn.classList.remove('bg-white', 'text-slate-700', 'border', 'border-slate-200');
                    btn.classList.add('bg-slate-800', 'text-white');
                } else {
                    btn.classList.add('ring-2', 'ring-offset-1', 'ring-slate-900');
                }
            }
        });
    }

    function updateCategoryButtons(activeCat) {
        document.querySelectorAll('.cat-btn').forEach(btn => {
            const isTarget = btn.dataset.cat === activeCat;
            btn.setAttribute('aria-pressed', String(isTarget));

            if (isTarget) {
                btn.classList.remove('bg-white', 'text-slate-700', 'border', 'border-slate-200');
                btn.classList.add('bg-slate-800', 'text-white');
            } else {
                btn.classList.remove('bg-slate-800', 'text-white');
                btn.classList.add('bg-white', 'text-slate-700', 'border', 'border-slate-200');
            }
        });
    }

    function updateElantraButtons(activeElantra) {
        document.querySelectorAll('.elantra-btn').forEach(btn => {
            const isTarget = btn.dataset.elantra === activeElantra;
            btn.setAttribute('aria-pressed', String(isTarget));

            if (isTarget) {
                btn.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
                btn.classList.add('bg-slate-800', 'text-white', 'border-slate-800');
            } else {
                btn.classList.remove('bg-slate-800', 'text-white', 'border-slate-800');
                btn.classList.add('bg-white', 'text-slate-700', 'border-slate-200');
            }
        });
    }

    function updateToggleChip(elementId, isActive, activeClasses) {
        const el = document.getElementById(elementId);
        if (!el) return;
        el.setAttribute('aria-pressed', String(isActive));
        activeClasses.forEach(c => el.classList.toggle(c, isActive));
        el.classList.toggle('bg-white', !isActive);
        el.classList.toggle('text-slate-700', !isActive);
        el.classList.toggle('border-slate-200', !isActive);
    }

    function setMobileView(showMap, onMapShown) {
        const sidebarPanel = document.getElementById('sidebar-panel');
        const mobileToggleIcon = document.getElementById('mobile-toggle-icon');
        const mobileToggleText = document.getElementById('mobile-toggle-text');

        if (!sidebarPanel || !mobileToggleIcon || !mobileToggleText) return;

        if (showMap) {
            sidebarPanel.classList.add('-translate-x-full');
            sidebarPanel.classList.remove('translate-x-0');
            mobileToggleIcon.textContent = '📋';
            mobileToggleText.textContent = 'Ver Índice';
            if (typeof onMapShown === 'function') {
                setTimeout(onMapShown, 300);
            }
        } else {
            sidebarPanel.classList.remove('-translate-x-full');
            sidebarPanel.classList.add('translate-x-0');
            mobileToggleIcon.textContent = '🗺️';
            mobileToggleText.textContent = 'Ver Mapa';
        }
    }

    return {
        renderPlacesList,
        highlightCard,
        renderPeajesModal,
        setModalTab,
        updateGpsStatus,
        updateDayButtons,
        updateCategoryButtons,
        updateElantraButtons,
        updateToggleChip,
        setMobileView
    };
})();
