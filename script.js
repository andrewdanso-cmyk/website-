const baseAnimeList = [
  {
    title: "Fullmetal Alchemist: Brotherhood",
    genre: "Action",
    mood: "Epic",
    rating: 9.8,
    tags: ["Adventure", "Drama"],
    blurb: "Two brothers sacrifice everything in pursuit of alchemy and forbidden knowledge. After a failed experiment, one loses his body while the other loses an arm, forcing them on a quest for redemption and the legendary Philosopher's Stone. A masterpiece of character development, moral complexity, and breathtaking action sequences.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/5-C5oDwh1r7v23.jpg",
    popularity: 950,
    favorites: 850,
    airing: false
  },
  {
    title: "Frieren: Beyond Journey's End",
    genre: "Fantasy",
    mood: "Heartfelt",
    rating: 9.5,
    tags: ["Adventure", "Emotional"],
    blurb: "A thousand-year journey in the aftermath of war. An elf warrior embarks on a melancholic quest across a post-apocalyptic continent, reflecting on loss, immortality, and what it truly means to live. Stunning visuals combine with a deeply philosophical narrative that will leave you contemplating life itself.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/114080-s69oCNiAl4Yf.jpg",
    popularity: 920,
    favorites: 880,
    airing: true
  },
  {
    title: "Death Note",
    genre: "Mystery",
    mood: "Mind-bending",
    rating: 9.3,
    tags: ["Thriller", "Psychological"],
    blurb: "A brilliant student discovers a notebook that kills anyone whose name is written in it, sparking an epic psychological warfare game with a mysterious detective. Intense cat-and-mouse tactics, moral dilemmas, and incredible plot twists will keep you on the edge of your seat every episode.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/1535-2ySsqDw3pWX1.jpg",
    popularity: 980,
    favorites: 920,
    airing: false
  },
  {
    title: "Spy x Family",
    genre: "Comedy",
    mood: "Cozy",
    rating: 8.9,
    tags: ["Family", "Action"],
    blurb: "A secret government agency employs a lovable dysfunctional family—a spy, an assassin, and their daughter—to work together and prove they can function as a normal household. Heartfelt comedy mixed with action, emotional growth, and genuinely hilarious moments about found family and acceptance.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/98443-NbWx1S9QETCT.jpg",
    popularity: 900,
    favorites: 750,
    airing: true
  },
  {
    title: "Your Name",
    genre: "Romance",
    mood: "Heartfelt",
    rating: 9.1,
    tags: ["Drama", "Fantasy"],
    blurb: "Two teenagers discover they've mysteriously swapped bodies across time and space. As they desperately try to reconnect and save each other's lives, they uncover a supernatural phenomenon that could end the world. A visually stunning film with an emotional gut-punch and unforgettable storytelling.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/21519-SChf7gHYdvUl.jpg",
    popularity: 950,
    favorites: 900,
    airing: false
  },
  {
    title: "Attack on Titan",
    genre: "Action",
    mood: "Dark",
    rating: 9.6,
    tags: ["Drama", "Mystery"],
    blurb: "Humanity faces extinction from colossal humanoid titans that mysteriously appeared behind massive walls. When the walls finally break, a young man seeks revenge against the creatures while uncovering dark governmental secrets. Epic scale, shocking plot twists, and one of anime's best endings.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/16498-KFz1Q8f0rplc.jpg",
    popularity: 970,
    favorites: 910,
    airing: false
  },
  {
    title: "KonoSuba",
    genre: "Comedy",
    mood: "Cozy",
    rating: 8.7,
    tags: ["Fantasy", "Parody"],
    blurb: "An adventuring party discovers the main character is actually powerless, yet his determination and strategies save the day repeatedly. This hilarious parody of RPG tropes combines laugh-out-loud comedy with surprisingly heartfelt moments about friendship and perseverance.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/21995-rO3BfEr0FjH9.jpg",
    popularity: 850,
    favorites: 720,
    airing: false
  },
  {
    title: "Vinland Saga",
    genre: "Adventure",
    mood: "Epic",
    rating: 9.4,
    tags: ["Drama", "Historical"],
    blurb: "A powerful coming-of-age epic filled with depth, justice, and growth. Following a young warrior's journey from revenge-driven fighter to someone who questions the morality of violence itself. Beautifully animated with complex characters, brutal combat, and genuine emotional transformation.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/85690-Qib4VEjLLc8j.jpg",
    popularity: 890,
    favorites: 820,
    airing: false
  },
  {
    title: "Psycho-Pass",
    genre: "Sci-Fi",
    mood: "Dark",
    rating: 8.8,
    tags: ["Thriller", "Dystopian"],
    blurb: "In a dystopian future, a psychometric system measures citizens' psychological fitness and assigns them to roles. A newly-recruited inspector must hunt down criminals while questioning if this seemingly perfect system is actually just. Cerebral, thought-provoking, and incredibly stylish.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/13601-l7LzYF7WpfRd.jpg"
  },
  {
    title: "One Punch Man",
    genre: "Action",
    mood: "Epic",
    rating: 8.9,
    tags: ["Comedy", "Superhero"],
    blurb: "An unstoppable bald hero with unbeatable strength searches for a worthy opponent. Beneath the gag premise lies incredible fight choreography, character depth, emotional storytelling, and some of the best action animation in the medium.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/30276-dFxwwKISLdFR.jpg"
  },
  {
    title: "One Piece",
    genre: "Adventure",
    mood: "Epic",
    rating: 10,
    tags: ["Action", "Comedy"],
    blurb: "The greatest adventure ever told. Follow Luffy and his ragtag pirate crew across vast oceans in search of legendary treasure. Epic world-building, unforgettable characters, incredible fight scenes, and a story that celebrates dreams, friendship, and the pursuit of freedom.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/21-kLK8V0YXc1nQ.jpg"
  },
  {
    title: "Demon Slayer",
    genre: "Action",
    mood: "Epic",
    rating: 9.2,
    tags: ["Adventure", "Supernatural"],
    blurb: "A young swordsman trains in the Demon Slayer corps to avenge his family and save his demon sister. Jaw-dropping animation sequences, incredible choreography, emotional storytelling, and a beautiful soundtrack combine to create pure spectacle that emotionally moves you.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/101922-MNSv9qHltvEp.jpg"
  },
  {
    title: "Jujutsu Kaisen",
    genre: "Action",
    mood: "Dark",
    rating: 9.4,
    tags: ["Supernatural", "School"],
    blurb: "A high school student befriends a powerful curse and joins a secret organization that exorcises evil spirits. Stylish dark action, a charismatic protagonist, sharp humor, and complex mythology create an addictive show that builds toward phenomenal battles and character arcs.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/113415-8fpglFX4Q8cJ.jpg"
  },
  {
    title: "Toradora",
    genre: "Romance",
    mood: "Cozy",
    rating: 8.8,
    tags: ["Comedy", "School"],
    blurb: "Two high school rivals discover they're forced to live together, but when one protagonist reveals their true self, a romance unexpectedly blooms. Sweet, funny, and emotionally genuine with character growth that feels earned and meaningful throughout.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/14713-1aT59qgGFEZl.jpg"
  },
  {
    title: "A Silent Voice",
    genre: "Romance",
    mood: "Heartfelt",
    rating: 9.0,
    tags: ["Drama", "School"],
    blurb: "A deaf girl and a boy who bullied her in the past meet again years later. He seeks redemption while she learns to open her heart again. A touching, respectful portrayal of disability, forgiveness, and connection that will move you to tears.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/56606-Fj5T9PH5s8ov.jpg"
  },
  {
    title: "Haikyu!!",
    genre: "Sports",
    mood: "Epic",
    rating: 9.3,
    tags: ["School", "Team"],
    blurb: "A high school volleyball team rises from complete mediocrity to compete at the national championship level. Beyond the incredible matches, you'll find the most compelling character growth and team dynamics. Pure adrenaline, genuine laughs, and moments that will make you cheer.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/20583-X4cKjFXJKz5z.jpg"
  },
  {
    title: "Free!",
    genre: "Sports",
    mood: "Cozy",
    rating: 8.5,
    tags: ["School", "Friendship"],
    blurb: "Four high school swimmers reunite after years apart to pursue their dreams together. A beautiful exploration of friendship, competition, and personal growth wrapped in gorgeous animation and a stellar soundtrack that captures both joy and melancholy.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/16508-GgP1mKwBN1tU.jpg"
  },
  {
    title: "Kuroko's Basketball",
    genre: "Sports",
    mood: "Epic",
    rating: 8.8,
    tags: ["School", "Action"],
    blurb: "A seemingly powerless middle schooler joins an elite basketball team and discovers his talent for copying other players' moves. Watch supernatural-level basketball with incredible technique, intense team rivalries, and characters you'll genuinely care about defeating.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/11379-nJEDgQGSpIkw.jpg"
  },
  {
    title: "Food Wars!",
    genre: "Cooking",
    mood: "Epic",
    rating: 8.9,
    tags: ["School", "Comedy"],
    blurb: "Food is weaponized at an elite culinary academy where aspiring chefs battle through cooking duels for survival. Stylish presentation, over-the-top reactions, genuine passion for food, and surprising character depth beneath the spectacle create an incredibly fun series.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/20619-pEJ2MchS3Ijh.jpg"
  },
  {
    title: "Sweetness & Lightning",
    genre: "Cooking",
    mood: "Cozy",
    rating: 8.3,
    tags: ["Slice of Life", "Family"],
    blurb: "A single father struggles to care for his young daughter but discovers cooking becomes their bonding activity. Heartwarming, slice-of-life moments filled with gentle humor, genuine emotion, and the comfort of watching a parent and child grow together.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/32828-d8b5L2jJrGqr.jpg"
  },
  {
    title: "Horimiya",
    genre: "Romance",
    mood: "Cozy",
    rating: 8.7,
    tags: ["Comedy", "School"],
    blurb: "A girl popular at school but bullied at home meets a boy who has the opposite problem. When they discover each other's true selves, romance blooms between two teenagers nobody else truly knows. Wholesome, funny, and genuinely romantic without being saccharine.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/87425-pBjQfbVJIm5x.jpg"
  },
  {
    title: "Kaguya-sama: Love is War",
    genre: "Romance",
    mood: "Cozy",
    rating: 9.1,
    tags: ["Comedy", "School"],
    blurb: "Two genius high school students play mind games trying to get the other to confess their love first. An intellectual romantic comedy filled with comedic inner monologues, clever strategies, and moments of genuine tenderness that balance the mind-games perfectly.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/90674-9ybYLDBJFKvF.jpg"
  }
];

