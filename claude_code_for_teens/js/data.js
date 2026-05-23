// ─── DESTINATION DATA ──────────────────────────────────────────────────────
const DESTINATIONS = {

  barcelona: {
    id:'barcelona', name:'Barcelona', country:'Spain', region:'europe',
    currency:'EUR', symbol:'€', flag:'🇪🇸',
    tagline:'Where Architecture Meets the Sea',
    description:'Sun-soaked streets, Gaudí masterpieces, and tapas on every corner.',
    coordinates:[41.3851,2.1734], zoom:13,
    gradient:'linear-gradient(135deg,#F97316 0%,#EF4444 55%,#DC2626 100%)',
    accentColor:'#F97316',
    tags:['Architecture','Beaches','Tapas','Gaudí'],
    flights:{ budget:450, mid:680, luxury:1250, note:'Round trip from major US cities' },
    hotels:[
      { id:'h_bcn_1', name:'Hotel Arts Barcelona', stars:5, pricePerNight:280, tier:'luxury', description:'Iconic beachfront skyscraper hotel with two Michelin-starred restaurants.', amenities:['Infinity Pool','Spa','Beach Club','Fine Dining'], coordinates:[41.3851,2.1931] },
      { id:'h_bcn_2', name:'Almanac Barcelona', stars:5, pricePerNight:190, tier:'luxury', description:'Sleek design hotel steps from Passeig de Gràcia with a stunning rooftop.', amenities:['Rooftop Pool','Gym','Cocktail Bar','Restaurant'], coordinates:[41.3937,2.1624] },
      { id:'h_bcn_3', name:'Hotel 1898', stars:4, pricePerNight:140, tier:'mid', description:'Historic building on iconic Las Ramblas with colonial-era charm.', amenities:['Rooftop Pool','Spa','Bar','Terrace'], coordinates:[41.3800,2.1736] },
      { id:'h_bcn_4', name:'Yurbban Trafalgar', stars:4, pricePerNight:110, tier:'mid', description:'Trendy boutique hotel in the cool El Born district.', amenities:['Rooftop','Bar','Gym','Breakfast'], coordinates:[41.3860,2.1840] },
      { id:'h_bcn_5', name:'Generator Barcelona', stars:3, pricePerNight:50, tier:'budget', description:'Award-winning design hostel with private rooms in bohemian Gràcia.', amenities:['Bar','Common Areas','Bike Rental','Garden'], coordinates:[41.4012,2.1543] }
    ],
    attractions:[
      { id:'a_bcn_1', name:'Sagrada Família', type:'landmark', emoji:'⛪', cost:26, duration:2, description:"Gaudí's unfinished basilica — a surreal, jaw-dropping cathedral unlike anything on Earth.", coordinates:[41.4036,2.1744], tags:['UNESCO','Architecture'], bestTime:'morning', rating:4.9 },
      { id:'a_bcn_2', name:'Park Güell', type:'nature', emoji:'🌿', cost:15, duration:2, description:"Gaudí's mosaic terraces and fairy-tale sculptures with sweeping Barcelona panoramas.", coordinates:[41.4145,2.1527], tags:['Gaudí','Gardens','Views'], bestTime:'morning', rating:4.7 },
      { id:'a_bcn_3', name:'Casa Batlló', type:'landmark', emoji:'🐉', cost:35, duration:1.5, description:"The 'House of Bones' — Gaudí's most dazzling building with an iridescent dragon-scale roof.", coordinates:[41.3916,2.1649], tags:['Gaudí','Architecture'], bestTime:'afternoon', rating:4.8 },
      { id:'a_bcn_4', name:'Gothic Quarter', type:'culture', emoji:'🏰', cost:0, duration:2.5, description:'Medieval labyrinth of narrow streets, Roman ruins, and hidden plazas.', coordinates:[41.3833,2.1768], tags:['History','Walking','Free'], bestTime:'afternoon', rating:4.6 },
      { id:'a_bcn_5', name:'Barceloneta Beach', type:'nature', emoji:'🏖️', cost:0, duration:3, description:"Barcelona's iconic urban beach. Swim, sunbathe, and sip ice-cold sangria.", coordinates:[41.3788,2.1926], tags:['Beach','Free'], bestTime:'afternoon', rating:4.4 },
      { id:'a_bcn_6', name:'La Boqueria Market', type:'food', emoji:'🥘', cost:12, duration:1.5, description:'Vibrant indoor market exploding with fresh produce, seafood, and jamón.', coordinates:[41.3817,2.1717], tags:['Food','Market'], bestTime:'morning', rating:4.5 },
      { id:'a_bcn_7', name:'Casa Milà (La Pedrera)', type:'landmark', emoji:'🏗️', cost:22, duration:1.5, description:"Gaudí's undulating stone building with surreal rooftop warrior chimneys.", coordinates:[41.3955,2.1618], tags:['Gaudí','Architecture'], bestTime:'afternoon', rating:4.7 },
      { id:'a_bcn_8', name:'Montjuïc Castle', type:'landmark', emoji:'🏯', cost:9, duration:2, description:'Historic fortress atop Montjuïc hill with sweeping panoramic views of city and sea.', coordinates:[41.3641,2.1657], tags:['History','Views'], bestTime:'morning', rating:4.3 },
      { id:'a_bcn_9', name:'Palau de la Música Catalana', type:'culture', emoji:'🎭', cost:18, duration:1.5, description:'A breathtaking concert hall — UNESCO heritage, Art Nouveau stained glass.', coordinates:[41.3875,2.1752], tags:['Music','UNESCO'], bestTime:'evening', rating:4.8 },
      { id:'a_bcn_10', name:'Tapas Night in El Born', type:'food', emoji:'🍷', cost:40, duration:2.5, description:"Barcelona's best tapas crawl through its trendiest neighborhood.", coordinates:[41.3852,2.1829], tags:['Food','Nightlife'], bestTime:'evening', rating:4.7 }
    ]
  },

  usa: {
    id:'usa', name:'New York City', country:'United States', region:'americas',
    currency:'USD', symbol:'$', flag:'🇺🇸',
    tagline:'The City That Never Sleeps',
    description:'Skyscrapers, Central Park, world-class museums, and the best pizza on Earth.',
    coordinates:[40.7580,-73.9855], zoom:12,
    gradient:'linear-gradient(135deg,#1E3A8A 0%,#2563EB 55%,#7C3AED 100%)',
    accentColor:'#2563EB',
    tags:['Skyline','Museums','Food','Shopping'],
    flights:{ budget:280, mid:520, luxury:1400, note:'Round trip — varies widely by origin' },
    hotels:[
      { id:'h_nyc_1', name:'The Plaza Hotel', stars:5, pricePerNight:650, tier:'luxury', description:"NYC's most iconic hotel, facing Central Park since 1907. Pure old-world glamour.", amenities:['Spa','Fine Dining','Concierge','Bar'], coordinates:[40.7645,-73.9742] },
      { id:'h_nyc_2', name:'The Standard High Line', stars:4, pricePerNight:320, tier:'luxury', description:'Cool hotel straddling the High Line in the Meatpacking District.', amenities:['Rooftop Bar','Restaurant','Gym','Pool'], coordinates:[40.7420,-74.0065] },
      { id:'h_nyc_3', name:'Arlo NoMad', stars:4, pricePerNight:200, tier:'mid', description:'Stylish boutique hotel in hip NoMad with a fantastic rooftop bar.', amenities:['Rooftop Bar','Coffee Bar','WiFi','Gym'], coordinates:[40.7462,-73.9860] },
      { id:'h_nyc_4', name:'Pod 51', stars:3, pricePerNight:130, tier:'budget', description:'Clever compact rooms in prime Midtown East.', amenities:['Bar','Common Space','Rooftop'], coordinates:[40.7562,-73.9707] }
    ],
    attractions:[
      { id:'a_nyc_1', name:'Central Park', type:'nature', emoji:'🌳', cost:0, duration:3, description:"NYC's beloved 843-acre urban oasis — jog, rent a rowboat, or just wander.", coordinates:[40.7851,-73.9683], tags:['Park','Free','Iconic'], bestTime:'morning', rating:4.8 },
      { id:'a_nyc_2', name:'Times Square', type:'landmark', emoji:'✨', cost:0, duration:1, description:'The dazzling crossroads of the world — LED billboards and electric energy.', coordinates:[40.7580,-73.9855], tags:['Iconic','Free'], bestTime:'evening', rating:4.3 },
      { id:'a_nyc_3', name:'Statue of Liberty', type:'landmark', emoji:'🗽', cost:25, duration:3.5, description:"America's most iconic symbol — ferry to Ellis Island included.", coordinates:[40.6892,-74.0445], tags:['Iconic','History'], bestTime:'morning', rating:4.7 },
      { id:'a_nyc_4', name:'Metropolitan Museum of Art', type:'culture', emoji:'🎨', cost:30, duration:3, description:"One of the world's greatest museums — 5,000 years of human creativity.", coordinates:[40.7794,-73.9632], tags:['Art','Museum'], bestTime:'morning', rating:4.9 },
      { id:'a_nyc_5', name:'Brooklyn Bridge Walk', type:'landmark', emoji:'🌉', cost:0, duration:1.5, description:'Walk the iconic 1883 bridge for unbeatable Manhattan skyline views.', coordinates:[40.7061,-73.9969], tags:['Free','Views'], bestTime:'afternoon', rating:4.7 },
      { id:'a_nyc_6', name:'Empire State Building', type:'landmark', emoji:'🏙️', cost:42, duration:1.5, description:'Art Deco icon with observation decks on floors 86 and 102.', coordinates:[40.7484,-73.9856], tags:['Skyline','Views'], bestTime:'evening', rating:4.6 },
      { id:'a_nyc_7', name:'The High Line', type:'nature', emoji:'🌿', cost:0, duration:1.5, description:'Elevated park on a converted railway — art and city views.', coordinates:[40.7480,-74.0048], tags:['Park','Free'], bestTime:'afternoon', rating:4.6 },
      { id:'a_nyc_8', name:'MoMA', type:'culture', emoji:'🖼️', cost:25, duration:2.5, description:"Starry Night, Warhol, Pollock — home to modern art's greatest hits.", coordinates:[40.7614,-73.9776], tags:['Art','Museum'], bestTime:'afternoon', rating:4.8 },
      { id:'a_nyc_9', name:'9/11 Memorial & Museum', type:'culture', emoji:'🕊️', cost:26, duration:2.5, description:'A deeply moving tribute — twin reflecting pools mark the footprints.', coordinates:[40.7115,-74.0134], tags:['History','Memorial'], bestTime:'morning', rating:4.8 },
      { id:'a_nyc_10', name:'Chelsea Market Food Tour', type:'food', emoji:'🍕', cost:35, duration:2, description:'Gourmet food hall — pizza, ramen, lobster rolls, and artisan everything.', coordinates:[40.7426,-74.0059], tags:['Food','Market'], bestTime:'afternoon', rating:4.5 }
    ]
  },

  germany: {
    id:'germany', name:'Berlin', country:'Germany', region:'europe',
    currency:'EUR', symbol:'€', flag:'🇩🇪',
    tagline:'Where History Meets the Future',
    description:'Museums, street art, world-class clubs, currywurst, and 3,000 years of history.',
    coordinates:[52.5200,13.4050], zoom:13,
    gradient:'linear-gradient(135deg,#14532D 0%,#16A34A 55%,#15803D 100%)',
    accentColor:'#16A34A',
    tags:['History','Art','Nightlife','Architecture'],
    flights:{ budget:500, mid:780, luxury:1600, note:'Round trip from major US cities' },
    hotels:[
      { id:'h_ber_1', name:'Hotel Adlon Kempinski', stars:5, pricePerNight:380, tier:'luxury', description:"Berlin's most legendary hotel — steps from Brandenburg Gate since 1907.", amenities:['Spa','Pool','Fine Dining','Concierge'], coordinates:[52.5163,13.3797] },
      { id:'h_ber_2', name:'Soho House Berlin', stars:4, pricePerNight:220, tier:'luxury', description:"Creative members' club hotel in a converted department store.", amenities:['Rooftop Pool','Cinema','Gym','Bar'], coordinates:[52.5232,13.4114] },
      { id:'h_ber_3', name:'Michelberger Hotel', stars:4, pricePerNight:120, tier:'mid', description:'Creative indie hotel beloved by musicians and artists in Friedrichshain.', amenities:['Restaurant','Bar','Garden'], coordinates:[52.5108,13.4559] },
      { id:'h_ber_4', name:'Meininger Berlin Mitte', stars:3, pricePerNight:65, tier:'budget', description:'Affordable, central, and clean — perfect base for exploring Mitte.', amenities:['Bar','Kitchen','Common Space'], coordinates:[52.4919,13.3537] }
    ],
    attractions:[
      { id:'a_ber_1', name:'Brandenburg Gate', type:'landmark', emoji:'🏛️', cost:0, duration:1, description:"Berlin's most iconic symbol — a neoclassical triumphal arch from 1791.", coordinates:[52.5163,13.3777], tags:['Iconic','Free'], bestTime:'morning', rating:4.7 },
      { id:'a_ber_2', name:'Berlin Wall Memorial', type:'culture', emoji:'🧱', cost:0, duration:2, description:'Preserved Wall section with exhibition on division and reunification.', coordinates:[52.5351,13.3901], tags:['History','Free'], bestTime:'morning', rating:4.7 },
      { id:'a_ber_3', name:'Museum Island', type:'culture', emoji:'🏛️', cost:18, duration:3, description:'UNESCO island with 5 world-class museums — Pergamon Altar, Nefertiti bust.', coordinates:[52.5169,13.4018], tags:['UNESCO','Art'], bestTime:'morning', rating:4.8 },
      { id:'a_ber_4', name:'Reichstag Dome', type:'landmark', emoji:'🏢', cost:0, duration:1.5, description:"Germany's parliament with a stunning glass dome — book in advance, it's free!", coordinates:[52.5186,13.3761], tags:['Free','Architecture'], bestTime:'afternoon', rating:4.6 },
      { id:'a_ber_5', name:'East Side Gallery', type:'culture', emoji:'🎨', cost:0, duration:1.5, description:'1.3km open-air gallery on the last stretch of the Berlin Wall.', coordinates:[52.5054,13.4392], tags:['Art','Free'], bestTime:'afternoon', rating:4.5 },
      { id:'a_ber_6', name:'Checkpoint Charlie', type:'landmark', emoji:'🚧', cost:15, duration:1, description:'The famous Cold War border crossing between East and West Berlin.', coordinates:[52.5075,13.3904], tags:['Cold War','History'], bestTime:'afternoon', rating:4.2 },
      { id:'a_ber_7', name:'Tiergarten Park', type:'nature', emoji:'🌲', cost:0, duration:2, description:"Berlin's central park — 520 acres of forested paths and beer gardens.", coordinates:[52.5145,13.3501], tags:['Park','Free'], bestTime:'morning', rating:4.5 },
      { id:'a_ber_8', name:'Berlin Cathedral', type:'landmark', emoji:'⛪', cost:9, duration:1, description:'Magnificent baroque cathedral with panoramic dome views.', coordinates:[52.5192,13.4008], tags:['Architecture','Views'], bestTime:'afternoon', rating:4.5 },
      { id:'a_ber_9', name:'Markthalle Neun Street Food', type:'food', emoji:'🌭', cost:15, duration:2, description:'Historic market with legendary Thursday street food market.', coordinates:[52.4989,13.4323], tags:['Food','Market'], bestTime:'evening', rating:4.6 },
      { id:'a_ber_10', name:'Berlin Nightlife Experience', type:'activity', emoji:'🎵', cost:25, duration:4, description:"Experience Berlin's legendary underground electronic music scene.", coordinates:[52.5108,13.4430], tags:['Nightlife','Music'], bestTime:'evening', rating:4.8 }
    ]
  },

  japan: {
    id:'japan', name:'Tokyo', country:'Japan', region:'asia',
    currency:'USD', symbol:'$', flag:'🇯🇵',
    tagline:'Where Tradition Meets Tomorrow',
    description:'Ancient temples, neon arcades, cherry blossoms, and the world\'s greatest food city.',
    coordinates:[35.6762,139.6503], zoom:12,
    gradient:'linear-gradient(135deg,#9D174D 0%,#DB2777 55%,#F472B6 100%)',
    accentColor:'#DB2777',
    tags:['Culture','Food','Tech','Temples'],
    flights:{ budget:700, mid:1100, luxury:2800, note:'Round trip from US West Coast' },
    hotels:[
      { id:'h_tky_1', name:'Park Hyatt Tokyo', stars:5, pricePerNight:530, tier:'luxury', description:"Sky-high luxury on floors 39–52 — the hotel from 'Lost in Translation'.", amenities:['Pool','Spa','Fine Dining','City Views'], coordinates:[35.6856,139.6922] },
      { id:'h_tky_2', name:'Aman Tokyo', stars:5, pricePerNight:660, tier:'luxury', description:'Serene urban sanctuary blending Japanese aesthetics with modern minimalism.', amenities:['Spa','Pool','Gym','Tea Ceremony'], coordinates:[35.6883,139.7651] },
      { id:'h_tky_3', name:'Citadines Shinjuku Tokyo', stars:3, pricePerNight:130, tier:'mid', description:'Excellent-value serviced apartments in buzzing Shinjuku.', amenities:['Kitchenette','Gym','Laundry'], coordinates:[35.6934,139.7016] },
      { id:'h_tky_4', name:'Khaosan Tokyo Samurai', stars:2, pricePerNight:38, tier:'budget', description:'Friendly samurai-themed hostel near Asakusa with private rooms.', amenities:['Common Kitchen','Lounge','Rooftop'], coordinates:[35.7148,139.7967] }
    ],
    attractions:[
      { id:'a_tky_1', name:'Shibuya Crossing', type:'landmark', emoji:'🚦', cost:0, duration:1, description:"The world's busiest intersection — 3,000 people cross at once in beautiful chaos.", coordinates:[35.6595,139.7004], tags:['Iconic','Free'], bestTime:'evening', rating:4.8 },
      { id:'a_tky_2', name:'Senso-ji Temple', type:'culture', emoji:'⛩️', cost:0, duration:2, description:"Tokyo's oldest temple — Kaminarimon gate, incense clouds, street food stalls.", coordinates:[35.7148,139.7967], tags:['Temple','Free'], bestTime:'morning', rating:4.7 },
      { id:'a_tky_3', name:'teamLab Borderless', type:'activity', emoji:'🌈', cost:22, duration:2.5, description:'Mind-bending digital art museum where art flows between rooms.', coordinates:[35.6248,139.7780], tags:['Art','Digital'], bestTime:'afternoon', rating:4.9 },
      { id:'a_tky_4', name:'Tsukiji Sushi Breakfast', type:'food', emoji:'🍣', cost:15, duration:2, description:"The best sushi you'll ever eat — ultra-fresh, from the world's most famous market.", coordinates:[35.6654,139.7707], tags:['Food','Sushi'], bestTime:'morning', rating:4.9 },
      { id:'a_tky_5', name:'Meiji Shrine', type:'culture', emoji:'🌲', cost:0, duration:1.5, description:'Serene forested Shinto shrine — a peaceful escape from the city.', coordinates:[35.6763,139.6993], tags:['Shrine','Free'], bestTime:'morning', rating:4.6 },
      { id:'a_tky_6', name:'Akihabara Electric Town', type:'shopping', emoji:'🎮', cost:20, duration:2.5, description:'Neon-soaked anime, manga, retro games, and electronics paradise.', coordinates:[35.7022,139.7741], tags:['Shopping','Anime'], bestTime:'afternoon', rating:4.5 },
      { id:'a_tky_7', name:'Shinjuku Gyoen Garden', type:'nature', emoji:'🌸', cost:3, duration:2, description:'Beautiful national garden — famous for sakura blossoms and peaceful strolls.', coordinates:[35.6851,139.7100], tags:['Garden','Nature'], bestTime:'morning', rating:4.7 },
      { id:'a_tky_8', name:'Tokyo Tower at Night', type:'landmark', emoji:'🗼', cost:10, duration:1.5, description:'Iconic red-and-white tower glowing against the night sky.', coordinates:[35.6586,139.7454], tags:['Iconic','Views'], bestTime:'evening', rating:4.5 },
      { id:'a_tky_9', name:'Harajuku & Takeshita Street', type:'shopping', emoji:'🛍️', cost:25, duration:2, description:"Tokyo's fashion capital — wild crepes, vintage finds, and street fashion.", coordinates:[35.6702,139.7027], tags:['Fashion','Shopping'], bestTime:'afternoon', rating:4.4 },
      { id:'a_tky_10', name:'Ramen Dinner', type:'food', emoji:'🍜', cost:12, duration:1.5, description:'Slurp the perfect bowl of rich tonkotsu ramen at a legendary Tokyo shop.', coordinates:[35.6594,139.7006], tags:['Food','Ramen'], bestTime:'evening', rating:4.9 }
    ]
  },

  paris: {
    id:'paris', name:'Paris', country:'France', region:'europe',
    currency:'EUR', symbol:'€', flag:'🇫🇷',
    tagline:'The City of Light & Love',
    description:'Art, romance, haute cuisine, and the most beautiful skyline in the world.',
    coordinates:[48.8566,2.3522], zoom:13,
    gradient:'linear-gradient(135deg,#6366F1 0%,#8B5CF6 55%,#A78BFA 100%)',
    accentColor:'#6366F1',
    tags:['Romance','Art','Food','Fashion'],
    flights:{ budget:400, mid:650, luxury:2200, note:'Round trip from major US cities' },
    hotels:[
      { id:'h_par_1', name:'Ritz Paris', stars:5, pricePerNight:1200, tier:'luxury', description:'The most legendary hotel in the world — Coco Chanel lived here 34 years.', amenities:['Spa','Pool','Bar Hemingway','Butler','Fine Dining'], coordinates:[48.8688,2.3295] },
      { id:'h_par_2', name:'Hôtel du Louvre', stars:5, pricePerNight:350, tier:'luxury', description:'Facing the Louvre and Palais Royal — Paris elegance at its finest.', amenities:['Spa','Bar','Restaurant','Concierge'], coordinates:[48.8638,2.3385] },
      { id:'h_par_3', name:'Hôtel des Arts Montmartre', stars:3, pricePerNight:130, tier:'mid', description:'Charming hotel in bohemian Montmartre neighborhood.', amenities:['Breakfast','Bar','Terrace'], coordinates:[48.8862,2.3395] },
      { id:'h_par_4', name:'Generator Paris', stars:3, pricePerNight:60, tier:'budget', description:'Award-winning design hostel near Canal Saint-Martin.', amenities:['Bar','Common Space','Kitchen'], coordinates:[48.8723,2.3663] }
    ],
    attractions:[
      { id:'a_par_1', name:'Eiffel Tower', type:'landmark', emoji:'🗼', cost:28, duration:2, description:'The iron lady of Paris — climb to the top for unmatched views at twilight.', coordinates:[48.8584,2.2945], tags:['Iconic','Views'], bestTime:'evening', rating:4.8 },
      { id:'a_par_2', name:'The Louvre Museum', type:'culture', emoji:'🏛️', cost:17, duration:3, description:"The world's largest art museum — Mona Lisa, Venus de Milo, Winged Victory.", coordinates:[48.8606,2.3376], tags:['Art','Museum','UNESCO'], bestTime:'morning', rating:4.9 },
      { id:'a_par_3', name:'Notre-Dame Cathedral', type:'landmark', emoji:'⛪', cost:0, duration:1.5, description:'The breathtaking Gothic cathedral rising from the Seine — iconic and free.', coordinates:[48.8530,2.3499], tags:['History','Free'], bestTime:'morning', rating:4.7 },
      { id:'a_par_4', name:'Montmartre & Sacré-Cœur', type:'culture', emoji:'🎨', cost:0, duration:2.5, description:"Paris's bohemian hilltop village — artists, cafés, and the white basilica.", coordinates:[48.8867,2.3431], tags:['Art','Views','Free'], bestTime:'afternoon', rating:4.7 },
      { id:'a_par_5', name:'Palace of Versailles', type:'landmark', emoji:'👑', cost:20, duration:4, description:"The Sun King's impossibly grand palace — 2,300 rooms, Hall of Mirrors.", coordinates:[48.8049,2.1204], tags:['History','Royalty'], bestTime:'morning', rating:4.8 },
      { id:'a_par_6', name:'Seine River Cruise', type:'activity', emoji:'🚢', cost:18, duration:1.5, description:'Float past Notre-Dame, the Eiffel Tower, and 37 bridges.', coordinates:[48.8606,2.3015], tags:['Cruise','Romantic'], bestTime:'evening', rating:4.6 },
      { id:'a_par_7', name:"Musée d'Orsay", type:'culture', emoji:'🖼️', cost:16, duration:2.5, description:"Impressionism's greatest hits — Monet, Renoir, Van Gogh in a converted station.", coordinates:[48.8600,2.3266], tags:['Art','Impressionism'], bestTime:'afternoon', rating:4.8 },
      { id:'a_par_8', name:'Le Marais District', type:'culture', emoji:'🏘️', cost:0, duration:2, description:"Paris's trendiest neighborhood — Jewish bakeries, boutiques, and medieval streets.", coordinates:[48.8577,2.3539], tags:['Culture','Free'], bestTime:'afternoon', rating:4.6 },
      { id:'a_par_9', name:'Café de Flore', type:'food', emoji:'☕', cost:22, duration:1.5, description:"Paris's most legendary café — haunt of Sartre, Hemingway, and Picasso.", coordinates:[48.8538,2.3330], tags:['Café','History'], bestTime:'morning', rating:4.5 },
      { id:'a_par_10', name:'French Dinner in Saint-Germain', type:'food', emoji:'🍷', cost:65, duration:2.5, description:'Steak tartare, duck confit, and Burgundy wine in a classic Parisian bistro.', coordinates:[48.8534,2.3340], tags:['Fine Dining','Romantic'], bestTime:'evening', rating:4.8 }
    ]
  },

  rome: {
    id:'rome', name:'Rome', country:'Italy', region:'europe',
    currency:'EUR', symbol:'€', flag:'🇮🇹',
    tagline:'The Eternal City',
    description:'Two millennia of history at every corner — the Colosseum, Vatican, and pasta perfected.',
    coordinates:[41.9028,12.4964], zoom:13,
    gradient:'linear-gradient(135deg,#92400E 0%,#D97706 55%,#F59E0B 100%)',
    accentColor:'#D97706',
    tags:['History','Art','Food','Architecture'],
    flights:{ budget:420, mid:680, luxury:2000, note:'Round trip from major US cities' },
    hotels:[
      { id:'h_rom_1', name:'Hotel de Russie', stars:5, pricePerNight:650, tier:'luxury', description:"Rome's most glamorous hotel — Picasso and Cocteau once stayed here.", amenities:['Spa','Garden','Pool','Fine Dining'], coordinates:[41.9057,12.4746] },
      { id:'h_rom_2', name:'Palazzo Manfredi', stars:5, pricePerNight:450, tier:'luxury', description:'Your room literally overlooks the Colosseum. Rooftop restaurant included.', amenities:['Rooftop Restaurant','Spa','Colosseum Views'], coordinates:[41.8902,12.4914] },
      { id:'h_rom_3', name:'Hotel Genova Roma', stars:4, pricePerNight:150, tier:'mid', description:'Perfectly located near Termini station with clean, comfortable rooms.', amenities:['Bar','Breakfast','WiFi'], coordinates:[41.8956,12.5022] },
      { id:'h_rom_4', name:'Yellow Hostel Roma', stars:3, pricePerNight:55, tier:'budget', description:"Rome's most popular budget stay — lively bar, great location, private rooms.", amenities:['Bar','Common Room','Tours'], coordinates:[41.8977,12.5014] }
    ],
    attractions:[
      { id:'a_rom_1', name:'The Colosseum', type:'landmark', emoji:'🏟️', cost:18, duration:2, description:"The ancient world's greatest arena — 2,000 years old, still awe-inspiring.", coordinates:[41.8902,12.4922], tags:['UNESCO','Ancient'], bestTime:'morning', rating:4.9 },
      { id:'a_rom_2', name:'Vatican Museums & Sistine Chapel', type:'culture', emoji:'🎨', cost:20, duration:3, description:"Michelangelo's Sistine Chapel ceiling — book ahead!", coordinates:[41.9065,12.4534], tags:['UNESCO','Art'], bestTime:'morning', rating:4.9 },
      { id:'a_rom_3', name:'Trevi Fountain', type:'landmark', emoji:'⛲', cost:0, duration:1, description:'Throw a coin, make a wish, come back to Rome. Free and breathtaking.', coordinates:[41.9009,12.4833], tags:['Iconic','Free'], bestTime:'evening', rating:4.7 },
      { id:'a_rom_4', name:'Roman Forum & Palatine Hill', type:'culture', emoji:'🏛️', cost:16, duration:2.5, description:"Walk where Julius Caesar walked — the heart of ancient Rome.", coordinates:[41.8925,12.4853], tags:['Ancient','History'], bestTime:'morning', rating:4.7 },
      { id:'a_rom_5', name:'Borghese Gallery', type:'culture', emoji:'🖼️', cost:22, duration:2, description:"Bernini's masterpieces — Apollo and Daphne will take your breath away.", coordinates:[41.9143,12.4921], tags:['Art','Bernini'], bestTime:'afternoon', rating:4.9 },
      { id:'a_rom_6', name:'The Pantheon', type:'landmark', emoji:'⛩️', cost:5, duration:1, description:'A perfect 2,000-year-old dome open to the sky — the best-preserved ancient building.', coordinates:[41.8986,12.4769], tags:['Ancient','Architecture'], bestTime:'morning', rating:4.8 },
      { id:'a_rom_7', name:'Piazza Navona', type:'culture', emoji:'🎭', cost:0, duration:1.5, description:"Rome's most theatrical baroque square — Bernini's Fountain of Four Rivers.", coordinates:[41.8992,12.4731], tags:['Free','Baroque'], bestTime:'evening', rating:4.6 },
      { id:'a_rom_8', name:'Trastevere Night Walk', type:'activity', emoji:'🌙', cost:0, duration:2, description:"Rome's most charming neighborhood after dark — cobblestones and ivy-covered walls.", coordinates:[41.8890,12.4672], tags:['Free','Nightlife'], bestTime:'evening', rating:4.7 },
      { id:'a_rom_9', name:'Gelato Tour', type:'food', emoji:'🍦', cost:15, duration:1.5, description:'Sample the best artisanal gelato in Rome — pistachio, stracciatella, and seasonal specials.', coordinates:[41.9003,12.4799], tags:['Food','Italian'], bestTime:'afternoon', rating:4.8 },
      { id:'a_rom_10', name:'Cacio e Pepe Dinner', type:'food', emoji:'🍝', cost:35, duration:2, description:"Rome's signature pasta at a proper trattoria — simple, perfect, life-changing.", coordinates:[41.8922,12.4730], tags:['Italian','Pasta'], bestTime:'evening', rating:4.9 }
    ]
  },

  dubai: {
    id:'dubai', name:'Dubai', country:'UAE', region:'middleeast',
    currency:'USD', symbol:'$', flag:'🇦🇪',
    tagline:'Where the Future is Now',
    description:"World records, desert sunsets, gold souks, and the planet's most audacious skyline.",
    coordinates:[25.2048,55.2708], zoom:12,
    gradient:'linear-gradient(135deg,#1C1917 0%,#78350F 60%,#D97706 100%)',
    accentColor:'#F59E0B',
    tags:['Luxury','Desert','Skyline','Shopping'],
    flights:{ budget:600, mid:950, luxury:3500, note:'Round trip from US cities' },
    hotels:[
      { id:'h_dxb_1', name:'Burj Al Arab', stars:7, pricePerNight:2800, tier:'luxury', description:"The world's most iconic hotel — a sail-shaped tower on its own artificial island.", amenities:['Private Beach','Helicopter Pad','Butler','9 Restaurants'], coordinates:[25.1412,55.1853] },
      { id:'h_dxb_2', name:'Address Downtown Dubai', stars:5, pricePerNight:450, tier:'luxury', description:'Stunning hotel with direct views of Burj Khalifa and the Dubai Fountain.', amenities:['Infinity Pool','Spa','Fine Dining','Fountain Views'], coordinates:[25.1922,55.2733] },
      { id:'h_dxb_3', name:'Rove Downtown', stars:3, pricePerNight:120, tier:'mid', description:'Modern, hip, and extremely well located — best value in Dubai.', amenities:['Pool','Gym','Café','Bike Rental'], coordinates:[25.2000,55.2700] },
      { id:'h_dxb_4', name:'Zabeel House Mini', stars:3, pricePerNight:80, tier:'budget', description:'Boutique micro-hotel in Al Seef with great design and canal views.', amenities:['Café','WiFi','Air Conditioning'], coordinates:[25.2325,55.3100] }
    ],
    attractions:[
      { id:'a_dxb_1', name:'Burj Khalifa Observation Deck', type:'landmark', emoji:'🏙️', cost:35, duration:2, description:"The world's tallest building — observation deck on floor 124 with 360° views.", coordinates:[25.1972,55.2744], tags:["World's Tallest",'Views'], bestTime:'evening', rating:4.8 },
      { id:'a_dxb_2', name:'Desert Safari with BBQ', type:'activity', emoji:'🐪', cost:85, duration:6, description:'Dune bashing, camel riding, sandboarding, and a Bedouin BBQ under the stars.', coordinates:[24.9857,55.3575], tags:['Desert','Adventure'], bestTime:'afternoon', rating:4.9 },
      { id:'a_dxb_3', name:'Museum of the Future', type:'culture', emoji:'🔮', cost:30, duration:2, description:"The most beautiful building on Earth — an immersive vision of 2071.", coordinates:[25.2197,55.2816], tags:['Architecture','Innovation'], bestTime:'morning', rating:4.8 },
      { id:'a_dxb_4', name:'Dubai Mall & Aquarium', type:'shopping', emoji:'🛍️', cost:25, duration:3, description:"The world's largest shopping mall — aquarium, ice rink, and indoor waterfall.", coordinates:[25.1981,55.2796], tags:['Shopping','Aquarium'], bestTime:'afternoon', rating:4.4 },
      { id:'a_dxb_5', name:'Dubai Fountain Show', type:'activity', emoji:'⛲', cost:0, duration:1, description:"The world's largest dancing fountain — 500m of jets choreographed to music.", coordinates:[25.1954,55.2744], tags:['Free','Spectacular'], bestTime:'evening', rating:4.8 },
      { id:'a_dxb_6', name:'Gold & Spice Souks', type:'culture', emoji:'✨', cost:0, duration:2, description:'The old Dubai — glittering gold market and fragrant spice souk in Deira.', coordinates:[25.2714,55.3025], tags:['Culture','Free'], bestTime:'morning', rating:4.6 },
      { id:'a_dxb_7', name:'Palm Jumeirah Drive', type:'landmark', emoji:'🌴', cost:0, duration:2.5, description:'Drive along the iconic palm-shaped island — the engineering wonder of the world.', coordinates:[25.1124,55.1390], tags:['Iconic','Architecture'], bestTime:'afternoon', rating:4.5 },
      { id:'a_dxb_8', name:'Dubai Frame', type:'landmark', emoji:'🖼️', cost:12, duration:1.5, description:'A giant picture frame bridging old and new Dubai — glass-floored walkway.', coordinates:[25.2352,55.3005], tags:['Architecture','Views'], bestTime:'morning', rating:4.5 },
      { id:'a_dxb_9', name:'Dubai Creek Abra Ride', type:'activity', emoji:'⛵', cost:3, duration:1, description:'Cross Dubai Creek on a traditional wooden abra — cheapest authentic experience.', coordinates:[25.2622,55.3022], tags:['Authentic','Cheap'], bestTime:'morning', rating:4.5 },
      { id:'a_dxb_10', name:'Rooftop Dinner, Dubai Marina', type:'food', emoji:'🍽️', cost:120, duration:2.5, description:'World-class cuisine with a jaw-dropping Marina view — the ultimate Dubai dinner.', coordinates:[25.0811,55.1408], tags:['Fine Dining','Views'], bestTime:'evening', rating:4.7 }
    ]
  },

  bali: {
    id:'bali', name:'Bali', country:'Indonesia', region:'asia',
    currency:'USD', symbol:'$', flag:'🇮🇩',
    tagline:'The Island of Gods',
    description:"Sacred temples, emerald rice terraces, surf, yoga, and the world's best value paradise.",
    coordinates:[-8.3405,115.0920], zoom:11,
    gradient:'linear-gradient(135deg,#064E3B 0%,#059669 55%,#34D399 100%)',
    accentColor:'#059669',
    tags:['Temples','Surfing','Yoga','Nature'],
    flights:{ budget:700, mid:1100, luxury:3000, note:'Round trip from US, via Asia' },
    hotels:[
      { id:'h_bal_1', name:'COMO Uma Ubud', stars:5, pricePerNight:480, tier:'luxury', description:'Jungle villas with private plunge pools and rice terrace views.', amenities:['Infinity Pool','Spa','Yoga','Fine Dining'], coordinates:[-8.5069,115.2625] },
      { id:'h_bal_2', name:'Alaya Resort Ubud', stars:5, pricePerNight:200, tier:'luxury', description:'Stunning boutique resort with private pool villas and Balinese design.', amenities:['Pool Villas','Spa','Restaurant','Yoga'], coordinates:[-8.5080,115.2640] },
      { id:'h_bal_3', name:'The Layar Seminyak', stars:4, pricePerNight:130, tier:'mid', description:'Gorgeous villa resort walking distance to Seminyak beach and nightlife.', amenities:['Private Pool','Breakfast','Spa','Bar'], coordinates:[-8.6878,115.1519] },
      { id:'h_bal_4', name:'Bamboo Bali Hostel', stars:2, pricePerNight:20, tier:'budget', description:'Zen bamboo hostel in Canggu — great surf and café culture.', amenities:['Pool','Café','Surf Lessons','Bike Rental'], coordinates:[-8.6569,115.1313] }
    ],
    attractions:[
      { id:'a_bal_1', name:'Tegallalang Rice Terraces', type:'nature', emoji:'🌾', cost:5, duration:2, description:"Bali's most famous rice paddies — cascading green terraces for 1,000 years.", coordinates:[-8.4312,115.2778], tags:['Nature','UNESCO'], bestTime:'morning', rating:4.8 },
      { id:'a_bal_2', name:'Tanah Lot Temple', type:'culture', emoji:'⛩️', cost:4, duration:2, description:"Bali's most sacred sea temple at sunset — perched on a rock in the ocean.", coordinates:[-8.6208,115.0869], tags:['Temple','Sunset'], bestTime:'evening', rating:4.8 },
      { id:'a_bal_3', name:'Sacred Monkey Forest', type:'nature', emoji:'🐒', cost:5, duration:1.5, description:'Ancient temple complex inhabited by 700 long-tailed macaques.', coordinates:[-8.5186,115.2596], tags:['Wildlife','Temple'], bestTime:'morning', rating:4.5 },
      { id:'a_bal_4', name:'Mount Batur Sunrise Trek', type:'activity', emoji:'🌋', cost:35, duration:5, description:'3am start to hike an active volcano — summit at sunrise above the clouds.', coordinates:[-8.2415,115.3751], tags:['Trekking','Volcano'], bestTime:'morning', rating:4.9 },
      { id:'a_bal_5', name:'Uluwatu & Kecak Fire Dance', type:'culture', emoji:'🔥', cost:8, duration:2.5, description:'Clifftop temple at sunset followed by the haunting Kecak fire dance.', coordinates:[-8.8291,115.0849], tags:['Temple','Dance'], bestTime:'evening', rating:4.9 },
      { id:'a_bal_6', name:'Ubud Cooking Class', type:'food', emoji:'🍲', cost:35, duration:4, description:'Market visit + cook a 5-dish Balinese feast. Best meal on the trip.', coordinates:[-8.5070,115.2630], tags:['Food','Culture'], bestTime:'morning', rating:4.8 },
      { id:'a_bal_7', name:'Seminyak Sunset Beach', type:'nature', emoji:'🌅', cost:0, duration:2.5, description:'Watch the sun drop into the Indian Ocean — beach clubs and cold Bintang.', coordinates:[-8.6883,115.1534], tags:['Sunset','Beach','Free'], bestTime:'evening', rating:4.7 },
      { id:'a_bal_8', name:'Tirta Empul Holy Spring', type:'culture', emoji:'💧', cost:4, duration:1.5, description:'1,000-year-old spring temple where Balinese Hindus purify themselves.', coordinates:[-8.4155,115.3132], tags:['Temple','Spiritual'], bestTime:'morning', rating:4.6 },
      { id:'a_bal_9', name:'Traditional Balinese Massage', type:'activity', emoji:'💆', cost:20, duration:2, description:'A 2-hour traditional Balinese massage — deep tissue, flower bath, pure bliss.', coordinates:[-8.5069,115.2625], tags:['Wellness','Value'], bestTime:'afternoon', rating:4.9 },
      { id:'a_bal_10', name:'Warung Street Food Tour', type:'food', emoji:'🍛', cost:10, duration:2, description:'Eat at local warungs — nasi campur and fresh coconuts for under $3 a meal.', coordinates:[-8.5090,115.2650], tags:['Food','Local','Cheap'], bestTime:'afternoon', rating:4.8 }
    ]
  },

  amsterdam: {
    id:'amsterdam', name:'Amsterdam', country:'Netherlands', region:'europe',
    currency:'EUR', symbol:'€', flag:'🇳🇱',
    tagline:'Venice of the North',
    description:'Golden Age canals, world-class museums, liberal culture, and the best cycling city on Earth.',
    coordinates:[52.3676,4.9041], zoom:13,
    gradient:'linear-gradient(135deg,#0F172A 0%,#0369A1 55%,#38BDF8 100%)',
    accentColor:'#0369A1',
    tags:['Canals','Museums','Cycling','Culture'],
    flights:{ budget:380, mid:620, luxury:2000, note:'Round trip from US cities' },
    hotels:[
      { id:'h_ams_1', name:'Waldorf Astoria Amsterdam', stars:5, pricePerNight:580, tier:'luxury', description:'Six 17th-century canal houses merged into one — the most beautiful hotel in the Netherlands.', amenities:['Spa','Michelin Restaurant','Canal Views','Bar'], coordinates:[52.3641,4.8904] },
      { id:'h_ams_2', name:'INK Hotel Amsterdam', stars:4, pricePerNight:220, tier:'luxury', description:'A former newspaper printing house transformed into a stunning boutique hotel.', amenities:['Bar','Restaurant','Gym'], coordinates:[52.3744,4.8934] },
      { id:'h_ams_3', name:'Hotel V Nesplein', stars:4, pricePerNight:150, tier:'mid', description:'Design hotel walking distance to everything great in Amsterdam.', amenities:['Bar','Breakfast','Bike Rental'], coordinates:[52.3700,4.8950] },
      { id:'h_ams_4', name:'Stayokay Amsterdam Vondelpark', stars:2, pricePerNight:45, tier:'budget', description:"Charming hostel literally inside Vondelpark — Amsterdam's most beloved green space.", amenities:['Bar','Kitchen','Park Access'], coordinates:[52.3608,4.8768] }
    ],
    attractions:[
      { id:'a_ams_1', name:'Anne Frank House', type:'culture', emoji:'📖', cost:16, duration:2, description:"The hidden annex where Anne Frank wrote her diary — one of Europe's most moving experiences.", coordinates:[52.3752,4.8840], tags:['History','UNESCO'], bestTime:'morning', rating:4.8 },
      { id:'a_ams_2', name:'Rijksmuseum', type:'culture', emoji:'🎨', cost:20, duration:3, description:"The Netherlands' greatest museum — Rembrandt, Vermeer, and the Dutch Golden Age.", coordinates:[52.3600,4.8852], tags:['Art','Museum'], bestTime:'morning', rating:4.9 },
      { id:'a_ams_3', name:'Van Gogh Museum', type:'culture', emoji:'🌻', cost:21, duration:2, description:"200 paintings, 500 drawings — the world's most comprehensive Van Gogh collection.", coordinates:[52.3584,4.8811], tags:['Art','Museum'], bestTime:'afternoon', rating:4.8 },
      { id:'a_ams_4', name:'Canal Boat Tour', type:'activity', emoji:'🚤', cost:16, duration:1.5, description:'See Amsterdam from the water — 165 canals, 1,281 bridges, and merchant houses.', coordinates:[52.3700,4.8950], tags:['Canal','Views'], bestTime:'afternoon', rating:4.7 },
      { id:'a_ams_5', name:'Vondelpark Cycling', type:'nature', emoji:'🚲', cost:12, duration:3, description:'Rent a bike and cycle through Amsterdam like a local — Vondelpark and canal rings.', coordinates:[52.3563,4.8680], tags:['Cycling','Park'], bestTime:'morning', rating:4.7 },
      { id:'a_ams_6', name:'Jordaan Neighborhood', type:'culture', emoji:'🏘️', cost:0, duration:2, description:"Amsterdam's most charming neighborhood — boutique shops and brown cafés.", coordinates:[52.3731,4.8811], tags:['Free','Cafes'], bestTime:'afternoon', rating:4.7 },
      { id:'a_ams_7', name:'Stedelijk Museum', type:'culture', emoji:'🖼️', cost:18, duration:2, description:'World-class modern and contemporary art — Mondrian, Warhol, and installations.', coordinates:[52.3582,4.8797], tags:['Modern Art','Museum'], bestTime:'afternoon', rating:4.6 },
      { id:'a_ams_8', name:'Albert Cuyp Market', type:'food', emoji:'🧀', cost:15, duration:1.5, description:'Dutch cheese, stroopwafels, fresh herring, and flowers.', coordinates:[52.3559,4.8944], tags:['Market','Food'], bestTime:'morning', rating:4.5 },
      { id:'a_ams_9', name:'Heineken Experience', type:'activity', emoji:'🍺', cost:23, duration:2, description:'The original brewery turned immersive beer experience with free drinks.', coordinates:[52.3569,4.8918], tags:['Beer','Experience'], bestTime:'afternoon', rating:4.3 },
      { id:'a_ams_10', name:'Dutch Dinner & Jenever Bar', type:'food', emoji:'🥃', cost:45, duration:2.5, description:'Brown café dinner + Dutch genever gin at a 400-year-old tasting room.', coordinates:[52.3721,4.8966], tags:['Food','Gin'], bestTime:'evening', rating:4.6 }
    ]
  },

  santorini: {
    id:'santorini', name:'Santorini', country:'Greece', region:'europe',
    currency:'EUR', symbol:'€', flag:'🇬🇷',
    tagline:'Heaven on Earth',
    description:'Volcanic caldera views, blue-domed churches, black sand beaches, and the world\'s best sunsets.',
    coordinates:[36.3932,25.4615], zoom:12,
    gradient:'linear-gradient(135deg,#1E40AF 0%,#3B82F6 55%,#93C5FD 100%)',
    accentColor:'#3B82F6',
    tags:['Sunsets','Views','Beaches','Romance'],
    flights:{ budget:550, mid:850, luxury:2500, note:'Round trip, often via Athens' },
    hotels:[
      { id:'h_san_1', name:'Canaves Oia Suites', stars:5, pricePerNight:900, tier:'luxury', description:"Clifftop Oia — private plunge pools with the most famous sunset view on Earth.", amenities:['Infinity Pool','Spa','Sunset Views','Butler'], coordinates:[36.4617,25.3754] },
      { id:'h_san_2', name:'Mystique Hotel', stars:5, pricePerNight:600, tier:'luxury', description:'Carved into the volcanic cliffside with infinity pools over the caldera.', amenities:['Infinity Pool','Spa','Cliffside Bar','Caldera Views'], coordinates:[36.4626,25.3767] },
      { id:'h_san_3', name:'Kafieris Blue Hotel', stars:4, pricePerNight:180, tier:'mid', description:'Beautiful caldera views at a fraction of the luxury price.', amenities:['Pool','Breakfast','Bar','Views'], coordinates:[36.4360,25.3960] },
      { id:'h_san_4', name:'Galini Pension', stars:3, pricePerNight:70, tier:'budget', description:'Simple, charming pension with friendly owners and great island value.', amenities:['Terrace','Breakfast','WiFi'], coordinates:[36.3932,25.4615] }
    ],
    attractions:[
      { id:'a_san_1', name:'Oia Sunset', type:'nature', emoji:'🌅', cost:0, duration:2, description:"The world's most famous sunset — the whole island gathers to watch the sun melt into the caldera.", coordinates:[36.4617,25.3754], tags:['Iconic','Free','Sunset'], bestTime:'evening', rating:5.0 },
      { id:'a_san_2', name:'Caldera Rim Hike (Fira–Oia)', type:'activity', emoji:'🥾', cost:0, duration:4, description:'The most spectacular hike in Europe — 10km along the volcanic caldera rim.', coordinates:[36.4178,25.4329], tags:['Hiking','Views','Free'], bestTime:'morning', rating:4.8 },
      { id:'a_san_3', name:'Red Beach', type:'nature', emoji:'🏖️', cost:0, duration:2, description:'Dramatic volcanic red cliffs tumbling into turquoise water — unlike any beach on Earth.', coordinates:[36.3483,25.3946], tags:['Beach','Volcanic','Free'], bestTime:'morning', rating:4.6 },
      { id:'a_san_4', name:'Akrotiri Ancient City', type:'culture', emoji:'🏛️', cost:14, duration:2, description:"The 'Minoan Pompeii' — a Bronze Age city preserved under ash for 3,600 years.", coordinates:[36.3520,25.4032], tags:['Ancient','History'], bestTime:'morning', rating:4.7 },
      { id:'a_san_5', name:'Caldera Sailing Tour', type:'activity', emoji:'⛵', cost:30, duration:4, description:'Sail to hot springs volcanic island, swim in mineral waters, and snorkel.', coordinates:[36.4027,25.3870], tags:['Sailing','Volcanic'], bestTime:'morning', rating:4.8 },
      { id:'a_san_6', name:'Fira Village Exploration', type:'culture', emoji:'🏘️', cost:0, duration:2, description:"The island's capital — Orthodox Cathedral, local tavernas, and caldera views.", coordinates:[36.4178,25.4329], tags:['Village','Free'], bestTime:'afternoon', rating:4.5 },
      { id:'a_san_7', name:'Wine Tasting at Domaine Sigalas', type:'food', emoji:'🍷', cost:35, duration:2, description:"Santorini's volcanic soil produces extraordinary Assyrtiko white wine.", coordinates:[36.4420,25.3940], tags:['Wine','Local'], bestTime:'afternoon', rating:4.7 },
      { id:'a_san_8', name:'Perissa Black Sand Beach', type:'nature', emoji:'⛱️', cost:0, duration:3, description:"Santorini's most popular beach — dramatic black volcanic sand.", coordinates:[36.3680,25.4791], tags:['Beach','Free'], bestTime:'afternoon', rating:4.5 },
      { id:'a_san_9', name:'Greek Breakfast with Caldera View', type:'food', emoji:'🥗', cost:18, duration:1.5, description:'Greek yogurt, honey, feta omelette and orange juice with the view of a lifetime.', coordinates:[36.4178,25.4300], tags:['Food','Views'], bestTime:'morning', rating:4.7 },
      { id:'a_san_10', name:'Seafood Dinner in Ammoudi Bay', type:'food', emoji:'🦞', cost:70, duration:2.5, description:'Grilled octopus and lobster right above the water at Ammoudi Bay.', coordinates:[36.4617,25.3711], tags:['Seafood','Romantic'], bestTime:'evening', rating:4.9 }
    ]
  },

  prague: {
    id:'prague', name:'Prague', country:'Czech Republic', region:'europe',
    currency:'EUR', symbol:'€', flag:'🇨🇿',
    tagline:'The City of a Hundred Spires',
    description:"Fairy-tale Gothic architecture, medieval castles, world's best beer, and incredibly low prices.",
    coordinates:[50.0755,14.4378], zoom:13,
    gradient:'linear-gradient(135deg,#312E81 0%,#4F46E5 55%,#818CF8 100%)',
    accentColor:'#4F46E5',
    tags:['Architecture','History','Beer','Romance'],
    flights:{ budget:450, mid:700, luxury:1800, note:'Round trip from US cities' },
    hotels:[
      { id:'h_prg_1', name:'Four Seasons Prague', stars:5, pricePerNight:450, tier:'luxury', description:'Overlooking the Vltava River and Charles Bridge — arguably Europe\'s most beautiful hotel setting.', amenities:['Spa','Restaurant','River Views','Bar'], coordinates:[50.0887,14.4139] },
      { id:'h_prg_2', name:'Hotel Josef Prague', stars:4, pricePerNight:180, tier:'luxury', description:'Iconic minimalist design hotel in Old Town — Eva Jiricna designed this gem.', amenities:['Pool','Gym','Bar'], coordinates:[50.0890,14.4249] },
      { id:'h_prg_3', name:'Hotel Hastal Prague', stars:4, pricePerNight:110, tier:'mid', description:'Charming boutique hotel in Old Town with gorgeous Art Nouveau details.', amenities:['Bar','Breakfast','Concierge'], coordinates:[50.0884,14.4213] },
      { id:'h_prg_4', name:'Mosaic House', stars:3, pricePerNight:50, tier:'budget', description:'Eco-friendly design hostel with a legendary rooftop and private rooms.', amenities:['Rooftop Bar','Kitchen','Lounge'], coordinates:[50.0786,14.4091] }
    ],
    attractions:[
      { id:'a_prg_1', name:'Prague Castle', type:'landmark', emoji:'🏰', cost:14, duration:3, description:"The world's largest ancient castle — Gothic Cathedral, palaces, and panoramic views.", coordinates:[50.0909,14.4019], tags:['Castle','UNESCO'], bestTime:'morning', rating:4.8 },
      { id:'a_prg_2', name:'Charles Bridge at Dawn', type:'landmark', emoji:'🌉', cost:0, duration:1.5, description:"The most beautiful bridge in Europe — 30 Baroque statues, best at 5am.", coordinates:[50.0865,14.4115], tags:['Iconic','Free'], bestTime:'morning', rating:4.9 },
      { id:'a_prg_3', name:'Old Town Square & Astronomical Clock', type:'culture', emoji:'⏰', cost:0, duration:1.5, description:'Prague\'s magical heart — a 600-year-old clock that performs hourly.', coordinates:[50.0871,14.4213], tags:['Free','Medieval'], bestTime:'morning', rating:4.7 },
      { id:'a_prg_4', name:'Josefov Jewish Quarter', type:'culture', emoji:'✡️', cost:16, duration:2.5, description:'Six synagogues and the Old Jewish Cemetery — profoundly moving history.', coordinates:[50.0907,14.4188], tags:['History','UNESCO'], bestTime:'morning', rating:4.7 },
      { id:'a_prg_5', name:'Petřín Hill & Lookout Tower', type:'nature', emoji:'🌿', cost:5, duration:2, description:'A forested hill in Prague with a miniature Eiffel Tower and city panorama.', coordinates:[50.0815,14.3933], tags:['Views','Park'], bestTime:'afternoon', rating:4.5 },
      { id:'a_prg_6', name:'Kafka Museum', type:'culture', emoji:'📚', cost:12, duration:1.5, description:"A surreal tribute to Prague's most famous son — dark, atmospheric, Kafkaesque.", coordinates:[50.0890,14.4097], tags:['Literature','Museum'], bestTime:'afternoon', rating:4.3 },
      { id:'a_prg_7', name:'Czech Beer Hall Evening', type:'food', emoji:'🍺', cost:15, duration:2.5, description:"World's best lager for less than €2 a pint in a classic Prague beer hall.", coordinates:[50.0740,14.4141], tags:['Beer','Local'], bestTime:'evening', rating:4.8 },
      { id:'a_prg_8', name:'Vyšehrad Fortress', type:'landmark', emoji:'🏯', cost:2, duration:2, description:'Ancient fortress on a cliff — cemetery of Czech greats and stunning views.', coordinates:[50.0649,14.4186], tags:['History','Views'], bestTime:'afternoon', rating:4.6 },
      { id:'a_prg_9', name:'Trdelník Chimney Cakes', type:'food', emoji:'🥐', cost:5, duration:0.5, description:"Prague's famous street pastry — warm dough in sugar and cinnamon.", coordinates:[50.0871,14.4213], tags:['Food','Street Food'], bestTime:'afternoon', rating:4.3 },
      { id:'a_prg_10', name:'Prague Jazz & Dinner', type:'activity', emoji:'🎷', cost:50, duration:3, description:'Jazz has deep roots in Prague — dinner and live jazz in a candlelit cellar.', coordinates:[50.0852,14.4194], tags:['Music','Dinner'], bestTime:'evening', rating:4.7 }
    ]
  },

  lisbon: {
    id:'lisbon', name:'Lisbon', country:'Portugal', region:'europe',
    currency:'EUR', symbol:'€', flag:'🇵🇹',
    tagline:"Europe's Most Underrated Capital",
    description:'Seven hills, ancient trams, pastel de nata, fado music, and the Atlantic at your door.',
    coordinates:[38.7223,-9.1393], zoom:13,
    gradient:'linear-gradient(135deg,#9A3412 0%,#EA580C 55%,#FB923C 100%)',
    accentColor:'#EA580C',
    tags:['Fado','Trams','History','Food'],
    flights:{ budget:350, mid:580, luxury:1800, note:'Round trip from US cities' },
    hotels:[
      { id:'h_lis_1', name:'Bairro Alto Hotel', stars:5, pricePerNight:380, tier:'luxury', description:'The most loved luxury hotel in Lisbon — rooftop terrace with panoramic city views.', amenities:['Rooftop Pool','Spa','Michelin Bar','Views'], coordinates:[38.7139,-9.1432] },
      { id:'h_lis_2', name:'Verride Palácio Santa Catarina', stars:5, pricePerNight:320, tier:'luxury', description:'An 18th-century palace with 19 rooms and Tagus river views.', amenities:['Pool','Terrace','Restaurant','Views'], coordinates:[38.7109,-9.1425] },
      { id:'h_lis_3', name:'LX Boutique Hotel', stars:4, pricePerNight:120, tier:'mid', description:'Chic boutique hotel in hip Cais do Sodré, near Time Out Market.', amenities:['Bar','Terrace','Breakfast'], coordinates:[38.7064,-9.1447] },
      { id:'h_lis_4', name:'Home Lisbon Hostel', stars:3, pricePerNight:40, tier:'budget', description:'Multi-award-winning hostel in the heart of Alfama — famous family atmosphere.', amenities:['Common Room','Bar','Tours'], coordinates:[38.7143,-9.1367] }
    ],
    attractions:[
      { id:'a_lis_1', name:'Alfama & Fado Night', type:'culture', emoji:'🎵', cost:35, duration:3, description:"Lisbon's oldest neighborhood — winding alleys and live fado in a tiny restaurant.", coordinates:[38.7139,-9.1282], tags:['Culture','Music'], bestTime:'evening', rating:4.9 },
      { id:'a_lis_2', name:'Jerónimos Monastery', type:'landmark', emoji:'⛪', cost:10, duration:2, description:"Portugal's greatest monument — stunning Manueline cloister.", coordinates:[38.6979,-9.2063], tags:['UNESCO','Architecture'], bestTime:'morning', rating:4.8 },
      { id:'a_lis_3', name:'Tram 28 Ride', type:'activity', emoji:'🚃', cost:3, duration:1.5, description:"Lisbon's legendary yellow tram weaving through seven hills.", coordinates:[38.7166,-9.1399], tags:['Iconic','Experience'], bestTime:'morning', rating:4.6 },
      { id:'a_lis_4', name:'Belém Tower', type:'landmark', emoji:'🗼', cost:8, duration:2, description:'The 16th-century tower where Vasco da Gama departed for India.', coordinates:[38.6916,-9.2160], tags:['UNESCO','History'], bestTime:'morning', rating:4.7 },
      { id:'a_lis_5', name:'LX Factory & Market', type:'culture', emoji:'🏭', cost:0, duration:2, description:'Converted factory with art studios, restaurants, and vintage shops.', coordinates:[38.7046,-9.1756], tags:['Culture','Free'], bestTime:'afternoon', rating:4.6 },
      { id:'a_lis_6', name:'Sintra Day Trip', type:'nature', emoji:'🏰', cost:25, duration:6, description:'UNESCO village of fairy-tale palaces in misty hills — 40min from Lisbon.', coordinates:[38.7975,-9.3972], tags:['UNESCO','Day Trip'], bestTime:'morning', rating:4.9 },
      { id:'a_lis_7', name:'Time Out Market', type:'food', emoji:'🦐', cost:20, duration:2, description:"The world's best food hall — 35 of Lisbon's top chefs under one roof.", coordinates:[38.7064,-9.1455], tags:['Food','Market'], bestTime:'afternoon', rating:4.7 },
      { id:'a_lis_8', name:'Pastéis de Belém', type:'food', emoji:'🥐', cost:5, duration:0.5, description:"The original pastel de nata — fresh from the oven since 1837. The best thing you'll eat.", coordinates:[38.6967,-9.2040], tags:['Food','Iconic'], bestTime:'morning', rating:4.9 },
      { id:'a_lis_9', name:'Miradouro da Graça Sunset', type:'nature', emoji:'🌇', cost:0, duration:1, description:"Lisbon's most stunning viewpoint — watch the city turn gold at sunset.", coordinates:[38.7186,-9.1276], tags:['Views','Sunset','Free'], bestTime:'evening', rating:4.7 },
      { id:'a_lis_10', name:'Portuguese Wine Tasting', type:'food', emoji:'🍷', cost:40, duration:2, description:"Portugal's most underrated wines — a guided tasting in a converted cellar.", coordinates:[38.7160,-9.1450], tags:['Wine','Culture'], bestTime:'afternoon', rating:4.7 }
    ]
  },

  maldives: {
    id:'maldives', name:'Maldives', country:'Maldives', region:'ocean',
    currency:'USD', symbol:'$', flag:'🇲🇻',
    tagline:'Paradise Found',
    description:'Crystal-clear lagoons, overwater bungalows, house reefs, and the purest water on Earth.',
    coordinates:[4.1755,73.5093], zoom:9,
    gradient:'linear-gradient(135deg,#0E7490 0%,#06B6D4 55%,#67E8F9 100%)',
    accentColor:'#06B6D4',
    tags:['Overwater','Snorkeling','Luxury','Romance'],
    flights:{ budget:900, mid:1400, luxury:4000, note:'Round trip, often via Colombo or Dubai' },
    hotels:[
      { id:'h_mdv_1', name:'Soneva Jani', stars:5, pricePerNight:2500, tier:'luxury', description:"The most extraordinary overwater villas in the world — private slides into the lagoon.", amenities:['Private Pool','Slide to Ocean','Spa','Observatory'], coordinates:[5.6462,73.4057] },
      { id:'h_mdv_2', name:'COMO Maalifushi', stars:5, pricePerNight:1200, tier:'luxury', description:'Intimate 65-villa resort with world-class diving and untouched reefs.', amenities:['Overwater Villas','Dive Center','Spa','Restaurant'], coordinates:[2.1827,73.0960] },
      { id:'h_mdv_3', name:'Reethi Beach Resort', stars:4, pricePerNight:350, tier:'mid', description:'Beautiful island resort with stunning house reef accessible from the beach.', amenities:['Pool','Reef','Dive Center','Restaurant'], coordinates:[5.7100,73.3700] },
      { id:'h_mdv_4', name:'Malahini Kuda Bandos', stars:3, pricePerNight:150, tier:'budget', description:'A rare affordable option — accessible by speedboat, with a good house reef.', amenities:['Beach','Dive Center','Restaurant'], coordinates:[4.2400,73.5800] }
    ],
    attractions:[
      { id:'a_mdv_1', name:'House Reef Snorkeling', type:'nature', emoji:'🐠', cost:0, duration:3, description:'Your resort\'s private reef — sea turtles, reef sharks, and neon fish. Free.', coordinates:[4.1755,73.5093], tags:['Snorkeling','Free','Wildlife'], bestTime:'morning', rating:5.0 },
      { id:'a_mdv_2', name:'Scuba Diving — Manta Point', type:'activity', emoji:'🦈', cost:80, duration:3, description:'Dive with manta rays and whale sharks — most concentrated marine life on Earth.', coordinates:[3.8500,72.8000], tags:['Diving','Wildlife'], bestTime:'morning', rating:5.0 },
      { id:'a_mdv_3', name:'Private Sandbank Picnic', type:'nature', emoji:'🏖️', cost:60, duration:3, description:'Speedboat to a deserted sandbank in the middle of the ocean — champagne, no one for miles.', coordinates:[4.2000,73.4500], tags:['Private','Romantic'], bestTime:'afternoon', rating:4.9 },
      { id:'a_mdv_4', name:'Dolphin Sunset Cruise', type:'activity', emoji:'🐬', cost:40, duration:2, description:'Spinner dolphins leap through golden water as the sun sets.', coordinates:[4.1755,73.5093], tags:['Dolphins','Sunset'], bestTime:'evening', rating:4.9 },
      { id:'a_mdv_5', name:'Malé City Tour', type:'culture', emoji:'🕌', cost:0, duration:3, description:"The world's smallest capital — colorful buildings, fish market, Blue Mosque.", coordinates:[4.1755,73.5093], tags:['Culture','Free'], bestTime:'morning', rating:4.2 },
      { id:'a_mdv_6', name:'Night Fishing with Locals', type:'activity', emoji:'🎣', cost:30, duration:3, description:'Traditional line fishing on a dhoni boat — then cook what you catch.', coordinates:[4.1755,73.5093], tags:['Local','Experience'], bestTime:'evening', rating:4.7 },
      { id:'a_mdv_7', name:'Bioluminescent Beach Night', type:'nature', emoji:'✨', cost:0, duration:1.5, description:'Waves glow electric blue at night — natural phenomenon of glowing plankton.', coordinates:[4.1755,73.5093], tags:['Nature','Magical','Free'], bestTime:'evening', rating:5.0 },
      { id:'a_mdv_8', name:'Overwater Spa Treatment', type:'activity', emoji:'💆', cost:120, duration:2, description:'90-minute massage in a spa perched over the turquoise lagoon — pure heaven.', coordinates:[4.1755,73.5093], tags:['Spa','Luxury'], bestTime:'afternoon', rating:5.0 },
      { id:'a_mdv_9', name:'Maldivian Cooking Class', type:'food', emoji:'🍛', cost:45, duration:2, description:'Learn to cook mas huni and fish curry with local spices.', coordinates:[4.1755,73.5093], tags:['Food','Culture'], bestTime:'morning', rating:4.5 },
      { id:'a_mdv_10', name:'Underwater Restaurant Dinner', type:'food', emoji:'🐟', cost:200, duration:2.5, description:'Dine 5 meters below the sea — sharks and rays swim past as you eat.', coordinates:[4.1755,73.5093], tags:['Unique','Luxury'], bestTime:'evening', rating:4.9 }
    ]
  }
};

