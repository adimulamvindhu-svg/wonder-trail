/**
 * Wonder Trail 50-Level Journey
 * -----------------------------
 * Levels 1–5 are richly handcrafted around the Animals theme (sounds & homes,
 * baby animals, animal diets, amazing animal bodies, ocean & land friends),
 * with varied activity types:
 *   - 'learn'   : Short colorful teaching card with read-aloud explanation
 *   - 'picture' : Answer by tapping a big colorful picture card
 *   - 'choice'  : Choose from large kid-friendly option buttons
 *   - 'match'   : Gentle tap-to-match mini-game (pairs!)
 *
 * Levels 6–10 offer extra handcrafted starter levels across Animals, Nature,
 * Space, and Everyday Life so children can explore any topic right away.
 *
 * Levels 11–50 are generated from clean, structured, progressively harder
 * knowledge packs using `buildExpandableLevel()`. To replace or expand any
 * level, simply add or edit its entry in `HANDCRAFTED_LEVELS` below!
 */

const HANDCRAFTED_LEVELS = [
  // ================= LEVEL 1: Animal Sounds & Friends =================
  {
    id: 1,
    topic: 'animals',
    title: 'Friendly Animal Sounds',
    subtitle: 'Who says moo, hoot, and buzz?',
    difficulty: 1,
    badgeEmoji: '🐾',
    summary: 'Animals use fun sounds to talk to their families and friends!',
    teachTip: 'Say each animal sound out loud—your ears will help you remember!',
    activities: [
      {
        type: 'learn',
        emoji: '🐮',
        secondaryEmojis: ['🦉', '🐝', '🐸'],
        title: 'Animals love to chat!',
        text: 'A cow says moo, an owl says hoot, a bee goes buzz, and a frog says ribbit! Every animal has its own special voice.',
        spokenText: 'Animals love to chat! A cow says moo, an owl says hoot, a bee goes buzz, and a frog says ribbit!',
        teachNote: 'Animals make sounds to say hello, find their family, or tell friends about food!',
        keywords: ['sound', 'cow', 'owl', 'bee', 'frog', 'voice'],
      },
      {
        type: 'picture',
        prompt: 'Tap the animal that says "Moo!" on the farm.',
        hint: 'It is big, gentle, gives us milk, and has spotted black-and-white fur!',
        explanation: 'Yes! A cow says "Moo!" Cows love chewing fresh green grass in sunny meadows.',
        fact: 'Cows have best friends and feel happiest when they spend time together!',
        keywords: ['cow', 'moo', 'farm'],
        options: [
          { id: 'cow', label: 'Cow', emoji: '🐮', bg: '#FFF3D1', isCorrect: true },
          { id: 'duck', label: 'Duck', emoji: '🦆', bg: '#E3F5FF', isCorrect: false },
          { id: 'cat', label: 'Cat', emoji: '🐱', bg: '#FFE7EA', isCorrect: false },
          { id: 'sheep', label: 'Sheep', emoji: '🐑', bg: '#EFF6E8', isCorrect: false },
        ],
      },
      {
        type: 'choice',
        prompt: 'Which animal buzzes softly as it visits bright flowers?',
        hint: 'It wears yellow and black stripes and helps make sweet honey!',
        explanation: 'Hooray! A busy honeybee goes "Bzzz!" and helps flowers grow seeds.',
        fact: 'Honeybees wiggle-dance to tell their friends where yummy flowers are!',
        keywords: ['bee', 'buzz', 'honey', 'flower'],
        options: [
          { id: 'bee', label: 'Honeybee', emoji: '🐝', isCorrect: true },
          { id: 'turtle', label: 'Turtle', emoji: '🐢', isCorrect: false },
          { id: 'rabbit', label: 'Rabbit', emoji: '🐰', isCorrect: false },
        ],
      },
      {
        type: 'match',
        prompt: 'Match each animal with its happy sound!',
        hint: 'Tap an animal on the left, then tap the sound it makes on the right.',
        explanation: 'Awesome matching! You know your farm and meadow animal voices!',
        fact: 'Birds and frogs even sing louder when they want everyone nearby to hear!',
        keywords: ['match', 'sound', 'frog', 'owl', 'dog'],
        pairs: [
          { id: 'dog', leftLabel: 'Dog', leftEmoji: '🐶', rightLabel: 'Woof!' },
          { id: 'frog', leftLabel: 'Frog', leftEmoji: '🐸', rightLabel: 'Ribbit!' },
          { id: 'owl', leftLabel: 'Owl', leftEmoji: '🦉', rightLabel: 'Hoot!' },
        ],
      },
    ],
  },

  // ================= LEVEL 2: Cozy Animal Homes =================
  {
    id: 2,
    topic: 'animals',
    title: 'Cozy Animal Homes',
    subtitle: 'Where do animals sleep and stay safe?',
    difficulty: 1,
    badgeEmoji: '🪺',
    summary: 'Just like us, animals build or find cozy homes called habitats!',
    teachTip: 'Think about whether an animal flies in the sky, swims in water, or walks in the woods.',
    activities: [
      {
        type: 'learn',
        emoji: '🪺',
        secondaryEmojis: ['🐝', '🐻', '🐟'],
        title: 'Homes keep animals safe!',
        text: 'Birds weave soft nests high in trees. Bees build golden hives. Fish swim in cool water, and bears nap inside quiet caves called dens!',
        spokenText: 'Homes keep animals safe! Birds weave soft nests high in trees. Bees build golden hives. Fish swim in cool water, and bears nap inside caves called dens!',
        teachNote: 'An animal home gives it shelter from rain, wind, and hot sunshine.',
        keywords: ['home', 'nest', 'hive', 'cave', 'habitat'],
      },
      {
        type: 'picture',
        prompt: 'Who builds a cozy nest high up in a tree branch?',
        hint: 'Look for the friend with soft feathers, wings, and a tiny beak!',
        explanation: 'You found it! Birds tuck twigs, grass, and fluff together to make safe nests for their eggs.',
        fact: 'Some tiny hummingbirds build nests no bigger than a walnut shell!',
        keywords: ['bird', 'nest', 'tree'],
        options: [
          { id: 'fish', label: 'Fish', emoji: '🐠', bg: '#E3F5FF', isCorrect: false },
          { id: 'bird', label: 'Bird', emoji: '🐦', bg: '#FFF6D6', isCorrect: true },
          { id: 'whale', label: 'Whale', emoji: '🐳', bg: '#E6EEFF', isCorrect: false },
          { id: 'snail', label: 'Snail', emoji: '🐌', bg: '#F2F9E6', isCorrect: false },
        ],
      },
      {
        type: 'picture',
        prompt: 'Which animal carries its cozy little home right on its back?',
        hint: 'It moves slowly and peeks out with two tiny feelers after a rain shower!',
        explanation: 'Brilliant! A snail carries its swirly shell everywhere it goes!',
        fact: 'Turtles carry their hard shells on their backs too, just like built-in armor!',
        keywords: ['snail', 'shell', 'back'],
        options: [
          { id: 'snail', label: 'Snail', emoji: '🐌', bg: '#EDF9E3', isCorrect: true },
          { id: 'fox', label: 'Fox', emoji: '🦊', bg: '#FFECE0', isCorrect: false },
          { id: 'butterfly', label: 'Butterfly', emoji: '🦋', bg: '#F0EBFF', isCorrect: false },
          { id: 'horse', label: 'Horse', emoji: '🐴', bg: '#FFF3E1', isCorrect: false },
        ],
      },
      {
        type: 'choice',
        prompt: 'Where does a whale live and play all day?',
        hint: 'Whales are huge swimmers that splash with giant tails!',
        explanation: 'Splash-tastic! Whales live in the big salty ocean.',
        fact: 'Even though whales live in the ocean, they breathe air through a blowhole on top of their head!',
        keywords: ['whale', 'ocean', 'water'],
        options: [
          { id: 'desert', label: 'Sunny desert', emoji: '🏜️', isCorrect: false },
          { id: 'ocean', label: 'Deep blue ocean', emoji: '🌊', isCorrect: true },
          { id: 'tree', label: 'Tall oak tree', emoji: '🌳', isCorrect: false },
        ],
      },
    ],
  },

  // ================= LEVEL 3: Baby Animals & Families =================
  {
    id: 3,
    topic: 'animals',
    title: 'Baby Animal Names',
    subtitle: 'Meet cute cubs, calves, and ducklings!',
    difficulty: 2,
    badgeEmoji: '🐣',
    summary: 'Many baby animals have special cute names when they are little!',
    teachTip: 'Picture the grown-up animal next to its tiny baby!',
    activities: [
      {
        type: 'learn',
        emoji: '🦁',
        secondaryEmojis: ['🦘', '🦆', '🐱'],
        title: 'Little ones with special names!',
        text: 'A baby lion is called a cub. A baby duck is a duckling. A baby kangaroo is a joey who rides in a warm pouch!',
        spokenText: 'Little ones with special names! A baby lion is called a cub. A baby duck is a duckling. A baby kangaroo is a joey who rides in a warm pouch!',
        teachNote: 'Baby animals stay close to their families to learn how to find food and stay safe.',
        keywords: ['baby', 'cub', 'duckling', 'joey', 'pouch'],
      },
      {
        type: 'picture',
        prompt: 'Tap the mom whose baby is called a "puppy"!',
        hint: 'This playful furry friend loves to wag its tail and fetch balls!',
        explanation: 'Woof-hoo! A baby dog is called a puppy!',
        fact: 'Puppies are born with their eyes closed and open them after about two weeks!',
        keywords: ['puppy', 'dog', 'baby'],
        options: [
          { id: 'cat', label: 'Cat', emoji: '🐱', bg: '#FFE8F0', isCorrect: false },
          { id: 'dog', label: 'Dog', emoji: '🐶', bg: '#FFF1DC', isCorrect: true },
          { id: 'pig', label: 'Pig', emoji: '🐷', bg: '#FFE6EC', isCorrect: false },
          { id: 'lion', label: 'Lion', emoji: '🦁', bg: '#FFF6D1', isCorrect: false },
        ],
      },
      {
        type: 'choice',
        prompt: 'What is a baby kangaroo called?',
        hint: 'It starts with the letter J and loves peeking out of mom’s cozy pouch!',
        explanation: 'Yay! A baby kangaroo is called a joey!',
        fact: 'When a joey is first born, it is about as tiny as a jellybean!',
        keywords: ['kangaroo', 'joey', 'pouch'],
        options: [
          { id: 'joey', label: 'Joey', emoji: '🦘', isCorrect: true },
          { id: 'calf', label: 'Calf', emoji: '🐮', isCorrect: false },
          { id: 'foal', label: 'Foal', emoji: '🐴', isCorrect: false },
        ],
      },
      {
        type: 'match',
        prompt: 'Match each grown-up animal with its baby name!',
        hint: 'Think about kittens, ducklings, and cubs!',
        explanation: 'Superstar! You matched every baby animal family!',
        fact: 'Baby ducks stay lined up behind their mom so they never get lost!',
        keywords: ['match', 'baby', 'kitten', 'cub', 'duckling'],
        pairs: [
          { id: 'cat', leftLabel: 'Cat', leftEmoji: '🐱', rightLabel: 'Kitten' },
          { id: 'lion', leftLabel: 'Lion', leftEmoji: '🦁', rightLabel: 'Cub' },
          { id: 'duck', leftLabel: 'Duck', leftEmoji: '🦆', rightLabel: 'Duckling' },
        ],
      },
    ],
  },

  // ================= LEVEL 4: What Do Animals Eat? =================
  {
    id: 4,
    topic: 'animals',
    title: 'Yummy Animal Snacks',
    subtitle: 'Who munches leaves, carrots, and bamboo?',
    difficulty: 2,
    badgeEmoji: '🥕',
    summary: 'Different animals eat different healthy foods to stay strong!',
    teachTip: 'Notice how animals’ bodies help them reach their favorite snacks!',
    activities: [
      {
        type: 'learn',
        emoji: '🦒',
        secondaryEmojis: ['🐼', '🐇', '🐻'],
        title: 'Every animal has a favorite snack!',
        text: 'Giraffes reach high treetop leaves. Pandas crunch green bamboo. Some animals eat only plants, some eat meat, and bears love both berries and fish!',
        spokenText: 'Every animal has a favorite snack! Giraffes reach high treetop leaves. Pandas crunch green bamboo. Some animals eat only plants, some eat meat, and bears love both berries and fish!',
        teachNote: 'Scientists call plant-eaters herbivores and animals that eat both plants and meat omnivores!',
        keywords: ['eat', 'food', 'giraffe', 'panda', 'bamboo', 'herbivore'],
      },
      {
        type: 'picture',
        prompt: 'Which tall animal stretches up to nibble leaves from treetops?',
        hint: 'It has a super long neck and pretty golden-brown spots!',
        explanation: 'Way to go! A giraffe’s long neck lets it snack on leaves way up high!',
        fact: 'A giraffe’s tongue is dark purple and almost as long as a big ruler!',
        keywords: ['giraffe', 'neck', 'leaves'],
        options: [
          { id: 'penguin', label: 'Penguin', emoji: '🐧', bg: '#E6F3FF', isCorrect: false },
          { id: 'giraffe', label: 'Giraffe', emoji: '🦒', bg: '#FFF5D6', isCorrect: true },
          { id: 'koala', label: 'Koala', emoji: '🐨', bg: '#ECEFF5', isCorrect: false },
          { id: 'frog', label: 'Frog', emoji: '🐸', bg: '#E6F9E6', isCorrect: false },
        ],
      },
      {
        type: 'choice',
        prompt: 'What is a giant panda’s favorite crunchy plant to eat?',
        hint: 'It grows tall and green like wooden straws!',
        explanation: 'Nom-nom-nom! Giant pandas spend most of their day munching green bamboo!',
        fact: 'Pandas even have a special bump on their paw that works like a thumb for holding bamboo!',
        keywords: ['panda', 'bamboo', 'plant'],
        options: [
          { id: 'bamboo', label: 'Green bamboo', emoji: '🎋', isCorrect: true },
          { id: 'acorns', label: 'Acorn shells', emoji: '🌰', isCorrect: false },
          { id: 'seashells', label: 'Seashells', emoji: '🐚', isCorrect: false },
        ],
      },
      {
        type: 'picture',
        prompt: 'Which fuzzy hopper loves munching crisp leafy greens and carrots?',
        hint: 'Look for big floppy ears and a puffy little cotton tail!',
        explanation: 'Hoppy job! Rabbits love nibbling fresh grass, clover, and crunchy veggies!',
        fact: 'Rabbits twitch their noses quickly to smell yummy food and check for friends!',
        keywords: ['rabbit', 'carrot', 'grass'],
        options: [
          { id: 'rabbit', label: 'Rabbit', emoji: '🐰', bg: '#FFF0F3', isCorrect: true },
          { id: 'shark', label: 'Shark', emoji: '🦈', bg: '#E4F1FF', isCorrect: false },
          { id: 'eagle', label: 'Eagle', emoji: '🦅', bg: '#FFF5E0', isCorrect: false },
          { id: 'octopus', label: 'Octopus', emoji: '🐙', bg: '#F4EAFF', isCorrect: false },
        ],
      },
    ],
  },

  // ================= LEVEL 5: Amazing Animal Bodies =================
  {
    id: 5,
    topic: 'animals',
    title: 'Amazing Animal Bodies',
    subtitle: 'Trunks, eight arms, and night-time eyes!',
    difficulty: 2,
    badgeEmoji: '🐙',
    summary: 'Animals have super cool body parts that work like magic tools!',
    teachTip: 'Think about what special body part helps each animal swim, grab, or fly!',
    activities: [
      {
        type: 'learn',
        emoji: '🐘',
        secondaryEmojis: ['🐙', '🐧', '🦋'],
        title: 'Nature’s awesome superpowers!',
        text: 'An elephant’s trunk can smell, splash water, and pick up a tiny peanut! An octopus has eight wiggly arms, and penguins use their wings like flippers to swim super fast!',
        spokenText: 'Nature has awesome superpowers! An elephant trunk can smell, splash water, and pick up a tiny peanut! An octopus has eight wiggly arms, and penguins use their wings like flippers to swim super fast!',
        teachNote: 'Special body parts help every animal move, eat, and stay comfortable in its home.',
        keywords: ['trunk', 'elephant', 'octopus', 'arms', 'penguin', 'flipper'],
      },
      {
        type: 'picture',
        prompt: 'Which gentle giant uses a long trunk like a hand and a shower hose?',
        hint: 'It also has big floppy ears that help cool it down on hot days!',
        explanation: 'Trumpet cheers! Elephants use their trunks to drink water, hug family, and pick up food!',
        fact: 'An elephant’s trunk has over 40,000 tiny muscles—no bones at all!',
        keywords: ['elephant', 'trunk'],
        options: [
          { id: 'zebra', label: 'Zebra', emoji: '🦓', bg: '#F2F4F8', isCorrect: false },
          { id: 'elephant', label: 'Elephant', emoji: '🐘', bg: '#E7F1FF', isCorrect: true },
          { id: 'crab', label: 'Crab', emoji: '🦀', bg: '#FFE8E3', isCorrect: false },
          { id: 'tiger', label: 'Tiger', emoji: '🐯', bg: '#FFF0D6', isCorrect: false },
        ],
      },
      {
        type: 'choice',
        prompt: 'How many arms does a friendly octopus have?',
        hint: 'Count the fingers on one hand, then add 3 more!',
        explanation: 'Eight arms! An octopus uses its eight arms to feel, crawl, and swim in the ocean.',
        fact: 'An octopus even has three tiny hearts inside its body!',
        keywords: ['octopus', 'eight', 'count'],
        options: [
          { id: 'four', label: '4 arms', emoji: '4️⃣', isCorrect: false },
          { id: 'eight', label: '8 arms', emoji: '8️⃣', isCorrect: true },
          { id: 'two', label: '2 arms', emoji: '2️⃣', isCorrect: false },
        ],
      },
      {
        type: 'match',
        prompt: 'Match each animal with its amazing body superpower!',
        hint: 'Think: who swims with flippers, who jumps with strong back legs, who has bright wings?',
        explanation: 'Bravo! You finished all 5 starter Animal Meadow adventures!',
        fact: 'Even humans have awesome body superpowers—like our curious thinking brains!',
        keywords: ['match', 'superpower', 'penguin', 'butterfly', 'kangaroo'],
        pairs: [
          { id: 'penguin', leftLabel: 'Penguin', leftEmoji: '🐧', rightLabel: 'Flipper wings' },
          { id: 'butterfly', leftLabel: 'Butterfly', leftEmoji: '🦋', rightLabel: 'Colorful wings' },
          { id: 'kangaroo', leftLabel: 'Kangaroo', leftEmoji: '🦘', rightLabel: 'Strong hopper legs' },
        ],
      },
    ],
  },

  // ================= LEVEL 6: Night & Day Animals =================
  {
    id: 6,
    topic: 'animals',
    title: 'Night & Day Friends',
    subtitle: 'Who wakes up when the moon shines?',
    difficulty: 2,
    badgeEmoji: '🌙',
    summary: 'Some animals love sunny mornings, and others wake up at bedtime!',
    teachTip: 'Animals that stay awake at night are called nocturnal!',
    activities: [
      {
        type: 'learn',
        emoji: '🦉',
        secondaryEmojis: ['🦇', '🐿️', '☀️'],
        title: 'Sleepy by day, awake by night!',
        text: 'Squirrels and butterflies play in the warm sunshine. Owls and bats are nocturnal—they wake up under the stars when it is quiet and cool!',
        spokenText: 'Squirrels and butterflies play in the warm sunshine. Owls and bats are nocturnal, which means they wake up under the stars when it is quiet and cool!',
        teachNote: 'Nocturnal animals often have big eyes or super-sharp ears to help them in the dark.',
        keywords: ['night', 'day', 'owl', 'bat', 'nocturnal'],
      },
      {
        type: 'picture',
        prompt: 'Tap the bird friend who stays awake at night with big starry eyes!',
        hint: 'It is just like me—your friendly Wonder Trail guide!',
        explanation: 'Hoo-hoo hooray! Owls stay awake at night and fly almost silently!',
        fact: 'Owl feathers have soft fringed edges that hush the sound of flapping wings!',
        keywords: ['owl', 'night', 'eyes'],
        options: [
          { id: 'owl', label: 'Owl', emoji: '🦉', bg: '#F2ECFF', isCorrect: true },
          { id: 'rooster', label: 'Rooster', emoji: '🐓', bg: '#FFF3D4', isCorrect: false },
          { id: 'flamingo', label: 'Flamingo', emoji: '🦩', bg: '#FFE7F0', isCorrect: false },
          { id: 'butterfly', label: 'Butterfly', emoji: '🦋', bg: '#E6F4FF', isCorrect: false },
        ],
      },
      {
        type: 'choice',
        prompt: 'What special word describes animals that are awake at night?',
        hint: 'It starts with the letter N, just like "Night"!',
        explanation: 'Smart explorer! Nocturnal means awake at night and sleeping in the day.',
        fact: 'Fireflies are nocturnal too—they glow like tiny flying nightlights!',
        keywords: ['nocturnal', 'night', 'word'],
        options: [
          { id: 'nocturnal', label: 'Nocturnal', emoji: '🌙', isCorrect: true },
          { id: 'frozen', label: 'Frozen', emoji: '❄️', isCorrect: false },
          { id: 'square', label: 'Square', emoji: '🟦', isCorrect: false },
        ],
      },
    ],
  },
];