const animeList = [...baseAnimeList, ...buildExtendedRecommendations(), ...buildMoodBoostRecommendations()];

function buildMoodBoostRecommendations() {
  const extraTitles = [
    {
      title: "Monster",
      genre: "Mystery",
      mood: "Dark",
      rating: 9.7,
      tags: ["Psychological", "Thriller"],
      blurb: "A brilliant doctor is haunted by a patient whose life changed the course of his own future. This dark, cerebral thriller examines guilt, morality, and the long shadow of choices made in silence.",
      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/19-3k0GQ1M9A0Y4.jpg"
    },
    {
      title: "Serial Experiments Lain",
      genre: "Sci-Fi",
      mood: "Mind-bending",
      rating: 9.1,
      tags: ["Psychological", "Cyberpunk"],
      blurb: "A lonely schoolgirl becomes entangled in a digital world that may be more real than reality itself. A surreal, unsettling exploration of identity, communication, and consciousness.",
      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/339-8R0kA0lKq0f7.jpg"
    },
    {
      title: "Your Lie in April",
      genre: "Drama",
      mood: "Heartfelt",
      rating: 9.0,
      tags: ["Music", "Romance"],
      blurb: "A gifted pianist struggling with grief discovers hope and healing through an eccentric violinist. Beautifully emotional, intimate, and deeply human.",
      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/20627-5m7fK7F0tM3n.jpg"
    },
    {
      title: "Erased",
      genre: "Mystery",
      mood: "Mind-bending",
      rating: 8.7,
      tags: ["Thriller", "Drama"],
      blurb: "A young man with the ability to rewind time tries to prevent a series of tragedies by chasing clues in the past. A haunting mix of mystery, suspense, and emotional weight.",
      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/9253-YVQCFs1lVjzS.jpg"
    },
    {
      title: "Violet Evergarden",
      genre: "Drama",
      mood: "Heartfelt",
      rating: 9.0,
      tags: ["War", "Romance"],
      blurb: "After the war, an emotionally closed-off soldier takes on a new life as an auto-memory doll, learning how words can carry love, grief, and healing.",
      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/51205-ETTj7v7UQJ7l.jpg"
    },
    {
      title: "Parasyte: The Maxim",
      genre: "Sci-Fi",
      mood: "Dark",
      rating: 8.8,
      tags: ["Horror", "Action"],
      blurb: "A teenage boy merges with a terrifying alien parasite and must navigate a brutal world where survival means sacrificing humanity itself.",
      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/1816-4o7mXnQ6GIiP.jpg"
    },
    {
      title: "A Silent Voice",
      genre: "Drama",
      mood: "Heartfelt",
      rating: 9.0,
      tags: ["School", "Romance"],
      blurb: "A story of guilt, forgiveness, and second chances between two students who once hurt each other in different ways. Quiet, powerful, and deeply moving.",
      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/56606-Fj5T9PH5s8ov.jpg"
    },
    {
      title: "Puella Magi Madoka Magica",
      genre: "Fantasy",
      mood: "Dark",
      rating: 9.1,
      tags: ["Magical Girl", "Psychological"],
      blurb: "A fairy-tale premise twists into a devastating story about destiny, sacrifice, and the terrifying cost of hope. Dark, unsettling, and unforgettable.",
      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/9756-5hOQWwR6PZKq.jpg"
    },
    {
      title: "Mushishi",
      genre: "Adventure",
      mood: "Heartfelt",
      rating: 9.1,
      tags: ["Mystery", "Nature"],
      blurb: "A wandering healer encounters strange supernatural phenomena with a calm, reflective approach to life, death, and human connection.",
      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/457-9T1qkAf6pZ1g.jpg"
    },
    {
      title: "Perfect Blue",
      genre: "Mystery",
      mood: "Mind-bending",
      rating: 8.9,
      tags: ["Psychological", "Thriller"],
      blurb: "A pop idol’s identity begins to fracture as her life spirals into obsession, paranoia, and a terrifyingly unreliable reality.",
      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/896-9GqPF5vk2nVx.jpg"
    },
    {
      title: "Ghost in the Shell: Stand Alone Complex",
      genre: "Sci-Fi",
      mood: "Mind-bending",
      rating: 9.0,
      tags: ["Cyberpunk", "Thriller"],
      blurb: "A world of synthetic minds and human consciousness clashes in a story that asks what makes someone truly alive. Thoughtful, tense, and brilliantly layered.",
      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/1649-5Ai8xK0mQj2V.jpg"
    },
    {
      title: "Anohana",
      genre: "Drama",
      mood: "Heartfelt",
      rating: 8.9,
      tags: ["School", "Emotional"],
      blurb: "A group of childhood friends reunites after years apart, confronting grief, regret, and the memories that still bind them together.",
      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/14645-RVjId9uPqv4c.jpg"
    },
    {
      title: "Death Parade",
      genre: "Mystery",
      mood: "Dark",
      rating: 8.8,
      tags: ["Psychological", "Drama"],
      blurb: "In a mysterious afterlife bar, guests are forced to face the truth of their lives through surreal games that reveal their deepest regrets and sins.",
      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/7327-eDq7F0Iaqv2M.jpg"
    },
    {
      title: "Berserk",
      genre: "Action",
      mood: "Dark",
      rating: 9.0,
      tags: ["Fantasy", "Horror"],
      blurb: "A brutal, merciless world trails a lone warrior through tragedy, obsession, and relentless despair. Visceral, grim, and unforgettable.",
      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/4-MT7K5ZWX1UO.jpg"
    },
    {
      title: "Neon Genesis Evangelion",
      genre: "Sci-Fi",
      mood: "Mind-bending",
      rating: 9.1,
      tags: ["Psychological", "Mecha"],
      blurb: "A fragile pilot and a fractured world collide in a story about trauma, identity, and existential dread. Intense, strange, and endlessly fascinating.",
      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/89-l4hLV9U5Sgoa.jpg"
    }
  ];

  const seen = new Set();
  return extraTitles.filter((anime) => {
    if (seen.has(anime.title)) return false;
    seen.add(anime.title);
    return true;
  });
}

