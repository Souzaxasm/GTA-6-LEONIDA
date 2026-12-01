const $ = s => document.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const places = [
 {id:"vice",name:"Vice City",type:"city",label:"METRÓPOLE",x:78.2,y:54.3,desc:"Centro urbano costeiro e um dos principais destinos de Leonida. A posição do marcador é aproximada."},
 {id:"port",name:"Port Gellhorn",type:"city",label:"CIDADE",x:29.5,y:36.8,desc:"Cidade identificada na costa oeste do mapa de Leonida."},
 {id:"ambrosia",name:"Ambrosia",type:"city",label:"CIDADE",x:54.2,y:36.4,desc:"Localidade identificada na região central do mapa."},
 {id:"grass",name:"Grassrivers",type:"nature",label:"REGIÃO NATURAL",x:42.3,y:67.9,desc:"Área de paisagem natural no sul de Leonida."},
 {id:"keys",name:"Leonida Keys",type:"coast",label:"ILHAS",x:57.8,y:85.1,desc:"Conjunto de ilhas e áreas costeiras ao sul do estado."},
 {id:"mount",name:"Mount Kalaga National Park",type:"nature",label:"PARQUE NACIONAL",x:49.4,y:22.9,desc:"Parque nacional indicado no mapa, ao norte de Leonida."},
 {id:"grayson",name:"Grayson",type:"city",label:"CIDADE",x:38.2,y:22.2,desc:"Localidade identificada na porção noroeste do mapa."},
 {id:"millport",name:"Millport",type:"city",label:"CIDADE",x:69.3,y:25.8,desc:"Localidade identificada na costa nordeste."},
 {id:"vicecity",name:"Vice City / Downtown",type:"region",label:"DISTRITO",x:74.6,y:59.5,desc:"Área urbana indicada dentro da região metropolitana de Vice City. Nome de distrito usado como referência visual."},
 {id:"kelly",name:"Kelly County",type:"region",label:"CONDADO",x:43.5,y:39.7,desc:"Condado nomeado no mapa enviado."},
 {id:"leonard",name:"Leonard County",type:"region",label:"CONDADO",x:68.4,y:34.6,desc:"Condado nomeado no mapa enviado."},
 {id:"mariana",name:"Mariana County",type:"region",label:"CONDADO",x:43.1,y:74.8,desc:"Condado nomeado na região sul do mapa."}
];

