// Data for the 25 Days of Wishes Countdown
// Each wish corresponds to a specific category index (0-24)

export interface WishData {
    title: string;
    quote: string;
    body: string[]; // Array of paragraphs for detailed text
}

export const CATEGORY_KEYS = [
  "Self Love & Confidence",
  "Parental Rewards",
  "Academic Success",
  "Radiating Joy",
  "Perfect Health",
  "Inner Peace",
  "Adventure Time",
  "Bestie Vibes",
  "Dream Job",
  "Financial Freedom",
  "Spiritual Growth",
  "Creative Spark",
  "Strength",
  "Kindness",
  "Laughter",
  "Fashion Icon",
  "Big Dreams",
  "No Fear",
  "Wisdom",
  "Pure Magic",
  "Spontaneity",
  "Gratitude",
  "Relaxation",
  "Stay Away From Bad Boys",
  "The Birthday Celebration"
];
  
export const WISHES_DATA: Record<string, WishData> = {
    "Self Love & Confidence": {
      title: "Embrace Your Inner Queen",
      quote: "To love oneself is the beginning of a lifelong romance.",
      body: [
        "Unlocking this first wish is about setting the tone for your 21st year. My deepest wish for you is an unshakeable belief in your own worth. May you look in the mirror and see not just a reflection, but a masterpiece in progress.",
        "I wish you the confidence to walk into any room and own it, simply by being yourself. May you silence your inner critic and amplify your inner cheerleader. You are worthy of every good thing, not because of what you do, but because of who you are.",
        "Wear your confidence like your favorite outfit—bold, unapologetic, and uniquely you. Never dim your light to make others comfortable. Shine bright, always."
      ]
    },
    "Parental Rewards": {
      title: "Honor & Blessings",
      quote: "The finest inheritance is the blessing of those who raised you.",
      body: [
        "Today's wish is dedicated to the roots that ground you. May you always find warmth and wisdom in the guidance of your parents. Their sacrifices have paved the path you walk on today.",
        "I wish you the joy of making them proud, not by fulfilling their expectations, but by exceeding your own. May your bond with them deepen, filled with mutual respect, laughter, and understanding.",
        "May you receive the rewards of their hard work and the blessings of their love in tenfold. You are their greatest legacy."
      ]
    },
    "Academic Success": {
      title: "The Brilliant Mind",
      quote: "Education is the passport to the future, for tomorrow belongs to those who prepare for it today.",
      body: [
        "As you navigate your studies, I wish you clarity of mind and a hunger for knowledge. May complex concepts unravel before you with ease, and may every exam be an opportunity to showcase your brilliance.",
        "I wish you not just grades, but true understanding. May you find mentors who inspire you and subjects that ignite your passion. Let your curiosity be your compass.",
        "Success in academia is stepping stone to the empire you will build. Conquer those books, ace those papers, and wear that cap and gown with pride."
      ]
    },
    "Radiating Joy": {
      title: "Uncontainable Happiness",
      quote: "Joy is the simplest form of gratitude.",
      body: [
        "I wish you days where your cheeks hurt from smiling and your stomach aches from laughing. May joy find you in the smallest moments—a perfect cup of coffee, a favorite song, a sunset on a busy day.",
        "May your happiness be infectious, lighting up the lives of everyone around you. In a world that can be heavy, be the helium balloon that lifts spirits high.",
        "Let joy be your default setting. Even when storm clouds gather, may you always find the rainbow."
      ]
    },
    "Perfect Health": {
      title: "Vitality & Strength",
      quote: "A healthy outside starts from the inside.",
      body: [
        "My wish for you is a body that supports your wildest dreams. May you have the energy to chase every goal and the strength to overcome every hurdle.",
        "I wish you nights of restful sleep and days of boundless vitality. May you nourish yourself with good food, good movement, and good thoughts.",
        "Your health is your wealth. Guard it, cherish it, and let it bloom."
      ]
    },
    "Inner Peace": {
      title: "The Calm Within",
      quote: "Peace comes from within. Do not seek it without.",
      body: [
        "In the hustle of turning 21, I wish you moments of absolute stillness. May your mind be a sanctuary, not a battleground.",
        "May you find peace in the pause over the perfection. When the world gets loud, may you have the power to tune into your own frequency of calm.",
        "Release what you cannot control and trust the flow of your life. Peace is power."
      ]
    },
    "Adventure Time": {
      title: "Wanderlust & Wonder",
      quote: "Life is either a daring adventure or nothing at all.",
      body: [
        "Pack your bags, metaphorically and literally! I wish you a year of new horizons. May you explore places that leave you speechless and turn you into a storyteller.",
        "Whether it's a road trip to a new city or a flight to a new continent, I wish you safe travels and wild experiences. Get lost to find yourself.",
        "Say yes to the spontaneous 2 AM plans (if they're safe!) and the uncharted paths. The world is yours to see."
      ]
    },
    "Bestie Vibes": {
      title: "Sisters of Soul",
      quote: "A true friend is the greatest of all blessings.",
      body: [
        "This one's for us. I wish for our bond to grow even stronger, if that's even possible. May we have endless sleepovers, inside jokes, and heart-to-hearts.",
        "I wish you friends who mention your name in rooms full of opportunities. Friends who protect your peace and amplify your joy.",
        "May you never feel lonely, knowing that you have a squad (and me, the President of the Fan Club) rooting for you louder than anyone else."
      ]
    },
    "Dream Job": {
      title: "Career & Calling",
      quote: "Choose a job you love, and you will never have to work a day in your life.",
      body: [
        "I wish you a career that feels less like a grind and more like a purpose. May you find work that utilizes your unique talents and rewards you generously.",
        "May doors open for you that no one can shut. I wish you the courage to negotiate your worth and the wisdom to walk away from anything that undervalues you.",
        "Whether you climb the corporate ladder or build your own elevator, may you reach the top with integrity and style."
      ]
    },
    "Financial Freedom": {
      title: "Abundance Mindset",
      quote: "Wealth is the ability to fully experience life.",
      body: [
        "Get that bag! I wish you financial literacy and overflowing abundance. May your bank account look like a phone number.",
        "I wish you the freedom to buy what you love without checking the price tag. But more importantly, I wish you the security to build a future without financial stress.",
        "Invest in yourself, save for your dreams, and spend on experiences that matter. May prosperity follow you everywhere."
      ]
    },
    "Spiritual Growth": {
        title: "Connected Spirit",
        quote: "We are not human beings having a spiritual experience. We are spiritual beings having a human experience.",
        body: [
          "I wish you a deep connection with the universe and your own spirit. May you find answers to the questions your soul asks.",
          "May intuition be your strongest superpower. Trust those gut feelings—they are your guidance system.",
          "Find time for silence, for prayer, or for meditation. In those quiet moments, may you find the greatest truths."
        ]
    },
    "Creative Spark": {
        title: "Artistic Soul",
        quote: "Creativity is intelligence having fun.",
        body: [
          "I wish you a muse that never sleeps. May you find creative solutions to life's problems and artistic expression for life's emotions.",
          "Paint, write, dance, code, design—whatever your outlet, may it flow freely. Don't judge your art; just let it out.",
          "The world needs your unique perspective. Create without fear."
        ]
    },
    "Strength": {
        title: "Resilience",
        quote: "She is clothed with strength and dignity, and she laughs without fear of the future.",
        body: [
          "Life isn't always easy, but I wish you the strength to handle the hard days with grace. You are stronger than you know.",
          "May you bounce back from setbacks higher than before. Let your scars be evidence of your survival, not just your pain.",
          "Stand tall. You have a backbone of steel and a heart of gold."
        ]
    },
    "Kindness": {
        title: "The Gentle Heart",
        quote: "In a world where you can be anything, be kind.",
        body: [
          "I wish you a heart that remains soft in a harsh world. May your kindness be your legacy.",
          "But remember, kindness includes being kind to yourself. Don't set yourself on fire to keep others warm.",
          "May you attract the same kindness you give out. Use your empathy as a superpower."
        ]
    },
    "Laughter": {
        title: "Medicine for the Soul",
        quote: "Laughter is the shock absorber that eases the blows of life.",
        body: [
          "I wish you inside jokes that make no sense to anyone else. I wish you laughter that makes your abs hurt.",
          "May you never take life too seriously. Find the humor in the mistakes and the comedy in the chaos.",
          "A day without laughter is a day wasted. Keep smiling, keep giggling."
        ]
    },
    "Fashion Icon": {
        title: "Slaying the Game",
        quote: "Style is a way to say who you are without having to speak.",
        body: [
          "I wish you a wardrobe that makes you feel invincible. May every outfit be a hit.",
          "Experiment, play, and express yourself through your style. You are the trendsetter, not the follower.",
          "Walk the pavement like it's your personal runway. Heads will turn, let them look."
        ]
    },
    "Big Dreams": {
        title: "Limitless Ambition",
        quote: "If your dreams don't scare you, they aren't big enough.",
        body: [
          "I wish you the audacity to dream impossible dreams. And then, the grit to make them come true.",
          "Don't put a ceiling on your potential. You were meant for major things.",
          "Visualize it, believe it, achieve it. The universe is listening."
        ]
    },
    "No Fear": {
        title: "Be Bold",
        quote: "Everything you want is on the other side of fear.",
        body: [
          "I wish you the courage to do the things that frighten you. Jump, and build your wings on the way down.",
          "Fear is a liar. It tells you 'you can't' when you absolutely can. Don't listen to it.",
          "Take risks. Make mistakes. Live loudly."
        ]
    },
    "Wisdom": {
        title: "The Old Soul",
        quote: "Wisdom begins in wonder.",
        body: [
          "At 21, you are officially an adult (scary, right?). I wish you the wisdom to make smart choices, but the grace to forgive yourself when you don't.",
          "Seek advice, listen more than you speak, and learn from every person you meet.",
          "May your judgment be sound and your insights deep."
        ]
    },
    "Pure Magic": {
        title: "Miracles Happen",
        quote: "Those who don't believe in magic will never find it.",
        body: [
          "I wish you serendipity—happy accidents and lucky breaks. May the traffic lights always turn green for you.",
          "Look for the magic in the mundane. The way the light hits the trees, the smell of rain, the perfect song on the radio.",
          "Your life is a fairytale in the making."
        ]
    },
    "Spontaneity": {
        title: "Live in the Moment",
        quote: "Life is what happens when you're busy making other plans.",
        body: [
          "I wish you moments that aren't on the calendar. Surprise trips, last-minute concerts, midnight snacks.",
          "Break the routine. Order the weird item on the menu. Take the long way home.",
          "Some of the best memories are the ones we never planned to make."
        ]
    },
    "Gratitude": {
        title: "Thankful Heart",
        quote: "Gratitude turns what we have into enough.",
        body: [
          "I wish you the ability to see the blessings in every day. Gratitude changes everything.",
          "When you appreciate what you have, you attract more of it. focus on the abundance.",
          "Thank you for being you. I am grateful for your existence."
        ]
    },
    "Relaxation": {
        title: "Breathe Easy",
        quote: "Rest is not idleness.",
        body: [
          "I wish you spa days, fuzzy socks, and good books. I wish you the permission to do absolutely nothing.",
          "Burnout is not a badge of honor. recharge your batteries so you can shine brighter.",
          "Take a deep breath. You are doing great."
        ]
    },
    "Stay Away From Bad Boys": {
        title: "Guard Your Heart",
        quote: "Know your worth, then add tax.",
        body: [
          "Okay, listen closely to this one! I wish you the discernment to spot a red flag from a mile away.",
          "Do not give your precious heart to someone who doesn't know how to hold it. You are a diamond; don't let anyone treat you like a pebble.",
          "Bad boys (like me, just kidding!) might be fun for a story, but look for a man who offers stability, respect, and consistent love. You deserve the best, not the stress."
        ]
    },
    "The Birthday Celebration": {
        title: "The Grand Finale",
        quote: "Count your life by smiles, not tears. Count your age by friends, not years.",
        body: [
          "TODAY IS THE DAY! Happy 21st Birthday, Ushba!",
          "This is the culmination of 25 days of wishes, but it's just the beginning of your best year yet.",
          "My final wish is simple: May this day be everything you imagined and more. Eat the cake, dance on the table, take a million photos.",
          "You are loved, you are celebrated, and you are ready to take on the world. Cheers to 21!"
        ]
    }
  };
