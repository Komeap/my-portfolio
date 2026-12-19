// Données centralisées du portfolio de Julien Toulzac (FR / EN).
// Modifier ce fichier suffit à mettre à jour le contenu sans toucher à la mise en page.

export const profile = {
    name: "Julien Toulzac",
    email: "toulzac.julien@gmail.com",
    github: "https://github.com/Komeap",
    linkedin: "https://www.linkedin.com/in/julien-toulzac-b84997368",
    cv: "assets/CV-Julien-Toulzac.pdf",
    location: "Tours, France"
};

export const projectCategories = [
    { id: "all", label: "Tous", label_en: "All" },
    { id: "systems", label: "Systèmes, Embarqué & Sécu", label_en: "Systems, Embedded & Sec" },
    { id: "ai", label: "IA & Algorithmique", label_en: "AI & Algorithms" },
    { id: "apps", label: "Apps, Web & Jeux", label_en: "Apps, Web & Games" }
];

export const projects = [
    // =========================================================================
    // NIVEAU 1 : PROJETS PHARES (mis en avant en haut de la grille)
    // =========================================================================
    {
        id: "babyfoot-app",
        tier: "featured",
        category: "apps",
        year: "2025–2026",
        context: "Projet perso déployé · Polytech Tours",
        context_en: "Personal project in production · Polytech Tours",
        status: "En production · 100+ utilisateurs / jour",
        status_en: "In production · 100+ daily users",
        title: "Babyfoot App",
        title_en: "Babyfoot App",
        summary: "Application web & mobile utilisée chaque jour à Polytech Tours : classement ELO, déclaration de matchs, statistiques et tournois automatisés.",
        summary_en: "Web & mobile app used daily at Polytech Tours: ELO ranking, match reporting, player progression and automated tournaments.",
        description: "Application complète développée et déployée dans mon école pour structurer et animer la vie du club Babyfoot. Les joueurs déclarent et valident leurs matchs en quelques secondes, suivent l'évolution de leur cote ELO et consultent l'historique complet des confrontations. Un moteur de tournois intégré gère automatiquement les phases et le suivi des rencontres.",
        description_en: "Full application designed, built and deployed at my engineering school to run the foosball club. Players record and validate matches in seconds, track their ELO rating over time and browse match history, while an integrated tournament module automates brackets and match scheduling.",
        highlights: [
            "Utilisée quotidiennement en conditions réelles par plusieurs centaines d'étudiants",
            "Calcul dynamique de classement ELO, profils joueurs et historique persistant",
            "Gestion complète et automatisée des tournois inter-étudiants",
            "Architecture temps réel Flutter + Firebase"
        ],
        highlights_en: [
            "Used daily in production by several hundred engineering students",
            "Dynamic ELO rating calculation, player profiles and match history",
            "Automated inter-student tournament management",
            "Real-time Flutter + Firebase architecture"
        ],
        tags: ["Dart", "Flutter", "Firebase", "ELO", "Tournois"],
        img_link: "assets/img/projects/babyfoot-profile.png",
        imgFit: "contain",
        gallery: [
            { src: "assets/img/projects/babyfoot-profile.png", caption: "Profil joueur réel, statistiques et courbe d'évolution ELO", caption_en: "Live player profile, stats and ELO progression curve" },
            { src: "assets/img/projects/babyfoot-poules.png", caption: "Classement et gestion des phases de poules", caption_en: "Group stage standings & match management" },
            { src: "assets/img/projects/babyfoot-tournament.png", caption: "Arbre de phase finale automatisé", caption_en: "Automated knockout tournament bracket" },
            { src: "assets/img/projects/babyfoot-home.png", caption: "Tableau de bord principal (ELO 1v1 / 2v2, tournois, matchs)", caption_en: "Main dashboard (1v1 / 2v2 ELO, tournaments, matches)" }
        ],
        github: "",
        repoVisibility: "private",
        demo: ""
    },
    {
        id: "chip8-emulator",
        tier: "featured",
        category: "systems",
        year: "2025",
        context: "Projet DI3 · Programmation bas niveau",
        context_en: "Course project · Low-level systems",
        status: "5 suites de tests validées",
        status_en: "5 test suites validated",
        title: "Émulateur CHIP-8",
        title_en: "CHIP-8 Emulator",
        summary: "Machine virtuelle CHIP-8 écrite en C avec SDL2 : décodage d'opcodes, rendu vidéo, clavier, beep sonore et conformité complète aux ROMs de test.",
        summary_en: "CHIP-8 virtual machine written in C with SDL2: opcode decoding, display rendering, keypad input, sound timer and full compatibility test compliance.",
        description: "Émulateur complet de l'architecture CHIP-8 développé en C pur avec SDL2. Il reproduit fidèlement le cycle fetch-decode-execute, les registres, la pile, les timers de délai et de son ainsi que le framebuffer 64×32. Un menu intégré permet de parcourir et lancer des ROMs directement, et l'ensemble du projet est compilé proprement via Makefile.",
        description_en: "Complete CHIP-8 architecture emulator written in C with SDL2. It faithfully implements the fetch-decode-execute cycle, registers, call stack, delay/sound timers and 64×32 display buffer. It includes an in-app ROM picker menu and automated Makefile builds.",
        highlights: [
            "Décodage complet des instructions CHIP-8 et gestion des timers / beep audio",
            "Validé sur les 5 ROMs de conformité : IBM, Corax, Flags, Quirks et Keypad",
            "Menu interactif de sélection de ROMs et remapping clavier SDL2",
            "Compilation et exécution automatisées via Makefile"
        ],
        highlights_en: [
            "Full CHIP-8 instruction decoding with delay/sound timers and audio beep",
            "Passes all 5 compatibility suites: IBM, Corax, Flags, Quirks and Keypad",
            "Built-in ROM selection menu and SDL2 keypad handling",
            "Automated build and run workflow via Makefile"
        ],
        tags: ["C", "SDL2", "Émulation", "Bas niveau", "Makefile"],
        img_link: "assets/img/projects/chip8-corax.png",
        imgFit: "cover",
        gallery: [
            { src: "assets/img/projects/chip8-corax.png", caption: "Suite de conformité Corax+ v4.2 : 100 % des opcodes validés", caption_en: "Corax+ v4.2 compliance suite: 100% of opcodes passing" },
            { src: "assets/img/projects/chip8-invaders.png", caption: "Exécution de la ROM Space Invaders sur mon moteur C", caption_en: "Running Space Invaders ROM on my C virtual machine" },
            { src: "assets/img/projects/chip8-brix.png", caption: "Exécution du casse-briques BRIX (collisions & sprites)", caption_en: "Running BRIX breakout ROM (sprite collisions)" },
            { src: "assets/img/projects/chip8-ibm.png", caption: "Test de conformité IBM Logo", caption_en: "IBM Logo compatibility test" },
            { src: "assets/img/projects/chip8-pong.png", caption: "Exécution de Pong en temps réel", caption_en: "Running Pong in real time" }
        ],
        github: "https://github.com/Komeap/Chip-8-Emulator",
        repoVisibility: "public",
        demo: ""
    },
    {
        id: "arctic-lights",
        tier: "featured",
        category: "apps",
        year: "2024",
        context: "Projet PeIP S2 · Création de jeu vidéo",
        context_en: "PeIP S2 project · Game development",
        status: "Jeu complet · Graphismes maison",
        status_en: "Complete game · Custom art",
        title: "Arctic Lights",
        title_en: "Arctic Lights",
        summary: "Dungeon crawler 2D vue de dessus en Python / Pygame : salles générées, forge d'équipement, mode hardcore et boss final destructeur de murs.",
        summary_en: "Top-down 2D dungeon crawler in Python / Pygame: procedural room sequences, equipment forge, hardcore mode and a wall-smashing final boss.",
        description: "Jeu d'aventure et d'action 2D vue de dessus développé intégralement en Python avec Pygame. On incarne un pingouin explorant une grotte gelée plongée dans l'obscurité, éclairée uniquement par un halo autour du joueur. Les donjons assemblent aléatoirement des salles conçues sur fichiers texte, peuplées d'ennemis à distance et au corps à corps, avec un système de loot, une forge d'amélioration et deux modes de difficulté (normal et final à perte d'équipement).",
        description_en: "Top-down 2D action dungeon crawler built from scratch in Python and Pygame. Playing as a penguin exploring a dark frozen cave lit only by a dynamic halo, players traverse randomly assembled text-defined rooms, fight melee and ranged enemies, loot gear for the forge, and face a hardcore final mode.",
        highlights: [
            "Architecture complète en Python / Pygame : entités, attaques, particules et éclairage dynamique",
            "Boss final « Lazare » : un œil géant qui poursuit le joueur en détruisant les murs sur son passage",
            "Chargement de salles modulaires depuis fichiers texte + progression entre donjon et forge",
            "100 % des sprites et décors dessinés à la main sous GIMP"
        ],
        highlights_en: [
            "Complete Python / Pygame engine: entities, attacks, particle effects and dynamic lighting",
            "Final boss \"Lazare\": a giant eye chasing the player while smashing through dungeon walls",
            "Modular text-file room loader with dungeon-to-forge progression loop",
            "All sprites and tiles hand-drawn in GIMP"
        ],
        tags: ["Python", "Pygame", "Game Dev", "2D", "GIMP"],
        img_link: "assets/img/projects/arctic-boss.jpg",
        imgFit: "cover",
        gallery: [
            { src: "assets/img/projects/arctic-boss.jpg", caption: "Combat contre le boss Lazare", caption_en: "Final boss fight against Lazare" },
            { src: "assets/img/projects/arctic-lazare.jpg", caption: "Poursuite dans le couloir gelé", caption_en: "Chase sequence in the ice corridor" },
            { src: "assets/img/projects/arctic-dungeon.jpg", caption: "Combats et gestion des PV / armure", caption_en: "Combat, health and armor system" },
            { src: "assets/img/projects/arctic-explore.jpg", caption: "Exploration dans l'obscurité du donjon", caption_en: "Exploring the dark frozen dungeon" }
        ],
        github: "https://github.com/Komeap/Arctic-Lights",
        repoVisibility: "public",
        demo: ""
    },

    // =========================================================================
    // NIVEAU 2 : AUTRES PROJETS SÉLECTIONNÉS
    // =========================================================================
    {
        id: "bateau-foils",
        tier: "selected",
        category: "systems",
        year: "2024–2025",
        context: "Projet PeIP S4 · Binôme · Embarqué & Mécanique",
        context_en: "PeIP S4 project · Team of 2 · Embedded & Mechanics",
        status: "Prototype réel validé en lac",
        status_en: "Real prototype tested on lake",
        title: "Bateau à foils modulable",
        title_en: "Hydrofoil Boat with Active Control",
        summary: "Bateau RC imprimé en résine SLA avec asservissement actif des foils par filtre de Kalman (Arduino + MPU-9250) et télémétrie / réglage Bluetooth.",
        summary_en: "SLA 3D-printed RC hydrofoil boat with real-time Kalman-filtered foil stabilization (Arduino + MPU-9250) and Bluetooth tuning.",
        description: "Conception et fabrication intégrale d'un bateau radiocommandé à foils actifs capable de se stabiliser en vol hors de l'eau. La coque et les foils en arc de cercle ont été modélisés sous Fusion 360, validés par simulations CFD (portance, traînée, vortex, couche limite) puis imprimés en résine SLA. Côté embarqué, une carte Arduino UNO fusionne les mesures d'un capteur MPU-9250 via un filtre de Kalman pour piloter les servomoteurs des foils chaque milliseconde, avec bascule matérielle sans conflit entre radiocommande et mode autonome via Bluetooth HC-05.",
        description_en: "End-to-end design and fabrication of an RC boat with actively stabilized hydrofoils. Hull and curved foils were modeled in Fusion 360, validated through CFD simulations (lift/drag, boundary layer, vortices) and SLA resin 3D-printed. An Arduino UNO fuses MPU-9250 IMU readings via a Kalman filter to adjust foil servos every millisecond, with hardware NPN/Schottky switching between manual RC and Bluetooth-tuned autonomous mode.",
        highlights: [
            "Filtre de Kalman sur IMU MPU-9250 (I2C) pour éliminer dérive gyroscopique et vibrations",
            "Asservissement actif tangage/roulis avec paramètres `trim` et `alpha` réglables en direct via Bluetooth HC-05",
            "Circuit soudé à transistors NPN + diodes Schottky pour commuter les signaux PWM entre radio et Arduino",
            "CAO Fusion 360, simulations CFD (angle optimal 10°), impression résine SLA et essais concluants en lac"
        ],
        highlights_en: [
            "Kalman filter on MPU-9250 IMU (I2C) removing gyro drift and hull vibrations",
            "Real-time pitch/roll foil control with live `trim` and `alpha` tuning over HC-05 Bluetooth",
            "Custom soldered NPN transistor + Schottky diode PWM switcher between RC receiver and Arduino",
            "Fusion 360 CAD, CFD analysis (optimal 10° AoA), SLA resin printing and real lake trials"
        ],
        tags: ["C++ / Arduino", "Kalman", "Bluetooth", "Fusion 360", "CFD", "Impression 3D"],
        img_link: "assets/img/projects/bateau-34.jpg",
        imgFit: "cover",
        gallery: [
            { src: "assets/img/projects/bateau-34.jpg", caption: "Prototype final assemblé (résine SLA + foils)", caption_en: "Final assembled SLA resin prototype" },
            { src: "assets/img/projects/bateau-eau.jpg", caption: "Test de flottaison et d'étanchéité", caption_en: "Buoyancy and waterproofing test" },
            { src: "assets/img/projects/bateau-face.jpg", caption: "Vue de face : foils actifs en arc de cercle", caption_en: "Front view: curved active hydrofoils" },
            { src: "assets/img/projects/bateau-cao.jpg", caption: "Découpage CAO en 3 sections (Fusion 360)", caption_en: "3-section CAD split in Fusion 360" },
            { src: "assets/img/projects/bateau-cfd.jpg", caption: "Étude CFD hydrodynamique des vortex", caption_en: "Hydrodynamic CFD vortex study" },
            { src: "assets/img/projects/bateau-elec.jpg", caption: "Schéma PWM : Arduino, récepteur RC et transistors NPN", caption_en: "PWM switching circuit: Arduino, RC & NPN" }
        ],
        github: "https://github.com/Komeap/Bateau-Foils",
        repoVisibility: "public",
        demo: ""
    },
    {
        id: "tournees-touristiques",
        tier: "selected",
        category: "ai",
        year: "2026",
        context: "Option IA · Recherche Opérationnelle (C++)",
        context_en: "AI Track · Operations Research (C++)",
        status: "94,5 % d'optimalité moyenne · 14,1 s",
        status_en: "94.5% avg optimality · 14.1s total",
        title: "Optimisation de tournées touristiques",
        title_en: "Tourist Trip Optimization (OPHS-TW)",
        summary: "Solveur C++ métaheuristique (Backward DP + GRASP + VND) pour le problème OPHS-TW : 94,5 % de l'optimal sur 27 instances en 14 s contre >850 s en baseline.",
        summary_en: "C++ metaheuristic solver (Backward DP + GRASP + VND) for OPHS-TW: 94.5% average optimality across 27 instances in 14s vs >850s baseline.",
        description: "Conception d'un solveur haute performance en C++ pour l'Orienteering Problem with Hotel Selection and Time Windows (OPHS-TW) : maximiser le score de points d'intérêt visités sur plusieurs jours en respectant les fenêtres horaires, les durées journalières et le chaînage d'hôtels. Le solveur remplace une recherche exhaustive (timeout > 850 s) par une programmation dynamique arrière en O(J·H²), un calcul exact en O(k) de l'heure de départ optimale, une construction GRASP multi-start et une recherche locale VND à 4 voisinages.",
        description_en: "High-performance C++ solver for the Orienteering Problem with Hotel Selection and Time Windows (OPHS-TW). Replaces an exponential baseline (>850s timeout) with O(J·H²) Backward Dynamic Programming, exact O(k) optimal departure-time computation, multi-start GRASP construction and 4-neighborhood VND local search.",
        highlights: [
            "Passage de 47,2 % d'optimalité (>850 s) à 94,5 % d'optimalité moyenne en 14,09 s totales",
            "9 solutions optimales prouvées sur 27 instances, avec 0 erreur sur le vérificateur officiel",
            "Calcul exact de la date de départ optimale supprimant les temps d'attente inutiles devant les POI",
            "4 voisinages VND optimisés sans copie de vecteurs : Insert, 2-opt, Replace et ChangeHotel"
        ],
        highlights_en: [
            "Improved average optimality from 47.2% (>850s) to 94.5% in 14.09s total runtime",
            "9 proven optimal solutions out of 27 instances with zero verifier errors",
            "Exact O(k) optimal departure time shifts eliminating idle wait before opening windows",
            "4 zero-copy VND neighborhoods: Insert, 2-opt, Replace and ChangeHotel"
        ],
        tags: ["C++", "GRASP", "VND", "Prog. Dynamique", "Optimisation"],
        img_link: "assets/img/projects/schema-tournees.svg",
        imgFit: "contain",
        gallery: [
            { src: "assets/img/projects/schema-tournees.svg", caption: "Pipeline solveur & benchmark sur 27 instances", caption_en: "Solver pipeline & 27-instance benchmark" }
        ],
        codeSnippet: {
            filename: "TourUtils.cpp — Départ optimal & Backward DP",
            lang: "C++",
            code: `// Calcul exact du décalage de départ optimal t_dep* en O(k) :
// gomme le maximum d'attente cumulée sans violer aucune fermeture [e_i, l_i]
float t_dep = std::min(attenteTotale, margeMinFermeture);

// Pipeline sur chaque instance (Inst1 .. Inst27) :
// 1. Backward DP O(J * H^2) -> canReach[jour][hotel] & potentiel[j][h1][h2]
// 2. GRASP multi-start (60 iter) -> RCL hôtels + RCL POI
// 3. VND -> Insert -> 2-opt -> Replace -> ChangeHotel
// Résultat Jalon 3 : 27/27 valides | 9/27 optimaux | 94.5% opt | 14.09s total`
        },
        github: "",
        repoVisibility: "local",
        demo: ""
    },
    {
        id: "ble-esp32",
        tier: "selected",
        category: "systems",
        year: "2026",
        context: "Projet perso · Sécurité & IoT",
        context_en: "Personal project · Security & IoT",
        status: "Protocole décodé & firmware actif",
        status_en: "Protocol decoded & live firmware",
        title: "Reverse-Engineering BLE & ESP32",
        title_en: "BLE & ESP32 Reverse Engineering",
        summary: "Rétro-ingénierie du protocole Bluetooth Low Energy de l'app Android ZenG et développement d'un contrôleur ESP32 C++ pilotant deux rubans LED.",
        summary_en: "Reverse engineering of the proprietary ZenG Android BLE protocol and custom ESP32 C++ firmware controlling dual LED strips.",
        description: "Projet de rétro-ingénierie complet parti d'un besoin concret : piloter des rubans LED propriétaires depuis un microcontrôleur sans passer par l'application mobile officielle ZenG. En combinant analyse du bytecode Java (APK), dumps Android HCI et observation GATT sous nRF Connect, j'ai reconstruit à l'octet près la fonction de génération de paquets (en-tête 8 octets + compteur de séquence + payload). Le firmware ESP32 pilote ensuite deux rubans simultanément ou séparément, avec une commande de libération dynamique pour laisser le téléphone reprendre la main.",
        description_en: "End-to-end reverse engineering of proprietary LED strips normally locked to the ZenG Android app. By combining Java bytecode analysis, Android HCI dumps and nRF Connect GATT inspection, I reconstructed the exact 8-byte packet framing and sequence counter, then wrote an ESP32 C++ BLE client driving two strips with dynamic release back to the phone.",
        highlights: [
            "Décompilation de l'APK Android ZenG et reconstitution exacte de l'en-tête binaire `set8Bytes`",
            "Identification du service GATT (`0xFFFF`) et des caractéristiques Write (`0xFF01`) / Notify (`0xFF02`)",
            "Firmware ESP32 Arduino BLEClient (MTU 255) gérant deux rubans LED et leur état RGB",
            "Commande série de déconnexion/libération permettant au smartphone de se reconnecter sans conflit"
        ],
        highlights_en: [
            "Decompiled ZenG Android APK and reconstructed the exact 8-byte `set8Bytes` header",
            "Mapped GATT service (`0xFFFF`) and Write (`0xFF01`) / Notify (`0xFF02`) characteristics",
            "ESP32 Arduino BLEClient firmware (MTU 255) controlling two LED strips independently or together",
            "Dynamic disconnect/release command allowing seamless phone reconnection"
        ],
        tags: ["C++", "ESP32", "BLE / GATT", "Reverse Engineering", "Android"],
        img_link: "assets/img/projects/schema-ble.svg",
        imgFit: "contain",
        gallery: [
            { src: "assets/img/projects/schema-ble.svg", caption: "Décodage de la trame BLE 8 octets & architecture ESP32", caption_en: "8-byte BLE frame layout & ESP32 architecture" }
        ],
        codeSnippet: {
            filename: "Encoder.cpp — Reconstruction de la trame ZenG",
            lang: "C++",
            code: `std::vector<uint8_t> encodeBlePacket(uint8_t sequenceCount, uint8_t cmdId,
                                     const std::vector<uint8_t>& payload) {
    uint16_t len = payload.size();
    std::vector<uint8_t> packet(8 + len);

    packet[0] = 0x00;               // createCtrl (paquet simple)
    packet[1] = sequenceCount;      // Compteur incrémental
    packet[2] = 0x80;               // Short.MIN_VALUE (0x8000)
    packet[3] = 0x00;
    packet[4] = (len >> 8) & 0xFF;  // Taille (MSB)
    packet[5] = len & 0xFF;         // Taille (LSB)
    packet[6] = (len + 1) & 0xFF;   // Taille + 1
    packet[7] = cmdId;              // ID commande (ex: 0x0B)

    for (int i = 0; i < len; i++) packet[8 + i] = payload[i];
    return packet;
}`
        },
        github: "https://github.com/Komeap/BLE-ESP32-Reverse-Engineering",
        repoVisibility: "public",
        demo: ""
    },
    {
        id: "polic-connect-four",
        tier: "selected",
        category: "ai",
        year: "2025",
        context: "Projet de cours · IA & Python",
        context_en: "Course project · AI & Python",
        status: "MinMax prof. 8 · Multiprocessing",
        status_en: "Depth-8 MinMax · Multiprocessing",
        title: "POLIC — Puissance 4 Modulable",
        title_en: "POLIC — Modular Connect Four",
        summary: "Puissance 4 entièrement configurable en Python/tkinter avec IA MinMax parallélisée en multiprocessing, 3 niveaux de difficulté et bonus tactiques.",
        summary_en: "Fully configurable Connect Four in Python/tkinter with multiprocessing-accelerated MinMax AI, 3 difficulty levels and tactical bonuses.",
        description: "Jeu de Puissance 4 développé en Python avec tkinter dans le cadre de mes cours. Dimensions de grille, couleurs, premier joueur et nombre de pions à aligner sont entièrement paramétrables. L'IA s'appuie sur un algorithme MinMax explorant jusqu'à 8 coups d'avance, accéléré par multiprocessing pour conserver des temps de réponse fluides. Le joueur et l'IA disposent chacun d'une bombe, d'un undo et d'une aide recommandant le meilleur coup.",
        description_en: "Configurable Connect Four game built in Python and tkinter. Board dimensions, colors, starting player and winning alignment length can all be customized. Its MinMax AI searches up to 8 plies deep using multiprocessing for responsive gameplay, alongside tactical bombs, undo and move hints.",
        highlights: [
            "Algorithme MinMax jusqu'à profondeur 8 parallélisé via `multiprocessing`",
            "3 niveaux de difficulté : aléatoire/mixte, intermédiaire et meilleur coup systématique",
            "Paramétrage complet : taille de grille, nombre de pions gagnants, couleurs et ordre de jeu",
            "Mécaniques bonus symétriques (bombe, annulation, recommandation de coup)"
        ],
        highlights_en: [
            "Depth-8 MinMax search accelerated with Python `multiprocessing`",
            "3 AI difficulty levels: mixed/random, intermediate and optimal play",
            "Customizable board dimensions, win length, themes and starting player",
            "Symmetric power-ups for player and AI: bomb, undo and move advisor"
        ],
        tags: ["Python", "tkinter", "MinMax", "Multiprocessing", "IA"],
        img_link: "assets/img/projects/polic-live.jpg",
        imgFit: "cover",
        gallery: [
            { src: "assets/img/projects/polic-live.jpg", caption: "Partie en cours : bonus Bombe / Undo / Aide et recommandation IA (flèche verte)", caption_en: "Live match: Bomb / Undo / Help bonuses and AI move recommendation (green arrow)" },
            { src: "assets/img/projects/polic-settings.jpg", caption: "Menu de paramétrage modulable (dimensions de grille & condition de victoire)", caption_en: "Modular game configuration (board dimensions & win length)" },
            { src: "assets/img/projects/polic-game1.jpg", caption: "Détection de l'alignement gagnant face à l'IA", caption_en: "Winning alignment detection against the AI" },
            { src: "assets/img/projects/polic-game2.jpg", caption: "Variante de grille étendue", caption_en: "Extended board configuration" }
        ],
        github: "https://github.com/Komeap/Poly-4",
        repoVisibility: "public",
        demo: ""
    },
    {
        id: "botarfit-ros2",
        tier: "selected",
        category: "systems",
        year: "2025–2026",
        context: "Coupe de France de Robotique 2026 · Winter is Coming",
        context_en: "French Robotics Cup 2026 · Winter is Coming",
        status: "Édition 2026 · 11 packages ROS 2",
        status_en: "2026 Edition · 11 ROS 2 packages",
        title: "BotArfit — Robotique ROS 2",
        title_en: "BotArfit — ROS 2 Robotics",
        summary: "Architecture logicielle ROS 2 modulaire (11 packages) et simulation Gazebo pour la Coupe de France de Robotique 2026 (« Winter is Coming »).",
        summary_en: "Modular 11-package ROS 2 software stack and Gazebo simulation built for the 2026 French Robotics Cup (\"Winter is Coming\").",
        description: "Développement en équipe multidisciplinaire de la pile logicielle ROS 2 du robot BotArfit pour l'édition 2026 de la Coupe de France de Robotique (« Winter is Coming », La Roche-sur-Yon), où les robots autonomes récoltent et manipulent des caisses de noisettes repérées par tags ArUco. Le workspace sépare proprement description mécanique, simulation Gazebo (`simulation_pkg`), gestion de partie par machine à états (`partie_pkg`), stratégie, contrôle de châssis/mouvement (`chassis_pkg`, `mouvement_pkg`) et utilitaires embarqués (vision ArUco, mapping manette, afficheur).",
        description_en: "Multidisciplinary team development of the ROS 2 software stack for the BotArfit competition robot at the 2026 French Robotics Cup (\"Winter is Coming\", La Roche-sur-Yon), where autonomous robots gather and sort hazelnut crates tracked via ArUco markers. The workspace cleanly separates URDF models, Gazebo simulation (`simulation_pkg`), finite-state match orchestration (`partie_pkg`), strategy, chassis/motion control and utilities (ArUco detection, joystick mapper).",
        highlights: [
            "Participation à la Coupe de France de Robotique 2026 (« Winter is Coming ») avec le club robotique de Polytech Tours",
            "Workspace ROS 2 structuré en 11 packages Python/C++ avec interfaces de services dédiées",
            "Simulation complète sous Gazebo : spawn dynamique du robot et des éléments de terrain, driver châssis simulé et IHM de lancement de run",
            "Machine à états de match (`EN_ATTENTE` → `CONFIGURATION_CHOISIE` → `ATTENTE_LANCEMENT_RUN` → `PARTIE_LANCEE`) et détection de tags ArUco"
        ],
        highlights_en: [
            "Competed in the 2026 French Robotics Cup (\"Winter is Coming\") with the Polytech Tours Robotics Club",
            "Structured 11-package Python/C++ ROS 2 workspace with custom service interfaces",
            "End-to-end Gazebo simulation with dynamic robot/field spawning and run-launcher GUI",
            "Match state machine (`EN_ATTENTE` → `CONFIGURATION_CHOISIE` → `ATTENTE_LANCEMENT_RUN` → `PARTIE_LANCEE`) and ArUco marker detection"
        ],
        tags: ["ROS 2", "Python", "C++", "Gazebo", "Robotique", "ArUco"],
        img_link: "assets/img/projects/botarfit-table2026.jpg",
        imgFit: "contain",
        gallery: [
            { src: "assets/img/projects/botarfit-table2026.jpg", caption: "Plateau officiel Coupe de France de Robotique 2026 — « Winter is Coming » (caisses & tags ArUco)", caption_en: "Official 2026 French Robotics Cup game table — \"Winter is Coming\" (crates & ArUco tags)" },
            { src: "assets/img/projects/schema-botarfit.svg", caption: "Architecture des 11 packages ROS 2 & simulation Gazebo", caption_en: "11-package ROS 2 & Gazebo simulation architecture" },
            { src: "assets/img/projects/botarfit-cdfr2026.jpg", caption: "Édition 2026 — Coupe de France de Robotique / Eurobot (La Roche-sur-Yon)", caption_en: "2026 Edition — French Robotics Cup / Eurobot (La Roche-sur-Yon)" }
        ],
        codeSnippet: {
            filename: "partie_pkg & simulation_pkg — Orchestration ROS 2",
            lang: "Bash",
            code: `# Lancer l'enregistreur d'état de partie et configurer stratégie / couleur
ros2 run partie_pkg data_logger_partie
ros2 service call /set_info_partie interfaces_pkg/srv/SetInfoPartie \\
  "{strategie: 1, couleur: 2}"

# Flux simulation : ihm_SIMU -> spawn_manager (Gazebo) -> run_launcher
ros2 topic echo /etat_partie   # -> PARTIE_LANCEE`
        },
        github: "",
        repoVisibility: "private",
        demo: ""
    },
    {
        id: "app-kfet",
        tier: "selected",
        category: "apps",
        year: "2026",
        context: "Projet associatif · K'fet Polytech Tours",
        context_en: "Student association · Polytech Tours Cafeteria",
        status: "Flutter · Riverpod · PocketBase",
        status_en: "Flutter · Riverpod · PocketBase",
        title: "Application K'fet Portalis",
        title_en: "K'fet Portalis Mobile App",
        summary: "Application Flutter en Clean Architecture pour la cafétéria étudiante : catalogue produits & menus, panier, commandes temps réel, solde et annonces.",
        summary_en: "Clean-Architecture Flutter app for the student cafeteria: product catalog & bundles, cart, live orders, student balance and announcements.",
        description: "Application mobile développée en équipe pour la K'fet de Polytech Tours (où je suis également trésorier et responsable achats). Pensée autour d'une Clean Architecture (couches UI, Application Riverpod, Domain et Data PocketBase), elle couvre la consultation du catalogue et des menus, la gestion du panier et des commandes en cours, le suivi du solde/transactions étudiantes, les favoris et un carrousel d'annonces avec cache disque.",
        description_en: "Team-built mobile application for the Polytech Tours student cafeteria (where I also serve as treasurer). Built on Clean Architecture (Flutter UI, Riverpod state, Domain entities and PocketBase repositories), it covers product & bundle browsing, cart and live order tracking, student balance/transactions, favorites and cached announcements.",
        highlights: [
            "Clean Architecture Flutter avec séparation `ui/`, `application/`, `domain/` et `data/`",
            "Backend PocketBase avec 9 repositories métier et règles de sécurité durcies",
            "Gestion d'état réactive Riverpod, navigation GoRouter, stockage sécurisé et cache d'images disque",
            "Fonctionnalités complètes : catalogue, bundles, favoris, panier, suivi de commande et solde"
        ],
        highlights_en: [
            "Clean Architecture Flutter codebase (`ui/`, `application/`, `domain/`, `data/`)",
            "PocketBase backend with 9 domain repositories and hardened server security rules",
            "Reactive Riverpod state, GoRouter navigation, secure token storage and disk image caching",
            "Full cafeteria workflow: catalog, bundles, favorites, cart, live orders and balance"
        ],
        tags: ["Dart", "Flutter", "Riverpod", "PocketBase", "Clean Architecture"],
        img_link: "assets/img/projects/schema-kfet.svg",
        imgFit: "contain",
        gallery: [
            { src: "assets/img/projects/schema-kfet.svg", caption: "Architecture Clean / MVVM & parcours utilisateur", caption_en: "Clean / MVVM architecture & user flow" }
        ],
        github: "",
        repoVisibility: "private",
        demo: ""
    },
    {
        id: "tablature-app",
        tier: "selected",
        category: "apps",
        year: "2026",
        context: "Projet personnel · Musique & API",
        context_en: "Personal project · Music & API",
        status: "API FastAPI + Client Flutter",
        status_en: "FastAPI backend + Flutter client",
        title: "Projet perso Tablature",
        title_en: "Guitar Tablature Server & App",
        summary: "Serveur Python/FastAPI auto-hébergé et interface Flutter pour rédiger, synchroniser ses tablatures guitare et expérimenter la transcription audio.",
        summary_en: "Self-hosted Python/FastAPI backend and Flutter client to write, sync guitar tablatures and experiment with audio-to-tab transcription.",
        description: "Projet personnel né de ma pratique de la guitare : pouvoir écrire proprement ses tablatures, les héberger sur un serveur local sur mon PC et les retrouver facilement sur téléphone. Le backend Python/FastAPI est automatisé via Makefile et environnement virtuel, et expose sa documentation interactive Swagger sur `/docs`. Un module `tabEngine.py` explore également la transcription d'enregistrements audio de guitare en tablature (volet expérimental).",
        description_en: "Personal project born from playing guitar: write tablatures cleanly, self-host them on a home PC server and access them from mobile. Built with Python/FastAPI, automated via Makefile and venv with interactive `/docs`, plus an experimental `tabEngine.py` module exploring guitar audio transcription.",
        highlights: [
            "API REST Python / FastAPI documentée automatiquement via Swagger (`/docs`)",
            "Workflow serveur reproductible avec `Makefile` (`make install`, `make run`, `make clean`) et `venv`",
            "Client Flutter permettant l'édition manuelle et la consultation mobile des tablatures",
            "Expérimentation de traitement audio vers tablature (`tabEngine.py`)"
        ],
        highlights_en: [
            "Python / FastAPI REST API with interactive Swagger documentation (`/docs`)",
            "Reproducible server workflow via `Makefile` (`install`, `run`, `clean`) and virtual environment",
            "Flutter client for manual tab writing and mobile consultation",
            "Experimental guitar audio-to-tablature transcription module (`tabEngine.py`)"
        ],
        tags: ["Python", "FastAPI", "fpdf2", "Flutter", "Makefile"],
        img_link: "assets/img/projects/tab-pdf-output.png",
        imgFit: "contain",
        gallery: [
            { src: "assets/img/projects/tab-pdf-output.png", caption: "Tablature PDF générée en direct par tabEngine.py (portée 6 cordes, rythmes, accords & bends)", caption_en: "Live guitar tablature PDF rendered by tabEngine.py (6-string staff, rhythms, chords & bends)" },
            { src: "assets/img/projects/tab-swagger-docs.png", caption: "Documentation interactive FastAPI (/docs) — endpoint POST /generate-pdf", caption_en: "Interactive FastAPI Swagger UI (/docs) — POST /generate-pdf endpoint" },
            { src: "assets/img/projects/schema-tablature.svg", caption: "Architecture client Flutter ↔ FastAPI & Makefile", caption_en: "Flutter ↔ FastAPI & Makefile architecture" }
        ],
        github: "https://github.com/Komeap/Project_App_Tablature",
        repoVisibility: "public",
        demo: ""
    },
    {
        id: "lol-ai-agent",
        tier: "selected",
        category: "ai",
        year: "2026",
        context: "Projet perso IA · En cours de développement",
        context_en: "Personal AI project · Work in progress",
        status: "Prototype actif · YOLOv8 + LangGraph",
        status_en: "Active prototype · YOLOv8 + LangGraph",
        title: "LoL AI Coach Agent",
        title_en: "LoL AI Coach Agent",
        summary: "Prototype d'agent coach IA local combinant détection de champions sur minimap (YOLOv8 + OpenCV) et raisonnement outillé (LangGraph + Ollama Llama 3.1).",
        summary_en: "Local AI coaching agent prototype combining minimap champion detection (YOLOv8 + OpenCV) with tool-using reasoning (LangGraph + Ollama Llama 3.1).",
        description: "Projet personnel encore à ses débuts visant à construire un coach League of Legends entièrement local. Un premier pipeline de vision par ordinateur recadre la minimap d'un replay vidéo avec OpenCV et applique un modèle YOLOv8 fine-tuné pour localiser les champions. En parallèle, un agent ReAct bâti avec LangGraph et Ollama (`llama3.1`) appelle des outils d'analyse (stats, lane phase, contrôle d'objectifs) pour formuler des recommandations structurées.",
        description_en: "Early-stage personal project building a fully local League of Legends AI coach. A computer-vision pipeline crops the minimap from replay video with OpenCV and runs a fine-tuned YOLOv8 model to detect champions, while a LangGraph + Ollama (`llama3.1`) ReAct agent calls gameplay analysis tools to output structured coaching advice.",
        highlights: [
            "Fine-tuning d'un modèle YOLOv8 dédié à la détection de champions sur la minimap (OpenCV + Ultralytics)",
            "Agent ReAct 100 % local avec LangGraph et Ollama (`llama3.1`, température 0)",
            "Appels d'outils Python structurés (`get_player_stats`, `analyze_lane_phase`, `evaluate_objective_control`)",
            "Prototype évolutif : prochaine étape = couplage temps réel entre vision minimap et décisions de l'agent"
        ],
        highlights_en: [
            "Fine-tuned YOLOv8 model detecting champions on minimap crops (OpenCV + Ultralytics)",
            "Fully local ReAct agent using LangGraph and Ollama (`llama3.1`, temperature 0)",
            "Structured Python tool-calling (`get_player_stats`, `analyze_lane_phase`, `evaluate_objective_control`)",
            "Work in progress: next milestone connects live minimap state directly to the reasoning agent"
        ],
        tags: ["Python", "YOLOv8", "OpenCV", "LangGraph", "Ollama", "LLM"],
        img_link: "assets/img/projects/lol-yolo-crop.jpg",
        imgFit: "cover",
        gallery: [
            { src: "assets/img/projects/lol-yolo-crop.jpg", caption: "Détections YOLOv8 sur la minimap (validation)", caption_en: "YOLOv8 minimap champion detections (validation)" },
            { src: "assets/img/projects/lol-yolo-grid.jpg", caption: "Batch complet de prédictions minimap", caption_en: "Full minimap prediction batch" },
            { src: "assets/img/projects/lol-training-metrics.png", caption: "Courbes d'entraînement (loss, precision, recall, mAP)", caption_en: "Training curves (loss, precision, recall, mAP)" }
        ],
        codeSnippet: {
            filename: "agent.py — Agent coach local LangGraph + Ollama",
            lang: "Python",
            code: `llm = ChatOllama(model="llama3.1", temperature=0)
tools = [get_player_stats, analyze_lane_phase, evaluate_objective_control]
agent_executor = create_react_agent(llm, tools)

response = agent_executor.invoke({
    "messages": [("system", system_prompt), ("user", question)]
})`
        },
        github: "https://github.com/Komeap/LoL-Ai-agent",
        repoVisibility: "public",
        demo: ""
    },

    // =========================================================================
    // NIVEAU 3 : PROJETS ACADÉMIQUES & ARCHIVES (accessibles en liste compacte)
    // =========================================================================
    {
        id: "graph-library",
        tier: "archive",
        category: "ai",
        year: "2025",
        context: "Projet tutoré C++ · Architecture",
        context_en: "Supervised C++ project · Architecture",
        status: "Bibliothèque générique C++",
        status_en: "Generic C++ library",
        title: "Bibliothèque de gestion de graphes",
        title_en: "C++ Graph Management Library",
        summary: "Bibliothèque C++ générique à base de templates (graphes orientés/non orientés, I/O TXT, exceptions, benchmarks) réutilisée sur un second sujet imposé.",
        summary_en: "Template-based C++ graph library (directed/undirected graphs, TXT I/O, custom exceptions, benchmarks) reused on a second assigned problem.",
        description: "Projet de cours centré sur la conception d'une bibliothèque complète de gestion de graphes en C++. L'objectif était de concevoir une base générique propre, découplée et documentée (`PGraphOrient`, `PGraphNonOrient`, `PSommet`, `CArc`, `PReadTXT`, `PSaveToTXT`, `CException`), puis de la réutiliser directement pour résoudre un second sujet imposé avec mesures de performances.",
        description_en: "Coursework project focused on designing a clean, reusable template-based C++ graph library (`PGraphOrient`, `PGraphNonOrient`, `PSommet`, `CArc`, `PReadTXT`, `PSaveToTXT`, `CException`) and applying it directly to a second assigned graph problem with benchmarking.",
        highlights: [
            "Architecture orientée objet et templates C++ (`.h` / `.tpp`) réutilisable sans modification",
            "Séparation stricte entre modèle de graphe, lecture/écriture fichier, affichage console et exceptions",
            "Module de benchmark intégré pour mesurer le coût des opérations"
        ],
        highlights_en: [
            "Reusable object-oriented C++ template architecture (`.h` / `.tpp`)",
            "Clean separation of graph model, file serialization, console rendering and exceptions",
            "Built-in benchmarking module to evaluate operation performance"
        ],
        tags: ["C++", "Templates", "Graphes", "Architecture", "POO"],
        img_link: "assets/img/projects/schema-graphes.svg",
        imgFit: "contain",
        gallery: [
            { src: "assets/img/projects/schema-graphes.svg", caption: "Architecture modulaire de la bibliothèque C++", caption_en: "Modular C++ library architecture" }
        ],
        github: "",
        repoVisibility: "local",
        demo: ""
    },
    {
        id: "tp-qlog",
        tier: "archive",
        category: "apps",
        year: "2026",
        context: "TP Qualité Logicielle 4A · Tests & CI/CD",
        context_en: "Software Quality Lab · Testing & CI/CD",
        status: "pytest · Cypress E2E · GitHub Actions",
        status_en: "pytest · Cypress E2E · GitHub Actions",
        title: "Qualité Logicielle & CI/CD — Corpo Padel",
        title_en: "Software Quality & CI/CD — Corpo Padel",
        summary: "Mise en place de tests backend pytest/httpx, de 4 suites E2E Cypress et d'une pipeline CI/CD GitHub Actions sur une application FastAPI + Vue 3.",
        summary_en: "Built pytest/httpx backend tests, 4 Cypress E2E test suites and a GitHub Actions CI/CD pipeline for a FastAPI + Vue 3 tournament app.",
        description: "Travail de qualité logicielle en groupe sur l'application Corpo Padel (gestion de tournois inter-entreprises, backend FastAPI/SQLite/JWT et frontend Vue 3/Pinia/Tailwind). L'objectif était d'éprouver l'application, identifier les défauts cachés, rédiger des tests automatisés backend et End-to-End couvrant tous les rôles (`visiteur`, `user`, `admin`, `auth`) et orchestrer le tout dans GitHub Actions avec rapports de couverture.",
        description_en: "Team software-quality audit on the Corpo Padel web application (FastAPI/SQLite/JWT backend and Vue 3/Pinia/Tailwind frontend). Focused on uncovering hidden defects, implementing backend pytest suites and 4 role-based Cypress E2E suites (`visiteur`, `user`, `admin`, `auth`), and automating checks in GitHub Actions.",
        highlights: [
            "4 suites End-to-End Cypress couvrant authentification et parcours visiteur / utilisateur / admin",
            "Tests d'API backend avec `pytest` + `httpx` et génération de couverture HTML (`htmlcov`)",
            "Pipeline CI/CD GitHub Actions exécutant lint, build et suites de tests automatiquement"
        ],
        highlights_en: [
            "4 Cypress E2E suites covering auth and visitor / user / admin flows",
            "Backend API testing with `pytest` + `httpx` and HTML coverage reports",
            "GitHub Actions CI/CD workflow running lint, build and automated tests"
        ],
        tags: ["Cypress", "pytest", "GitHub Actions", "FastAPI", "Vue 3", "CI/CD"],
        img_link: "assets/img/projects/schema-qlog.svg",
        imgFit: "contain",
        gallery: [
            { src: "assets/img/projects/schema-qlog.svg", caption: "Pyramide de tests et pipeline CI/CD", caption_en: "Testing pyramid & CI/CD pipeline" }
        ],
        github: "",
        repoVisibility: "private",
        demo: ""
    },
    {
        id: "timeclock-java",
        tier: "archive",
        category: "systems",
        year: "2025",
        context: "Projet tutoré Java · Réseau & IHM",
        context_en: "Supervised Java project · Networking & GUI",
        status: "Client-Serveur JavaFX + Sockets",
        status_en: "JavaFX + Sockets Client-Server",
        title: "Système de pointeuse en Java",
        title_en: "Java Time Clock System",
        summary: "Système de pointage d'entreprise client-serveur en Java / JavaFX avec sockets TCP, sérialisation, buffer d'historique et horloge multithreadée.",
        summary_en: "Client-server employee time clock in Java / JavaFX using TCP sockets, serialization, history buffering and multithreaded clock updates.",
        description: "Projet de groupe d'initiation approfondie à Java autour d'un simulateur de pointeuse d'entreprise. Ma contribution a porté sur l'architecture Serveur/Message par sockets TCP, la sécurisation des flux sérialisés, le build Gradle, l'IHM JavaFX de la pointeuse (horloge dynamique + thread d'envoi) et l'intégration des employés/départements.",
        description_en: "Group Java project building a company time-clock simulator. My contributions covered the TCP socket Server/Message architecture, serialized stream handling, Gradle build setup, the JavaFX time-clock interface with live clock and sender thread, and employee/department wiring.",
        highlights: [
            "Architecture client-serveur par sockets TCP avec sérialisation et buffer d'historique",
            "IHM JavaFX de la pointeuse avec horloge dynamique et thread dédié aux envois réseau",
            "Gestion du build et des dépendances avec Gradle"
        ],
        highlights_en: [
            "TCP socket client-server architecture with serialization and history buffer",
            "JavaFX interface with live dynamic clock and dedicated network sender thread",
            "Automated Gradle build configuration"
        ],
        tags: ["Java", "JavaFX", "Sockets TCP", "Multithreading", "Gradle"],
        img_link: "assets/img/projects/schema-pointeuse.svg",
        imgFit: "contain",
        gallery: [
            { src: "assets/img/projects/schema-pointeuse.svg", caption: "Architecture réseau client-serveur Java", caption_en: "Java client-server network architecture" }
        ],
        github: "https://github.com/Komeap/Pointeuse_simulator",
        repoVisibility: "public",
        demo: ""
    },
    {
        id: "capgemini-sport",
        tier: "archive",
        category: "apps",
        year: "2026",
        context: "Projet Web Polytech × CapGemini",
        context_en: "Web project · Polytech × CapGemini",
        status: "Spring Boot 4 + Angular",
        status_en: "Spring Boot 4 + Angular",
        title: "Réservation de terrains — CapGemini",
        title_en: "Sports Field Booking — CapGemini",
        summary: "Application full-stack de gestion et réservation de terrains sportifs : API REST Spring Boot 4 / Java 25 (JPA, MapStruct, MariaDB) et front Angular.",
        summary_en: "Full-stack sports field booking platform with a Spring Boot 4 / Java 25 REST API (JPA, MapStruct, MariaDB) and an Angular / TypeScript frontend.",
        description: "Projet web réalisé en partenariat avec CapGemini combinant une API REST Spring Boot 4 (Java 25, Spring Data JPA/Hibernate, MapStruct Entity↔DTO, base MariaDB) et un frontend Angular/TypeScript avec authentification (`AuthGuard`), carte interactive des terrains et gestion CRUD des réservations.",
        description_en: "Web engineering project with CapGemini combining a Spring Boot 4 REST backend (Java 25, Spring Data JPA/Hibernate, MapStruct DTO mapping, MariaDB) and an Angular/TypeScript frontend featuring route guards, an interactive map and full reservation CRUD.",
        highlights: [
            "Backend REST Spring Boot 4 / Java 25 avec Hibernate et mappers MapStruct",
            "Frontend Angular / TypeScript avec carte des terrains, formulaires et protection de routes",
            "Persistance relationnelle sous MariaDB (`User`, `Terrain`, `Coordonnees`, `Reservation`)"
        ],
        highlights_en: [
            "Spring Boot 4 / Java 25 REST backend with Hibernate and MapStruct DTO mappers",
            "Angular / TypeScript frontend with interactive field map, forms and auth guards",
            "MariaDB relational schema (`User`, `Terrain`, `Coordonnees`, `Reservation`)"
        ],
        tags: ["Java", "Spring Boot", "Angular", "TypeScript", "MariaDB"],
        img_link: "assets/img/projects/schema-capgemini.svg",
        imgFit: "contain",
        gallery: [
            { src: "assets/img/projects/schema-capgemini.svg", caption: "Architecture Full-Stack Spring Boot ↔ Angular", caption_en: "Spring Boot ↔ Angular full-stack architecture" }
        ],
        github: "https://github.com/Komeap/CapGemini-Polytech_Projet",
        repoVisibility: "public",
        demo: ""
    },
    {
        id: "aero-carnet",
        tier: "archive",
        category: "apps",
        year: "2024",
        context: "Projet Web PeIP · PHP / MySQL",
        context_en: "PeIP Web project · PHP / MySQL",
        status: "PHP · MySQL · Calculateur physique",
        status_en: "PHP · MySQL · Physics calculator",
        title: "Carnet de vol & calculateur aéro",
        title_en: "Flight Logbook & Takeoff Calculator",
        summary: "Première application web PHP/MySQL : gestion d'avions, de pistes, de carnets de vol et calculateur physique de vitesse de décollage.",
        summary_en: "Early PHP/MySQL web app managing aircraft, runways, flight logs and a physics-based takeoff speed calculator.",
        description: "Projet web réalisé en cycle préparatoire sous XAMPP (PHP, MySQL, HTML/CSS) autour de l'aéronautique : authentification par sessions, base relationnelle conçue via MCD, gestion d'avions, de pistes, d'amis et de carnets de vol, complétée par un calculateur physique estimant la vitesse de décollage selon masse, surface alaire, portance et densité de l'air.",
        description_en: "Preparatory-cycle PHP/MySQL web project built on XAMPP around aviation: session authentication, relational database design, aircraft/runway/logbook CRUD, plus a physics calculator estimating takeoff speed from weight, wing area, lift coefficient and air density.",
        highlights: [
            "Modélisation relationnelle complète (MCD) et requêtes CRUD PHP / MySQL",
            "Authentification, gestion des sessions et modules Avions, Pistes, Amis et Carnet de vol",
            "Calculateur physique de vitesse de décollage validé sur les données d'un Cessna 172"
        ],
        highlights_en: [
            "Full relational database design and PHP / MySQL CRUD implementation",
            "Session auth and dedicated modules for aircraft, runways, friends and flight logs",
            "Takeoff speed physics calculator validated against Cessna 172 specifications"
        ],
        tags: ["PHP", "MySQL", "HTML", "CSS", "SQL"],
        img_link: "assets/img/projects/schema-aero.svg",
        imgFit: "contain",
        gallery: [
            { src: "assets/img/projects/schema-aero.svg", caption: "Architecture PHP/MySQL & modèle physique", caption_en: "PHP/MySQL architecture & physics model" }
        ],
        github: "",
        repoVisibility: "local",
        demo: ""
    }
];

