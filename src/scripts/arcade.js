let arcadeSelectedIndex = 0;
let isArcadeStarting = false;


/**
 * Startet den Arcade-Automaten: Liste zeichnen, Steuerung und Skalierung aktivieren.
 */
function initArcade() {
    renderArcadeList();
    fitArcadeStage();
    window.addEventListener('resize', fitArcadeStage);
    document.addEventListener('keydown', handleArcadeKey);
    window.addEventListener('pageshow', resetArcadeStart);
}


/**
 * Setzt die Lade-Anzeige zurück, wenn man per Zurück-Taste aus einem Spiel zurückkommt.
 */
function resetArcadeStart() {
    isArcadeStarting = false;
    document.getElementById('arcadeLoading').classList.remove('is-visible');
}


/**
 * Zeichnet die Spieleliste mit der aktuellen Auswahl.
 */
function renderArcadeList() {
    document.getElementById('arcadeGameList').innerHTML = ARCADE_GAMES
        .map((game, index) => arcadeGameTemplate(game, index, index === arcadeSelectedIndex))
        .join('');
}


/**
 * Wählt ein Spiel per Klick aus.
 * @param {number} index - Position des Spiels in ARCADE_GAMES
 */
function selectArcadeGame(index) {
    if (isArcadeStarting) return;
    arcadeSelectedIndex = index;
    renderArcadeList();
}


/**
 * Bewegt die Auswahl nach oben oder unten, am Ende geht es oben weiter.
 * @param {number} step - -1 für hoch, 1 für runter
 */
function moveArcadeSelection(step) {
    if (isArcadeStarting) return;
    let count = ARCADE_GAMES.length;
    arcadeSelectedIndex = ((arcadeSelectedIndex + step) % count + count) % count;
    renderArcadeList();
}


/**
 * Startet das ausgewählte Spiel: erst die Lade-Anzeige, dann Wechsel zur Startseite des Spiels.
 * Platzhalter ("Coming soon") lassen sich nicht starten.
 */
function startArcadeGame() {
    let game = ARCADE_GAMES[arcadeSelectedIndex];
    if (isArcadeStarting || !game.playable) return;
    isArcadeStarting = true;
    document.getElementById('arcadeLoadingName').textContent = game.title;
    document.getElementById('arcadeLoading').classList.add('is-visible');
    setTimeout(() => window.location.href = game.url, ARCADE_LOADING_DURATION);
}


/**
 * Tastatur im Automaten: Pfeil hoch/runter wählt, Enter startet.
 * @param {KeyboardEvent} event - gedrückte Taste
 */
function handleArcadeKey(event) {
    let actions = {
        ArrowUp: () => pressArcadeButton('arcadeBtnUp', () => moveArcadeSelection(-1)),
        ArrowDown: () => pressArcadeButton('arcadeBtnDown', () => moveArcadeSelection(1)),
        Enter: () => pressArcadeButton('arcadeBtnStart', startArcadeGame)
    };
    if (!actions[event.key]) return;
    event.preventDefault();
    actions[event.key]();
}


/**
 * Lässt den Automaten-Knopf kurz gedrückt aussehen und führt die Aktion aus.
 * @param {string} buttonId - id des Knopfes
 * @param {Function} action - auszuführende Aktion
 */
function pressArcadeButton(buttonId, action) {
    let button = document.getElementById(buttonId);
    button.classList.add('is-pressed');
    setTimeout(() => button.classList.remove('is-pressed'), 120);
    action();
}


/**
 * Skaliert die feste Zeichenfläche (960x1080) passend ins Fenster.
 */
function fitArcadeStage() {
    let scale = Math.min(window.innerWidth / ARCADE_STAGE_WIDTH, window.innerHeight / ARCADE_STAGE_HEIGHT);
    document.getElementById('arcadeStage').style.transform = `scale(${scale})`;
}
