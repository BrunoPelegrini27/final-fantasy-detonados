const games = [
    {
        id: 1,
        title: "Final Fantasy I",
        year: "1987",
        platforms: "NES / Pixel Remaster",
        image: "https://picsum.photos/id/1015/400/250",
        overview: "A luz dos quatro cristais está desaparecendo. Quatro jovens guerreiros da luz são a última esperança do mundo.",
        walkthrough: `
            <h3 class="text-2xl font-bold mb-6">Principais Seções</h3>
            <div class="space-y-8">
                <div>
                    <h4 class="text-xl text-purple-400 mb-3">1. Cornelia & Primeiro Cristal</h4>
                    <ul class="list-disc pl-6 space-y-2 text-zinc-300">
                        <li>Comece em Cornelia</li>
                        <li>Derrote Garland no Templo do Caos</li>
                        <li>Obtenha o cristal da terra</li>
                    </ul>
                </div>
                <div>
                    <h4 class="text-xl text-purple-400 mb-3">2. O Navio e o Cristal do Fogo</h4>
                    <p class="text-zinc-300">Vá para o navio afundado e recupere o cristal do fogo.</p>
                </div>
            </div>
            
            <div class="mt-12 bg-zinc-900 p-6 rounded-xl">
                <h4 class="text-xl font-bold mb-4 flex items-center gap-2"><i class="fas fa-lightbulb text-yellow-400"></i> Dicas Importantes</h4>
                <ul class="space-y-3">
                    <li>• Foque em upar o Guerreiro e o Mago Branco no início</li>
                    <li>• Compre poções em grande quantidade</li>
                    <li>• O grind no começo é normal</li>
                </ul>
            </div>
        `
    },
    {
        id: 2,
        title: "Final Fantasy II",
        year: "1988",
        platforms: "NES / Pixel Remaster",
        image: "https://picsum.photos/id/106/400/250",
        overview: "Uma história de vingança, amizade e sacrifício em um mundo dominado pelo Império.",
        walkthrough: `
            <p class="text-zinc-400 italic">Conteúdo em desenvolvimento... O sistema de progressão por uso é revolucionário.</p>
            <div class="mt-8 bg-zinc-900 p-6 rounded-xl">
                <h4 class="font-bold">Dica chave:</h4>
                <p>Use as habilidades que quer melhorar em combate!</p>
            </div>
        `
    },
    {
        id: 3,
        title: "Final Fantasy III",
        year: "1990",
        platforms: "NES / Pixel Remaster",
        image: "https://picsum.photos/id/133/400/250",
        overview: "Quatro jovens órfãos descobrem o poder dos Cristais e dos Jobs.",
        walkthrough: `<p class="text-zinc-400">Detonado completo em breve...</p>`
    },
    {
        id: 4,
        title: "Final Fantasy IV",
        year: "1991",
        platforms: "SNES / Pixel Remaster",
        image: "https://picsum.photos/id/201/400/250",
        overview: "A jornada épica de Cecil, o Cavaleiro Negro que busca redenção.",
        walkthrough: `<p class="text-zinc-400">Detonado completo em breve...</p>`
    },
    {
        id: 5,
        title: "Final Fantasy V",
        year: "1992",
        platforms: "SNES",
        image: "https://picsum.photos/id/237/400/250",
        overview: "O sistema de jobs mais completo da era 16-bits.",
        walkthrough: `<p class="text-zinc-400">Detonado completo em breve...</p>`
    },
    {
        id: 6,
        title: "Final Fantasy VI",
        year: "1994",
        platforms: "SNES / Pixel Remaster",
        image: "https://picsum.photos/id/251/400/250",
        overview: "Considerado por muitos o melhor da série clássica. História profunda e personagens inesquecíveis.",
        walkthrough: `<p class="text-zinc-400">Detonado completo em breve...</p>`
    },
    {
        id: 7,
        title: "Final Fantasy VII",
        year: "1997",
        platforms: "PS1 / Remake",
        image: "https://picsum.photos/id/870/400/250",
        overview: "Cloud Strife e a luta contra Shinra e Sephiroth. O jogo que popularizou a série mundialmente.",
        walkthrough: `<p class="text-zinc-400">Detonado completo em breve...</p>`
    },
    {
        id: 8,
        title: "Final Fantasy VIII",
        year: "1999",
        platforms: "PS1",
        image: "https://picsum.photos/id/1016/400/250",
        overview: "Sistema de Junction e uma história de amor, tempo e SeeD.",
        walkthrough: `<p class="text-zinc-400">Detonado completo em breve...</p>`
    },
    {
        id: 9,
        title: "Final Fantasy IX",
        year: "2000",
        platforms: "PS1",
        image: "https://picsum.photos/id/133/400/250",
        overview: "Uma carta de amor aos primeiros jogos da série. Vivi, Zidane e o mistério de Gaia.",
        walkthrough: `<p class="text-zinc-400">Detonado completo em breve...</p>`
    }
];