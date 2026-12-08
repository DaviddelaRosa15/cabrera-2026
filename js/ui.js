// =========================================================================
// MÓDULO DE INTERFAZ (UI)
// Renderizado de tarjetas, modal de peajes/Elantra, filtros y vista móvil
// =========================================================================

window.CabreraApp = window.CabreraApp || {};

window.CabreraApp.uiModule = (function () {
    function renderPlacesList(filtered, selectedPlaceId, onCardSelect) {
        const { dayConfig, catConfig, elantraConfig } = window.CabreraApp.data;
        const countEl = document.getElementById('results-count');
        const listEl = document.getElementById('places-list');

        if (countEl) {
            countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'sitio' : 'sitios'}`;
        }

        if (!listEl) return;

        if (filtered.length === 0) {
            listEl.innerHTML = `
                <div class="text-center py-10 px-4 text-slate-500">
                    <div class="text-3xl mb-2">🔎</div>
                    <p class="font-semibold text-sm">No se encontraron sitios con esos filtros.</p>
                    <p class="text-xs mt-1">Prueba limpiando el buscador o cambiando el día/categoría.</p>
                </div>
            `;
            return;
        }

        listEl.innerHTML = filtered.map(place => {
            const dCfg = dayConfig[place.dia];
            const cCfg = catConfig[place.categoria];
            const eCfg = elantraConfig[place.elantraNivel];
            const isSelected = selectedPlaceId === place.id;

            return `
                <article id="card-${place.id}" data-id="${place.id}" tabindex="0" role="button" aria-label="Ver ${place.nombre} en el mapa" class="place-card bg-white rounded-xl p-3.5 border transition cursor-pointer hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${isSelected ? 'border-blue-500 ring-2 ring-blue-500/30 shadow-md' : 'border-slate-200'}">
                    <div class="flex items-start justify-between gap-2 mb-1.5">
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span class="text-[11px] font-bold px-2 py-0.5 rounded-md ${dCfg.badgeClass}">#${place.id} • ${dCfg.label}</span>
                            <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">${cCfg.icon} ${cCfg.label}</span>
                        </div>
                    </div>

                    <h3 class="font-bold text-slate-900 text-sm leading-snug mb-1">${place.nombre}</h3>
                    <div class="text-xs text-slate-500 font-medium mb-2">🕒 ${place.horario}</div>

                    <div class="space-y-1 text-xs text-slate-700 mb-2.5">
                        <div><span class="font-semibold text-slate-800">💵 Costo:</span> ${place.costo}</div>
                        <div><span class="font-semibold text-slate-800">🍽️ Comida:</span> ${place.comida}</div>
                    </div>

                    <div class="text-[11px] px-2.5 py-1.5 rounded-lg border ${eCfg.classes} mb-2">
                        <span class="font-bold">${eCfg.icon} ${eCfg.label}:</span> ${place.elantraNota}
                    </div>

                    <p class="text-xs text-slate-600 leading-relaxed">
                        <span class="font-semibold text-slate-700">👨‍👩‍👧‍👦 Familia:</span> ${place.nota}
                    </p>
                </article>
            `;
        }).join('');

        listEl.querySelectorAll('.place-card').forEach(card => {
            const handleSelect = () => {
                if (typeof onCardSelect === 'function') {
                    onCardSelect(Number(card.dataset.id));
                }
            };

            card.addEventListener('click', handleSelect);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelect();
                }
            });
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
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
    }

    function renderPeajesModal() {
        const { peajes, consejosElantra } = window.CabreraApp.data;
        const tramosContainer = document.getElementById('peajes-tramos-list');
        const notaEl = document.getElementById('peajes-nota');
        const consejosContainer = document.getElementById('consejos-elantra-list');

        if (tramosContainer) {
            const tramosHTML = peajes.tramos.map(tramo => `
                <div class="p-3">
                    <div class="flex justify-between font-semibold ${tramo.colorClass}">
                        <span>${tramo.titulo}</span>
                        <span>${tramo.subtotal}</span>
                    </div>
                    <p class="text-xs text-slate-600 mt-0.5">${tramo.detalle}</p>
                </div>
            `).join('');

            tramosContainer.innerHTML = `
                ${tramosHTML}
                <div class="p-3 bg-slate-900 text-white rounded-b-xl flex justify-between items-center font-bold text-base">
                    <span>Total estimado ida y vuelta</span>
                    <span class="text-amber-400">${peajes.total}</span>
                </div>
            `;
        }

        if (notaEl) {
            notaEl.textContent = `* ${peajes.nota}`;
        }

        if (consejosContainer) {
            consejosContainer.innerHTML = consejosElantra.map(c => `
                <li class="flex items-start gap-2 ${c.classes} border p-2.5 rounded-xl">
                    <span class="text-base leading-none">${c.icon}</span>
                    <span><strong>${c.titulo}</strong> ${c.texto}</span>
                </li>
            `).join('');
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
        updateDayButtons,
        updateCategoryButtons,
        setMobileView
    };
})();
