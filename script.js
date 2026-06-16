// Data is loaded from data.js

function renderGameCards() {
    const container = document.getElementById('games-grid');
    container.innerHTML = '';

    games.forEach(game => {
        const div = document.createElement('div');
        div.className = `game-card bg-zinc-900 border border-zinc-700 rounded-3xl overflow-hidden cursor-pointer group`;
        div.innerHTML = `
            <div class="relative">
                <img src="${game.image}" alt="${game.title}" class="w-full h-56 object-cover">
                <div class="absolute top-4 right-4 bg-black/70 text-xs px-3 py-1 rounded-full">${game.year}</div>
            </div>
            <div class="p-6">
                <h3 class="text-2xl font-bold group-hover:text-purple-400 transition-colors">${game.title}</h3>
                <p class="text-zinc-400 text-sm mt-1">${game.platforms}</p>
                <p class="text-sm mt-4 line-clamp-3 text-zinc-300">${game.overview}</p>
                
                <div class="mt-6 pt-6 border-t border-zinc-700 text-xs flex justify-between items-center">
                    <span class="text-purple-400">VER DETONADO →</span>
                </div>
            </div>
        `;
        div.onclick = () => showGameDetail(game.id);
        container.appendChild(div);
    });
}

function showGameDetail(id) {
    const game = games.find(g => g.id === id);
    if (!game) return;

    document.getElementById('games-section').classList.add('hidden');
    const detailSection = document.getElementById('detail-section');
    detailSection.classList.remove('hidden');

    document.getElementById('detail-title').textContent = game.title;

    const body = document.getElementById('detail-body');
    body.innerHTML = `
        <div class="lg:col-span-5">
            <img src="${game.image}" class="rounded-3xl w-full shadow-2xl" alt="${game.title}">
            <div class="mt-8 bg-zinc-900 rounded-3xl p-8">
                <h4 class="uppercase tracking-widest text-xs mb-4 text-purple-400">Informações Básicas</h4>
                <div class="space-y-4 text-sm">
                    <div class="flex justify-between"><span class="text-zinc-400">Ano</span><span>${game.year}</span></div>
                    <div class="flex justify-between"><span class="text-zinc-400">Plataformas</span><span>${game.platforms}</span></div>
                </div>
            </div>
        </div>
        
        <div class="lg:col-span-7">
            <div class="mb-8">
                <p class="text-lg leading-relaxed text-zinc-300">${game.overview}</p>
            </div>
            
            <div class="tabs">
                <div class="flex border-b border-zinc-700 mb-8">
                    <button onclick="openTab(this, 'overview')" class="tab-button active px-8 py-4">VISÃO GERAL</button>
                    <button onclick="openTab(this, 'walkthrough')" class="tab-button px-8 py-4">PASSO A PASSO</button>
                    <button onclick="openTab(this, 'tips')" class="tab-button px-8 py-4">DICAS</button>
                </div>
                
                <div id="overview" class="tab-pane">
                    ${game.walkthrough || '<p class="italic text-zinc-400">Mais detalhes em breve!</p>'}
                </div>
                
                <div id="walkthrough" class="tab-pane hidden">
                    <p class="italic text-amber-300">O passo a passo completo será expandido em atualizações futuras.</p>
                    <ul class="mt-6 space-y-4 text-zinc-300">
                        <li class="flex gap-3"><span class="text-green-400">→</span> Chefes principais</li>
                        <li class="flex gap-3"><span class="text-green-400">→</span> Progressão de jobs</li>
                        <li class="flex gap-3"><span class="text-green-400">→</span> Melhores equipamentos</li>
                    </ul>
                </div>
                
                <div id="tips" class="tab-pane hidden">
                    <div class="bg-zinc-900 border-l-4 border-purple-500 p-6 rounded-r-3xl">
                        <h4 class="font-bold mb-4">Dicas Essenciais</h4>
                        <ul class="space-y-3 text-sm">
                            <li>• Salve sempre antes de chefes importantes</li>
                            <li>• Explore cada canto do mapa</li>
                            <li>• Experimente diferentes combinações de jobs</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function openTab(el, tabId) {
    document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
    el.classList.add('active');
    
    document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.add('hidden');
    });
    document.getElementById(tabId).classList.remove('hidden');
}

function backToList() {
    document.getElementById('detail-section').classList.add('hidden');
    document.getElementById('games-section').classList.remove('hidden');
}

function showSection(section) {
    document.getElementById('home-section').classList.add('hidden');
    document.getElementById('games-section').classList.add('hidden');
    document.getElementById('detail-section').classList.add('hidden');
    
    if (section === 'home') {
        document.getElementById('home-section').classList.remove('hidden');
    } else if (section === 'games') {
        document.getElementById('games-section').classList.remove('hidden');
    }
}

// Init
window.onload = function() {
    renderGameCards();
    showSection('home');
};