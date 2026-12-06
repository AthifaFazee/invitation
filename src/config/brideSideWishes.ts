export interface BrideSideWishMember {
  id: string;
  name: string;
  relationship: string;
  role: string;
  badge: string;
  greeting: string;
  heartWish: string;
  bondStory: string;
  options: { text: string; reply: string }[];
}

export const getBrideFriendsWishes = (
  groomName: string,
  brideName: string
): BrideSideWishMember[] => [
  {
    id: 'sai',
    name: 'Sai',
    relationship: 'Friend',
    role: "Bride's Best Friend",
    badge: '🌸 Bride Bestie',
    greeting:
      `Welcome, dear guest! Pull up a chair at our table — my heart is overflowing seeing ${brideName} look so radiant today. Come share in the warmth, laughter, and heartfelt wishes we've gathered for ${brideName} & ${groomName}!`,
    heartWish:
      `Dearest ${brideName} & ${groomName}, watching my best friend step into forever with someone who treasures her soul is the greatest gift. May your marriage always keep that spark of best-friendship alive — quiet glances across crowded rooms, unshakable patience on hard days, endless laughter, and a love that only grows softer and deeper with every season.`,
    bondStory:
      `Through every late-night heart-to-heart, crazy dream, and milestone, ${brideName} and I have been inseparable. Seeing the calm, genuine joy ${groomName} brings to her eyes tells us everything we ever prayed for her future.`,
    options: [
      {
        text: `Sai, what makes ${brideName} & ${groomName}'s bond so special to you?`,
        reply:
          `It's the way they listen to each other with so much respect and kindness. Even in the busiest wedding moments, one smile between them turns everything peaceful. Please pass along our warmest love when you meet them on stage!`,
      },
      {
        text: 'Send Sai’s heartfelt wishes along to the couple!',
        reply:
          `Thank you so much for carrying our love to ${brideName} & ${groomName}! Make sure you visit the Du'a Sanctuary and stage to add your own blessing to their forever! 🌸`,
      },
    ],
  },
  {
    id: 'mufi',
    name: 'Mufi',
    relationship: 'Friend',
    role: "Bride's Close Friend",
    badge: '💖 Forever Friend',
    greeting:
      `Hello and welcome to the Bride's table! So happy you stopped by to celebrate with us — take a sip of saffron tea and let me share how proud and emotional we all feel today!`,
    heartWish:
      `To our dearest ${brideName} and ${groomName} — from old inside jokes and endless memories to watching you build a home together, my heart is so full. May your days be filled with gentle understanding, laughter that heals every tired evening, and a lifetime of choosing each other with grace and warmth.`,
    bondStory:
      `I have known ${brideName} through every season of life, and she has the kindest, most loyal heart. Knowing she has found a partner in ${groomName} who matches that warmth makes today feel like a true fairytale.`,
    options: [
      {
        text: 'What is your favorite memory with the bride before the big day?',
        reply:
          `Every time we got together over food and endless laughter! Even during wedding prep, seeing ${brideName} light up whenever ${groomName} checked on her melted all of our hearts.`,
      },
      {
        text: 'Any message you want every guest to know today?',
        reply:
          `Just that every smile in this hall is a prayer for their happiness! Don't forget to greet ${brideName}'s sisters and family at the neighboring tables too!`,
      },
    ],
  },
  {
    id: 'alru',
    name: 'Alru',
    relationship: 'Friend',
    role: "Bride's Dear Friend",
    badge: '✨ Soul Sister',
    greeting:
      `Hey there, honored guest! We're so thrilled to have you celebrating ${brideName}'s happiest day with us. Ready to hear our favorite blessing for the bride and groom?`,
    heartWish:
      `Wishing ${brideName} & ${groomName} a love so safe, gentle, and radiant that even ordinary mornings feel like a celebration. May you always be each other's calmest shelter, loudest cheerleader, and favorite adventure — today, tomorrow, and for all the years to come.`,
    bondStory:
      `${brideName} is the friend who always shows up for everyone else with a full heart. Today, it's our turn to surround her and ${groomName} with all the joy, du'as, and celebration they so richly deserve.`,
    options: [
      {
        text: `How is the Bride's Squad feeling seeing ${brideName} on the stage?`,
        reply:
          `Honestly, half of us are smiling from ear to ear and the other half are holding back happy tears! She looks breathtaking, and ${groomName} couldn't look happier beside her.`,
      },
      {
        text: 'Where should we explore next in the palace?',
        reply:
          `Walk across to the Bride's Family tables to meet Asi, Thasni, Safri, Kuttapa, Rafeek, Syed, and the Uncles — their wishes for the couple will truly touch your heart!`,
      },
    ],
  },
  {
    id: 'rukku',
    name: 'Rukku',
    relationship: 'Friend',
    role: "Bride's Dearest Friend",
    badge: '🌷 Memory Keeper',
    greeting:
      `Welcome, welcome! It means the world to see friends and loved ones filling this palace with warmth. Come sit by our table and share in our joy for ${brideName} & ${groomName}!`,
    heartWish:
      `Dear ${brideName} & ${groomName}, seeing the peace and happiness in your eyes fills all of us with gratitude. May your life together be woven from countless small kindnesses, quiet strength, joyful travels, and memories that still make your eyes sparkle decades from now.`,
    bondStory:
      `Watching our dear ${brideName} glow like this is unforgettable. Every conversation we had about her dreams for the future led right here to this blessed union with ${groomName}.`,
    options: [
      {
        text: 'Rukku, what wish do you hold closest for their first year together?',
        reply:
          `May their first year be gentle, playful, and full of little discoveries — turning a new house into a home filled with laughter, good food, and endless affection!`,
      },
      {
        text: 'Can guests also sit at the table and leave their own wish?',
        reply:
          `Yes! Right behind our table are empty guest chairs — walk up and sit down to add your own name and heartfelt wish for ${brideName} & ${groomName}!`,
      },
    ],
  },
  {
    id: 'affrin',
    name: 'Affrin',
    relationship: 'Friend',
    role: "Bride's Gossip Partner",
    badge: '🤭 Tea & Giggles Partner',
    greeting:
      `Assalamu Alaikum! Pull up a chair next to us — we can't stop smiling today! Our favorite partner-in-crime is finally starting her forever story with ${groomName}!`,
    heartWish:
      `Our gossip partner is officially becoming someone else's full-time partner ❤️🤭\nFrom endless tea sessions and secret giggles to watching you walk hand-in-hand into this blessed Nikah with ${groomName}, my heart is beaming with joy for you, ${brideName}!\nMay your home always stay bright with playful midnight talks, warm inside jokes, and laughter that never runs dry — and remember, our girls' catch-up sessions are still forever booked!`,
    bondStory:
      `Every wild story, happy tear, and spontaneous laugh always came back to our endless chats together. Seeing ${brideName} glow beside ${groomName} feels like watching our sweetest chapter come true.`,
    options: [
      {
        text: `Who gets all of ${brideName}'s late-night updates now, Affrin?`,
        reply:
          `Haha, ${groomName} officially takes the full-time shift now — lucky him! Though we're keeping an honorary VIP pass open whenever ${brideName} wants her girls' tea time! 🤭❤️`,
      },
      {
        text: 'Send Affrin’s joyful wish along to the couple!',
        reply:
          `Tell ${brideName} & ${groomName} we wish them a lifetime of happiest mornings, funny stories, and endless love!`,
      },
    ],
  },
  {
    id: 'munira',
    name: 'Munira',
    relationship: 'Friend',
    role: "Bride's Dearest Friend",
    badge: '🕊️ Peace & Love',
    greeting:
      `Welcome, dear guest! We're so happy to have you celebrating here with us. Sit awhile by our table — today is all about gratitude, mercy, and wishing ${brideName} & ${groomName} a lifetime of gentle love.`,
    heartWish:
      `Endless forgiveness = LOVE — and today we celebrate a bond built on mercy, patience, and true devotion.\nDearest ${brideName} & ${groomName}, may you always meet life's busy days with soft hearts, quick grace, and hands that never let go of each other.\nMay Allah fill every corner of your home with tranquility (Sakinah), quiet understanding, and a love that grows kinder, gentler, and stronger every single year.`,
    bondStory:
      `Through every high and low, ${brideName} has always been someone with the softest, most forgiving heart. Knowing she is building a home with ${groomName} grounded in love and patience fills all of us with peace.`,
    options: [
      {
        text: 'Munira, what makes "Endless forgiveness = LOVE" your favorite blessing for them?',
        reply:
          `Because real love isn't about never disagreeing — it's about always choosing kindness, grace, and each other at the end of every day. May Allah keep their hearts forever gentle toward one another!`,
      },
      {
        text: 'What else should guests check out at the reception?',
        reply:
          `There are still empty guest chairs right beside us where you can sit and add your own wish for ${brideName} & ${groomName}, plus the Du'a Desk up near the stage!`,
      },
    ],
  },
];

