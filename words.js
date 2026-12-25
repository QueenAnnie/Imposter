// Add or change words here. Each word is English | Afrikaans.
// Leave out the | when the word is the same in both languages.
const WORDS = [
  { en: 'Food', af: 'Kos', words: `
    Pizza, Pancakes | Pannekoek, Sushi, Popcorn | Springmielies, Lasagne, Omelette | Omelet,
    Hamburger, Ice cream | Roomys, Spaghetti, Fish and chips | Vis en skyfies, Porridge | Pap,
    Chocolate | Sjokolade, Sandwich | Toebroodjie, Curry | Kerrie, Jam | Konfyt, Soup | Sop,
    Cheese | Kaas, Hot dog | Worsbroodjie, Salad | Slaai, Birthday cake | Verjaardagkoek, Biltong,
    Toast | Roosterbrood, Noodles | Noedels, Meatballs | Frikkadelle, Eggs | Eiers` },
  { en: 'Animals', af: 'Diere', words: `
    Penguin | Pikkewyn, Elephant | Olifant, Giraffe | Kameelperd, Octopus | Seekat, Kangaroo | Kangaroe,
    Hedgehog | Krimpvarkie, Shark | Haai, Owl | Uil, Crocodile | Krokodil, Butterfly | Skoenlapper,
    Dolphin | Dolfyn, Tortoise | Skilpad, Lion | Leeu, Squirrel | Eekhoring, Flamingo | Flamink,
    Bee | By, Camel | Kameel, Hippo | Seekoei, Parrot | Papegaai, Snake | Slang, Goat | Bok,
    Meerkat, Polar bear | Ysbeer, Spider | Spinnekop, Zebra | Sebra` },
  { en: 'Places', af: 'Plekke', words: `
    Beach | Strand, Airport | Lughawe, Library | Biblioteek, Hospital | Hospitaal, Cinema | Fliek,
    Supermarket | Supermark, Desert | Woestyn, Museum, School | Skool, Zoo | Dieretuin, Restaurant,
    Castle | Kasteel, Farm | Plaas, Gym | Gim, Island | Eiland, Waterfall | Waterval, Prison | Tronk,
    Stadium | Stadion, Hotel, Church | Kerk, Petrol station | Vulstasie, Volcano | Vulkaan,
    Campsite | Kampterrein, Dentist | Tandarts, Swimming pool | Swembad` },
  { en: 'Movies', af: 'Flieks', words: `
    Titanic, Frozen, Shrek, Jaws, Toy Story, Harry Potter, Star Wars, The Lion King, Jurassic Park,
    Finding Nemo, Avatar, Home Alone, Batman, Barbie, Spider-Man, King Kong, Mary Poppins, Ghostbusters,
    Cinderella | Aspoestertjie, Moana, The Matrix, Paddington, Aladdin, Top Gun, Up` },
  { en: 'Jobs', af: 'Beroepe', words: `
    Teacher | Onderwyser, Firefighter | Brandweerman, Plumber | Loodgieter, Pilot | Vlieënier, Chef | Sjef,
    Doctor | Dokter, Farmer | Boer, Astronaut | Ruimtevaarder, Hairdresser | Haarkapper, Judge | Regter,
    Photographer | Fotograaf, Clown | Hanswors, Mechanic | Werktuigkundige, Waiter | Kelner,
    Detective | Speurder, Librarian | Bibliotekaris, Lifeguard | Lewensredder, Magician | Towenaar,
    Builder | Bouer, Postman | Posman, Vet | Veearts, Actor | Akteur, Baker | Bakker,
    Journalist | Joernalis, Cashier | Kassier` },
  { en: 'Sports', af: 'Sport', words: `
    Rugby, Tennis, Swimming | Swem, Golf | Gholf, Cricket | Krieket, Surfing | Branderplankry, Boxing | Boks,
    Netball | Netbal, Cycling | Fietsry, Bowling | Kegelbal, Gymnastics | Gimnastiek, Karate, Skiing | Ski,
    Fishing | Visvang, Soccer | Sokker, Basketball | Basketbal, Ice skating | Ysskaats, Darts | Veerpyltjies,
    Archery | Boogskiet, Table tennis | Tafeltennis, Marathon | Maraton, Hockey | Hokkie, Rowing | Roei,
    Wrestling | Stoei, High jump | Hoogspring` },
  { en: 'Around the house', af: 'In die huis', words: `
    Toothbrush | Tandeborsel, Kettle | Ketel, Pillow | Kussing, Mirror | Spieël, Fridge | Yskas, Sofa | Rusbank,
    Umbrella | Sambreel, Candle | Kers, Vacuum cleaner | Stofsuier, Scissors | Skêr, Doorbell | Deurklokkie,
    Blanket | Kombers, Toaster | Broodrooster, Remote control | Afstandbeheer, Bath | Bad, Broom | Besem,
    Clock | Horlosie, Curtains | Gordyne, Frying pan | Braaipan, Lamp, Washing machine | Wasmasjien,
    Ladder | Leer, Soap | Seep, Bookshelf | Boekrak, Bin | Asblik` },
  { en: 'Things to wear', af: 'Dinge om te dra', words: `
    Socks | Sokkies, Sunglasses | Sonbril, Scarf | Serp, Pyjamas | Pajamas, Raincoat | Reënjas,
    Wedding dress | Trourok, Slippers | Pantoffels, Jeans, Gloves | Handskoene, Tie | Das,
    Flip-flops | Plakkies, Belt, Swimsuit | Swembroek, Watch | Polshorlosie, High heels | Hoëhakskoene,
    Apron | Voorskoot, Backpack | Rugsak, Earrings | Oorbelle, Boots | Stewels, Beanie | Mus,
    Helmet | Valhelm, Hoodie, Cape | Mantel, Bow tie | Strikdas, Wig | Pruik` },
].map(c => ({ ...c, words: c.words.split(',').map(w => {
  const [en, af = en] = w.split('|').map(s => s.trim());
  return { en, af };
}) }));