// Compact templates used to cleanly generate Levels 7–50 (and easily replaceable anytime!)
const QUESTION_PACKS = {
  animals: [
    {
      title: 'Farmyard Helpers',
      prompt: 'Which animal gives us warm wool for cozy winter sweaters?',
      hint: 'It looks fluffy like a walking cloud and says "Baa!"',
      explanation: 'Fluffy job! Sheep grow thick wool coats that keep everyone warm.',
      fact: 'Getting a haircut helps sheep stay cool in sunny summer weather!',
      options: [
        { id: 'sheep', label: 'Sheep', emoji: '🐑', bg: '#EFF6E8', isCorrect: true },
        { id: 'fish', label: 'Fish', emoji: '🐟', bg: '#E3F5FF', isCorrect: false },
        { id: 'frog', label: 'Frog', emoji: '🐸', bg: '#E9FBE5', isCorrect: false },
        { id: 'crab', label: 'Crab', emoji: '🦀', bg: '#FFE9E3', isCorrect: false },
      ],
    },
    {
      title: 'Rainforest Colors',
      prompt: 'Which animal changes its skin color to blend in with leaves?',
      hint: 'It is a clever lizard with curly tail and speedy tongue!',
      explanation: 'Nice camouflage! Chameleons shift colors to stay cozy and hidden.',
      fact: 'Chameleons can move their two eyes in different directions at once!',
      options: [
        { id: 'chameleon', label: 'Chameleon', emoji: '🦎', bg: '#E8FAE8', isCorrect: true },
        { id: 'pig', label: 'Pig', emoji: '🐷', bg: '#FFE7EE', isCorrect: false },
        { id: 'seal', label: 'Seal', emoji: '🦭', bg: '#E9F1FA', isCorrect: false },
        { id: 'camel', label: 'Camel', emoji: '🐫', bg: '#FFF2DC', isCorrect: false },
      ],
    },
    {
      title: 'Chilly Snow Friends',
      prompt: 'Which bird wears a black-and-white coat and waddles on ice?',
      hint: 'It cannot fly in the sky, but it zooms underwater like a rocket!',
      explanation: 'Waddle-tastic! Penguins love sliding on their bellies across the snow.',
      fact: 'Penguins huddle close together in a circle to share warmth!',
      options: [
        { id: 'penguin', label: 'Penguin', emoji: '🐧', bg: '#E5F2FF', isCorrect: true },
        { id: 'parrot', label: 'Parrot', emoji: '🦜', bg: '#E9FCEB', isCorrect: false },
        { id: 'chicken', label: 'Chicken', emoji: '🐔', bg: '#FFF6D8', isCorrect: false },
        { id: 'peacock', label: 'Peacock', emoji: '🦚', bg: '#E6FBF9', isCorrect: false },
      ],
    },
    {
      title: 'Desert Travelers',
      prompt: 'Which animal has humps on its back and walks easily across warm sand?',
      hint: 'Its big wide feet keep it from sinking into soft desert dunes!',
      explanation: 'Awesome! Camels store energy in their humps for long desert trips.',
      fact: 'Camels have three eyelids to keep blowing sand out of their eyes!',
      options: [
        { id: 'camel', label: 'Camel', emoji: '🐫', bg: '#FFF2D6', isCorrect: true },
        { id: 'dolphin', label: 'Dolphin', emoji: '🐬', bg: '#E3F4FF', isCorrect: false },
        { id: 'beaver', label: 'Beaver', emoji: '🦫', bg: '#F4EAE0', isCorrect: false },
        { id: 'hedgehog', label: 'Hedgehog', emoji: '🦔', bg: '#F5EFE7', isCorrect: false },
      ],
    },
    {
      title: 'Ocean Swimmers',
      prompt: 'Which friendly ocean mammal leaps through waves and clicks to chat?',
      hint: 'It looks like it has a permanent smile and swims in pods!',
      explanation: 'Splashy cheers! Dolphins are super smart and love playing together.',
      fact: 'Dolphins even give each other special signature whistle names!',
      options: [
        { id: 'dolphin', label: 'Dolphin', emoji: '🐬', bg: '#E3F4FF', isCorrect: true },
        { id: 'horse', label: 'Horse', emoji: '🐴', bg: '#FFF1DE', isCorrect: false },
        { id: 'ant', label: 'Ant', emoji: '🐜', bg: '#F6EDE6', isCorrect: false },
        { id: 'bear', label: 'Bear', emoji: '🐻', bg: '#F2EAE3', isCorrect: false },
      ],
    },
    {
      title: 'Super Jumpers',
      prompt: 'Which tiny green friend starts life as a swimming tadpole?',
      hint: 'It loves lily pads, catching bugs, and saying "Ribbit!"',
      explanation: 'Jump-jump hooray! Tadpoles grow legs and turn into frogs.',
      fact: 'Frogs drink water right through their skin instead of sipping it!',
      options: [
        { id: 'frog', label: 'Frog', emoji: '🐸', bg: '#E7F9E6', isCorrect: true },
        { id: 'dog', label: 'Dog', emoji: '🐶', bg: '#FFF2E0', isCorrect: false },
        { id: 'bat', label: 'Bat', emoji: '🦇', bg: '#F1ECFA', isCorrect: false },
        { id: 'swan', label: 'Swan', emoji: '🦢', bg: '#EEF6FF', isCorrect: false },
      ],
    },
    {
      title: 'Busy Tiny Workers',
      prompt: 'Which tiny insect works in a big team and can lift crumbs bigger than itself?',
      hint: 'You often see them marching in a neat line along a sidewalk!',
      explanation: 'Teamwork wins! Ants work together to build tunnels and share snacks.',
      fact: 'Ants tap their antennae together to say hello to their friends!',
      options: [
        { id: 'ant', label: 'Ant', emoji: '🐜', bg: '#F7EFE6', isCorrect: true },
        { id: 'whale', label: 'Whale', emoji: '🐳', bg: '#E4F0FF', isCorrect: false },
        { id: 'owl', label: 'Owl', emoji: '🦉', bg: '#F2EBFF', isCorrect: false },
        { id: 'deer', label: 'Deer', emoji: '🦌', bg: '#FFF4E2', isCorrect: false },
      ],
    },
    {
      title: 'Striped Explorers',
      prompt: 'Which animal looks like a horse wearing black-and-white pajamas?',
      hint: 'Its stripes help confuse predators and every pattern is unique!',
      explanation: 'Zebra-tastic! No two zebras have the exact same stripe pattern.',
      fact: 'Zebra stripes act like fingerprints—each zebra’s coat is one of a kind!',
      options: [
        { id: 'zebra', label: 'Zebra', emoji: '🦓', bg: '#F1F3F7', isCorrect: true },
        { id: 'hippo', label: 'Hippo', emoji: '🦛', bg: '#ECEEF8', isCorrect: false },
        { id: 'koala', label: 'Koala', emoji: '🐨', bg: '#EFF2F6', isCorrect: false },
        { id: 'fox', label: 'Fox', emoji: '🦊', bg: '#FFEBE0', isCorrect: false },
      ],
    },
    {
      title: 'Tree-Top Nap Time',
      prompt: 'Which fuzzy gray friend from Australia hugs eucalyptus trees and naps a lot?',
      hint: 'It has big round fluffy ears and looks like a living teddy bear!',
      explanation: 'Cuddle-riffic! Koalas munch eucalyptus leaves and sleep safely in trees.',
      fact: 'Koalas sleep up to 18 hours a day so they can save energy!',
      options: [
        { id: 'koala', label: 'Koala', emoji: '🐨', bg: '#ECEFF5', isCorrect: true },
        { id: 'turkey', label: 'Turkey', emoji: '🦃', bg: '#FFF0E0', isCorrect: false },
        { id: 'shrimp', label: 'Shrimp', emoji: '🦐', bg: '#FFE8E6', isCorrect: false },
        { id: 'duck', label: 'Duck', emoji: '🦆', bg: '#E6F5FF', isCorrect: false },
      ],
    },
  ],
  nature: [
    {
      title: 'Seeds & Sunshine',
      prompt: 'What three main things does a tiny seed need to wake up and grow?',
      hint: 'Think of cozy dirt, splashing drops, and warm bright sky light!',
      explanation: 'Sprout hooray! Seeds need soil, water, and warm sunlight to grow.',
      fact: 'Roots grow down into the soil to sip water like tiny straws!',
      options: [
        { id: 'grow', label: 'Water, soil & sun', emoji: '🌱', bg: '#EAF9E8', isCorrect: true },
        { id: 'toys', label: 'Toys & pillows', emoji: '🧸', bg: '#FFF1E3', isCorrect: false },
        { id: 'snow', label: 'Only ice cubes', emoji: '🧊', bg: '#E4F4FF', isCorrect: false },
        { id: 'rocks', label: 'Only dry rocks', emoji: '🪨', bg: '#F0F1F4', isCorrect: false },
      ],
    },
    {
      title: 'Sky Colors & Rainbows',
      prompt: 'What two things mix in the sky to paint a glowing rainbow?',
      hint: 'Look outside when warm yellow rays shine through falling drops!',
      explanation: 'Colorful wonder! Sunlight shining through raindrops creates a rainbow.',
      fact: 'Rainbows are actually full circles, though from the ground we see an arch!',
      options: [
        { id: 'sunrain', label: 'Sunlight & rain', emoji: '🌈', bg: '#F2EEFF', isCorrect: true },
        { id: 'sand', label: 'Sand & grass', emoji: '🌿', bg: '#EAF9E6', isCorrect: false },
        { id: 'moon', label: 'Moon & pillow', emoji: '🌙', bg: '#ECECFF', isCorrect: false },
        { id: 'ice', label: 'Only dark clouds', emoji: '☁️', bg: '#EDF3F8', isCorrect: false },
      ],
    },
    {
      title: 'The Four Seasons',
      prompt: 'In which season do bright flowers bloom and baby birds chirp?',
      hint: 'It comes right after chilly winter and wakes up the garden!',
      explanation: 'Spring has sprung! Plants grow fresh green leaves and flowers open up.',
      fact: 'The four seasons are spring, summer, autumn (fall), and winter!',
      options: [
        { id: 'spring', label: 'Spring', emoji: '🌸', bg: '#FFECF3', isCorrect: true },
        { id: 'winter', label: 'Winter', emoji: '❄️', bg: '#E5F3FF', isCorrect: false },
        { id: 'autumn', label: 'Autumn', emoji: '🍂', bg: '#FFF0DF', isCorrect: false },
        { id: 'midnight', label: 'Midnight', emoji: '🌌', bg: '#ECEBFF', isCorrect: false },
      ],
    },
    {
      title: 'Helpful Garden Trees',
      prompt: 'What part of a tree holds it steady in the ground and drinks water?',
      hint: 'It hides down below the grass like winding underground fingers!',
      explanation: 'Root-tastic! Roots keep trees tall and drink fresh rainwater.',
      fact: 'Some big old trees can live for hundreds and even thousands of years!',
      options: [
        { id: 'roots', label: 'Roots', emoji: '🌳', bg: '#EAF8E6', isCorrect: true },
        { id: 'petal', label: 'Top petal', emoji: '🌼', bg: '#FFF8D6', isCorrect: false },
        { id: 'cloud', label: 'Clouds', emoji: '☁️', bg: '#E9F4FF', isCorrect: false },
        { id: 'branch', label: 'Acorn hat', emoji: '🌰', bg: '#F7EFE6', isCorrect: false },
      ],
    },
    {
      title: 'Water Everywhere',
      prompt: 'What fluffy white shapes float in the sky and carry tiny water drops?',
      hint: 'Look up on a breezy day—they sometimes look like cotton balls or dragons!',
      explanation: 'Cloudy cheers! Clouds are made of millions of super tiny drops of water.',
      fact: 'When those drops get heavy enough, they fall down as gentle rain or snow!',
      options: [
        { id: 'clouds', label: 'Clouds', emoji: '☁️', bg: '#EAF4FF', isCorrect: true },
        { id: 'pebbles', label: 'Pebbles', emoji: '🪨', bg: '#F2F3F6', isCorrect: false },
        { id: 'leaves', label: 'Fallen leaves', emoji: '🍂', bg: '#FFF0E0', isCorrect: false },
        { id: 'shells', label: 'Seashells', emoji: '🐚', bg: '#FFF4F0', isCorrect: false },
      ],
    },
    {
      title: 'Autumn Leaves',
      prompt: 'In which season do many tree leaves turn gold, orange, and red before falling?',
      hint: 'It is the cozy sweater season right before snowy winter!',
      explanation: 'Golden job! Autumn—also called fall—brings crunchy colorful leaves.',
      fact: 'As days get cooler, trees rest up for winter and let old leaves drift down!',
      options: [
        { id: 'autumn', label: 'Autumn / Fall', emoji: '🍁', bg: '#FFEDE0', isCorrect: true },
        { id: 'summer', label: 'Summer', emoji: '☀️', bg: '#FFF8D6', isCorrect: false },
        { id: 'spring', label: 'Spring', emoji: '🌷', bg: '#FFEAF2', isCorrect: false },
        { id: 'morning', label: 'Breakfast time', emoji: '🥞', bg: '#FFF3DF', isCorrect: false },
      ],
    },
  ],
  space: [
    {
      title: 'Our Shining Sun',
      prompt: 'What is our bright daytime Sun actually made of—a planet, moon, or star?',
      hint: 'It glows brightly and gives Earth warm light, just like twinkling dots at night—only much closer!',
      explanation: 'Star-tastic! Our Sun is a giant glowing star right in our neighborhood.',
      fact: 'Even though the Sun is huge, millions of other stars twinkle far beyond it!',
      options: [
        { id: 'star', label: 'A giant star', emoji: '☀️', bg: '#FFF7D1', isCorrect: true },
        { id: 'balloon', label: 'A hot balloon', emoji: '🎈', bg: '#FFE8EA', isCorrect: false },
        { id: 'cheese', label: 'A cheese wheel', emoji: '🧀', bg: '#FFF3CC', isCorrect: false },
        { id: 'cloud', label: 'A puff cloud', emoji: '☁️', bg: '#E8F3FF', isCorrect: false },
      ],
    },
    {
      title: 'Planet Earth Home',
      prompt: 'Which special planet is our cozy home with oceans, trees, and animals?',
      hint: 'From space, it shines bright blue and green like a happy marble!',
      explanation: 'Hooray for Earth! It is the only planet we know with puppies, forests, and us!',
      fact: 'About three-fourths of Earth is covered by sparkling ocean water!',
      options: [
        { id: 'earth', label: 'Earth', emoji: '🌍', bg: '#E6F7EE', isCorrect: true },
        { id: 'mars', label: 'Mars', emoji: '🔴', bg: '#FFECE8', isCorrect: false },
        { id: 'saturn', label: 'Saturn', emoji: '🪐', bg: '#F4ECFF', isCorrect: false },
        { id: 'moon', label: 'The Moon', emoji: '🌕', bg: '#FFF8DF', isCorrect: false },
      ],
    },
    {
      title: 'Ringed Wonder Saturn',
      prompt: 'Which famous planet wears gorgeous sparkling rings all around it?',
      hint: 'Its rings are made of icy rocks, snowballs, and sparkly space dust!',
      explanation: 'Ring-a-ding yay! Saturn is famous for its big, dazzling rings.',
      fact: 'Saturn is so light and fluffy for its size that scientists say it would float in a giant tub!',
      options: [
        { id: 'saturn', label: 'Saturn', emoji: '🪐', bg: '#F2ECFF', isCorrect: true },
        { id: 'rocket', label: 'Toy Rocket', emoji: '🚀', bg: '#FFEBE8', isCorrect: false },
        { id: 'sun', label: 'The Sun', emoji: '☀️', bg: '#FFF7D1', isCorrect: false },
        { id: 'comet', label: 'A Comet', emoji: '☄️', bg: '#E8F3FF', isCorrect: false },
      ],
    },
    {
      title: 'Astronaut Adventures',
      prompt: 'What special outfit keeps astronauts safe and breathing in outer space?',
      hint: 'It has a puffy white suit, sturdy boots, and a clear shiny helmet!',
      explanation: 'Blast-off brilliance! A spacesuit gives astronauts air and keeps them cozy.',
      fact: 'Inside their helmets, astronauts even have a tiny fuzzy patch to scratch their nose!',
      options: [
        { id: 'suit', label: 'Spacesuit', emoji: '🧑‍🚀', bg: '#E9F2FF', isCorrect: true },
        { id: 'swim', label: 'Swim goggles', emoji: '🥽', bg: '#E5FAFF', isCorrect: false },
        { id: 'scarf', label: 'Only a scarf', emoji: '🧣', bg: '#FFECE8', isCorrect: false },
        { id: 'apron', label: 'Kitchen apron', emoji: '🧑‍🍳', bg: '#FFF5E0', isCorrect: false },
      ],
    },
    {
      title: 'The Red Planet',
      prompt: 'Which dusty red-orange planet is Earth’s next-door neighbor?',
      hint: 'Its rusty red dust gives it a warm glowing nickname!',
      explanation: 'Zooming smart! Mars is called the Red Planet because of its rusty soil.',
      fact: 'Friendly robot rovers roll around Mars taking photos for scientists!',
      options: [
        { id: 'mars', label: 'Mars', emoji: '🔴', bg: '#FFECE6', isCorrect: true },
        { id: 'earth', label: 'Earth', emoji: '🌍', bg: '#E6F8EE', isCorrect: false },
        { id: 'star', label: 'North Star', emoji: '⭐', bg: '#FFF8D6', isCorrect: false },
        { id: 'cloud', label: 'Rain Cloud', emoji: '🌧️', bg: '#E7F3FF', isCorrect: false },
      ],
    },
    {
      title: 'Shining Moon',
      prompt: 'Where does the Moon get its soft silver glow at night?',
      hint: 'It works just like a giant round mirror reflecting a daytime neighbor!',
      explanation: 'Moonbeam magic! The Moon reflects bright light from the Sun.',
      fact: 'The Moon changes shape each week—from a thin banana crescent to a bright full circle!',
      options: [
        { id: 'sunlight', label: 'From the Sun', emoji: '🌕', bg: '#FFF8DB', isCorrect: true },
        { id: 'lamps', label: 'Tiny streetlamps', emoji: '💡', bg: '#FFF3DF', isCorrect: false },
        { id: 'fireflies', label: 'A million fireflies', emoji: '✨', bg: '#F2ECFF', isCorrect: false },
        { id: 'candy', label: 'Glow candy', emoji: '🍭', bg: '#FFEAF2', isCorrect: false },
      ],
    },
  ],
  everyday: [
    {
      title: 'Healthy Handwashing',
      prompt: 'What helps wash away tiny invisible germs before we eat snacks?',
      hint: 'Rub them together until you see lots of happy fizzy bubbles!',
      explanation: 'Sparkly clean! Soap and water send tricky germs sliding down the drain.',
      fact: 'Singing "Happy Birthday" twice takes about 20 seconds—perfect handwashing time!',
      options: [
        { id: 'soap', label: 'Soap & water', emoji: '🧼', bg: '#E6F7FF', isCorrect: true },
        { id: 'mud', label: 'Garden mud', emoji: '🟤', bg: '#F4EBE3', isCorrect: false },
        { id: 'glue', label: 'Craft glue', emoji: '🧴', bg: '#FFF3E0', isCorrect: false },
        { id: 'leaf', label: 'One dry leaf', emoji: '🍂', bg: '#FFF1DE', isCorrect: false },
      ],
    },
    {
      title: 'Traffic Light Safety',
      prompt: 'Which color on a traffic light means STOP and wait safely?',
      hint: 'It sits right at the very top of the signal—bright like a shiny apple!',
      explanation: 'Safe explorer! Red means stop, yellow means slow down, and green means go.',
      fact: 'Always hold a grown-up’s hand and look both ways when crossing a street!',
      options: [
        { id: 'red', label: 'Red light', emoji: '🔴', bg: '#FFE8E8', isCorrect: true },
        { id: 'green', label: 'Green light', emoji: '🟢', bg: '#E6F9E8', isCorrect: false },
        { id: 'purple', label: 'Purple light', emoji: '🟣', bg: '#F3EBFF', isCorrect: false },
        { id: 'blue', label: 'Blue light', emoji: '🔵', bg: '#E5F2FF', isCorrect: false },
      ],
    },
    {
      title: 'Rainbow Snacks',
      prompt: 'Which snack gives your body strong vitamins and crunchy energy?',
      hint: 'It grows on a tree, shines red or green, and goes "Crunch!"',
      explanation: 'Yummy & strong! Fresh fruits and veggies help us run, play, and learn.',
      fact: 'Eating colorful foods every day helps your eyes, tummy, and brain stay happy!',
      options: [
        { id: 'apple', label: 'Fresh apple', emoji: '🍎', bg: '#FFEAE8', isCorrect: true },
        { id: 'button', label: 'Plastic button', emoji: '🔘', bg: '#EEF1F5', isCorrect: false },
        { id: 'crayon', label: 'Wax crayon', emoji: '🖍️', bg: '#FFF3DF', isCorrect: false },
        { id: 'pebble', label: 'Smooth pebble', emoji: '🪨', bg: '#F1F2F4', isCorrect: false },
      ],
    },
    {
      title: 'Kindness Counts',
      prompt: 'What kind thing can you say after someone shares a toy or helps you?',
      hint: 'Two magic polite words that always bring out a big warm smile!',
      explanation: 'So thoughtful! Saying "Thank you!" makes friends feel happy and cared for.',
      fact: 'Kind words spread smiles just like sunshine spreads warmth!',
      options: [
        { id: 'thanks', label: 'Thank you!', emoji: '💛', bg: '#FFF8D6', isCorrect: true },
        { id: 'nothing', label: 'Walk away silently', emoji: '🙈', bg: '#F0F1F5', isCorrect: false },
        { id: 'shout', label: 'Grumpy frown', emoji: '😠', bg: '#FFEBE8', isCorrect: false },
        { id: 'hide', label: 'Hide the toy', emoji: '📦', bg: '#F4EDE6', isCorrect: false },
      ],
    },
    {
      title: 'Caring for Earth',
      prompt: 'Where should empty paper boxes and clean juice cans go when we finish them?',
      hint: 'Look for the special bin with three chasing arrows so they can become something new!',
      explanation: 'Earth hero! Recycling turns old paper, cans, and bottles into new things.',
      fact: 'Turning off lights when you leave a room helps save energy too!',
      options: [
        { id: 'recycle', label: 'Recycling bin', emoji: '♻️', bg: '#E6F9EC', isCorrect: true },
        { id: 'pond', label: 'Duck pond', emoji: '🦆', bg: '#E5F4FF', isCorrect: false },
        { id: 'bed', label: 'Under the bed', emoji: '🛏️', bg: '#F4EEFF', isCorrect: false },
        { id: 'grass', label: 'Park flowers', emoji: '🌷', bg: '#FFEAF2', isCorrect: false },
      ],
    },
  ],
};

