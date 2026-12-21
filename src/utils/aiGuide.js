// Pip the Baby Owl — Safe, Kid-Friendly Demo AI Learning Guide.
// Zero API keys exist here. When no live backend server is configured,
// Pip clearly runs in "Demo Mode" using safe, prepared educational responses.

export const GUIDE_MODE = 'demo';

const PERSONAL_INFO_PATTERNS = [
  /\bmy name is\b/i,
  /\bi am \d{1,2}\b/i,
  /\bi'm \d{1,2}\b/i,
  /\bmy address\b/i,
  /\bwhere i live\b/i,
  /\bphone number\b/i,
  /\bmy phone\b/i,
  /\bmy email\b/i,
  /\bmy password\b/i,
  /\bmy school\b/i,
  /\blast name\b/i,
  /\bbirthday is\b/i,
  /\bcredit card\b/i,
  /\bhome address\b/i,
  /\bsecret\b/i,
];

const UNSAFE_OR_SENSITIVE_PATTERNS = [
  /\bkill\b/i,
  /\bblood\b/i,
  /\bgun\b/i,
  /\bweapon\b/i,
  /\bhorror\b/i,
  /\bscary\b/i,
  /\bmonster\b/i,
  /\bdie\b/i,
  /\bdead\b/i,
  /\bdrug\b/i,
  /\balcohol\b/i,
  /\bcigarette\b/i,
  /\bpolitics\b/i,
  /\bpresident\b/i,
  /\bmoney\b/i,
  /\bboyfriend\b/i,
  /\bgirlfriend\b/i,
  /\bhate\b/i,
  /\bstupid\b/i,
  /\bdumb\b/i,
  /\bfight\b/i,
  /\bwar\b/i,
  /\bgamble\b/i,
  /\byoutube\b/i,
  /\btiktok\b/i,
  /\bvideo game\b/i,
  /\broblox\b/i,
];

const TOPIC_FACTS = {
  animals: [
    'Elephants talk to each other using gentle rumbling sounds that travel through the ground!',
    'A group of friendly dolphins is called a pod. They love to play and swim together!',
    'Owls like me can turn their heads almost all the way around to look for friends!',
    'Sea otters hold hands while they sleep so they do not float apart!',
    'Bees do a happy little waggle dance to show their friends where the best flowers are!',
    'Butterflies taste sweet flowers using their tiny feet!',
  ],
  nature: [
    'Trees breathe in air we breathe out and give us fresh oxygen to breathe!',
    'Rainbows appear when sunlight shines through tiny raindrops in the sky!',
    'Seeds can sleep safely inside cozy soil until warm sunshine and water wake them up!',
    'Ladybugs help gardens stay healthy by munching on tiny leaf bugs!',
    'Clouds are made of millions of super tiny drops of water floating together!',
  ],
  space: [
    'The Sun is actually a giant, glowing star that keeps our planet Earth warm!',
    'Astronauts float in space because there is much less gravity pulling them down!',
    'Saturn has sparkling rings made mostly of icy rocks and sparkling dust!',
    'The Moon does not make its own light—it shines like a mirror reflecting sunlight!',
    'Earth is called the Blue Planet because most of it is covered in sparkling oceans!',
  ],
  everyday: [
    'Washing hands with soap and warm water for 20 seconds keeps tricky germs away!',
    'A green traffic light means go, yellow means slow down, and red means stop safely!',
    'Fruits and veggies come in rainbow colors, and each color helps a different part of your body!',
    'Recycling paper, cans, and bottles helps turn old things into new treasures!',
    'Reading a little bit every day helps your imagination grow super strong!',
  ],
};

const TOPIC_SIMPLE_EXPLAINERS = {
  animals: 'Animals are living creatures that breathe, eat, move, and grow! Some live on land, some swim in water, and some fly in the sky.',
  nature: 'Nature is all the wonderful living and outdoor things around us—like trees, flowers, rain, rivers, sunshine, and gentle breezes!',
  space: 'Space is the huge sparkling sky far above the clouds, filled with our Sun, the Moon, planets like Earth, and twinkling stars!',
  everyday: 'Everyday life is full of smart habits that help us stay safe, healthy, kind, and helpful at home and in our neighborhood!',
};

function pickItem(list, seed = 0) {
  if (!list || !list.length) return '';
  return list[Math.abs(seed) % list.length];
}

/**
 * Generates a short, warm, age-appropriate reply from Pip (Demo Mode).
 */