export const experiences = [
    {
        id: "harmonie-mutuelle-sihm",
        experience_name: "Stagiaire — Réseau & Cybersécurité",
        experience_name_en: "Network & Cybersecurity Intern",
        company: "SIHM · Harmonie Mutuelle",
        company_en: "SIHM · Harmonie Mutuelle",
        date: "Juin – Août 2026",
        date_en: "Jun – Aug 2026",
        description: "Analyse de l'architecture réseau du SI et livraison d'un script Python d'automatisation pour mettre à jour dynamiquement les listes blanches de pare-feu via API en environnement de production.",
        description_en: "Analyzed enterprise network architecture and delivered a Python automation script dynamically updating firewall allowlists via API in production.",
        learned_comp: ["Python", "API", "Réseaux", "Cybersécurité", "Pare-feu"]
    },
    {
        id: "polytech-associations",
        experience_name: "Fondateur & Président (Club Babyfoot) · Trésorier (K'fet)",
        experience_name_en: "Founder & President (Foosball Club) · Treasurer (Cafeteria)",
        company: "Polytech Tours",
        company_en: "Polytech Tours",
        date: "Depuis 2025",
        date_en: "Since 2025",
        description: "Création et présidence du club Babyfoot (tournois inter-étudiants, collecte de fonds) et gestion de la trésorerie, des achats et du service quotidien de la K'fet de l'école.",
        description_en: "Founded and led the school Foosball Club (inter-student tournaments, fundraising) while managing purchasing, budgeting and daily operations as Cafeteria Treasurer.",
        learned_comp: ["Leadership", "Trésorerie", "Gestion de projet", "Logistique"]
    },
    {
        id: "robotics-club",
        experience_name: "Membre — Équipe logicielle & simulation",
        experience_name_en: "Software & Simulation Team Member",
        company: "Club de robotique · Polytech Tours",
        company_en: "Robotics Club · Polytech Tours",
        date: "2025 – 2026",
        date_en: "2025 – 2026",
        description: "Participation au concours national de robotique : développement ROS 2, programmation embarquée et simulation Gazebo réaliste du robot.",
        description_en: "National robotics competition: ROS 2 development, embedded programming and realistic Gazebo robot simulation.",
        learned_comp: ["ROS 2", "Gazebo", "Embarqué", "Python / C++"]
    },
    {
        id: "harmonie-mutuelle-2024",
        experience_name: "Stagiaire — Bases de données",
        experience_name_en: "Database Engineering Intern",
        company: "Harmonie Mutuelle",
        company_en: "Harmonie Mutuelle",
        date: "Juin 2024",
        date_en: "Jun 2024",
        description: "Analyse du modèle relationnel et migration intégrale d'une base de données MySQL vers PostgreSQL en garantissant l'intégrité des données.",
        description_en: "Analyzed relational schemas and executed a full MySQL-to-PostgreSQL database migration while preserving data integrity.",
        learned_comp: ["MySQL", "PostgreSQL", "SQL", "Bash"]
    },
    {
        id: "theatre-group",
        experience_name: "Membre de la troupe (10 ans)",
        experience_name_en: "Theatre Troupe Member (10 years)",
        company: "Troupe de théâtre",
        company_en: "Theatre Group",
        date: "2016 – 2023",
        date_en: "2016 – 2023",
        description: "Création de pièces, improvisation et représentations sur scène.",
        description_en: "Playwriting, improvisation and live stage performances.",
        learned_comp: ["Expression orale", "Improvisation", "Collectif"]
    },
    {
        id: "youth-council",
        experience_name: "Membre du conseil",
        experience_name_en: "Youth Council Member",
        company: "Conseil municipal des jeunes · Saché",
        company_en: "Municipal Youth Council · Saché",
        date: "2017 – 2020",
        date_en: "2017 – 2020",
        description: "Conception et mise en place d'activités touristiques locales en équipe.",
        description_en: "Planned and delivered local tourism activities with the council team.",
        learned_comp: ["Organisation", "Gestion de projet"]
    }
];