export const getBrideFamilyWishes = (
  groomName: string,
  brideName: string
): BrideSideWishMember[] => [
  {
    id: 'asi',
    name: 'Asi',
    relationship: 'Sister',
    role: "Bride's Sister",
    badge: '💐 Loving Sister',
    greeting:
      `As-salamu alaykum and welcome to our family table! Having you here to witness our sister ${brideName}'s wedding day fills our entire household with joy and gratitude.`,
    heartWish:
      `My dearest sister ${brideName} and brother ${groomName}, letting go of a sister's hand is the sweetest, most emotional moment of my life. Today our family doesn't lose a daughter or sister — we gain a wonderful brother in ${groomName}. May your home always overflow with tenderness, patience, laughter, and a love that forever feels like home.`,
    bondStory:
      `Growing up side by side with ${brideName}, sharing every childhood secret, laugh, and tear, nothing makes a sister's heart happier than seeing her cherished and respected the way ${groomName} cherishes her.`,
    options: [
      {
        text: 'Asi, how does it feel seeing your sister as a bride today?',
        reply:
          `My heart is bursting with pride and happy tears! She has always brought so much light into our home, and now she gets to build that same warmth with ${groomName}.`,
      },
      {
        text: 'Share a warm word with the Groom from the Bride’s sisters!',
        reply:
          `Dear ${groomName}, take good care of our girl's heart — she's a rare gem, and we're always right here cheering for both of you!`,
      },
    ],
  },
  {
    id: 'thasni',
    name: 'Thasni',
    relationship: 'Sister',
    role: "Bride's Sister",
    badge: '✨ Dearest Sister',
    greeting:
      `Welcome, dear guest! Look at how beautifully the palace glows tonight — almost as brightly as ${brideName}'s smile! Pull up a chair with us sisters.`,
    heartWish:
      `Dear ${brideName} & ${groomName}, from midnight kitchen talks and childhood memories to watching you begin this sacred chapter, my heart is overflowing with love for you both. May Allah bless your union with Sakina (peace), endless mercy, and hands that never let go through every high and low.`,
    bondStory:
      `As sisters, we've shared a thousand quiet moments that shaped who we are. Seeing ${brideName} step into marriage with someone so gentle and caring makes every prayer we ever whispered for her come true.`,
    options: [
      {
        text: 'What part of today’s celebration means the most to you, Thasni?',
        reply:
          `Seeing our whole family and ${brideName}'s closest friends smiling together under one roof — and of course, giving her the biggest sister hug before she walks into her new chapter!`,
      },
      {
        text: 'Did the sisters plan any playful Joota Chupai surprises?',
        reply:
          `Haha, of course! Check the Moonlight Garden if you haven't found the hidden golden Jootis yet — we sisters never go easy on the groom!`,
      },
    ],
  },
  {
    id: 'safri',
    name: 'Safri',
    relationship: 'Sister',
    role: "Bride's Sister",
    badge: '🌸 Beloved Sister',
    greeting:
      `Ahlan wa Sahlan! Thank you for bringing your smiles and blessings to ${brideName} & ${groomName}'s celebration. Let me share a sister's wish straight from the heart.`,
    heartWish:
      `To my sweet sister ${brideName} and dear ${groomName} — no matter how many miles or years lie ahead, your sisters will always be your loudest cheerleaders. Wishing you a marriage woven with deep friendship, shared prayers, joyful noise, and a love that grows softer and stronger every single year.`,
    bondStory:
      `Our house was never quiet with all of us sisters together! Knowing ${brideName} and ${groomName} are building a warm, joyful sanctuary of their own fills me with endless happiness.`,
    options: [
      {
        text: 'Safri, what will you miss most having your sister at home?',
        reply:
          `Our spontaneous laughter over nothing at all! Though knowing she's happy with ${groomName} — and only a phone call away — makes my heart completely at ease.`,
      },
      {
        text: 'Any blessing you’d like guests to say for the couple?',
        reply:
          `Just pray that Allah keeps their hearts gentle with one another and fills every corner of their life with barakah and laughter!`,
      },
    ],
  },
  {
    id: 'kuttapa',
    name: 'Kuttapa',
    relationship: 'Brother',
    role: "Bride's Brother",
    badge: '🛡️ Proud Brother',
    greeting:
      `Welcome, my friend! Glad you made it to the family table. Today is a huge milestone for our family — seeing our sister ${brideName} smile like this means everything to us brothers.`,
    heartWish:
      `To my sister ${brideName} and my new brother ${groomName}: for years I've looked out for my sister from the sidelines, and today, seeing the genuine respect and warmth in ${groomName}'s eyes gives me total peace. Brother, welcome to the family. Wishing you both unbreakable loyalty, strength through every storm, and a lifetime of happiness side by side.`,
    bondStory:
      `A brother's love isn't always full of long speeches — it's in the quiet pride of watching your sister find someone worthy of her kindness. Today, that pride fills my whole heart.`,
    options: [
      {
        text: 'Kuttapa, how do you feel welcoming the groom into the family?',
        reply:
          `${groomName} has earned our deepest respect from day one. Seeing how happy he makes ${brideName} tells me we couldn't have asked for a better brother-in-law!`,
      },
      {
        text: 'What advice does a brother give the newlyweds?',
        reply:
          `Always stay on the same team, laugh through the little things, and remember our doors and hearts are always wide open for you both!`,
      },
    ],
  },
  {
    id: 'rafeek',
    name: 'Rafeek',
    relationship: 'Brother',
    role: "Bride's Brother",
    badge: '👑 Caring Brother',
    greeting:
      `Salaam and welcome! Pull up a chair with us — we're celebrating our sister ${brideName} and ${groomName} in royal style tonight. Let me share a brother's wish from the heart.`,
    heartWish:
      `Dear ${brideName} & ${groomName}, as a brother you spend half your life teasing your sister and the other half quietly wishing her the whole world. Seeing her shine beside you today is priceless. May your life together be packed with joyful adventures, rock-solid companionship, laughter that echoes for decades, and blessings that never run dry!`,
    bondStory:
      `From childhood pranks to standing proudly beside her on her wedding day, watching ${brideName} step into this new chapter with ${groomName} is a memory our family will treasure forever.`,
    options: [
      {
        text: 'Rafeek, are the brothers ready for the grand feast and fireworks?',
        reply:
          `Always ready! Make sure you hit the Royal Fireworks on the stage and enjoy the celebration — tonight we celebrate with full hearts!`,
      },
      {
        text: 'What makes you happiest looking at your sister today?',
        reply:
          `That peaceful, effortless smile she's wearing. When your sister is truly happy, every brother knows everything is right with the world.`,
      },
    ],
  },
  {
    id: 'mansoor',
    name: 'Mansoor',
    relationship: 'Uncle',
    role: "Bride's Uncle",
    badge: '🤲 Respected Uncle',
    greeting:
      `As-salamu alaykum, dear guest. May peace and blessings be upon you. Please sit with us elders for a moment — watching our beloved niece ${brideName} begin her marriage is a true blessing from Allah.`,
    heartWish:
      `My dear niece ${brideName} and dear ${groomName}, it feels like only yesterday we held our little girl in our arms, and today we watch her step gracefully into a new life. From an uncle's heart, I pray your home is forever sheltered by Allah's barakah, guided by wisdom, kindness, and patience, and blessed with lifelong harmony and affection.`,
    bondStory:
      `Elders carry a special kind of joy on wedding days — we remember every step of ${brideName}'s journey from childhood to today, and our hearts overflow with du'as for her and ${groomName}.`,
    options: [
      {
        text: 'Uncle Mansoor, what blessing do you pray most for their marriage?',
        reply:
          `That Allah places boundless Mawaddah (love) and Rahmah (mercy) between their hearts, and grants them a home filled with peace, gratitude, and good health.`,
      },
      {
        text: 'What wisdom would you share with the newlyweds?',
        reply:
          `Never let pride sit between two loving hearts. Speak gently, forgive quickly, and always honor one another in private just as kindly as in public.`,
      },
    ],
  },
  {
    id: 'syed',
    name: 'Syed',
    relationship: 'Cousin',
    role: "Bride's Cousin",
    badge: '❤️ Cousin & Well-Wisher',
    greeting:
      `Hey! So glad you stopped by the family table! Being ${brideName}'s cousin means growing up with endless family memories — and I wrote something straight from the heart for ${brideName} & ${groomName}!`,
    heartWish:
      `Wishing you both a lifetime of love, laughter, little arguments, beautiful adventures, unforgettable trips, and countless cherished memories. May you embrace every emotion, every high and low, and every little moment life brings your way. Keep growing together, choosing each other, and finding new reasons to fall in love every day. May your journey be as beautiful as the love that brought you together. Here's to a lifetime of togetherness and a forever full of happiness! ❤️`,
    bondStory:
      `Cousins are your built-in lifelong friends who share the same family roots and celebrations. Watching ${brideName} and ${groomName} start their forever together feels like a dream come true for all of us!`,
    options: [
      {
        text: 'Syed, that wish is so touching! What inspired every word?',
        reply:
          `Because real love isn't just the picture-perfect days — it's choosing each other through the little arguments, the wild trips, the quiet evenings, and every high and low life brings! ❤️`,
      },
      {
        text: 'Where do you hope the couple goes on their unforgettable trips?',
        reply:
          `Anywhere the road takes them — mountains, coastlines, and new cities — as long as they're laughing together and making memories they'll tell us all about for years!`,
      },
    ],
  },
  {
    id: 'ameen',
    name: 'Ameen',
    relationship: 'Uncle',
    role: "Bride's Uncle",
    badge: '🌿 Elder Uncle',
    greeting:
      `Wa alaykum as-salam, welcome! Thank you for gracing our family's celebration with your presence. Let an uncle share a few heartfelt words for our dear ${brideName} and ${groomName}.`,
    heartWish:
      `Dearest ${brideName} & ${groomName}, watching our niece begin this sacred covenant fills our entire family with pride and quiet tears of joy. May the two of you always listen with open hearts, forgive with grace, cherish even the smallest blessings, and grow old together forever grateful for the gift of one another.`,
    bondStory:
      `Every family gathering has been brighter because of ${brideName}'s warmth and respect for everyone young and old. Seeing her united with ${groomName} brings peace and joy to all of our elders.`,
    options: [
      {
        text: 'Uncle Ameen, how is the family feeling seeing everyone gathered here?',
        reply:
          `Deeply blessed! A wedding is not just two people joining hands — it is love, prayer, and family unity shining across generations.`,
      },
      {
        text: 'Any final blessing before we head to greet the couple on stage?',
        reply:
          `Carry all our love and du'as up those red-carpet steps to ${brideName} & ${groomName}! Tell them their uncles, cousins, brothers, sisters, and friends love them beyond words.`,
      },
    ],
  },
];