function buildExtendedRecommendations() {
  const genreCatalog = {
    Action: [
      "Bleach", "Black Clover", "Tokyo Ghoul", "Hunter x Hunter", "Naruto",
      "Naruto: Shippuden", "Blue Lock", "Megalobox", "Chainsaw Man", "Berserk",
      "My Hero Academia", "Baki Hanma", "JoJo's Bizarre Adventure", "Black Butler",
      "Hell's Paradise", "Blue Exorcist", "Fate/Zero", "Rurouni Kenshin", "Dorohedoro",
      "Mob Psycho 100", "One Punch Man", "Demon Slayer", "Jujutsu Kaisen", "Vinland Saga",
      "Attack on Titan", "Magi: The Labyrinth of Magic", "The Seven Deadly Sins", "Kengan Ashura",
      "Gurren Lagann", "Trigun", "Code Geass", "Fullmetal Alchemist: Brotherhood", "Fire Force",
      "Sword Art Online", "The Witcher", "Promare", "Berserk: The Golden Age Arc", "Baki",
      "Rurouni Kenshin: Kyoto Disturbance", "Kizumonogatari", "D.Gray-man", "Claymore", "Tengen Toppa Gurren Lagann"
    ],
    Adventure: [
      "Mushishi", "Made in Abyss", "Log Horizon", "The Rising of the Shield Hero",
      "Outlaw Star", "Dr. Stone", "The Kingdoms of Ruin", "Arslan Senki", "Howl's Moving Castle",
      "The Boy and the Beast", "Dororo", "Akatsuki no Yona", "Nanatsu no Taizai", "Majo no Tabitabi",
      "Drifters", "The Twelve Kingdoms", "The Heroic Legend of Arslan", "Inuyasha",
      "Nadia: The Secret of Blue Water", "The Vision of Escaflowne", "Magi: The Labyrinth of Magic",
      "Jormungand", "Seirei Gensouki", "Astra Lost in Space", "Mushishi Zoku Shou",
      "Gankutsuou", "The Ancient Magus' Bride", "Ragna Crimson", "Berserk",
      "The Great Cleric", "Toaru Majutsu no Index", "The Kingdoms of Ruin", "Mushoku Tensei"
    ],
    Comedy: [
      "The Disastrous Life of Saiki K.", "Gintama", "Monthly Girls' Nozaki-kun",
      "Aho-Girl", "The Devil is a Part-Timer!", "Mariya-sama ga Miteru", "The Great Pretender",
      "Yuyushiki", "Ouran High School Host Club", "Sk8 the Infinity", "Miss Kobayashi's Dragon Maid",
      "Grand Blue", "The Quintessential Quintuplets", "BNA: Brand New Animal", "The Helpful Fox Senko-san",
      "Dandadan", "Hitoribocchi no Marumaru Seikatsu", "Kaguya-sama: Love is War", "Bocchi the Rock!",
      "KonoSuba", "Yamada-kun and the Seven Witches", "Nisekoi", "Tomo-chan Is a Girl!",
      "The Café Terrace and Its Girl in the Snow", "Princess Connect!", "The Executioner and Her Way of Life"
    ],
    Cooking: [
      "Shokugeki no Soma", "Yama no Susume", "Silver Spoon", "The Great Cleric",
      "Bocchi the Rock!", "The Ancient Magus' Bride", "Oishinbo", "The Chef Show",
      "Cooking with Kirin", "Goodbye, Don Glees", "Oyakodon", "The Disastrous Life of Saiki K.",
      "Tayo the Little Bus", "Tsuritama", "Fruits Basket", "Kakushigoto", "The Promised Neverland",
      "Yuyushiki", "Jigokumon", "The Heike Story", "Tetsuko's Cup", "Lupin III: The Woman Called Fujiko Mine"
    ],
    Drama: [
      "March Comes in Like a Lion", "Violet Evergarden", "Your Lie in April",
      "A Place Further than the Universe", "Clannad", "Nana", "Anohana", "The Garden of Words",
      "Erased", "Bunny Girl Senpai", "5 Centimeters Per Second", "Angel Beats!", "Barakamon",
      "Hanasaku Iroha", "Aoi Bungaku", "The Pet Girl of Sakurasou", "Weathering with You",
      "A Silent Voice", "Horimiya", "Children of the Whales", "Wandering Witch: The Journey of Elaina",
      "Orange", "Natsume's Book of Friends", "Hyouka", "The Last: Naruto the Movie"
    ],
    Fantasy: [
      "Re:Zero", "The Witcher", "No Game No Life", "The Rising of the Shield Hero",
      "Overlord", "The Misfit of Demon King Academy", "The Ancient Magus' Bride",
      "Ragna Crimson", "Princess Mononoke", "The Heroic Legend of Arslan", "By the Grace of the Gods",
      "The Seven Deadly Sins", "Elfen Lied", "The Kingdoms of Ruin", "Mushoku Tensei",
      "Fire Force", "Berserk", "Isekai Quartet", "Tensei Shitara Slime Datta Ken",
      "Nier: Automata Ver11a", "The Familiar of Zero", "The Great Cleric", "The Tale of the Outcasts",
      "Fullmetal Alchemist: Brotherhood", "Mushishi", "Majo no Tabitabi", "Astra Lost in Space"
    ],
    Isekai: [
      "Sword Art Online", "That Time I Got Reincarnated as a Slime", "Re:Zero", "Konosuba",
      "Overlord", "Mushoku Tensei", "The Rising of the Shield Hero", "No Game No Life",
      "The Misfit of Demon King Academy", "Log Horizon", "Cautious Hero", "The Wrong Way to Use Healing Magic",
      "In Another World with My Smartphone", "Arifureta", "The Familiar of Zero", "The Great Cleric",
      "The Unwanted Undead Adventurer", "Isekai Cheat Magician", "The Asterisk War", "The Heroic Legend of Arslan",
      "Mushoku Tensei: Jobless Reincarnation", "The Weakest Tamer Began a Journey to Pick Up Lost Species",
      "The Magical Revolution of the Reincarnated Princess", "My Next Life as a Villainess", "The Time I Got Reincarnated as a Slime",
      "The Kingdoms of Ruin", "Reborn as a Vending Machine", "The Doom Hero", "The Legendary Hero Is Dead",
      "Isekai Izakaya", "The Strongest Sage of Disastrous Times", "A Returner's Magic Should Be Special",
      "Tensei Shitara Slime Datta Ken", "Raising an Adventurer in Another World", "The Genius Prince's Guide to Raising a Nation",
      "By the Grace of the Gods", "The 8th Son? Are You Kidding Me?", "The Otherworlder", "The Last Summoner",
      "The Reincarnated Prince's Journey", "KonoSuba: An Explosion on This Wonderful World!", "The Falcom of the Nine Heavens",
      "I've Been Reincarnated as the 7th Prince", "The Unwanted Undead Adventurer", "The Weakest Tamer Began a Journey to Pick Up Lost Species",
      "How a Realist Hero Rebuilt the Kingdom", "The Great Cleric", "The Time I Got Reincarnated as a Slime"
    ],
    Mystery: [
      "Monster", "The Promised Neverland", "The Case Study of Vanitas", "Bungo Stray Dogs",
      "Psycho-Pass", "Paranoia Agent", "The Missing", "Serial Experiments Lain", "The Twelve Kingdoms",
      "Moriarty the Patriot", "Death Parade", "Another", "Ghost in the Shell: Stand Alone Complex",
      "The Melancholy of Haruhi Suzumiya", "The Girl from the Other Side", "Higurashi: When They Cry",
      "Erased", "The Night Is Short, Walk on Girl", "Mawaru Penguindrum", "Tokyo Ghoul",
      "Baccano!", "Shinsekai Yori", "Murder Princess", "Kakegurui", "Dark Gathering",
      "The Midnight Club", "The Phantom Thief Reinya", "Aoi Bungaku", "The Perfect Insider",
      "Terror in Resonance", "The Rising of the Shield Hero", "Parasyte: The Maxim", "Death Note",
      "Dr. Stone", "Moriarty the Patriot", "The Promised Neverland", "The Dangers in My Heart",
      "Angels of Death", "The Devil is a Part-Timer!", "Bungo Stray Dogs", "The Case Study of Vanitas",
      "Murder Princess", "Death Parade", "The Summer Hikaru Died", "The Missing", "The Hidden Dungeon Only I Can Enter"
    ],
    Romance: [
      "Orange", "Kimi ni Todoke", "Ao Haru Ride", "Golden Time", "My Love Story!!",
      "A Sign of Affection", "Lovely Complex", "The Ancient Magus' Bride", "Aoharu x Machinegun",
      "Rascal Does Not Dream of Bunny Girl Senpai", "Fruits Basket", "Snow White with the Red Hair",
      "I Want to Eat Your Pancreas", "The Pet Girl of Sakurasou", "Toradora!", "Horimiya",
      "Your Name", "A Silent Voice", "Nana", "5 Centimeters Per Second", "Kaguya-sama: Love is War",
      "Blue Spring Ride", "Honey and Clover", "Plastic Memories", "How Heavy Are the Dumbbells You Lift?",
      "Ouran High School Host Club", "Special A", "Hana Yori Dango", "Love, Chunibyo & Other Delusions",
      "Bokutachi wa Benkyou ga Dekinai", "Kokoro Connect", "The Crimson Petal and the White", "Tsurezure Children",
      "Monthly Girls' Nozaki-kun", "The Garden of Words", "Wotakoi: Love is Hard for Otaku",
      "To Your Eternity", "Anohana", "Bunny Girl Senpai", "Mizuiro Jidai", "Blue Exorcist",
      "Kimi ni Todoke", "Wandering Witch: The Journey of Elaina", "The Great Pretender", "Fruits Basket: The Final",
      "Sakura-Sou no Pet na Kanojo", "Hyouka", "The Tale of the Outcasts", "Onegai Teacher"
    ],
    "Sci-Fi": [
      "Steins;Gate", "Cowboy Bebop", "Neon Genesis Evangelion", "Darker than Black",
      "Planetes", "Code Geass", "86", "Space Dandy", "Ghost in the Shell",
      "Ergo Proxy", "Serial Experiments Lain", "Gurren Lagann", "Parasyte: The Maxim",
      "The Vision of Escaflowne", "Psycho-Pass", "Astra Lost in Space", "Kabaneri of the Iron Fortress",
      "Boogiepop and Others", "Cyborg 009", "Kino's Journey", "Akira", "Blade Runner: Black Lotus",
      "BNA: Brand New Animal", "Kizumonogatari", "Noein: To Your Other Self", "Aldnoah.Zero",
      "To Your Eternity", "Lain", "Pluto", "Trinity Blood", "Megalobox", "Solaris",
      "Dr. Stone", "The Girl from the Other Side", "The Future Diary", "The Big O",
      "The Promised Neverland", "The Melancholy of Haruhi Suzumiya", "The Yona of the Dawn",
      "WorldCon", "The Last O.G.", "Baka and Test", "The Day I Became a God",
      "The First Slam Dunk", "Dimension W", "When They Cry", "M3: The Recruit", "Neon Genesis Evangelion"
    ],
    Sports: [
      "Blue Period", "Yuri!!! on Ice", "Run with the Wind", "Diamond No Ace",
      "The Prince of Tennis", "Slam Dunk", "Redline", "Ping Pong", "All Out!!",
      "Baby Steps", "Captain Tsubasa", "Kuroko's Basketball", "Ashita no Joe",
      "Haikyuu!!", "Giant Killing", "Big Windup!", "The First Slam Dunk", "Free!",
      "The Prince of Tennis II", "Ao Ashi", "Blue Lock", "Yowamomo", "Golden Kamuy",
      "The Seven Deadly Sins", "One Punch Man", "Fullmetal Alchemist: Brotherhood"
    ]
  };

  const moodMap = {
    Action: ["Epic", "Dark"],
    Adventure: ["Epic", "Heartfelt"],
    Comedy: ["Cozy", "Epic"],
    Cooking: ["Cozy", "Heartfelt"],
    Drama: ["Heartfelt", "Dark"],
    Fantasy: ["Epic", "Heartfelt"],
    Isekai: ["Epic", "Cozy"],
    Mystery: ["Mind-bending", "Dark"],
    Romance: ["Cozy", "Heartfelt"],
    "Sci-Fi": ["Mind-bending", "Epic"],
    Sports: ["Epic", "Cozy"]
  };

  const tagMap = {
    Action: ["Action", "Adventure", "Power Fantasy"],
    Adventure: ["Adventure", "Exploration", "Worldbuilding"],
    Comedy: ["Comedy", "School", "Feel-Good"],
    Cooking: ["Cooking", "Food", "Slice of Life"],
    Drama: ["Drama", "Coming of Age", "Emotional"],
    Fantasy: ["Fantasy", "Magic", "Mythic"],
    Isekai: ["Isekai", "Fantasy", "Adventure"],
    Mystery: ["Mystery", "Thriller", "Psychological"],
    Romance: ["Romance", "School", "Heartfelt"],
    "Sci-Fi": ["Sci-Fi", "Futuristic", "Tech"],
    Sports: ["Sports", "Competition", "Teamwork"]
  };

  const coverPool = [
    "https://s4.anilist.co/file/anilistcdn/media/anime/cover/5-C5oDwh1r7v23.jpg",
    "https://s4.anilist.co/file/anilistcdn/media/anime/cover/1535-2ySsqDw3pWX1.jpg",
    "https://s4.anilist.co/file/anilistcdn/media/anime/cover/21-kLK8V0YXc1nQ.jpg",
    "https://s4.anilist.co/file/anilistcdn/media/anime/cover/113415-8fpglFX4Q8cJ.jpg",
    "https://s4.anilist.co/file/anilistcdn/media/anime/cover/114080-s69oCNiAl4Yf.jpg",
    "https://s4.anilist.co/file/anilistcdn/media/anime/cover/98443-NbWx1S9QETCT.jpg",
    "https://s4.anilist.co/file/anilistcdn/media/anime/cover/16498-KFz1Q8f0rplc.jpg",
    "https://s4.anilist.co/file/anilistcdn/media/anime/cover/21519-SChf7gHYdvUl.jpg",
    "https://s4.anilist.co/file/anilistcdn/media/anime/cover/13601-l7LzYF7WpfRd.jpg",
    "https://s4.anilist.co/file/anilistcdn/media/anime/cover/20583-X4cKjFXJKz5z.jpg"
  ];

  const descriptorMap = {
    Action: ["high-octane battles", "intense rivalries", "adrenaline-fueled arcs", "big emotional payoff"],
    Adventure: ["vast world exploration", "personal growth", "character-driven journeys", "epic discovery"],
    Comedy: ["goofy chemistry", "laugh-out-loud energy", "feel-good chaos", "warm humor"],
    Cooking: ["mouthwatering food scenes", "passion and technique", "cozy culinary joy", "creative kitchen energy"],
    Drama: ["deep emotional stakes", "honest character arcs", "gentle but powerful storytelling", "heartbreaking realism"],
    Fantasy: ["magical worldbuilding", "mythic wonder", "dreamlike spectacle", "immersive lore"],
    Isekai: ["new worldbuilding", "adventure-driven growth", "wild power progression", "unexpected stakes"],
    Mystery: ["twisty suspense", "sharp deduction", "mind-bending reveals", "layered intrigue"],
    Romance: ["sweet emotional sparks", "slow-burn chemistry", "gentle affection", "charismatic tension"],
    "Sci-Fi": ["futuristic ideas", "thought-provoking twists", "immersive world design", "smart speculative storytelling"],
    Sports: ["competitive energy", "team spirit", "incredible dedication", "big comeback moments"]
  };

  return Object.entries(genreCatalog).flatMap(([genre, titles]) =>
    titles.map((title, index) => ({
      title,
      genre,
      mood: moodMap[genre][index % moodMap[genre].length],
      rating: Number((8.3 + ((index % 6) * 0.25) + (genre === "Action" ? 0.2 : 0)).toFixed(1)),
      tags: tagMap[genre],
      blurb: `${title} blends ${descriptorMap[genre][index % descriptorMap[genre].length]} with standout characters and a ${genre.toLowerCase()}-driven story that keeps the momentum high from start to finish.`,
      image: coverPool[index % coverPool.length],
      popularity: 750 + (index * 18),
      favorites: 650 + (index * 16),
      airing: index % 2 === 0
    }))
  );
}