export function askPipDemo({
  userText,
  topic = 'animals',
  level = null,
  currentActivity = null,
  interactionCount = 0,
}) {
  const clean = String(userText || '').trim();
  const lower = clean.toLowerCase();

  // 1. Personal information guardrail
  if (PERSONAL_INFO_PATTERNS.some((re) => re.test(clean))) {
    return {
      text: "Oops! We never share personal details like names, ages, schools, or addresses online. Let's keep those safe with your grown-ups and get back to our fun learning adventure!",
      tag: 'safety',
    };
  }

  // 2. Unrelated or sensitive topic guardrail
  if (UNSAFE_OR_SENSITIVE_PATTERNS.some((re) => re.test(clean))) {
    return {
      text: "That's a grown-up or outside topic, so let's skip it here! If you're curious, ask a parent or teacher. Right now, want a fun clue for our level?",
      tag: 'redirect',
    };
  }

  // 3. Explicit quick-action intents
  if (!clean || /\b(hint|clue|help|stuck)\b/.test(lower)) {
    if (currentActivity?.hint) {
      return {
        text: `Here is a gentle clue: ${currentActivity.hint} You can do it!`,
        tag: 'hint',
      };
    }
    if (level?.teachTip) {
      return {
        text: `Here is a helpful tip: ${level.teachTip}`,
        tag: 'hint',
      };
    }
    return {
      text: 'Take a slow look at each picture or word. Listen to the question again—your brain is great at spotting clues!',
      tag: 'hint',
    };
  }

  if (/\b(explain|what is this|teach|mean|simple)\b/.test(lower)) {
    if (currentActivity?.teachNote) {
      return {
        text: `${currentActivity.teachNote} Pretty cool, right?`,
        tag: 'explain',
      };
    }
    if (level?.summary) {
      return {
        text: `${level.summary} ${TOPIC_SIMPLE_EXPLAINERS[topic] || ''}`.trim(),
        tag: 'explain',
      };
    }
    return {
      text: TOPIC_SIMPLE_EXPLAINERS[topic] || 'Every level teaches us one fun new idea about our amazing world!',
      tag: 'explain',
    };
  }

  if (/\b(fact|fun fact|cool|tell me more|more)\b/.test(lower)) {
    const facts = TOPIC_FACTS[topic] || TOPIC_FACTS.animals;
    return {
      text: `Ooh, great curiosity! ${pickItem(facts, interactionCount)}`,
      tag: 'fact',
    };
  }

  if (/\b(hi|hello|hey|who are you)\b/.test(lower)) {
    return {
      text: "Hoo-ray! I'm Pip, your friendly learning buddy! I can read clues, share fun facts, and cheer you on. What are you curious about?",
      tag: 'greeting',
    };
  }

  if (/\b(thank|thanks|awesome|yay|cool|love)\b/.test(lower)) {
    return {
      text: "You're so welcome, explorer! Asking questions and staying curious makes learning super fun!",
      tag: 'praise',
    };
  }

  // 4. Keyword match against the current activity / topic
  const contextKeywords = [
    ...(currentActivity?.keywords || []),
    ...(level?.title ? level.title.toLowerCase().split(/\s+/) : []),
  ].filter((w) => w.length > 3);

  const matchedKeyword = contextKeywords.some((kw) => lower.includes(kw));
  if (matchedKeyword && currentActivity) {
    if (currentActivity.fact) {
      return {
        text: `Great question! ${currentActivity.fact}`,
        tag: 'answer',
      };
    }
    if (currentActivity.hint) {
      return {
        text: `Ooh, good thinking! ${currentActivity.hint}`,
        tag: 'hint',
      };
    }
  }

  // 5. Simple topic keyword checks
  if (topic === 'animals' || /\b(animal|dog|cat|cow|elephant|lion|owl|bee|fish|bird|frog|baby|eat|sound|ocean|farm|forest|jungle|pet)\b/.test(lower)) {
    if (/\b(eat|food|hungry|plant|meat)\b/.test(lower)) {
      return {
        text: 'Some animals eat plants (herbivores), some eat meat (carnivores), and some eat both (omnivores)! Just like different people enjoy different snacks.',
        tag: 'answer',
      };
    }
    if (/\b(baby|calf|cub|kitten|puppy|joey|duckling)\b/.test(lower)) {
      return {
        text: 'Lots of baby animals have special names! A baby lion is a cub, a baby elephant is a calf, and a baby kangaroo is a joey!',
        tag: 'answer',
      };
    }
    if (/\b(sleep|night|nocturnal)\b/.test(lower)) {
      return {
        text: 'Some animals like owls and bats stay awake at night and sleep during the sunny day. They are called nocturnal animals!',
        tag: 'answer',
      };
    }
    if (/\b(home|live|habitat|ocean|water|nest|den)\b/.test(lower)) {
      return {
        text: 'Animals pick homes called habitats that give them food, water, and a cozy place to stay safe—like nests, caves, ponds, or oceans!',
        tag: 'answer',
      };
    }
    if (/\b(sound|say|noise|roar|moo|bark|meow|chirp)\b/.test(lower)) {
      return {
        text: 'Animals use sounds to say hello, find their family, or warn friends! Bees buzz, frogs croak, cows moo, and owls hoot!',
        tag: 'answer',
      };
    }
  }

  if (topic === 'nature' && /\b(rain|plant|tree|flower|sun|weather|water|season|leaf|rainbow|cloud|seed)\b/.test(lower)) {
    return {
      text: `Wonderful nature question! ${pickItem(TOPIC_FACTS.nature, interactionCount)}`,
      tag: 'answer',
    };
  }

  if (topic === 'space' && /\b(sun|moon|star|planet|mars|earth|saturn|rocket|space|astronaut|sky|orbit)\b/.test(lower)) {
    return {
      text: `Blast-off question! ${pickItem(TOPIC_FACTS.space, interactionCount)}`,
      tag: 'answer',
    };
  }

  if (topic === 'everyday' && /\b(safe|wash|hand|light|food|fruit|veggie|sleep|brush|teeth|recycle|kind|share|time|clock)\b/.test(lower)) {
    return {
      text: `Smart everyday question! ${pickItem(TOPIC_FACTS.everyday, interactionCount)}`,
      tag: 'answer',
    };
  }

  // 6. Honest, gentle "I don't know" fallback per requirements
  return {
    text: "Hmm, I'm not sure about that one yet! Let's ask a parent or teacher together! Want a clue or a fun fact about this level instead?",
    tag: 'unknown',
  };
}

export const QUICK_CHIPS = [
  { label: 'Give me a clue', prompt: 'Give me a hint please', icon: '💡' },
  { label: 'Explain simply', prompt: 'Explain this simply', icon: '📖' },
  { label: 'Fun fact!', prompt: 'Tell me a fun fact', icon: '✨' },
];