function getTopicForLevel(id) {
  if (id <= 15) return 'animals';
  if (id <= 28) return 'nature';
  if (id <= 40) return 'space';
  return 'everyday';
}

function getDifficultyForLevel(id) {
  if (id <= 8) return 1;
  if (id <= 18) return 2;
  if (id <= 30) return 3;
  if (id <= 42) return 4;
  return 5;
}

/**
 * Builds an expandable, playable level from a topic's question pack.
 * Guarantees every single level from 1 to 50 works seamlessly and gets
 * gradually richer as kids travel up the trail.
 */
function buildExpandableLevel(id) {
  const topic = getTopicForLevel(id);
  const pack = QUESTION_PACKS[topic];
  const primary = pack[(id - 1) % pack.length];
  const secondary = pack[(id + 1) % pack.length];
  const tertiary = pack[(id + 2) % pack.length];
  const difficulty = getDifficultyForLevel(id);

  // Build 2–3 varied activities per level depending on stage
  const activities = [
    {
      type: 'learn',
      emoji: primary.options[0].emoji,
      secondaryEmojis: [secondary.options[0].emoji, tertiary.options[0].emoji],
      title: primary.title,
      text: `${primary.explanation} Fun fact: ${primary.fact}`,
      spokenText: `${primary.title}. ${primary.explanation} Here is a fun fact: ${primary.fact}`,
      teachNote: primary.fact,
      keywords: primary.title.toLowerCase().split(/\s+/),
    },
    {
      type: 'picture',
      prompt: primary.prompt,
      hint: primary.hint,
      explanation: primary.explanation,
      fact: primary.fact,
      keywords: primary.title.toLowerCase().split(/\s+/),
      options: rotateOptions(primary.options, id),
    },
    {
      type: 'choice',
      prompt: secondary.prompt,
      hint: secondary.hint,
      explanation: secondary.explanation,
      fact: secondary.fact,
      keywords: secondary.title.toLowerCase().split(/\s+/),
      options: rotateOptions(secondary.options.slice(0, 3), id + 1),
    },
  ];

  // Higher levels get an extra challenge card so difficulty climbs gently!
  if (difficulty >= 3 && tertiary && tertiary.title !== primary.title) {
    activities.push({
      type: 'picture',
      prompt: `Bonus Wonder! ${tertiary.prompt}`,
      hint: tertiary.hint,
      explanation: tertiary.explanation,
      fact: tertiary.fact,
      keywords: tertiary.title.toLowerCase().split(/\s+/),
      options: rotateOptions(tertiary.options, id + 2),
    });
  }

  return {
    id,
    topic,
    title: primary.title,
    subtitle: `Level ${id} • ${difficultyLabel(difficulty)}`,
    difficulty,
    badgeEmoji: primary.options[0].emoji,
    summary: primary.fact,
    teachTip: primary.hint,
    isTemplateGenerated: true,
    activities,
  };
}

function difficultyLabel(d) {
  if (d <= 1) return 'Warm-Up Explorer';
  if (d === 2) return 'Curious Kid';
  if (d === 3) return 'Trail Adventurer';
  if (d === 4) return 'Bright Thinker';
  return 'Wonder Champion';
}

function rotateOptions(options, seed) {
  const arr = [...options];
  const shift = seed % arr.length;
  return [...arr.slice(shift), ...arr.slice(0, shift)];
}

export const LEVELS = Array.from({ length: 50 }, (_, idx) => {
  const id = idx + 1;
  const handcrafted = HANDCRAFTED_LEVELS.find((l) => l.id === id);
  return handcrafted || buildExpandableLevel(id);
});

export const LEVEL_MAP = Object.fromEntries(LEVELS.map((l) => [l.id, l]));

export function getFirstLevelForTopic(topicId) {
  return LEVELS.find((l) => l.topic === topicId)?.id || 1;
}

export function getLevelsForTopic(topicId) {
  return LEVELS.filter((l) => l.topic === topicId);
}