// Watchlist functionality
let reviews = JSON.parse(localStorage.getItem("animeReviews")) || {};

function saveReviews() {
  localStorage.setItem("animeReviews", JSON.stringify(reviews));
}

function addReview(title, reviewText, rating) {
  if (!reviews[title]) {
    reviews[title] = [];
  }
  reviews[title].push({
    text: reviewText,
    rating: rating,
    date: new Date().toLocaleDateString()
  });
  saveReviews();
}

function getReviews(title) {
  return reviews[title] || [];
}

function deleteReview(title, index) {
  if (reviews[title]) {
    reviews[title].splice(index, 1);
    saveReviews();
  }
}

let watchlist = JSON.parse(localStorage.getItem("animeWatchlist")) || [];

function saveWatchlist() {
  localStorage.setItem("animeWatchlist", JSON.stringify(watchlist));
}

function addToWatchlist(title) {
  if (!watchlist.find(item => item.title === title)) {
    const anime = animeList.find(a => a.title === title);
    if (anime) {
      watchlist.push(anime);
      saveWatchlist();
    }
  }
}

function removeFromWatchlist(title) {
  watchlist = watchlist.filter(item => item.title !== title);
  saveWatchlist();
}

function isInWatchlist(title) {
  return watchlist.some(item => item.title === title);
}