export const education = [
    {
        id: "polytech-cycle-ing",
        diploma: "Cycle ingénieur — 4e année Informatique",
        diploma_en: "Engineering Degree (MSc level) — 4th Year CS",
        school: "Polytech Tours · Département Informatique",
        school_en: "Polytech Tours · Computer Science Dept.",
        date: "2024 – aujourd'hui",
        date_en: "2024 – present",
        description: "Spécialisation en développement logiciel, intelligence artificielle, optimisation, systèmes et cybersécurité.",
        description_en: "Focus on software engineering, artificial intelligence, optimization, systems and cybersecurity."
    },
    {
        id: "polytech-peip",
        diploma: "Prépa intégrée Informatique (PeIP)",
        diploma_en: "Integrated Preparatory Program (PeIP)",
        school: "Polytech Tours",
        school_en: "Polytech Tours",
        date: "2022 – 2024",
        date_en: "2022 – 2024",
        description: "Socle scientifique, algorithmique, électronique embarquée et premiers projets d'ingénierie.",
        description_en: "Scientific fundamentals, algorithms, embedded electronics and foundational engineering projects."
    },
    {
        id: "bac",
        diploma: "Baccalauréat général",
        diploma_en: "French General Baccalaureate",
        school: "Lycée Saint-Grégoire · Tours",
        school_en: "Saint-Grégoire High School · Tours",
        date: "2022",
        date_en: "2022",
        description: "Spécialités Mathématiques & Physique-Chimie, option Maths Expertes, section européenne anglais.",
        description_en: "Majors in Mathematics & Physics-Chemistry, Advanced Maths option, English European section."
    }
];

export const skills = [
    {
        category: "Langages",
        category_en: "Languages",
        items: ["Python", "C", "C++", "Dart", "Java", "JavaScript", "TypeScript", "Kotlin", "C#", "SQL", "Bash", "HTML / CSS"]
    },
    {
        category: "IA, Systèmes & Embarqué",
        category_en: "AI, Systems & Embedded",
        items: ["YOLOv8 / OpenCV", "LangGraph / Ollama", "ROS 2 & Gazebo", "Arduino / ESP32", "BLE / Reverse Eng.", "SDL2", "Optimisation (GRASP/VND)"]
    },
    {
        category: "Apps, Web & Outils",
        category_en: "Apps, Web & Tooling",
        items: ["Flutter & Riverpod", "Firebase & PocketBase", "FastAPI", "Spring Boot / Angular", "PostgreSQL / MySQL", "Git & GitHub Actions", "pytest & Cypress"]
    },
    {
        category: "Langues & Intérêts",
        category_en: "Spoken Languages & Interests",
        items: ["Français (natif)", "Anglais — Courant (B2 TOEIC)", "Espagnol (A2)", "Cybersécurité", "Jeu vidéo", "Théâtre (10 ans)", "Guitare (8 ans)", "Escalade"]
    }
];
