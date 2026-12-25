// Everything the game says, in both languages.
const TEXT = {
  en: {
    name: 'Imposter', tagline: 'Who’s bluffing?', howMany: 'How many players?', start: 'Start game',
    players: 'Number of players', fewer: 'One player fewer', more: 'One player more',
    player: n => `Player ${n}`, turn: (n, all) => `Player ${n} of ${all}`, category: c => `Category: ${c}`,
    categoryIs: 'The category is', private: 'Make sure nobody else is looking.', showWord: 'Show word',
    wordIs: 'The secret word is', quiet: 'Don’t say it out loud.', pass: 'Pass the phone', hide: 'Hide word',
    youAre: 'You are the', blend: 'Blend in. Don’t get caught.',
    firstClue: 'First clue from', clues: 'Take turns around the circle. Each say one word that hints at the secret word.', ready: 'Ready to vote',
    timeTo: 'Time to', vote: 'Vote', point: 'Count to three, then everyone points at their suspect.', reveal: 'Reveal the imposter',
    imposterWas: 'The imposter was', guess: 'Caught? Imposter, guess the word now and you can still win.', showTheWord: 'Show the word',
    wordWas: 'The secret word was', wasImposter: n => `Player ${n} was the imposter.`, again: 'Play again', change: 'Change setup',
    quit: 'Quit', quitTitle: 'Quit this round?', quitNote: 'The word and the imposter will be thrown away.', stay: 'Keep playing', quitYes: 'Quit round',
  },
  af: {
    name: 'Bedrieër', tagline: 'Wie bluf?', howMany: 'Hoeveel spelers?', start: 'Begin speel',
    players: 'Aantal spelers', fewer: 'Een speler minder', more: 'Een speler meer',
    player: n => `Speler ${n}`, turn: (n, all) => `Speler ${n} van ${all}`, category: c => `Kategorie: ${c}`,
    categoryIs: 'Die kategorie is', private: 'Maak seker niemand anders kyk nie.', showWord: 'Wys woord',
    wordIs: 'Die geheime woord is', quiet: 'Moenie dit hardop sê nie.', pass: 'Gee die foon aan', hide: 'Steek woord weg',
    youAre: 'Jy is die', blend: 'Speel saam. Moenie uitgevang word nie.',
    firstClue: 'Eerste leidraad van', clues: 'Gaan om die kring. Elkeen sê een woord as leidraad vir die geheime woord.', ready: 'Gereed om te stem',
    timeTo: 'Dis tyd om te', vote: 'Stem', point: 'Tel tot drie, dan wys almal na hulle verdagte.', reveal: 'Wys die bedrieër',
    imposterWas: 'Die bedrieër was', guess: 'Uitgevang? Bedrieër, raai nou die woord en jy kan steeds wen.', showTheWord: 'Wys die woord',
    wordWas: 'Die geheime woord was', wasImposter: n => `Speler ${n} was die bedrieër.`, again: 'Speel weer', change: 'Verander opstelling',
    quit: 'Stop', quitTitle: 'Stop hierdie rondte?', quitNote: 'Die woord en die bedrieër word weggegooi.', stay: 'Speel verder', quitYes: 'Stop rondte',
  },
};