const animeGrid = document.getElementById("animeGrid");
const searchInput = document.getElementById("search");
const genreFilter = document.getElementById("genreFilter");
const moodButtons = document.querySelectorAll(".mood-btn");
const liveRegion = document.getElementById("liveRegion");
const watchlistSection = document.getElementById("watchlist");
const watchlistGrid = document.getElementById("watchlistGrid");
const moreLikeThis = document.getElementById("moreLikeThis");
const watchlistBtn = document.getElementById("watchlistBtn");
const heroSection = document.querySelector(".hero");
const moodSection = document.getElementById("moods");
const featuredSection = document.getElementById("featured");
const discoverSection = document.getElementById("discover");
const discoverTitle = document.getElementById("discoverTitle");
const discoverLinks = document.querySelectorAll('a[href="#discover"], [data-nav="discover"]');

let activeMood = "All";
let currentView = "landing"; // "landing", "discover", or "watchlist"

function updateDiscoverTitle() {
  if (!discoverTitle) return;

  if (activeMood === "All") {
    discoverTitle.textContent = "100+ anime recommendations";
    return;
  }

  discoverTitle.textContent = `${activeMood} anime recommendations`;
}

function announceStatus(message) {
  if (liveRegion) {
    liveRegion.textContent = message;
  }
}