// ─── LOOKUP HELPERS ──────────────────────────────────────────────────────────
const TYPE_COLORS = {
  landmark: { bg:'#EFF6FF', text:'#1D4ED8', border:'#BFDBFE' },
  nature:   { bg:'#F0FDF4', text:'#15803D', border:'#BBF7D0' },
  culture:  { bg:'#FAF5FF', text:'#7E22CE', border:'#E9D5FF' },
  food:     { bg:'#FFF7ED', text:'#C2410C', border:'#FED7AA' },
  activity: { bg:'#FFF1F2', text:'#BE123C', border:'#FECDD3' },
  shopping: { bg:'#F0FDFA', text:'#0F766E', border:'#99F6E4' }
};

const TYPE_LABELS = {
  landmark:'Landmark', nature:'Nature', culture:'Culture',
  food:'Food & Drink', activity:'Activity', shopping:'Shopping'
};

const REGIONS = {
  all:        { label:'All Destinations',   icon:'🌍' },
  europe:     { label:'Europe',             icon:'🇪🇺' },
  americas:   { label:'Americas',           icon:'🌎' },
  asia:       { label:'Asia',               icon:'🌏' },
  middleeast: { label:'Middle East',        icon:'🏙️' },
  ocean:      { label:'Islands & Oceans',   icon:'🏝️' }
};

// Budget tier helper
function getBudgetTier(amount) {
  if (amount < 1000)  return { label:'Backpacker', color:'#30D158', icon:'🎒' };
  if (amount < 3000)  return { label:'Budget Traveler', color:'#30D158', icon:'✈️' };
  if (amount < 7000)  return { label:'Mid-Range', color:'#0071E3', icon:'🧳' };
  if (amount < 15000) return { label:'Premium', color:'#AF52DE', icon:'⭐' };
  if (amount < 50000) return { label:'Luxury', color:'#FF9F0A', icon:'💎' };
  return { label:'Ultra Luxury', color:'#FF453A', icon:'👑' };
}

function sliderToBudget(v) { // v: 0-1000
  if (v === 0) return 0;
  const minLog = Math.log(500), maxLog = Math.log(1000000);
  return Math.round(Math.exp(minLog + (v / 1000) * (maxLog - minLog)));
}
function budgetToSlider(b) {
  if (b <= 0) return 0;
  const minLog = Math.log(500), maxLog = Math.log(1000000);
  return Math.round(((Math.log(Math.max(500,b)) - minLog) / (maxLog - minLog)) * 1000);
}