// Research-backed POIs. x/y indicate the named district on this fan-made overview map,
// not surveyed in-game coordinates. The source link opens the detailed external map/guide.
const researchedPOIs = [
 // Rare / standout vehicles — locations and requirements summarized from GTA Town and ViceLeonida.
 {id:"rare-infernus-gold",name:"Gold Rope Infernus",type:"vehicle",label:"CARRO RARO · AMBROSIA",x:54.8,y:39.2,desc:"Pegassi Infernus dourado com acabamento especial, estacionado em uma casa de Ambrosia, perto da margem do lago. Ponto regional aproximado; abra o guia para o pin detalhado.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-copperheads",name:"Copperheads Gauntlet",type:"vehicle",label:"CARRO RARO · AMBROSIA",x:53.2,y:38.1,desc:"Bravado Gauntlet com tema Copperheads, do lado de fora de uma casa em área de gangue de Ambrosia. Ponto regional aproximado.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-devils-rope",name:"Devil's Rope Gauntlet",type:"vehicle",label:"CARRO RARO · AMBROSIA",x:55.9,y:36.7,desc:"Gauntlet Devil's Rope em um terreno protegido por gangue, marcado como oportunidade de roubo em Ambrosia.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-mallard",name:"Kyle's Mallard",type:"vehicle",label:"AVIÃO RARO · FROGSWATER",x:42.1,y:29.4,desc:"Avião agrícola Mallard ligado ao encontro Investigate the Pilot, perto de Frogswater. Também relacionado à cadeia de tarefas de Kyle.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-firebug",name:"Firebug Dominator",type:"vehicle",label:"CARRO RARO · PORT GELLHORN",x:28.4,y:38.2,desc:"Dominator com pintura flamejante no La Cascara Motel abandonado, uma operação ilegal em Port Gellhorn.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-brimstone",name:"Vapid Brimstone Golfer",type:"vehicle",label:"CARRO RARO · LEAF LINKS",x:77.0,y:46.2,desc:"Golfer com pintura Brimstone na mansão da ilha de golfe ao norte de Vice Beach.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-anarchist",name:"Anarchist Dominator",type:"vehicle",label:"CARRO RARO · VICE CITY",x:75.2,y:56.4,desc:"Dominator com visual Anarchist dentro do estacionamento de vários andares ao lado do Al Dentes.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-paulwalker",name:"'97 Penumbra FF — Tribute",type:"vehicle",label:"CARRO RARO · RIALTO ISLANDS",x:82.8,y:57.8,desc:"Maibatsu Penumbra FF em homenagem a Paul Walker, guardado na garagem de uma mansão nas Rialto Islands. Sem rastreador.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-royalruby",name:"Royal Ruby Emerus",type:"vehicle",label:"SUPERCARRO · RIALTO ISLANDS",x:84.0,y:60.4,desc:"Progen Emerus vermelho-rubi em uma mansão protegida nas Rialto Islands. A fonte relata que pode ser roubado sem rastreador e sem Key Cloner.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-tempesta-gold",name:"Gold Rush Tempesta",type:"vehicle",label:"CARRO RARO · OCEAN BEACH",x:79.4,y:51.8,desc:"Pegassi Tempesta dourado estacionado na faixa de Ocean Beach, perto do parque.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-cypher",name:"Pop Art Cypher",type:"vehicle",label:"CARRO RARO · BAYSIDE",x:72.1,y:52.4,desc:"Übermacht Cypher com envelopamento pop-art perto da escultura de bronze e do terminal turístico de Bayside.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-purple-emerus",name:"Purple Drank Emerus",type:"vehicle",label:"SUPERCARRO · WAXMAN ISLAND",x:82.2,y:64.0,desc:"Progen Emerus roxo dentro de um contêiner no pátio protegido de Chatfield, nas docas de Waxman Island. Sem rastreador, segundo a fonte.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-comet",name:"Class Act Comet",type:"vehicle",label:"CARRO RARO · STARFISH ISLAND",x:84.8,y:54.6,desc:"Pfister Comet clássico na garagem de uma mansão fechada em Starfish Island.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-cheetah-1010",name:"'95 Grotti Cheetah — 1010",type:"vehicle",label:"RECOMPENSA · SOUTHside",x:76.2,y:61.0,desc:"Recompensa por concluir os cinco murais 1010. Uma garagem com teclado em Southside abre e revela o Grotti Cheetah de 1995.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-coquette",name:"Enforcer Coquette",type:"vehicle",label:"CARRO RARO · CAPRI",x:38.4,y:78.4,desc:"Coquette com visual policial, exposta em uma plataforma em frente a um prédio público no centro de Capri.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-hustler",name:"Red Hot Hustler",type:"vehicle",label:"HOT ROD · CAPRI",x:40.3,y:80.2,desc:"Hustler hot rod vermelho estacionado perto de uma torre à beira-mar em Capri.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-caliente",name:"Declasse Caliente Picador",type:"vehicle",label:"HOT ROD · GRASSRIVERS",x:45.0,y:70.5,desc:"Picador hot rod em um pátio de construção perto de uma pista abandonada em Grassrivers.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-300h",name:"Stolen Valor 300-H",type:"vehicle",label:"CARRO RARO · WATSON BAY",x:48.0,y:25.2,desc:"300-H com tema militar em um hangar de um antigo aeródromo costeiro em Watson Bay.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-cliffhanger",name:"Magma Cliffhanger",type:"vehicle",label:"MOTO RARA · WATSON BAY",x:49.7,y:28.3,desc:"Cliffhanger com pintura Magma em uma casa junto ao canal em Watson Bay.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-kamacho",name:"Black Moth Kamacho",type:"vehicle",label:"OFF-ROAD · WATSON BAY",x:46.5,y:31.2,desc:"Kamacho off-road Black Moth em uma casa fortemente protegida, marcada como oportunidade de roubo em Watson Bay.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-ruiner",name:"Turbo Ruiner",type:"vehicle",label:"CARRO RARO · KEY LENTO",x:40.4,y:68.0,desc:"Ruiner preparado com turbo em um quintal próximo à loja de souvenirs Key Lento Kahuna.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},
 {id:"rare-vigero",name:"Twinstripe Vigero ZX",type:"vehicle",label:"CARRO RARO · KEY LENTO",x:42.2,y:72.0,desc:"Vigero ZX conversível com faixas duplas em uma casa no extremo oeste de Key Lento.",source:"GTA Town — mapa de carros raros",url:"https://gtatown.com/map/rare-cars"},

 // Stranger / side-mission contact starts, chapter gates included.
 {id:"str-kenton",name:"Kenton",type:"stranger",label:"ESTRANHO · CAPÍTULO 3",x:41.3,y:68.6,desc:"Loja de Kenton em Key Lento. Inicia Maritime Disputes e a busca pelos tesouros de Kenton.",source:"GTABase — 14 Stranger Locations",url:"https://www.gtabase.com/es/gta-6/mapa/?feature=strangers"},
 {id:"str-rosebud",name:"Rosebud",type:"stranger",label:"ESTRANHO · CAPÍTULO 3",x:71.2,y:47.8,desc:"Vice City Oceanarium. Inicia Sisters of the Sea (Dodos Rising).",source:"GTABase — 14 Stranger Locations",url:"https://www.gtabase.com/es/gta-6/mapa/?feature=strangers"},
 {id:"str-merle",name:"Dr. Merle",type:"stranger",label:"ESTRANHO · CAPÍTULO 1",x:34.6,y:75.2,desc:"Frank's Waffles, em Tequesta. Inicia The Final Flush.",source:"GTABase — 14 Stranger Locations",url:"https://www.gtabase.com/es/gta-6/mapa/?feature=strangers"},
 {id:"str-jose",name:"Jose Bermudez",type:"stranger",label:"ESTRANHO · CAPÍTULO 3",x:74.2,y:57.4,desc:"Homem bêbado junto ao memorial Friends of Freedom da IAA. Liga-se a President Russo's Bunkers e Project Rumba.",source:"GTABase — 14 Stranger Locations",url:"https://www.gtabase.com/es/gta-6/mapa/?feature=strangers"},
 {id:"str-yago",name:"Yago",type:"stranger",label:"ESTRANHO · CAPÍTULO 3",x:76.2,y:58.8,desc:"As corridas de rua de Yago começam em Salton: Join a Street Race, Bumper to Bumper e Brother to Brother.",source:"GTABase — 14 Stranger Locations",url:"https://www.gtabase.com/es/gta-6/mapa/?feature=strangers"},
 {id:"str-yasmani",name:"Yasmani",type:"stranger",label:"ESTRANHO · CAPÍTULO 3",x:77.8,y:55.0,desc:"Contato para trabalhos de caixa eletrônico, Payday Loans e Tail the Security Van.",source:"GTABase — 14 Stranger Locations",url:"https://www.gtabase.com/es/gta-6/mapa/?feature=strangers"},
 {id:"str-tyrone",name:"Tyrone",type:"stranger",label:"ESTRANHO · CAPÍTULO 3",x:73.1,y:61.3,desc:"Contato para Take Out Kitty Litter e Spin On This.",source:"GTABase — 14 Stranger Locations",url:"https://www.gtabase.com/es/gta-6/mapa/?feature=strangers"},
 {id:"str-andy",name:"Andy",type:"stranger",label:"ESTRANHO · CAPÍTULO 3",x:69.0,y:61.4,desc:"Os trabalhos de Andy começam no campus Cellerica em Waning Sands: Climbing the Cellerichain, Pay the Cellerica Fee, Peach!, Read the Label e Puff Puff Pass.",source:"GTABase — 14 Stranger Locations",url:"https://www.gtabase.com/es/gta-6/mapa/?feature=strangers"},
 {id:"str-randy",name:"Randy",type:"stranger",label:"ESTRANHO · CAPÍTULO 3",x:57.0,y:42.1,desc:"Inicia Randy's Wish List, Dale Mamba, Mansion Thrax e Delivery Day. Concluir a lista recompensa com Tempesta e a garagem Domestic Timbers.",source:"GTABase — 14 Stranger Locations",url:"https://www.gtabase.com/es/gta-6/mapa/?feature=strangers"},
 {id:"str-kyle",name:"Kyle",type:"stranger",label:"ESTRANHO · CAPÍTULO 2",x:46.8,y:71.0,desc:"McKittrick Farm. Inicia Check Out McKittrick Farm, Collect Chemicals for Kyle e Buddy?.",source:"GTABase — 14 Stranger Locations",url:"https://www.gtabase.com/es/gta-6/mapa/?feature=strangers"},
 {id:"str-dunk",name:"Dunk",type:"stranger",label:"ESTRANHO · CAPÍTULO 3",x:29.9,y:39.4,desc:"Trailer de Dunk em Kelly County. Inicia Dunk's Robbery Tips.",source:"GTABase — 14 Stranger Locations",url:"https://www.gtabase.com/es/gta-6/mapa/?feature=strangers"},
 {id:"str-moses",name:"Moses",type:"stranger",label:"ESTRANHO · CAPÍTULO 2",x:30.8,y:35.1,desc:"Oficina de Moses em Port Gellhorn. Roube os veículos da lista em Vehicles for Moses e volte para receber o presente.",source:"GTABase — 14 Stranger Locations",url:"https://www.gtabase.com/es/gta-6/mapa/?feature=strangers"},
 {id:"str-pete",name:"Pilot Pete",type:"stranger",label:"ESTRANHO · CAPÍTULO 4",x:32.8,y:43.4,desc:"Contato de Port Gellhorn para The Last Mile (Passing the Torch, Backseat Pilot) e Pete's Deliveries.",source:"GTABase — 14 Stranger Locations",url:"https://www.gtabase.com/es/gta-6/mapa/?feature=strangers"},
 {id:"str-bret",name:"Bret Vogel",type:"stranger",label:"ESTRANHO · CAPÍTULO 2",x:50.5,y:25.4,desc:"Killtelligence Provisions perto de Mount Kalaga. Inicia Veteran Hunted e Bret's Hunting Decks.",source:"GTABase — 14 Stranger Locations",url:"https://www.gtabase.com/es/gta-6/mapa/?feature=strangers"},

 // Side activities, approximate region pins; see the map index for discovered exact spots.
 {id:"act-shoot-port",name:"Rodgers Ranch — Shooting Range",type:"activity",label:"ESTANDE DE TIRO · PORT GELLHORN",x:26.8,y:43.0,desc:"Um dos dois estandes de tiro descritos no guia de atividades. Localizado em Rodgers Ranch, Port Gellhorn.",source:"Guia de atividades GTA VI",url:"https://gamertagmythras.com/blog/gta-6/gta-6-side-activities-hobbies"},
 {id:"act-shoot-vice",name:"Griffin — Shooting Range",type:"activity",label:"ESTANDE DE TIRO · VICE CITY",x:76.0,y:60.2,desc:"Segundo estande de tiro indicado no guia: Griffin, em Vice City.",source:"Guia de atividades GTA VI",url:"https://gamertagmythras.com/blog/gta-6/gta-6-side-activities-hobbies"},
 {id:"act-hunting",name:"Bret's Hunting",type:"activity",label:"CAÇA · LUMMOX COUNTY",x:47.4,y:19.5,desc:"Atividade de caça de Bret Vogel, disponível a partir do Capítulo 2 e apenas com Jason, segundo o guia.",source:"Guia de atividades GTA VI",url:"https://gamertagmythras.com/blog/gta-6/gta-6-side-activities-hobbies"},
 {id:"act-meditation",name:"Pontos de meditação",type:"activity",label:"EXPLORAÇÃO · 10 PONTOS",x:50.5,y:31.0,desc:"O guia contabiliza 10 pontos de meditação e 18 meditações no total. Os pins individuais devem ser conferidos no mapa interativo.",source:"Guia de atividades GTA VI",url:"https://gamertagmythras.com/blog/gta-6/gta-6-side-activities-hobbies"},
 {id:"act-drone",name:"Top Fun — Drone Races",type:"activity",label:"CORRIDAS · 14 LOCAIS",x:73.5,y:52.0,desc:"14 locais de corridas Top Fun, com três provas de tempo cada. O guia relata 42 time trials.",source:"Guia de atividades GTA VI",url:"https://gamertagmythras.com/blog/gta-6/gta-6-side-activities-hobbies"},
 {id:"act-hoops",name:"Basquete — 100 cestas",type:"activity",label:"ESPORTE · LEONIDA",x:80.0,y:57.2,desc:"O guia registra 100 cestas de basquete pelo estado; os locais individuais ficam na categoria Exploration do mapa do jogo.",source:"Guia de atividades GTA VI",url:"https://gamertagmythras.com/blog/gta-6/gta-6-side-activities-hobbies"},
 {id:"act-races",name:"Corridas",type:"activity",label:"CORRIDAS · 41 PONTOS NO MAPA",x:72.5,y:63.0,desc:"Corridas espalhadas por Leonida. A lista de atividades registra 41 locais de corrida.",source:"GTABase — mapa de atividades",url:"https://www.gtabase.com/gta-6/map/"},
 {id:"act-fishing",name:"Fishing Spots",type:"activity",label:"PESCA · 36 PONTOS NO MAPA",x:60.0,y:79.0,desc:"Pontos de pesca distribuídos por Leonida. O mapa de referência lista 36 locais.",source:"GTABase — mapa de atividades",url:"https://www.gtabase.com/gta-6/map/"},
 {id:"act-gym",name:"Academias",type:"activity",label:"GYM · 9 LOCAIS",x:78.5,y:58.0,desc:"O mapa de referência lista nove academias/gyms em Leonida.",source:"GTABase — mapa de atividades",url:"https://www.gtabase.com/gta-6/map/"},
 {id:"act-golf",name:"Golf & Mini Golf",type:"activity",label:"GOLFE · 3 LOCAIS",x:78.2,y:45.0,desc:"O guia lista três campos de mini-golfe e atividades de golfe; confira os pins individuais no mapa interativo.",source:"Guia de atividades GTA VI",url:"https://gamertagmythras.com/blog/gta-6/gta-6-side-activities-hobbies"}
];
places.push(...researchedPOIs);

const vehicles = [
 {name:"’95 Grotti Cheetah",type:"car",category:"CARRO ESPORTIVO",brand:"Grotti",desc:"Esportivo clássico dos anos 1990, apresentado no material oficial da Ultimate Edition.",status:"CONFIRMADO",img:"https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_GROTTI_CHEETAH_01.0a.wy3s_ogjey.jpg?akim=1&imdensity=1&imwidth=1600",source:"Rockstar Games",url:"https://www.rockstargames.com/VI/media/screenshots"},
 {name:"’67 Vapid Dominator Buggy",type:"car",category:"BUGGY / OFF-ROAD",brand:"Vapid",desc:"Buggy off-road preparado para trilhas e terrenos difíceis de Leonida.",status:"CONFIRMADO",img:"https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_VAPID_BUGGY_01.0jxfiql~371ik.jpg?akim=1&imdensity=1&imwidth=1600",source:"Rockstar Games",url:"https://www.rockstargames.com/VI/media/screenshots"},
 {name:"’55 Vapid Stanier",type:"car",category:"SEDÃ CLÁSSICO",brand:"Vapid",desc:"Sedã clássico de dois tons, parte do Vintage Vice City Pack.",status:"CONFIRMADO",img:"https://gtaplaybook.com/wp-content/uploads/2026/09/gtap-frame-render-vapid-stanier-01-4eb6bc07.jpg",source:"Rockstar / GTA Playbook",url:"https://gtaplaybook.com/gta6/vehicles/vapid-stanier/"},
 {name:"Ganado Retro Build",type:"car",category:"CUSTOM / LOWRIDER",brand:"Vapid",desc:"Construção personalizada baseada na Vapid Ganado, exibida com pintura especial.",status:"CONFIRMADO",img:"https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_VAPID_GANADO_RETRO_BUILD_01.062dgvkwdynw5.jpg?akim=1&imdensity=1&imwidth=1600",source:"Rockstar Games",url:"https://www.rockstargames.com/VI/media/screenshots"},
 {name:"Dinka Enduro",type:"bike",category:"MOTOCICLETA",brand:"Dinka",desc:"Motocicleta incluída entre os veículos da safehouse de Jason.",status:"CONFIRMADO",img:"https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_SAFEHOUSE_VEHICLES_02.0-2n5rm9n8.rq.jpg?akim=1&imdensity=1&imwidth=1600",source:"Rockstar Games",url:"https://www.rockstargames.com/VI/media/screenshots"},
 {name:"Shitzu Squalo",type:"water",category:"LANCHA",brand:"Shitzu",desc:"Lancha esportiva apresentada em imagens oficiais da Ultimate Edition.",status:"CONFIRMADO",img:"https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_SQUALO_01.0cim7hj58ypb1.jpg?akim=1&imdensity=1&imwidth=1600",source:"Rockstar Games",url:"https://www.rockstargames.com/VI/media/screenshots"},
 {name:"Crest Kayak",type:"water",category:"CAIAQUE",brand:"Crest",desc:"Caiaque identificado na coleção oficial de veículos da safehouse.",status:"CONFIRMADO",img:"https://www.rockstargames.com/VI/_next/static/media/ULTIMATE_EDITION_SAFEHOUSE_VEHICLES_03.0c9.qtpdi.tf..jpg?akim=1&imdensity=1&imwidth=1600",source:"Rockstar Games",url:"https://www.rockstargames.com/VI/media/screenshots"}
];
const weapons = [
 {name:"Girardi ES9",type:"pistol",category:"PISTOLA MILITAR",brand:"Girardi",price:"$135",stats:"Dano 4,2 · Precisão 5,2 · Manuseio 8,4 · Alcance 4,4",img:"https://gtaplaybook.com/wp-content/uploads/2026/11/own-2026-11-19-bigshots-girardi-es9.jpg",source:"GTA Playbook",url:"https://gtaplaybook.com/gta6/weapons/"},
 {name:"Klose K17",type:"pistol",category:"PISTOLA DE SERVIÇO",brand:"Klose",price:"$975",stats:"Dano 4,0 · Precisão 4,2 · Manuseio 8,5 · Alcance 3,8",img:"https://gtaplaybook.com/wp-content/uploads/2026/11/own-2026-11-19-bigshots-klose-k17.jpg",source:"GTA Playbook",url:"https://gtaplaybook.com/gta6/weapons/"},
 {name:"Duke 1922",type:"pistol",category:"PISTOLA PESADA",brand:"Duke",price:"$1.050",stats:"Dano 5,5 · Precisão 4,8 · Manuseio 8,0 · Alcance 4,6",img:"https://gtaplaybook.com/wp-content/uploads/2026/11/own-2026-11-19-bigshots-duke-1922.jpg",source:"GTA Playbook",url:"https://gtaplaybook.com/gta6/weapons/"},
 {name:"Wortham WCR1",type:"revolver",category:"REVÓLVER COMPACTO",brand:"Wortham",price:"$600",stats:"Dano 2,2 · Precisão 3,8 · Manuseio 9,0 · Alcance 4,5",img:"https://gtaplaybook.com/wp-content/uploads/2026/11/own-2026-11-19-bigshots-wortham-wcr1.jpg",source:"GTA Playbook",url:"https://gtaplaybook.com/gta6/weapons/"},
 {name:"Zhang Wu Type 9",type:"smg",category:"PISTOLA-METRALHADORA",brand:"Zhang Wu",price:"$1.100",stats:"Dano 4,2 · Precisão 3,8 · Manuseio 7,8 · Alcance 3,5",img:"https://gtaplaybook.com/wp-content/uploads/2026/11/own-2026-11-19-bigshots-zhang-wu-type-9.jpg",source:"GTA Playbook",url:"https://gtaplaybook.com/gta6/weapons/"},
 {name:"Fortune & Son Moreland 850",type:"shotgun",category:"ESCOPETA PUMP-ACTION",brand:"Fortune & Son",price:"$700",stats:"Dano 7,5 · Precisão 4,2 · Manuseio 5,6 · Alcance 2,5",img:"https://gtaplaybook.com/wp-content/uploads/2026/11/own-2026-11-19-bigshots-fortune-son-moreland-850.jpg",source:"GTA Playbook",url:"https://gtaplaybook.com/gta6/weapons/"},
 {name:"Kozlov KZ-59",type:"rifle",category:"RIFLE DE ASSALTO",brand:"Kozlov",price:"$1.250",stats:"Dano 5,4 · Precisão 5,2 · Manuseio 5,2 · Alcance 6,5",img:"https://gtaplaybook.com/wp-content/uploads/2026/11/own-2026-11-19-bigshots-kozlov-kz-59.jpg",source:"GTA Playbook",url:"https://gtaplaybook.com/gta6/weapons/"},
 {name:"Duke 556",type:"rifle",category:"CARABINA",brand:"Duke",price:"$1.450",stats:"Dano 5,0 · Precisão 6,0 · Manuseio 5,8 · Alcance 6,2",img:"https://gtaplaybook.com/wp-content/uploads/2026/11/own-2026-11-19-bigshots-duke-556.jpg",source:"GTA Playbook",url:"https://gtaplaybook.com/gta6/weapons/"},
 {name:"Hillinger M306",type:"rifle",category:"RIFLE TÁTICO / MARKSMAN",brand:"Hillinger",price:"$2.375",stats:"Dano 6,2 · Precisão 7,5 · Manuseio 4,8 · Alcance 7,5",img:"https://gtaplaybook.com/wp-content/uploads/2026/11/own-2026-11-19-bigshots-hillinger-m306.jpg",source:"GTA Playbook",url:"https://gtaplaybook.com/gta6/weapons/"},
 {name:"ADB M350",type:"machine",category:"METRALHADORA DE COMBATE",brand:"ADB",price:"$10.000",stats:"Dano 6,5 · Precisão 3,0 · Manuseio 3,2 · Alcance 6,2",img:"https://gtaplaybook.com/wp-content/uploads/2026/11/own-2026-11-19-bigshots-adb-m350.jpg",source:"GTA Playbook",url:"https://gtaplaybook.com/gta6/weapons/"}
];

const missionRecords = [
["Gone Fishing","Capítulo 1","Depois do prólogo de Lucia","História"],
["Gear Up","Capítulo 1","Pegue outra arma","História"],
["Just a Scratch","Capítulo 1","Conserte seu carro","História"],
["Lab Fees","Capítulo 1","Receba o aluguel de Brian","História"],
["Pipework","Capítulo 1","Receba o aluguel de Mandy","História"],
["Unwanted Attention","Capítulo 1","Vá encontrar Cal","História"],
["Hey Arnold!","Capítulo 1","Encontre Brian","História"],
["Island Dreams","Capítulo 1","Trabalhe para Kenton","História"],
["Feng Shui","Capítulo 1","Mensagem de Cal após Island Dreams","História"],
["Coming Home","Capítulo 1","Vá buscar Lucia","História"],
["Buck Me","Capítulo 1","Configure a conta bancária","História"],
["Down to Earth","Capítulo 1","Encontre Brian depois de Buck Me","História"],
["Clear Skies","Capítulo 1","Junte-se a Donnie em um trabalho","História"],
["Building a Life","Capítulo 1","Volte para casa depois de Clear Skies","História"],
["Day Release","Capítulo 1","Encontre Mattia e Kat","História"],
["Swamped","Capítulo 1","Encontre Brian na marina após Day Release","História"],
["Don Gone","Capítulo 1","Vá ao trailer de Donnie","História"],
["Recalibration","Capítulo 1","Converse com Lucia","História"],
["Tourist Trap","Final do Capítulo 1","Aceite a proposta de Mattia","História"],
["Home Sweet Home","Final do Capítulo 1","Volte para a casa de Jason","História"],
["Discharge Time","Final do Capítulo 1","Encontre Jason no quarto 203","História"],
["What's in the Bag?","Capítulo 2","Inspecione a estátua no motel","História"],
["Overnight Charges","Capítulo 2","Fale com Linda, a gerente","História"],
["Just Moved In","Capítulo 2","Compre suprimentos na Alpha","História"],
["Got Pills?","Capítulo 2","Encontre analgésicos no motel","História"],
["Girls' Trip","Capítulo 2","Bata à porta do quarto 10 de Vicki","História"],
["Moses","Capítulo 2","Leve um veículo até Moses","História"],
["Play Nurse","Capítulo 2","Cuide de Jason","História"],
["New Look","Capítulo 2","Visite Pearl House Hair Salon","História / visual"],
["How Do I Look?","Capítulo 2","Compre uma blusa e calça ou shorts para Lucia","História / visual"],
["Ambulance Chaser","Capítulo 2","Mova a ambulância","História"],
["Behind on Payments","Capítulo 2","Confira a cobrança de Linda","História"],
["Slam Dunk","Capítulo 2","Encontre analgésicos","História"],
["Daily Driver","Capítulo 2","Recupere o Canis Crawler para Moses","História"],
["Breakfast Run","Capítulo 2","Confira como Jason está","História"],
["Coffee Break","Capítulo 2","Compre café para Lucia no Starlet Motel","História"],
["Prepare for Vice City","Capítulo 2","Deposite GTA$ 15.000 no BuckMe","História"],
["Afternoon Delight","Capítulo 2","Roube o chefe de Vicki","História"],
["Checking Out","Capítulo 2","Faça a mudança para Vice City","História"],
["Welcome to Vice City","Capítulo 3","Dirija até Vice City após Checking Out","História"],
["Dealer's Choice","Capítulo 3","Encontre Dre'Quan no estúdio Jack of Hearts","História"]
];
const hairRecords = [
["Barnacle Beauties","Unissex","Mariana","Salão e barbearia; fica no sul de Key Lento, ao lado de The Siren's Chest."],
["Lori Scott Hair & Beauty","Unissex","Mariana","Cortes e serviços de cabelo."],
["Hair By Clair","Salão de beleza","Mariana","Cabelo e serviços de beleza."],
["Kurt's Barber Shop","Barbearia","Vice-Dale","Barbearia tradicional."],
["Sara's Unisex Salon","Salão de beleza","Vice-Dale","Conteúdo associado à Ultimate Edition."],
["AU Courant","Unissex","Vice-Dale","Salão de cabelo."],
["Salon Pérez","Barbearia","Vice-Dale","Barbearia."],
["Bellissima Hair Salon","Unissex","Vice-Dale","Salão de cabelo."],
["Salon Belle","Salão de beleza","Vice-Dale","Cabelo e beleza."],
["Fabiola's Unisex Salon","Salão de beleza","Vice-Dale","Cabelo e beleza."],
["Crosstown Cutz","Barbearia","Vice-Dale","Barbearia."],
["Clip & Fade","Barbearia","Vice-Dale","Barbearia."],
["Onyx Salon","Salão de beleza","Vice-Dale","Cabelo e beleza."],
["Oomph!","Salão de beleza","Vice-Dale","Cabelo e beleza."],
["Gabriel Wexler","Salão de beleza","Vice-Dale","Cabelo e beleza."],
["A Better You","Salão de beleza","Leonard","Salão de beleza."],
["Pearl House Hair Salon","Unissex","Kelly","Em Port Gellhorn; Lucia visita o local na tarefa New Look, no Capítulo 2."],
["Captain Starlings Barber Shop","Unissex","Kelly","Opção de cabelo no norte de Leonida."]
];
const serviceRecords = [
["Ammu-Nation","Armas","24 lojas","Lojas de armas espalhadas por Leonida; a primeira fica em Key Lento."],
["Pay 'n' Spray","Veículos","19 oficinas","Pintura e reparos de veículos, presentes em todos os condados."],
["Bancos","Finanças","22 bancos","Inclui a Fleeca de Key Lento, usada na missão Buck Me."],
["Academias","Atividades","9 locais","Venus Fitness em Vice Beach; também há pesos na casa de Jason."],
["Mod Shops","Veículos","14 oficinas","Oficinas de personalização."],
["Garagens","Propriedades","14 locais","8 garagens compráveis pelo app Vice City Real Estate e 4 recebidas pela história."],
["Lojas de roupas","Estilo","67 lojas","A maioria fica em Vice City."],
["Lojas de calçados","Estilo","17 lojas","Lojas de calçados espalhadas pelo estado."],
["Estúdios de tatuagem","Estilo","11 locais","Estúdios para personalização visual."],
["Postos de gasolina","Serviços","57 locais","Abastecimento espalhado por Leonida."],
["Car washes","Veículos","6 locais","Lavagem de veículos."],
["Lojas de conveniência","Comércio","72 locais","Podem ser assaltadas."],
["Fast food","Alimentação","33 locais","Restaurantes de comida rápida."],
["Bares","Alimentação","137 locais","Bares espalhados por Leonida."],
["Cafés e takeout","Alimentação","103 locais","Cafeterias e comida para viagem."],
["Boates","Vida noturna","5 locais","Locais de entretenimento noturno."]
];
let directoryMode = "missions";
let directoryFilter = "all";
function renderDirectory(){
 const q=$("#directorySearch").value.trim().toLowerCase();
 const filterBox=$("#directoryFilters");
 const grid=$("#directoryGrid");
 let rows=[];
 let filters=[];
 if(directoryMode==="missions"){
   rows=missionRecords.filter(r=>(directoryFilter==="all"||r[1]===directoryFilter)&&(!q||r.join(" ").toLowerCase().includes(q)));
   filters=["all","Capítulo 1","Final do Capítulo 1","Capítulo 2","Capítulo 3"];
   grid.innerHTML=rows.map(r=>`<article class="directory-card"><span class="directory-meta">${r[3]}</span><h3>${r[0]}</h3><p>${r[2]}</p><div class="directory-foot"><span class="chapter-pill">${r[1]}</span><span>INÍCIO / OBJETIVO</span></div></article>`).join("");
   $("#directorySummary").textContent=`${rows.length} missões listadas · Guia de história atualizado até o Capítulo 3`;
 }else if(directoryMode==="hair"){
   rows=hairRecords.filter(r=>(directoryFilter==="all"||r[2]===directoryFilter)&&(!q||r.join(" ").toLowerCase().includes(q)));
   filters=["all","Vice-Dale","Mariana","Kelly","Leonard"];
   grid.innerHTML=rows.map(r=>`<article class="directory-card"><span class="directory-meta">${r[1]}</span><h3>${r[0]}</h3><p>${r[3]}</p><div class="directory-foot"><span>${r[2]} County</span><span>HAIR & BEAUTY</span></div></article>`).join("");
   $("#directorySummary").textContent=`${rows.length} de 18 barbearias e salões · Lummox County não tem salão listado`;
 }else{
   rows=serviceRecords.filter(r=>(directoryFilter==="all"||r[1]===directoryFilter)&&(!q||r.join(" ").toLowerCase().includes(q)));
   filters=["all",...new Set(serviceRecords.map(r=>r[1]))];
   grid.innerHTML=rows.map(r=>`<article class="directory-card"><span class="directory-meta">${r[1]}</span><h3>${r[0]}</h3><p>${r[3]}</p><div class="directory-foot"><span>${r[2]}</span><span>LEONIDA SERVICES</span></div></article>`).join("");
   $("#directorySummary").textContent=`${rows.length} categorias de serviços · Contagens publicadas em guias pós-lançamento`;
 }
 filterBox.innerHTML=filters.map(f=>`<button class="filter-chip ${directoryFilter===f?"active":""}" data-dir-filter="${f}">${f==="all"?"TODOS":f.toUpperCase()}</button>`).join("");
 grid.querySelectorAll(".directory-card").forEach(c=>{});
 filterBox.querySelectorAll("[data-dir-filter]").forEach(b=>b.addEventListener("click",()=>{directoryFilter=b.dataset.dirFilter;renderDirectory()}));
}
$("#directoryTabs").addEventListener("click",e=>{
 const b=e.target.closest("[data-directory]");if(!b)return;
 directoryMode=b.dataset.directory;directoryFilter="all";
 $$("#directoryTabs [data-directory]").forEach(x=>x.classList.toggle("active",x===b));
 renderDirectory();
});
$("#directorySearch").addEventListener("input",renderDirectory);

let activePlace = null, mapFilter = "all", vehicleFilter = "all", zoom = 1, panX = 0, panY = 0, dragging = false, startX=0,startY=0,baseX=0,baseY=0;
function showToast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800)}
function switchTab(tab){$$(".nav-tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));$$(".page-section").forEach(s=>s.classList.toggle("active",s.id===`page-${tab}`));$("#mainNav").classList.remove("open");window.scrollTo({top:document.querySelector(".main-nav").offsetTop-8,behavior:"smooth"})}
$$(".nav-tab").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.tab)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.go)));
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
function visiblePlaces(){const q=$("#mapSearch").value.trim().toLowerCase();return places.filter(p=>(mapFilter==="all"||p.type===mapFilter)&&(!q||`${p.name} ${p.label}`.toLowerCase().includes(q)))}
const progressKey="leonida-gta6-map-progress-v2";
const customPinsKey="leonida-gta6-custom-pins-v2";
let foundPlaces=JSON.parse(localStorage.getItem(progressKey)||"[]");
let customPins=JSON.parse(localStorage.getItem(customPinsKey)||"[]");
let hideFound=false;
const layerVisibility={city:true,region:true,nature:true,coast:true,vehicle:true,stranger:true,activity:true};
function persistProgress(){localStorage.setItem(progressKey,JSON.stringify(foundPlaces));}
function persistPins(){localStorage.setItem(customPinsKey,JSON.stringify(customPins));}
function safeText(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderProgress(){const total=places.length,found=places.filter(p=>foundPlaces.includes(p.id)).length,pct=total?Math.round(found/total*100):0;const el=id=>document.getElementById(id);if(el("trackerProgress"))el("trackerProgress").textContent=pct+"%";if(el("trackerBar"))el("trackerBar").style.width=pct+"%";if(el("trackerFound"))el("trackerFound").textContent=found+" encontrados";if(el("trackerTotal"))el("trackerTotal").textContent=total+" locais";if(el("checklistCount"))el("checklistCount").textContent=found+"/"+total;}
function visiblePlaces(){const q=$("#mapSearch").value.trim().toLowerCase();return places.filter(p=>(mapFilter==="all"||p.type===mapFilter)&&layerVisibility[p.type]!==false&&(!hideFound||!foundPlaces.includes(p.id))&&(!q||`${p.name} ${p.label} ${p.desc}`.toLowerCase().includes(q)));}
function renderMap(){const data=visiblePlaces();const custom=customPins.filter(p=>!hideFound||!p.found).filter(p=>{const q=$("#mapSearch").value.trim().toLowerCase();return !q||(`${p.name} ${p.desc}`).toLowerCase().includes(q)});$("#mapMarkers").innerHTML=data.map(p=>`<button class="map-marker ${p.type==="nature"||p.type==="coast"?"nature":""} ${p.type==="vehicle"?"vehicle":""} ${p.type==="stranger"?"stranger":""} ${p.type==="activity"?"activity":""} ${["gun","hair","mech"].includes(p.type)?p.type:""} ${activePlace===p.id?"selected":""} ${p.x>70?"label-left":""} ${foundPlaces.includes(p.id)?"is-found":""}" style="left:${p.x}%;top:${p.y}%" data-place="${p.id}" title="${safeText(p.name)}" aria-label="${safeText(p.name)}"><span class="marker-symbol">${p.type==="gun"?"🔫":p.type==="hair"?"✂":p.type==="mech"?"🔧":p.type==="vehicle"?"🚗":p.type==="stranger"?"✦":p.type==="activity"?"★":p.type==="nature"?"♧":p.type==="coast"?"⌁":"●"}</span><span class="marker-label">${safeText(p.name)}</span>${foundPlaces.includes(p.id)?'<span class="marker-found">✓</span>':''}</button>`).join("")+custom.map(p=>`<button class="map-marker custom-marker ${activePlace===p.id?"selected":""}" style="left:${p.x}%;top:${p.y}%" data-custom-place="${p.id}" aria-label="${safeText(p.name)}"><span class="marker-symbol">＋</span><span class="marker-label">${safeText(p.name)}</span></button>`).join("");
$("#placeCount").textContent=String(data.length+custom.length).padStart(2,"0");
$("#locationList").innerHTML=data.map(p=>`<div class="location-item ${activePlace===p.id?"active":""} ${foundPlaces.includes(p.id)?"is-found":""}"><input class="found-check" type="checkbox" data-found="${p.id}" ${foundPlaces.includes(p.id)?"checked":""} aria-label="Marcar ${safeText(p.name)} como encontrado"><button class="location-name" data-place="${p.id}">${safeText(p.name)}</button><small class="loc-type">${safeText(p.label)}</small></div>`).join("")+custom.map(p=>`<div class="location-item"><input class="found-check" type="checkbox" data-custom-found="${p.id}" ${p.found?"checked":""} aria-label="Marcar ${safeText(p.name)} como encontrado"><button class="location-name custom-pin" data-custom-place="${p.id}">${safeText(p.name)}</button><small class="loc-type">PERSONALIZADO</small></div>`).join("")||'<p class="source-note">Nenhum local nesta seleção.</p>';
$$("[data-place]").forEach(el=>el.addEventListener("click",()=>selectPlace(el.dataset.place)));
$$("[data-custom-place]").forEach(el=>el.addEventListener("click",()=>selectCustomPlace(el.dataset.customPlace)));
$$("[data-found]").forEach(el=>el.addEventListener("change",()=>{const id=el.dataset.found;if(el.checked&&!foundPlaces.includes(id))foundPlaces.push(id);else foundPlaces=foundPlaces.filter(x=>x!==id);persistProgress();renderMap();renderProgress()}));
$$("[data-custom-found]").forEach(el=>el.addEventListener("change",()=>{const p=customPins.find(x=>x.id===el.dataset.customFound);if(p){p.found=el.checked;persistPins();renderMap()}}));renderProgress();}
function selectPlace(id){const p=places.find(x=>x.id===id);if(!p)return;activePlace=id;$("#placeDetails").innerHTML=`<p class="eyebrow">LOCATION INTEL</p><span class="detail-index">L / ${String(places.indexOf(p)+1).padStart(3,"0")}</span><h3>${safeText(p.name).toUpperCase()}</h3><p>${safeText(p.desc)}</p><div class="detail-coord">${safeText(p.label)}<span>${foundPlaces.includes(id)?"✓ FOUND":"REGIÃO APROXIMADA"}</span></div>${p.url?`<a class="detail-source" href="${p.url}" target="_blank" rel="noopener">ABRIR GUIA COM PIN / DETALHES ↗</a>`:""}`;renderMap();}
function selectCustomPlace(id){const p=customPins.find(x=>x.id===id);if(!p)return;activePlace=id;$("#placeDetails").innerHTML=`<p class="eyebrow custom-pin">CUSTOM LOCATION</p><span class="detail-index">USER / PIN</span><h3>${safeText(p.name).toUpperCase()}</h3><p>${safeText(p.desc||"Marcador criado por você.")}</p><div class="detail-coord">PERSONAL PIN <span>${p.found?"✓ FOUND":"CUSTOM"}</span></div><button id="deleteCustomPin" class="filter-chip" style="margin-top:12px">REMOVER MARCADOR</button>`;$("#deleteCustomPin").addEventListener("click",()=>{customPins=customPins.filter(x=>x.id!==id);persistPins();activePlace=null;renderMap()});renderMap();}
$("#mapSearch").addEventListener("input",renderMap);
$("#mapFilters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;mapFilter=b.dataset.filter;$$("[data-filter]",$("#mapFilters")).forEach(x=>x.classList.toggle("active",x===b));renderMap()});
$$('[data-layer]').forEach(el=>{el.addEventListener('change',()=>{layerVisibility[el.dataset.layer]=el.checked;renderMap()})});
$("#showAllPlaces").addEventListener("click",()=>{hideFound=false;$$('[data-layer]').forEach(el=>{el.checked=true;layerVisibility[el.dataset.layer]=true});mapFilter="all";$$('[data-filter]',$("#mapFilters")).forEach(x=>x.classList.toggle("active",x.dataset.filter==="all"));renderMap()});
$("#hideFoundPlaces").addEventListener("click",()=>{hideFound=!hideFound;$("#hideFoundPlaces").textContent=hideFound?"MOSTRAR ENCONTRADOS":"OCULTAR ENCONTRADOS";renderMap()});
$("#exportProgress").addEventListener("click",()=>{const data={game:"GTA VI / Leonida",foundPlaces,customPins,exportedAt:new Date().toISOString()};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="leonida-gta6-progress.json";a.click();URL.revokeObjectURL(a.href);showToast("Progresso exportado.")});
function renderVehicles(){const q=$("#vehicleSearch").value.trim().toLowerCase();const data=vehicles.filter(v=>(vehicleFilter==="all"||v.type===vehicleFilter)&&(!q||`${v.name} ${v.brand} ${v.category}`.toLowerCase().includes(q)));$("#vehicleGrid").innerHTML=data.map(v=>`<article class="vehicle-card"><div class="catalog-image"><img referrerpolicy="no-referrer" src="${v.img}" alt="${v.name}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none';this.parentElement.classList.add('image-fallback')"><span class="vehicle-id">L / VEH-${String(vehicles.indexOf(v)+1).padStart(3,"0")}</span><span class="vehicle-status">${v.status}</span></div><div class="vehicle-info"><span class="vehicle-type">${v.category} / ${v.brand.toUpperCase()}</span><h3>${v.name}</h3><p>${v.desc}</p><div class="vehicle-foot"><span>${v.source.toUpperCase()}</span><a href="${v.url}" target="_blank" rel="noopener">VER FONTE ↗</a></div></div></article>`).join("")||'<p class="source-note">Nenhum veículo encontrado.</p>'}
$("#vehicleSearch").addEventListener("input",renderVehicles);
$("#vehicleFilters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;vehicleFilter=b.dataset.filter;$$("[data-filter]",$("#vehicleFilters")).forEach(x=>x.classList.toggle("active",x===b));renderVehicles()});
let weaponFilter="all";
function renderWeapons(){const q=$("#weaponSearch").value.trim().toLowerCase();const data=weapons.filter(w=>(weaponFilter==="all"||w.type===weaponFilter)&&(!q||`${w.name} ${w.brand} ${w.category}`.toLowerCase().includes(q)));$("#weaponGrid").innerHTML=data.map(w=>`<article class="vehicle-card"><div class="catalog-image weapon-image"><img referrerpolicy="no-referrer" src="${w.img}" alt="${w.name}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none';this.parentElement.classList.add('image-fallback')"><span class="vehicle-id">L / ARM-${String(weapons.indexOf(w)+1).padStart(3,"0")}</span><span class="vehicle-status">CATÁLOGO</span></div><div class="vehicle-info"><span class="vehicle-type">${w.category} / ${w.brand.toUpperCase()}</span><h3>${w.name}</h3><p class="weapon-stats">${w.stats}</p><div class="vehicle-foot"><span>PREÇO: ${w.price}</span><a href="${w.url}" target="_blank" rel="noopener">VER FONTE ↗</a></div></div></article>`).join("")||'<p class="source-note">Nenhuma arma encontrada.</p>'}
$("#weaponSearch").addEventListener("input",renderWeapons);
$("#weaponFilters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;weaponFilter=b.dataset.filter;$$("[data-filter]",$("#weaponFilters")).forEach(x=>x.classList.toggle("active",x===b));renderWeapons()});
const stage=$("#mapStage"), viewport=$("#mapViewport");
function applyTransform(){stage.style.transform=`translate(calc(-50% + ${panX}px),calc(-50% + ${panY}px)) scale(${zoom})`;$("#zoomReadout").textContent=`ZOOM ${Math.round(zoom*100)}%`}
function setZoom(next){zoom=Math.min(3.2,Math.max(1,next));if(zoom===1){panX=0;panY=0}applyTransform()}
$("#zoomIn").addEventListener("click",()=>setZoom(zoom+.2));$("#zoomOut").addEventListener("click",()=>setZoom(zoom-.2));$("#resetMap").addEventListener("click",()=>{zoom=1;panX=0;panY=0;applyTransform()});
viewport.addEventListener("wheel",e=>{e.preventDefault();setZoom(zoom+(e.deltaY<0?.12:-.12))},{passive:false});
viewport.addEventListener("pointerdown",e=>{if(e.target.closest(".map-marker"))return;dragging=true;startX=e.clientX;startY=e.clientY;baseX=panX;baseY=panY;viewport.classList.add("dragging");viewport.setPointerCapture(e.pointerId)});
viewport.addEventListener("pointermove",e=>{if(!dragging)return;panX=baseX+(e.clientX-startX);panY=baseY+(e.clientY-startY);applyTransform()});
function endDrag(){dragging=false;viewport.classList.remove("dragging")}viewport.addEventListener("pointerup",endDrag);viewport.addEventListener("pointercancel",endDrag);
viewport.addEventListener("click",e=>{if(!e.shiftKey||e.target.closest(".map-marker"))return;const rect=stage.getBoundingClientRect();const x=Math.max(1,Math.min(99,((e.clientX-rect.left)/rect.width)*100));const y=Math.max(1,Math.min(99,((e.clientY-rect.top)/rect.height)*100));const name=prompt("Nome do marcador personalizado:");if(!name||!name.trim())return;const desc=prompt("Anotação (opcional):")||"Marcador adicionado por você.";const id="custom-"+Date.now();customPins.push({id,name:name.trim().slice(0,60),desc:desc.trim().slice(0,180),x,y,found:false});persistPins();selectCustomPlace(id);showToast("Marcador personalizado adicionado.")});
$("#fullscreenBtn").addEventListener("click",async()=>{try{if(!document.fullscreenElement)await $("#mapFrame").requestFullscreen();else await document.exitFullscreen()}catch{showToast("Tela cheia não disponível neste navegador.")}});
$("#mapFrame").id="mapFrame";
/* ===== V2: imagens, dicas, mais carros/armas, lojas ===== */
const esc=safeText,VGC="https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/";
let ARTN=0;const hue=n=>{let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;return h};
function cols(n){n=n.toLowerCase();const m=[["gold","#e8c15a","#8a6416"],["ruby","#d1263a","#5e0d19"],["red hot","#e63946","#5e0d19"],["purple","#8e4bd0","#36175a"],["black","#30363d","#0b0e11"],["pop art","#ff5fa8","#2cc7f0"],["magma","#ff7a2e","#7a2406"],["brimstone","#ff8a1f","#7a3a05"],["firebug","#ff6a1a","#6a1d00"],["stolen valor","#7f9460","#33401f"],["class act","#efd7a3","#9a7236"],["mojito","#58d6a4","#176a4c"],["honeycomb","#ffb703","#8c5a00"],["seaspray","#4cc9f0","#124f6b"],["vinyl","#ff7ac6","#38c6f0"],["dolce","#ff9ad5","#3fc1ef"],["dragon","#d62828","#330808"],["splattered","#f4f4f4","#e63946"],["tribute","#e9eef2","#53697a"],["thrax","#2ec4b6","#0b3d38"],["enforcer","#2b4a8a","#0b1633"],["anarchist","#2b2b2b","#c1121f"]];for(const[k,a,b]of m)if(n.includes(k))return[a,b];const h=hue(n);return[`hsl(${h} 65% 55%)`,`hsl(${h} 60% 22%)`]}
function kind(n){n=n.toLowerCase();if(/mallard/.test(n))return"plane";if(/cliffhanger|enduro/.test(n))return"bike";if(/squalo|kayak/.test(n))return"boat";if(/kamacho|sandking|buggy|crawler|300-h/.test(n))return"suv";if(/gauntlet|dominator|ruiner|vigero|ganado/.test(n))return"muscle";if(/hustler|picador|caliente/.test(n))return"hotrod";if(/stanier|golfer|sultan|penumbra/.test(n))return"sedan";return"super"}
const BODY={super:["M22 132 L40 114 Q70 104 128 98 L176 70 Q206 58 252 62 L304 88 Q352 96 376 120 L382 132 Z","M184 76 Q208 66 246 69 L286 90 L196 94 Z",[[100,132,26],[308,132,26]]],
muscle:["M18 132 L24 108 Q62 100 104 98 L146 70 L268 70 L308 98 Q358 102 380 114 L386 132 Z","M154 76 L204 76 L204 97 L126 97 Z M212 76 L264 76 L292 97 L212 97 Z",[[96,132,27],[312,132,27]]],
sedan:["M16 132 L26 110 L92 104 L132 74 L252 74 L292 102 L370 108 L384 132 Z","M140 80 L196 80 L196 102 L112 102 Z M204 80 L250 80 L278 102 L204 102 Z",[[94,132,26],[306,132,26]]],
suv:["M18 134 L26 96 L84 90 L122 54 L292 54 L332 90 L378 98 L386 134 Z","M130 60 L196 60 L196 90 L100 90 Z M204 60 L288 60 L318 90 L204 90 Z",[[96,134,31],[310,134,31]]],
hotrod:["M26 132 L46 104 L146 100 L176 72 L238 72 L260 100 L352 104 L378 132 Z","M184 78 L232 78 L250 100 L170 100 Z",[[96,132,30],[308,132,34]]]};
function vehArt(n,t){const[a,b]=cols(n),k=t||kind(n),id="g"+(++ARTN);let body="";
if(k==="bike")body=`<circle cx="110" cy="140" r="34" fill="#111" stroke="#9aa" stroke-width="5"/><circle cx="300" cy="140" r="34" fill="#111" stroke="#9aa" stroke-width="5"/><path d="M110 140 L170 90 L250 90 L300 140 M170 90 L200 140 L250 90 M245 90 L270 70 L300 72" stroke="url(#${id})" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M150 84 L205 84 L215 98 L160 100Z" fill="url(#${id})"/>`;
else if(k==="plane")body=`<path d="M40 110 Q200 70 360 105 Q200 140 40 110Z" fill="url(#${id})"/><path d="M150 100 L110 50 L190 96Z M170 108 L240 160 L205 112Z" fill="${b}"/><path d="M40 108 L20 78 L66 100Z" fill="${b}"/><circle cx="362" cy="105" r="9" fill="#ccd"/>`;
else if(k==="boat")body=`<path d="M30 124 L370 112 L330 158 L66 158Z" fill="url(#${id})"/><path d="M140 112 L180 78 L270 78 L296 112Z" fill="#0d1b21" stroke="${a}"/><path d="M20 168 Q90 156 160 168 T300 168 T390 168" stroke="#35d7cf" fill="none" opacity=".5"/>`;
else{const[p,w,wh]=BODY[k]||BODY.super;body=`<path d="${p}" fill="url(#${id})" stroke="#000" stroke-opacity=".5" stroke-width="2"/><path d="${w}" fill="#0b1c24" opacity=".85"/>`+wh.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#0c0f12"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="#aab4b8"/><circle cx="${x}" cy="${y}" r="${r*.2}" fill="#333"/>`).join("")+`<rect x="366" y="112" width="14" height="7" fill="#fff6c8"/>`}
return`<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><radialGradient id="bg${id}" cx=".5" cy=".7" r=".8"><stop offset="0" stop-color="#1c3b42"/><stop offset="1" stop-color="#071116"/></radialGradient></defs><rect width="400" height="200" fill="url(#bg${id})"/><ellipse cx="200" cy="170" rx="170" ry="9" fill="#000" opacity=".45"/>${body}<text x="10" y="192" font-size="8" fill="#8ba1a3" font-family="sans-serif" letter-spacing="1.5">ILUSTRAÇÃO ESTILIZADA</text></svg>`}
const WP={pistol:"M70 60 L270 60 L270 80 L190 80 L182 124 L146 124 L152 80 L70 80Z",revolver:"M60 62 L250 56 L270 66 L270 82 L190 82 L184 126 L148 126 L152 82 L60 84Z M130 54 h36 v-8 h-36Z",smg:"M60 64 L310 64 L310 84 L228 84 L222 122 L196 122 L198 84 L126 84 L116 128 L92 128 L98 84 L60 84Z",shotgun:"M20 92 L110 76 L370 72 L370 84 L150 90 L126 106 L20 114Z",rifle:"M16 86 L96 72 L260 72 L390 76 L390 84 L260 90 L200 90 L190 124 L166 124 L170 90 L96 98 L40 110Z",sniper:"M14 88 L90 76 L260 76 L392 78 L392 84 L260 90 L190 92 L180 118 L160 118 L166 92 L90 100 L36 112Z M140 56 h90 v14 h-90Z",machine:"M20 82 L100 70 L300 70 L394 76 L394 84 L300 90 L240 90 L236 130 L170 130 L176 90 L100 96 L40 108Z",heavy:"M30 66 L330 56 L370 70 L370 94 L330 106 L30 96Z M150 106 L140 140 L172 140 L176 106Z",melee:"",thrown:""};
const WG={"Baseball Bat":"🏏","Crowbar":"🛠️","Vom Feuer Flashlight":"🔦","Golf Club":"🏌️","Hammer":"🔨","Hunting Knife":"🔪","Hawk & Little Knife":"🔪","Knuckle Dusters":"🥊","Pipe Wrench":"🔧","Pool Cue":"🎱","Switchblade":"🗡️","Grenade":"💣","Molotov":"🍾","Jerry Can":"⛽","Hawk & Little Smoke Grenade":"💨","Golf Ball":"⛳"};
function wepArt(w){const p=WP[w.type],g=WG[w.name];return`<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração estilizada: ${esc(w.name)}">${p?`<g transform="translate(200 62) scale(.62) translate(-200 -92)"><path d="${p}" fill="#9db1ae" stroke="#35d7cf" stroke-width="2"/></g>`:`<text x="200" y="105" font-size="70" text-anchor="middle">${g||"🔫"}</text>`}<text x="200" y="128" font-size="16" text-anchor="middle" fill="#eaf1ec" font-family="Barlow Condensed,sans-serif" font-weight="800" letter-spacing="1.5">${esc(String(w.name).toUpperCase())}</text><text x="200" y="146" font-size="9" text-anchor="middle" fill="#8ba1a3" font-family="sans-serif" letter-spacing="1.5">ILUSTRAÇÃO ESTILIZADA</text></svg>`}
function sceneArt(glyph,t,sub){const sc="sc"+(++ARTN);return`<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${sc}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14363b"/><stop offset="1" stop-color="#071116"/></linearGradient></defs><rect width="400" height="200" fill="url(#${sc})"/><path d="M0 150 H400 M0 120 H400 M100 0 V200 M200 0 V200 M300 0 V200" stroke="#35d7cf" opacity=".08"/><text x="200" y="110" font-size="76" text-anchor="middle">${glyph}</text><text x="200" y="168" font-size="17" text-anchor="middle" fill="#eaf1ec" font-family="Barlow Condensed,sans-serif" font-weight="800" letter-spacing="2">${esc(t).toUpperCase()}</text><text x="200" y="186" font-size="9" text-anchor="middle" fill="#8ba1a3" font-family="sans-serif" letter-spacing="2">${esc(sub||"")}</text></svg>`}

/* ---- janela de detalhes ---- */
function openIntel(o){const art=o.art?`<div class="intel-art ${o.contain?"contain":""}">${o.art}</div>`:"";$("#intelBody").innerHTML=`${art}<div class="intel-body"><p class="eyebrow">${esc(o.eyebrow||"")}</p><h3>${esc(o.title)}</h3>${o.tags?`<div class="intel-tags">${o.tags.map(t=>`<span>${esc(t)}</span>`).join("")}</div>`:""}${o.speed?`<div class="intel-h">VELOCIDADE (STAT DO JOGO) ${o.speed}/10</div><div class="speed-bar"><i style="width:${o.speed*10}%"></i></div>`:""}<p>${esc(o.desc||"")}</p>${o.tips&&o.tips.length?`<div class="intel-h">${o.tipsTitle||"DICAS"}</div><ul class="intel-tips">${o.tips.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:""}${o.url?`<a class="detail-source" href="${o.url}" target="_blank" rel="noopener">${esc(o.link||"ABRIR GUIA")} ↗</a>`:""}</div>`;$("#intelModal").classList.add("open")}
const closeIntel=()=>$("#intelModal").classList.remove("open");
$("#intelClose").addEventListener("click",closeIntel);$("#intelModal").addEventListener("click",e=>{if(e.target.id==="intelModal")closeIntel()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeIntel()});

/* ---- novos pins: armas, barbearias, mecânicos (posições regionais aproximadas) ---- */
const AP="Ponto regional aproximado; existem várias unidades no estado. ";
const AM="AMMU-NATION · ";
const newPins=[
{id:"gun-chuck",name:"Chuck's Tackle & Shot",type:"gun",label:AM+"KEY LENTO · LIMITADA",x:41.0,y:69.8,desc:"Primeira loja de armas que você visita, em Key Lento (estoque limitado).",tips:["Em Gear Up a Moreland 850 custa metade do preço ($350).","Também vende Duke 556, Wortham W-14, Drifter e Hobo; as escopetas são pagas com a conta bancária."]},
{id:"gun-woodhatch",name:"Woodhatch",type:"gun",label:AM+"CAPRI · EXPANDIDA",x:38.8,y:77.6,desc:"Ammu-Nation expandida em Capri. Só as expandidas vendem sniper, metralhadora, lançadores e munição.",tips:["Cada loja tem uma variante exclusiva de arma.","Compre 3 pistolas e 3 armas longas para completar o desafio Well Armed."]},
{id:"gun-vice",name:"Ammu-Nation de Vice City (3 lojas)",type:"gun",label:AM+"VICE CITY · EXPANDIDAS",x:76.4,y:57.2,desc:AP+"Phil's Ammu-Nation, Iron & Oak e Prestige Firearms ficam em Vice City e são lojas expandidas.",tips:["Laird 350 (sniper mais barata) custa $950.","Fairview FF-50 ($3.975) é a sniper não explosiva mais forte."]},
{id:"gun-black-eagle",name:"Black Eagle",type:"gun",label:AM+"NOROESTE DE VICE CITY · EXPANDIDA",x:69.8,y:50.8,desc:"Ammu-Nation expandida a noroeste de Vice City.",tips:["Lançadores: Hillinger Boomer $12.000, Hauners H-AT $16.000."]},
{id:"gun-guns-aplenty",name:"Guns Aplenty!",type:"gun",label:AM+"MARIANA · CAÇA",x:43.4,y:76.8,desc:"Loja de caça no condado de Mariana.",tips:["Foco em armas de caça; bom para rifles de precisão."]},
{id:"gun-rusty",name:"Rusty Willis Jr. Hunting Supplies",type:"gun",label:AM+"LUMMOX · CAÇA",x:46.6,y:21.2,desc:"Loja de caça no condado de Lummox, perto das caçadas do Bret.",tips:["Combine com a missão secundária do Bret Vogel (Capítulo 2)."]},
{id:"hair-barnacle",name:"Barnacle Beauties",type:"hair",label:"SALÃO E BARBEARIA · KEY LENTO",x:41.7,y:70.7,desc:"Salão e barbearia ao sul de Key Lento, ao lado de The Siren's Chest. Unissex."},
{id:"hair-mariana",name:"Lori Scott Hair & Beauty / Hair By Clair",type:"hair",label:"SALÕES · MARIANA COUNTY",x:44.8,y:73.2,desc:AP+"Dois salões no condado de Mariana."},
{id:"hair-pearl",name:"Pearl House Hair Salon",type:"hair",label:"SALÃO UNISSEX · PORT GELLHORN",x:31.6,y:37.6,desc:"Em Port Gellhorn. Lucia visita o local na tarefa New Look (Capítulo 2).",tips:["Faça New Look para mudar o visual da Lucia."]},
{id:"hair-vicedale",name:"Barbearias e salões de Vice-Dale (12)",type:"hair",label:"BARBEARIAS · VICE CITY",x:76.0,y:55.8,desc:AP+"Kurt's Barber Shop, Salon Pérez, Crosstown Cutz, Clip & Fade, Sara's, AU Courant, Bellissima, Salon Belle, Fabiola's, Onyx Salon, Oomph! e Gabriel Wexler."},
{id:"hair-leonard",name:"A Better You",type:"hair",label:"SALÃO · LEONARD COUNTY",x:68.4,y:36.8,desc:"Salão de beleza no condado de Leonard."},
{id:"mech-vice",name:"Pay 'n' Spray / Mod Shops — Vice City",type:"mech",label:"MECÂNICO · VICE-DALE",x:75.7,y:60.8,desc:AP+"Há 19 Pay 'n' Spray (pintura e reparo) e 14 Mod Shops (personalização) em Leonida.",tips:["Missão Just a Scratch: conserte o carro numa Pay 'n' Spray.","Pay 'n' Spray existe em todos os condados."]},
{id:"mech-kelly",name:"Oficinas — Kelly / Port Gellhorn",type:"mech",label:"MECÂNICO · REGIÃO OESTE",x:30.2,y:41.2,desc:AP+"A oficina do Moses (missões de roubo de veículos) fica em Port Gellhorn."},
{id:"mech-mariana",name:"Oficinas — Mariana County",type:"mech",label:"MECÂNICO · SUL",x:42.0,y:73.8,desc:AP+"Pay 'n' Spray disponível no sul do estado."},
{id:"mech-leonard",name:"Oficinas — Leonard County",type:"mech",label:"MECÂNICO · NORDESTE",x:67.2,y:32.4,desc:AP+"Pay 'n' Spray disponível no nordeste."},
{id:"rare-honeycomb",name:"Honeycomb Emerus",type:"vehicle",label:"SUPERCARRO · VICE CITY",x:75.4,y:59.0,desc:"Progen Emerus em um estacionamento de concessionária/locadora em frente ao hospital de Vice City. Ponto aproximado.",source:"Insider Gaming",url:"https://insider-gaming.com/top-20-fastest-cars-in-gta-6-all-locations-how-to-get-them/"},
{id:"rare-status",name:"Grotti Status RSX",type:"vehicle",label:"SUPERCARRO · KELLY COUNTY",x:44.2,y:41.0,desc:"Status RSX em um trailer na mata do condado de Kelly. Ponto regional aproximado.",source:"Insider Gaming",url:"https://insider-gaming.com/top-20-fastest-cars-in-gta-6-all-locations-how-to-get-them/"}
];
places.push(...newPins);Object.assign(layerVisibility,{gun:true,hair:true,mech:true});
const VX={"rare-infernus-gold":[8.3,"Fica estacionado na frente da casa e chama atenção no bairro."],"rare-devils-rope":[8.3,"Operação ilegal com poucos criminosos; aproveite para pegar dinheiro extra."],"rare-royalruby":[8.6,"É um Key Valuable: prepare-se para resistência armada."],"rare-purple-emerus":[8.5,"Pegue antes que a gangue guarde o carro no contêiner."],"rare-comet":[8.5,"Segundo o guia, basta pular a cerca; confirme no local."],"rare-cheetah-1010":[null,"Complete os 5 murais 1010 e abra a garagem com teclado em Southside."],"rare-honeycomb":[8.9,"Se não aparecer, recarregue o save ou volte mais tarde."],"rare-status":[8.7,"Fica em um trailer na mata."]};
const ST={"str-kenton":["Fale com o Kenton na loja, em Key Lento.","Depois de Island Dreams ele empresta o barco para as missões marítimas e o tesouro."],"str-randy":["Randy's Wish List: roube os carros da lista; ao concluir, ganha o Tempesta e a garagem Domestic Timbers.","Alguns carros só aparecem de dia; marque o local no mapa antes de ir."],"str-moses":["Roube os veículos da lista de Vehicles for Moses e volte à oficina para receber o presente."],"str-bret":["Só com o Jason, a partir do Capítulo 2.","Após a 1ª caçada você ganha a Killtelligence SM-69; após a 9ª, a Shrewsbury SMS-01."],"str-yago":["Use um carro rápido e estável (veja a aba Veículos).","Sequência: Join a Street Race, Bumper to Bumper e Brother to Brother."],"str-kyle":["O Mallard do Kyle (avião agrícola) está ligado a Investigate the Pilot, perto de Frogswater."]};
const GL={"str-kenton":"⚓","str-rosebud":"🐬","str-merle":"🧇","str-jose":"🍺","str-yago":"🏁","str-yasmani":"💵","str-tyrone":"🎰","str-andy":"💊","str-randy":"📝","str-kyle":"🌾","str-dunk":"🔫","str-moses":"🔧","str-pete":"✈️","str-bret":"🦌"};
function pinArt(p){if(p.type==="vehicle")return vehArt(p.name);if(p.type==="stranger")return sceneArt(GL[p.id]||"✦",p.name,p.label);if(p.type==="gun")return sceneArt("🔫",p.name,"AMMU-NATION");if(p.type==="hair")return sceneArt("✂️",p.name,"BARBEARIA / SALÃO");if(p.type==="mech")return sceneArt("🔧",p.name,"PAY 'N' SPRAY / MOD SHOP");if(p.type==="activity")return sceneArt("★",p.name,p.label);return""}
function selectPlace(id){const p=places.find(x=>x.id===id);if(!p)return;activePlace=id;const vx=VX[id]||[],tips=p.tips||(p.type==="stranger"?[...(ST[id]||[]),"Chegue ao local marcado e fale com o contato.","O capítulo mínimo aparece no rótulo."]:p.type==="vehicle"&&vx[1]?[vx[1]]:[]);
$("#placeDetails").innerHTML=`<p class="eyebrow">LOCATION INTEL</p><span class="detail-index">L / ${String(places.indexOf(p)+1).padStart(3,"0")}</span><h3>${esc(p.name).toUpperCase()}</h3><p>${esc(p.desc)}</p><div class="detail-coord">${esc(p.label)}<span>${foundPlaces.includes(id)?"✓ FOUND":"REGIÃO APROXIMADA"}</span></div>${p.url?`<a class="detail-source" href="${p.url}" target="_blank" rel="noopener">ABRIR GUIA COM PIN / DETALHES ↗</a>`:""}`;
if(["vehicle","stranger","gun","hair","mech","activity"].includes(p.type))openIntel({art:pinArt(p),eyebrow:p.label,title:p.name,desc:p.desc,speed:vx[0],tips,tipsTitle:p.type==="stranger"?"COMO FAZER":p.type==="vehicle"?"COMO CONSEGUIR":"DICAS",url:p.url,link:"ABRIR GUIA COM PIN"});renderMap()}

/* ---- veículos ---- */
const GB="https://insider-gaming.com/top-20-fastest-cars-in-gta-6-all-locations-how-to-get-them/";
[["Andrew Node's Thrax","Truffade","super",9.2,"Mais rápido do jogo (stat 9.2). Sem rastreador.","Recompensa da missão secundária No Flusher: pistas no chão levam a um código que abre uma garagem."],
["Truffade Thrax","Truffade","super",8.7,"Versão base do Thrax.","Vá a Boone Speedway (Hamlet): às vezes nasce um Thrax num trailer. Se não, recarregue o save."],
["Seaspray Emerus","Progen","super",8.9,"Emerus Stock Car.","Está numa garagem; arrombe e leve."],
["Honeycomb Emerus","Progen","super",8.9,"Emerus Ultra-Luxe.","Estacionamento da concessionária em frente ao hospital de Vice City. Se não aparecer, recarregue o save."],
["Black Widow Emerus","Progen","super",8.9,"Emerus Street Racer.","Dentro de um contêiner nas docas; precisa da Cut-Off Tool (início do Capítulo 3) e você fica Procurado."],
["Emerus","Progen","super",8.3,"Supercarro inspirado no McLaren Senna.","Aparece em bairros ricos; as variantes Standout são mais fáceis de achar."],
["Grotti Status RSX","Grotti","super",8.7,"RSX Stock Car.","Trailer na mata de Kelly County."],
["Dolce Vita RSX","Grotti","super",8.6,"RSX Ultra-Luxe.","Arrombe a garagem no bairro do Royal Ruby Emerus."],
["Dante's Vitello","Pegassi","super",8.6,"Vitello Ultra-Luxe.","Arrombe a garagem marcada no mapa do guia."],
["Splattered Vitello","Pegassi","super",8.4,"Vitello Fine Art com tinta espirrada.","Estacionado na frente de uma casa."],
["Dragon Gate Furia","Grotti","super",8.5,"Furia Ultra-Luxe.","Só aparece a partir do Capítulo 4."],
["Tsunami Zorrusso","Pegassi","super",8.3,"Zorrusso Street Racer.","Abra a garagem e leve."],
["Vice Vinyl Coquette","Invetero","car",8.2,"Coquette Street Racer.","Garagem; arrombe a porta."],
["Mojito Tempesta","Pegassi","super",8.2,"Tempesta Street Racer.","Estacionado do lado de fora."],
["Grotti Itali GTO","Grotti","car",null,"Esportivo favorito de guias.","Sem local confirmado aqui; um guia cita a rua NE 3rd St, de dia (lista do Randy)."],
["Invetero Coquette D10","Invetero","car",null,"Melhor esportivo equilibrado para a história (opinião de guia).","Sem local confirmado."],
["Canis Kamacho","Canis","car",null,"Off-road comprovado.","Sem local confirmado."],
["Vapid Sandking XT","Vapid","car",null,"Picape off-road candidata a melhor.","Sem local confirmado."]
].forEach(([n,b,t,s,d,h])=>vehicles.push({name:n,type:t==="super"?"car":t,tags:t==="super"?["super"]:["car"],category:t==="super"?"SUPERCARRO":"ESPORTIVO / OFF-ROAD",brand:b,desc:d,how:h,speed:s,status:s?"STANDOUT":"GUIA",source:"Insider Gaming / guias",url:GB}));
researchedPOIs.filter(p=>p.type==="vehicle").forEach(p=>{const k=kind(p.name),v=VX[p.id]||[];vehicles.push({name:p.name,type:k==="bike"?"bike":k==="plane"?"air":"car",tags:/emerus|infernus|tempesta/i.test(p.name)?["super"]:[],category:p.label.split("·")[0].trim(),brand:p.label.split("·")[1]?.trim()||"",desc:p.desc,how:v[1]||"Veja o pin no mapa e o guia de carros raros.",speed:v[0]||null,status:"RARO",source:p.source,url:p.url,pin:p.id})});
vehicles.forEach(v=>{if(!v.tags)v.tags=[];});
function renderVehicles(){const q=$("#vehicleSearch").value.trim().toLowerCase();const data=vehicles.filter(v=>(vehicleFilter==="all"||v.type===vehicleFilter||v.tags.includes(vehicleFilter))&&(!q||`${v.name} ${v.brand} ${v.category}`.toLowerCase().includes(q)));
$("#vehicleGrid").innerHTML=data.map(v=>{const i=vehicles.indexOf(v);return`<article class="vehicle-card" data-veh="${i}"><div class="catalog-image">${v.img?`<img referrerpolicy="no-referrer" src="${v.img}" alt="${esc(v.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML=vehArt(vehicles[${i}].name,kind(vehicles[${i}].name))">`:vehArt(v.name,v.type==="bike"?"bike":v.type==="water"?"boat":v.type==="air"?"plane":null)}<span class="vehicle-id">L / VEH-${String(i+1).padStart(3,"0")}</span><span class="vehicle-status">${v.status}</span></div><div class="vehicle-info"><span class="vehicle-type">${v.category} / ${String(v.brand).toUpperCase()}</span><h3>${v.name}</h3><p>${v.desc}</p>${v.how?`<p class="how-line">COMO CONSEGUIR: ${esc(v.how)}</p>`:""}<div class="vehicle-foot"><span>${v.source.toUpperCase()}</span><span>TOQUE PARA DETALHES</span></div></div></article>`}).join("")||'<p class="source-note">Nenhum veículo encontrado.</p>'}
$("#vehicleGrid").addEventListener("click",e=>{const c=e.target.closest("[data-veh]");if(!c)return;const v=vehicles[c.dataset.veh];openIntel({art:v.img?`<img referrerpolicy="no-referrer" src="${v.img}" alt="${esc(v.name)}" onerror="this.outerHTML=vehArt(vehicles[${c.dataset.veh}].name)">`:vehArt(v.name,v.type==="bike"?"bike":v.type==="water"?"boat":v.type==="air"?"plane":null),eyebrow:`${v.category} / ${v.brand}`,title:v.name,desc:v.desc,speed:v.speed,tips:v.how?[v.how]:[],tipsTitle:"COMO CONSEGUIR",url:v.url,link:"VER FONTE"})});

/* ---- armas ---- */
const S=(d,p,m,r)=>`Dano ${d??"—"} · Precisão ${p??"—"} · Manuseio ${m??"—"} · Alcance ${r??"—"}`,PR="Preço não confirmado";
[["Kalinga .50","Kalinga","pistol","PISTOLA PESADA",PR,S(7.0,4.3,7.9,5.0)],["Nipper .38","—","pistol","PISTOLA COMPACTA",PR,S(2.8,3.0,9.0,3.0)],["Scorpio Akulus","Scorpio","revolver","REVÓLVER",PR,S(7.0,4.9,6.9,6.4)],["Hawk & Little Morgan","Hawk & Little","revolver","REVÓLVER (ULTIMATE)",PR,"Variante com mira, da Ultimate Edition"],["Duke Arms Mustang .357","Duke","revolver","REVÓLVER",PR,"Stats não publicados"],
["Vom Feuer VF5","Vom Feuer","smg","SUBMETRALHADORA (provisório)",PR,S(null,null,6.9,null)],
["Shrewsbury Drifter","Shrewsbury","shotgun","ESCOPETA","$1.150",S(8.0,4.1,5.0,2.5)],["Shrewsbury Hobo","Shrewsbury","shotgun","ESCOPETA","$1.325",S(8.0,3.6,6.4,2.0)],["Girardi Verro","Girardi","shotgun","ESCOPETA",PR,S(7.4,3.9,6.5,2.0)],["Gutterball Moreland 850","Fortune & Son","shotgun","VARIANTE ÚNICA","Recompensa","Ganha no trabalho Kingpin Bowling"],
["Kozlov Hind","Kozlov","rifle","RIFLE DE ASSALTO",PR,S(5.4,3.5,7.1,4.5)],["Vom Feuer VF-G1","Vom Feuer","rifle","RIFLE DE ASSALTO",PR,S(null,6.2,5.8,6.5)],["Shrewsbury AKM","Shrewsbury","rifle","RIFLE DE ASSALTO",PR,"Stats não publicados"],["Wortham W-14","Wortham","rifle","RIFLE","$1.400",S(5.8,7.5,5.2,7.2)],["Hawk & Little Mediator","Hawk & Little","rifle","RIFLE MARKSMAN",PR,S(4.8,7.8,5.6,7.0)],
["Fairview FF-50","Fairview","sniper","SNIPER","$3.975",S(8.5,7.8,null,8.5)],["Fairview FF-SR","Fairview","sniper","SNIPER","$2.950",S(8.0,7.5,3.8,null)],["Fortune & Son Laird 350","Fortune & Son","sniper","SNIPER (A MAIS BARATA)","$950",S(6.5,8.8,3.6,8.4)],["Shrewsbury SM-69","Shrewsbury","sniper","SNIPER","$1.850","Stats não publicados"],["Killtelligence SM-69","Shrewsbury","sniper","VARIANTE ÚNICA","Recompensa","Ganha após a 1ª caçada do Bret"],["Shrewsbury SMS-01","Shrewsbury","sniper","SNIPER","$2.150","Libera após a 9ª caçada do Bret"],
["Hillinger Boomer","Hillinger","heavy","LANÇA-GRANADAS","$12.000",S(9.2,5.0,6.0,4.0)],["Deever Tech GLR40","Deever Tech","heavy","LANÇA-GRANADAS","$15.500","Stats não publicados"],["Hauners H-AT","Hauners","heavy","LANÇA-FOGUETES","$16.000",S(9.6,null,null,null)],["Arras Bullhead","Arras","heavy","ARPÃO / SPEARGUN",PR,"Uso subaquático"],
...["Baseball Bat","Crowbar","Vom Feuer Flashlight","Golf Club","Hammer","Hunting Knife","Hawk & Little Knife","Knuckle Dusters","Pipe Wrench","Pool Cue","Switchblade"].map(n=>[n,"—","melee","CORPO A CORPO",PR,"Arma branca; costuma ser encontrada pelo mapa"]),
...["Grenade","Molotov","Jerry Can","Hawk & Little Smoke Grenade","Golf Ball"].map(n=>[n,"—","thrown","ARREMESSÁVEL",PR,"Item de arremesso"])
].forEach(([n,b,t,c,p,s])=>weapons.push({name:n,brand:b,type:t,category:c,price:p,stats:s,url:"https://www.gtabase.com/weapons/gta-6/",source:"Metaforge / GTABase"}));
const WH={pistol:"Ammu-Nation padrão ou limitada.",revolver:"Ammu-Nation padrão.",smg:"Ammu-Nation.",shotgun:"Ammu-Nation (a Moreland 850 custa $350 em Gear Up).",rifle:"Ammu-Nation (Duke 556 é a primeira boa compra após abrir conta no banco).",sniper:"Somente Ammu-Nations expandidas (Woodhatch, Big Shots, Black Eagle e as 3 de Vice City).",heavy:"Somente Ammu-Nations expandidas.",machine:"Somente Ammu-Nations expandidas.",melee:"Itens pelo mapa e lojas.",thrown:"Ammu-Nation e itens pelo mapa."};
function renderWeapons(){const q=$("#weaponSearch").value.trim().toLowerCase();const data=weapons.filter(w=>(weaponFilter==="all"||w.type===weaponFilter)&&(!q||`${w.name} ${w.brand} ${w.category}`.toLowerCase().includes(q)));
$("#weaponGrid").innerHTML=data.map(w=>{const i=weapons.indexOf(w);return`<article class="vehicle-card" data-wep="${i}"><div class="catalog-image weapon-image">${w.img?`<img referrerpolicy="no-referrer" src="${w.img}" alt="${esc(w.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML=wepArt(weapons[${i}])">`:wepArt(w)}<span class="vehicle-id">L / ARM-${String(i+1).padStart(3,"0")}</span><span class="vehicle-status">CATÁLOGO</span></div><div class="vehicle-info"><span class="vehicle-type">${w.category} / ${String(w.brand).toUpperCase()}</span><h3>${w.name}</h3><p class="weapon-stats">${w.stats}</p><div class="vehicle-foot"><span>${w.price.startsWith("$")?"PREÇO: ":""}${w.price}</span><span>TOQUE PARA DETALHES</span></div></div></article>`}).join("")||'<p class="source-note">Nenhuma arma encontrada.</p>'}
$("#weaponGrid").addEventListener("click",e=>{const c=e.target.closest("[data-wep]");if(!c)return;const w=weapons[c.dataset.wep];openIntel({art:w.img?`<img referrerpolicy="no-referrer" src="${w.img}" alt="${esc(w.name)}" onerror="this.outerHTML=wepArt(weapons[${c.dataset.wep}])">`:wepArt(w),contain:true,eyebrow:`${w.category} / ${w.brand}`,title:w.name,desc:w.stats,tags:[w.price],tips:[WH[w.type]||"Ammu-Nation."],tipsTitle:"ONDE CONSEGUIR",url:w.url,link:"VER FONTE"})});

/* ---- missões com dicas ---- */
const MT={"Gone Fishing":["Siga o avião de barco, mas devagar: se for rápido demais o Cal não consegue pegar os 3 pacotes.","Use o binóculo (slot inferior direito da roda de equipamentos) para observar o encontro.","Entre no acampamento sozinho, solte o Donnie e chegue ao avião usando cobertura; se for visto, abra caminho com a arma.","Ao terminar você ganha a casa do Jason em Key Lento."],"Gear Up":["Vá à Chuck's Tackle & Shot, em Key Lento.","A Moreland 850 sai pela metade do preço ($350). Com pouco dinheiro, é a melhor compra."],"Just a Scratch":["Leve o carro a uma Pay 'n' Spray (há 19 no estado)."],"Buck Me":["Abra a conta no Fleeca de Key Lento. Algumas armas só liberam depois, como a Duke 556 ($1.450)."],"Island Dreams":["Mergulhe com o Kenton e elimine o tubarão.","Depois o Kenton deixa você usar o barco dele quando quiser."],"Clear Skies":["Jason e Donnie fecham um negócio com The Final Chapter. Reabasteça munição antes de iniciar."],"Recalibration":["Anime o Cal; quando o peixe chegar perto, o Jason pega automaticamente."],"Prepare for Vice City":["Deposite $15.000 no BuckMe antes da mudança; roubos e trabalhos paralelos ajudam."],"Moses":["Roube um veículo e leve à oficina do Moses, em Port Gellhorn."],"Daily Driver":["Recupere o Canis Crawler para o Moses."],"New Look":["Visite o Pearl House Hair Salon, em Port Gellhorn."]};
const MG=["Várias missões liberam ao mesmo tempo; dá para fazer fora de ordem.","Não há medalha de ouro nas missões do GTA VI.","Passo a passo completo e escolhas de cada missão no guia da VGC."];
let dirRows=[];
function renderDirectory(){const q=$("#directorySearch").value.trim().toLowerCase(),fb=$("#directoryFilters"),grid=$("#directoryGrid");let rows,filters;
if(directoryMode==="missions"){rows=missionRecords.filter(r=>(directoryFilter==="all"||r[1]===directoryFilter)&&(!q||r.join(" ").toLowerCase().includes(q)));filters=["all","Capítulo 1","Final do Capítulo 1","Capítulo 2","Capítulo 3"];dirRows=rows.map(r=>({k:"m",r}));grid.innerHTML=rows.map((r,i)=>`<article class="directory-card" data-dir="${i}"><span class="directory-meta">${r[3]}</span><h3>${r[0]}</h3><p>${r[2]}</p><div class="directory-foot"><span class="chapter-pill">${r[1]}</span><span>${MT[r[0]]?"VER DICAS ↗":"VER DETALHES ↗"}</span></div></article>`).join("");$("#directorySummary").textContent=`${rows.length} missões listadas · toque em uma missão para ver dicas e como resolver`}
else if(directoryMode==="hair"){rows=hairRecords.filter(r=>(directoryFilter==="all"||r[2]===directoryFilter)&&(!q||r.join(" ").toLowerCase().includes(q)));filters=["all","Vice-Dale","Mariana","Kelly","Leonard"];dirRows=rows.map(r=>({k:"h",r}));grid.innerHTML=rows.map((r,i)=>`<article class="directory-card" data-dir="${i}"><span class="directory-meta">${r[1]}</span><h3>${r[0]}</h3><p>${r[3]}</p><div class="directory-foot"><span>${r[2]} County</span><span>HAIR & BEAUTY</span></div></article>`).join("");$("#directorySummary").textContent=`${rows.length} de 18 barbearias e salões · pins regionais no mapa (filtro BARBEARIAS)`}
else{rows=serviceRecords.filter(r=>(directoryFilter==="all"||r[1]===directoryFilter)&&(!q||r.join(" ").toLowerCase().includes(q)));filters=["all",...new Set(serviceRecords.map(r=>r[1]))];dirRows=rows.map(r=>({k:"s",r}));grid.innerHTML=rows.map((r,i)=>`<article class="directory-card" data-dir="${i}"><span class="directory-meta">${r[1]}</span><h3>${r[0]}</h3><p>${r[3]}</p><div class="directory-foot"><span>${r[2]}</span><span>LEONIDA SERVICES</span></div></article>`).join("");$("#directorySummary").textContent=`${rows.length} categorias de serviços · Ammu-Nation e mecânicos também aparecem no mapa`}
fb.innerHTML=filters.map(f=>`<button class="filter-chip ${directoryFilter===f?"active":""}" data-dir-filter="${f}">${f==="all"?"TODOS":f.toUpperCase()}</button>`).join("");fb.querySelectorAll("[data-dir-filter]").forEach(b=>b.addEventListener("click",()=>{directoryFilter=b.dataset.dirFilter;renderDirectory()}))}
$("#directoryGrid").addEventListener("click",e=>{const c=e.target.closest("[data-dir]");if(!c)return;const d=dirRows[c.dataset.dir],r=d.r;if(d.k==="m")openIntel({art:sceneArt(/Moses|Daily/.test(r[0])?"🔧":/Gear|Scratch/.test(r[0])?"🔫":/Fishing|Island|Swamped/.test(r[0])?"🚤":/Look|Nurse|Look/.test(r[0])?"✂️":"🎯",r[0],r[1]),eyebrow:`${r[3]} · ${r[1]}`,title:r[0],desc:`Como começar: ${r[2]}.`,tips:[...(MT[r[0]]||[]),...MG],tipsTitle:"DICAS E COMO RESOLVER",url:VGC,link:"GUIA COMPLETO (VGC)"});else if(d.k==="h")openIntel({art:sceneArt("✂️",r[0],r[2]+" COUNTY"),eyebrow:r[1],title:r[0],desc:r[3]});else openIntel({art:sceneArt(/Armas/.test(r[1])?"🔫":/Veículos/.test(r[1])?"🔧":"🏪",r[0],r[2]),eyebrow:r[1],title:r[0],desc:r[3]})});

renderMap();renderVehicles();renderWeapons();
renderDirectory();applyTransform();

(function(){
const q=s=>document.querySelector(s), qa=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const body=document.body, root=document.documentElement;
const mq=window.matchMedia?matchMedia("(prefers-color-scheme: light)"):null;
const st={theme:store.get("lv_theme","dark"),zoom:store.get("lv_zoom","1"),hc:store.get("lv_hc","0")==="1",motion:store.get("lv_motion","0")==="1",readable:store.get("lv_read","0")==="1",spacing:store.get("lv_space","0")==="1",links:store.get("lv_links","0")==="1"};
function applyAll(){
  const eff=st.theme==="auto"?(mq&&mq.matches?"light":"dark"):st.theme;
  body.setAttribute("data-theme",eff);
  const tc=q('meta[name="theme-color"]');if(tc)tc.setAttribute("content",eff==="light"?"#eef3f2":"#071116");
  root.style.setProperty("--zoom",st.zoom);
  body.classList.toggle("hc",st.hc);body.classList.toggle("a11y-motion",st.motion);body.classList.toggle("a11y-readable",st.readable);body.classList.toggle("a11y-spacing",st.spacing);body.classList.toggle("a11y-links",st.links);
  const tb=q("#themeToggle");if(tb){tb.textContent=eff==="light"?"🌙 ESCURO":"☀️ CLARO";tb.setAttribute("aria-label",eff==="light"?"Mudar para o modo escuro":"Mudar para o modo claro")}
  qa("#segTheme button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v===st.theme)));
  qa("#segZoom button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v===st.zoom)));
  [["optHc","hc"],["optMotion","motion"],["optReadable","readable"],["optSpacing","spacing"],["optLinks","links"]].forEach(([id,k])=>{const e=q("#"+id);if(e)e.checked=st[k]});
  if(window.__carSync)window.__carSync();
}
function persist(){store.set("lv_theme",st.theme);store.set("lv_zoom",st.zoom);store.set("lv_hc",st.hc?"1":"0");store.set("lv_motion",st.motion?"1":"0");store.set("lv_read",st.readable?"1":"0");store.set("lv_space",st.spacing?"1":"0");store.set("lv_links",st.links?"1":"0")}
if(mq&&mq.addEventListener)mq.addEventListener("change",()=>{if(st.theme==="auto")applyAll()});
q("#themeToggle").addEventListener("click",()=>{const eff=body.getAttribute("data-theme");st.theme=eff==="light"?"dark":"light";persist();applyAll()});
qa("#segTheme button").forEach(b=>b.addEventListener("click",()=>{st.theme=b.dataset.v;persist();applyAll()}));
qa("#segZoom button").forEach(b=>b.addEventListener("click",()=>{st.zoom=b.dataset.v;persist();applyAll()}));
[["optHc","hc"],["optMotion","motion"],["optReadable","readable"],["optSpacing","spacing"],["optLinks","links"]].forEach(([id,k])=>q("#"+id).addEventListener("change",e=>{st[k]=e.target.checked;persist();applyAll()}));
q("#a11yReset").addEventListener("click",()=>{Object.assign(st,{theme:"dark",zoom:"1",hc:false,motion:false,readable:false,spacing:false,links:false});persist();applyAll()});

/* ---------- Carrossel ---------- */
(function(){
  const track=q("#carTrack"),slides=qa(".car-slide"),dotsBox=q("#carDots"),pause=q("#carPause");
  const mapImg=q("#mapStage img");
  qa(".car-slide img[data-mapcrop]").forEach(im=>{ if(mapImg){im.src=mapImg.src} const [x,y]=im.dataset.mapcrop.split(" ");im.style.objectPosition=`${x} ${y}`;const s=parseFloat(im.dataset.scale||1);if(s>1){im.style.transform=`scale(${s})`;im.style.transformOrigin=`${x} ${y}`}});
  let i=0,timer=null,paused=false;
  const dots=slides.map((_,n)=>{const b=document.createElement("button");b.type="button";b.className="car-dot";b.setAttribute("aria-label","Ir para o slide "+(n+1));b.addEventListener("click",()=>go(n));dotsBox.insertBefore(b,pause);return b});
  function go(n){i=(n+slides.length)%slides.length;track.style.transform=`translateX(-${i*100}%)`;dots.forEach((d,k)=>d.setAttribute("aria-current",String(k===i)));slides.forEach((s,k)=>s.setAttribute("aria-hidden",String(k!==i)))}
  function stop(){clearInterval(timer);timer=null}
  function start(){stop();if(paused||st.motion)return;timer=setInterval(()=>go(i+1),6000);track.setAttribute("aria-live","off")}
  window.__carSync=()=>{if(st.motion){stop()}else start()};
  q("#carPrev").addEventListener("click",()=>go(i-1));q("#carNext").addEventListener("click",()=>go(i+1));
  pause.addEventListener("click",()=>{paused=!paused;pause.setAttribute("aria-pressed",String(paused));pause.textContent=paused?"▶ RETOMAR":"⏸ PAUSAR";track.setAttribute("aria-live",paused?"polite":"off");paused?stop():start()});
  const car=q("#carousel");car.addEventListener("mouseenter",stop);car.addEventListener("mouseleave",start);car.addEventListener("focusin",stop);car.addEventListener("focusout",start);
  car.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"){go(i-1)}else if(e.key==="ArrowRight"){go(i+1)}});
  let sx=null;car.addEventListener("touchstart",e=>{sx=e.touches[0].clientX},{passive:true});car.addEventListener("touchend",e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(i+(dx<0?1:-1));sx=null});
  go(0);start();
})();

/* ---------- Formulários ---------- */
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function setErr(id,msg,input){const e=q("#"+id);e.textContent=msg||"";if(input){if(msg)input.setAttribute("aria-invalid","true");else input.removeAttribute("aria-invalid")}return !msg}
const msgEl=q("#cMsg");msgEl.addEventListener("input",()=>{q("#cCount").textContent=msgEl.value.length});
q("#contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  const n=q("#cName"),m=q("#cMail"),s=q("#cSubj"),t=msgEl,ok=q("#cOk"),stt=q("#cStatus");
  const r=[setErr("cNameErr",n.value.trim().length<2?"Informe seu nome (mínimo 2 letras).":"",n),
    setErr("cMailErr",!emailOk(m.value.trim())?"Informe um e-mail válido, como nome@exemplo.com.":"",m),
    setErr("cSubjErr",!s.value?"Escolha um assunto.":"",s),
    setErr("cMsgErr",t.value.trim().length<10?"Escreva pelo menos 10 caracteres.":"",t),
    setErr("cOkErr",!ok.checked?"É preciso concordar para enviar.":"",ok)];
  if(r.includes(false)){stt.className="form-status show bad";stt.textContent="Corrija os campos destacados e tente de novo.";const first=[n,m,s,t,ok].find(x=>x.getAttribute("aria-invalid")==="true");if(first)first.focus();return}
  store.set("lv_last_msg",JSON.stringify({n:n.value.trim(),s:s.value,t:t.value.trim(),d:new Date().toISOString()}));
  stt.className="form-status show";stt.textContent="Mensagem validada e registrada neste navegador. Obrigado, "+n.value.trim().split(" ")[0]+"! (Demonstração sem servidor.)";
  e.target.reset();q("#cCount").textContent="0";
});
q("#cReset").addEventListener("click",()=>{["cNameErr","cMailErr","cSubjErr","cMsgErr","cOkErr"].forEach(i=>q("#"+i).textContent="");qa("#contactForm [aria-invalid]").forEach(x=>x.removeAttribute("aria-invalid"));q("#cStatus").className="form-status";q("#cCount").textContent="0"});

function renderUser(){
  const u=store.get("lv_user",null);
  q("#loginWho").textContent=u?"Você entrou como "+u+".":"Você ainda não entrou.";
  q("#logoutBtn").hidden=!u;
  const meta=q(".top-meta");if(meta){let w=q("#whoTag");if(!w){w=document.createElement("span");w.id="whoTag";meta.appendChild(w)}w.innerHTML=u?'<span class="meta-divider">/</span> '+u.replace(/[<>&"]/g,""):""}
}
q("#lShow").addEventListener("change",e=>{q("#lPass").type=e.target.checked?"text":"password"});
q("#loginForm").addEventListener("submit",e=>{
  e.preventDefault();
  const m=q("#lMail"),p=q("#lPass"),stt=q("#lStatus");
  const r=[setErr("lMailErr",!emailOk(m.value.trim())?"Informe um e-mail válido.":"",m),setErr("lPassErr",p.value.length<6?"A senha precisa ter pelo menos 6 caracteres.":"",p)];
  if(r.includes(false)){stt.className="form-status show bad";stt.textContent="Não foi possível entrar. Revise os campos.";(m.getAttribute("aria-invalid")?m:p).focus();return}
  store.set("lv_user",m.value.trim());stt.className="form-status show";stt.textContent="Login realizado (demonstração). Bem-vindo, explorador!";p.value="";renderUser();
});
q("#logoutBtn").addEventListener("click",()=>{store.del("lv_user");q("#lStatus").className="form-status";renderUser()});
renderUser();applyAll();
})();