function renderCards() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedGenre = genreFilter.value;

  const filteredAnime = animeList.filter((anime) => {
    const matchesSearch =
      anime.title.toLowerCase().includes(query) ||
      anime.genre.toLowerCase().includes(query) ||
      anime.tags.some((tag) => tag.toLowerCase().includes(query));

    const matchesGenre = selectedGenre === "All" || anime.genre === selectedGenre;
    const matchesMood = activeMood === "All" || anime.mood === activeMood;

    return matchesSearch && matchesGenre && matchesMood;
  });

  if (!filteredAnime.length) {
    animeGrid.innerHTML = `
      <div class="empty-state">
        <h3>No recommendations match that search.</h3>
        <p>Try another genre, mood, or keyword to discover more anime picks.</p>
      </div>
    `;
    return;
  }

  animeGrid.innerHTML = filteredAnime
    .map(
      (anime) => {
        const animeReviews = getReviews(anime.title);
        const reviewsHTML = animeReviews.map((review, idx) => {
          const safeText = review.text.replace(/"/g, '&quot;').replace(/'/g, '&apos;');
          return `
            <div class="review-item">
              <div class="review-header">
                <span class="review-rating">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</span>
                <span class="review-date">${review.date}</span>
                <button class="review-delete" onclick="deleteAndRefresh('${anime.title}', ${idx})">✕</button>
              </div>
              <p class="review-text review-toggle" data-full="${safeText}" onclick="toggleReviewText(this)">
                <span class="review-preview-text">${review.text.length > 110 ? `${review.text.substring(0, 110)}...` : review.text}</span>
              </p>
            </div>
          `;
        }).join("");

        return `
        <article class="anime-card">
          <div class="cover" aria-label="${anime.title} cover"><img src="${anime.image}" alt="${anime.title} poster" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(34, 211, 238, 0.3))'; this.parentElement.style.display='flex'; this.parentElement.style.alignItems='center'; this.parentElement.style.justifyContent='center';"></div>
          <div class="card-body">
            <div class="top-row">
              <h3>${anime.title}</h3>
              <span class="rating">★ ${anime.rating}</span>
            </div>
            <div class="meta">
              <span>${anime.genre}</span>
              <span>${anime.mood}</span>
            </div>
            <div class="blurb-container">
              <p class="blurb-text" data-full="${anime.blurb}" aria-expanded="false" role="button" tabindex="0" aria-label="Toggle description for ${anime.title}" onclick="toggleBlurb(this)" onkeydown="if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggleBlurb(this); }">
                <span class="blurb-preview">${anime.blurb.substring(0, 100)}...</span>
              </p>
            </div>
            <button class="card-button" data-title="${anime.title}" aria-label="${isInWatchlist(anime.title) ? 'Remove' : 'Add'} ${anime.title} from watchlist" aria-pressed="${isInWatchlist(anime.title)}" onclick="toggleWatchlist('${anime.title}', this)">${isInWatchlist(anime.title) ? "✓ In watchlist" : "Add to watchlist"}</button>
            
            <div class="review-section">
              <h4>Write a Review</h4>
              <textarea class="review-input" placeholder="Share your thoughts..." maxlength="300" data-anime="${anime.title}"></textarea>
              <div class="rating-selector" data-anime="${anime.title}">
                <span class="rating-label">Rating:</span>
                ${[1,2,3,4,5].map(star => `<button class="star-btn" data-value="${star}" onclick="setRating('${anime.title}', ${star})">★</button>`).join("")}
              </div>
              <button class="review-submit" onclick="submitReview('${anime.title}')">Post Review</button>
            </div>

            ${animeReviews.length > 0 ? `
            <div class="reviews-display">
              <h4>User Reviews (${animeReviews.length})</h4>
              ${reviewsHTML}
            </div>
            ` : ''}
          </div>
        </article>
      `;
      }
    )
    .join("");
}

searchInput.addEventListener("input", renderCards);
genreFilter.addEventListener("change", renderCards);

moodButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeMood = button.dataset.mood;
    moodButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
    updateDiscoverTitle();
    showDiscoverPage();
    if (activeMood === "All") {
      window.history.pushState({}, "", "#discover");
    } else {
      window.history.pushState({}, "", `#discover?mood=${encodeURIComponent(activeMood)}`);
    }
  });
});

function getMoreLikeThisSuggestions() {
  if (!watchlist.length) return [];

  const selectedTitles = new Set(watchlist.map((anime) => anime.title));

  const scored = animeList
    .filter((anime) => !selectedTitles.has(anime.title))
    .map((anime) => {
      let score = 0;

      watchlist.forEach((selected) => {
        if (anime.genre === selected.genre) score += 5;
        if (anime.mood === selected.mood) score += 3;
        if (anime.tags.some((tag) => selected.tags.includes(tag))) score += 2;
        if (anime.genre === selected.genre && anime.mood === selected.mood) score += 2;
      });

      return { anime, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || b.anime.rating - a.anime.rating)
    .slice(0, 5)
    .map((entry) => entry.anime);

  return scored;
}

function renderMoreLikeThis() {
  if (!watchlist.length) {
    moreLikeThis.innerHTML = `
      <div class="suggestions-panel empty-suggestions">
        <h3>More like this</h3>
        <p>Add a few anime to your watchlist to unlock tailored recommendations.</p>
      </div>
    `;
    return;
  }

  const suggestions = getMoreLikeThisSuggestions();

  if (!suggestions.length) {
    moreLikeThis.innerHTML = `
      <div class="suggestions-panel empty-suggestions">
        <h3>More like this</h3>
        <p>We’re still building suggestions for this mix, but your watchlist is already looking great.</p>
      </div>
    `;
    return;
  }

  moreLikeThis.innerHTML = `
    <div class="suggestions-panel">
      <div class="suggestions-header">
        <h3>More like this</h3>
      </div>
      <div class="suggestions-grid">
        ${suggestions
          .map(
            (anime) => `
              <article class="suggestion-card">
                <div class="suggestion-cover">
                  <img src="${anime.image}" alt="${anime.title} poster" onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(34, 211, 238, 0.3))'; this.parentElement.style.display='flex'; this.parentElement.style.alignItems='center'; this.parentElement.style.justifyContent='center';">
                </div>
                <div class="suggestion-content">
                  <div class="suggestion-title-row">
                    <h4>${anime.title}</h4>
                    <span class="rating">★ ${anime.rating}</span>
                  </div>
                  <div class="meta">
                    <span>${anime.genre}</span>
                    <span>${anime.mood}</span>
                  </div>
                  <p>${anime.blurb.substring(0, 110)}...</p>
                  <button class="card-button suggestion-btn" data-title="${anime.title}" aria-label="Add ${anime.title} to watchlist" aria-pressed="false" onclick="toggleWatchlist('${anime.title}', this)">
                    Add to watchlist
                  </button>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </div>
  `;
}

function toggleWatchlist(title, buttonElement) {
  if (isInWatchlist(title)) {
    removeFromWatchlist(title);
    if (buttonElement) {
      buttonElement.textContent = "Add to watchlist";
      buttonElement.classList.remove("in-watchlist");
      buttonElement.setAttribute("aria-pressed", "false");
      buttonElement.setAttribute("aria-label", `Add ${title} to watchlist`);
      announceStatus(`${title} removed from your watchlist.`);
    }
  } else {
    addToWatchlist(title);
    if (buttonElement) {
      buttonElement.textContent = "✓ In watchlist";
      buttonElement.classList.add("in-watchlist");
      buttonElement.setAttribute("aria-pressed", "true");
      buttonElement.setAttribute("aria-label", `Remove ${title} from watchlist`);
      announceStatus(`${title} added to your watchlist.`);
    }
  }

  if (currentView === "watchlist") {
    renderWatchlist();
  } else {
    renderCards();
  }

  if (watchlist.length > 0) {
    watchlistBtn.textContent = `My Watchlist (${watchlist.length})`;
  } else {
    watchlistBtn.textContent = "My Watchlist";
  }
}

function renderWatchlist() {
  renderMoreLikeThis();

  if (watchlist.length === 0) {
    watchlistGrid.innerHTML = `
      <div class="empty-state">
        <h3>Your watchlist is empty</h3>
        <p>Start adding anime to your watchlist to keep track of what you want to watch!</p>
        <a href="#discover" class="primary-btn" style="margin-top: 16px;">Explore recommendations</a>
      </div>
    `;
    return;
  }

  watchlistGrid.innerHTML = watchlist
    .map(
      (anime) => {
        const animeReviews = getReviews(anime.title);
        const reviewsHTML = animeReviews.map((review, idx) => {
          const safeText = review.text.replace(/"/g, '&quot;').replace(/'/g, '&apos;');
          return `
            <div class="review-item">
              <div class="review-header">
                <span class="review-rating">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</span>
                <span class="review-date">${review.date}</span>
                <button class="review-delete" onclick="deleteAndRefresh('${anime.title}', ${idx})">✕</button>
              </div>
              <p class="review-text review-toggle" data-full="${safeText}" onclick="toggleReviewText(this)">
                <span class="review-preview-text">${review.text.length > 110 ? `${review.text.substring(0, 110)}...` : review.text}</span>
              </p>
            </div>
          `;
        }).join("");

        return `
        <article class="anime-card">
          <div class="cover" aria-label="${anime.title} cover"><img src="${anime.image}" alt="${anime.title} poster" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(34, 211, 238, 0.3))'; this.parentElement.style.display='flex'; this.parentElement.style.alignItems='center'; this.parentElement.style.justifyContent='center';"></div>
          <div class="card-body">
            <div class="top-row">
              <h3>${anime.title}</h3>
              <span class="rating">★ ${anime.rating}</span>
            </div>
            <div class="meta">
              <span>${anime.genre}</span>
              <span>${anime.mood}</span>
            </div>
            <div class="blurb-container">
              <p class="blurb-text" data-full="${anime.blurb}" aria-expanded="false" role="button" tabindex="0" aria-label="Toggle description for ${anime.title}" onclick="toggleBlurb(this)" onkeydown="if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggleBlurb(this); }">
                <span class="blurb-preview">${anime.blurb.substring(0, 100)}...</span>
              </p>
            </div>
            <button class="card-button remove-btn" aria-label="Remove ${anime.title} from watchlist" onclick="removeFromWatchlistUI('${anime.title}')">✕ Remove</button>
            
            <div class="review-section">
              <h4>Write a Review</h4>
              <textarea class="review-input" placeholder="Share your thoughts..." maxlength="300" data-anime="${anime.title}"></textarea>
              <div class="rating-selector" data-anime="${anime.title}">
                <span class="rating-label">Rating:</span>
                ${[1,2,3,4,5].map(star => `<button class="star-btn" data-value="${star}" onclick="setRating('${anime.title}', ${star})">★</button>`).join("")}
              </div>
              <button class="review-submit" onclick="submitReview('${anime.title}')">Post Review</button>
            </div>

            ${animeReviews.length > 0 ? `
            <div class="reviews-display">
              <h4>User Reviews (${animeReviews.length})</h4>
              ${reviewsHTML}
            </div>
            ` : ''}
          </div>
        </article>
      `;
      }
    )
    .join("");
}

function toggleBlurb(element) {
  const fullText = element.getAttribute("data-full");
  const isExpanded = element.getAttribute("data-expanded") === "true";
  
  if (!isExpanded) {
    element.textContent = fullText;
    element.setAttribute("data-expanded", "true");
    element.setAttribute("aria-expanded", "true");
  } else {
    element.innerHTML = `<span class="blurb-preview">${fullText.substring(0, 100)}...</span>`;
    element.removeAttribute("data-expanded");
    element.setAttribute("aria-expanded", "false");
  }
}

function toggleReviewText(element) {
  const fullText = element.getAttribute("data-full");
  const isExpanded = element.getAttribute("data-expanded") === "true";

  if (!isExpanded) {
    element.innerHTML = fullText;
    element.setAttribute("data-expanded", "true");
    element.setAttribute("aria-expanded", "true");
  } else {
    element.innerHTML = `<span class="review-preview-text">${fullText.length > 110 ? `${fullText.substring(0, 110)}...` : fullText}</span>`;
    element.removeAttribute("data-expanded");
    element.setAttribute("aria-expanded", "false");
  }
}

let currentRating = {};

function setRating(title, rating) {
  currentRating[title] = rating;
  document.querySelectorAll(`.rating-selector[data-anime="${title}"] .star-btn`).forEach(btn => {
    const isSelected = parseInt(btn.getAttribute("data-value")) <= rating;
    btn.classList.toggle("active", isSelected);
    btn.setAttribute("aria-pressed", String(isSelected));
    btn.setAttribute("aria-label", `Rate ${title} ${btn.getAttribute("data-value")} out of 5`);
  });
}

function submitReview(title) {
  const textarea = document.querySelector(`.review-input[data-anime="${title}"]`);
  const reviewText = textarea.value.trim();
  const rating = currentRating[title] || 0;
  
  if (!reviewText) {
    alert("Please write a review!");
    return;
  }
  
  if (rating === 0) {
    alert("Please select a rating!");
    return;
  }
  
  addReview(title, reviewText, rating);
  textarea.value = "";
  delete currentRating[title];
  renderCards();
  announceStatus(`Review posted for ${title}.`);
}

function deleteAndRefresh(title, index) {
  deleteReview(title, index);
  renderCards();
}

function removeFromWatchlistUI(title) {
  removeFromWatchlist(title);
  renderWatchlist();
  renderCards();
  // Update watchlist button count
  if (watchlist.length > 0) {
    watchlistBtn.textContent = `My Watchlist (${watchlist.length})`;
  } else {
    watchlistBtn.textContent = "My Watchlist";
  }
}

function showLanding() {
  currentView = "landing";
  heroSection.style.display = "block";
  moodSection.style.display = "block";
  discoverSection.classList.remove("discover-full-page");
  discoverSection.style.display = "block";
  featuredSection.style.display = "block";
  watchlistSection.style.display = "none";
  document.body.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showDiscoverPage() {
  currentView = "discover";
  heroSection.style.display = "none";
  moodSection.style.display = "none";
  featuredSection.style.display = "none";
  discoverSection.classList.add("discover-full-page");
  discoverSection.style.display = "block";
  watchlistSection.style.display = "none";
  updateDiscoverTitle();
  renderCards();
  document.body.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showWatchlist() {
  currentView = "watchlist";
  heroSection.style.display = "none";
  moodSection.style.display = "none";
  featuredSection.style.display = "none";
  discoverSection.style.display = "none";
  watchlistSection.style.display = "block";
  renderWatchlist();
}

function showDiscover() {
  if (currentView === "watchlist") {
    showLanding();
    return;
  }
  showDiscoverPage();
}

// Navigation
watchlistBtn.addEventListener("click", (e) => {
  e.preventDefault();
  if (currentView === "watchlist") {
    showDiscover();
    watchlistBtn.textContent = "My Watchlist";
  } else {
    showWatchlist();
    watchlistBtn.textContent = `My Watchlist (${watchlist.length})`;
  }
});

// Handle hash navigation
window.addEventListener("hashchange", () => {
  const hash = window.location.hash;
  const moodFromHash = new URLSearchParams(window.location.hash.slice(1).split("?").slice(1).join("?") || "");
  const moodQuery = moodFromHash.get("mood");

  if (hash === "#watchlist") {
    showWatchlist();
    watchlistBtn.textContent = `My Watchlist (${watchlist.length})`;
  } else if (hash.startsWith("#discover")) {
    if (moodQuery && moodQuery !== "All") {
      activeMood = moodQuery;
      moodButtons.forEach((btn) => {
        const isActive = btn.dataset.mood === activeMood;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
    } else {
      activeMood = "All";
      moodButtons.forEach((btn) => {
        const isActive = btn.dataset.mood === "All";
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
    }
    updateDiscoverTitle();
    showDiscoverPage();
    watchlistBtn.textContent = "My Watchlist";
  } else {
    activeMood = "All";
    moodButtons.forEach((btn) => {
      const isActive = btn.dataset.mood === "All";
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
    updateDiscoverTitle();
    showLanding();
    watchlistBtn.textContent = "My Watchlist";
  }
});

discoverLinks.forEach(link => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showDiscoverPage();
    window.history.pushState({}, "", "#discover");
    watchlistBtn.textContent = "My Watchlist";
  });
});

// Update watchlist button text on load
if (watchlist.length > 0) {
  watchlistBtn.textContent = `My Watchlist (${watchlist.length})`;
}

updateDiscoverTitle();
showLanding();
renderCards();

// Handle broken images gracefully
document.addEventListener("error", (e) => {
  if (e.target.tagName === "IMG") {
    e.target.style.display = "none";
    e.target.parentElement.style.background = "linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(34, 211, 238, 0.3))";
    e.target.parentElement.style.display = "flex";
    e.target.parentElement.style.alignItems = "center";
    e.target.parentElement.style.justifyContent = "center";
  }
}, true);
