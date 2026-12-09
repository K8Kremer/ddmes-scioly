/* Storm Chasers holiday practice.
   Facts come from the Storm Chasers lesson guide (files/resources/storm-chasers/lesson-guide.pdf):
   Lesson 1 and 2 review, Lab I1 (weather tools and maps), and a sneak peek at Lesson 3. */
Practice.register({
  id: "storm-chasers",
  name: "Storm Chasers",
  icon: "⛈️",
  color: "#2E78B7",
  blurb: "Thunderstorms, tornadoes, hurricanes, blizzards, and floods.",
  intro: "Lessons 1 and 2 review our meetings. Lesson 3 helps with **Lab I1**. Lesson 4 is a sneak peek at our **Jan 8** meeting. Each lesson ends with a 5-question quiz.",

  lessons: [
    /* ------------------------------------------------------------------ */
    {
      title: "Five Kinds of Severe Weather",
      blurb: "Name all 5 storms from their clues.",
      steps: [
        { type: "learn", title: "What is severe weather?", pic: "⛈️🌪️🌀❄️🌊",
          say: ["**Severe weather** is dangerous weather. It can hurt people and change the land.",
                "Storm Chasers learn **5 kinds**: thunderstorms, tornadoes, hurricanes, blizzards, and floods."],
          fact: "At the tournament there are no notes, so learn these by heart!" },

        { type: "learn", title: "Where storms come from", pic: "rising",
          say: ["The **atmosphere** is the layer of air around Earth.",
                "When **warm, wet air** rises into **cold air** above it, clouds grow and storms can form."],
          fact: "All severe weather comes from changes in the atmosphere." },

        { type: "mc", title: "Fill in the blank",
          q: "All severe weather comes from changes in the ______.",
          opts: ["ocean", "atmosphere", "ground"], ans: 1, cols: true,
          why: "The atmosphere is the layer of air around Earth." },

        { type: "mc", title: "How storms start",
          q: "How do many storms start?",
          opts: ["Warm, wet air rises into cold air", "Cold air rises into warm air", "Dry air sinks into the ground"], ans: 0,
          why: "Warm, wet air rises. When it reaches cold air, clouds grow." },

        { type: "flip", title: "Meet the 5 storms",
          say: ["Look at each card. Say 3 clues out loud, then tap to flip and check."],
          cards: [
            { front: "Thunderstorm", e: "⛈️", back: "Has lightning and thunder\nTall cloud called a cumulonimbus\nMost common on summer afternoons" },
            { front: "Tornado", e: "🌪️", back: "Spinning column of air touching the ground\nForms from a thunderstorm\nUsually lasts only minutes" },
            { front: "Hurricane", e: "🌀", back: "Forms over warm ocean water\nHas a calm eye in the middle\nWinds of 74 mph or more" },
            { front: "Blizzard", e: "❄️", back: "Snow with winds of 35 mph or more\nSo hard to see you can't see 1/4 mile\nLasts 3 hours or more" },
            { front: "Flood", e: "🌊", back: "Water covers land that is usually dry\nFlash floods happen in minutes\nFrom heavy rain or ocean water pushed ashore" }
          ] },

        { type: "match", title: "Storm Sort",
          say: ["Read the clue. Which storm is it?"],
          end: "You sorted all 15 clues. Storm expert!",
          choices: [{ t: "Thunderstorm", e: "⛈️" }, { t: "Tornado", e: "🌪️" }, { t: "Hurricane", e: "🌀" }, { t: "Blizzard", e: "❄️" }, { t: "Flood", e: "🌊" }],
          items: [
            { t: "Has lightning and thunder", a: 0 },
            { t: "Tall cloud called a cumulonimbus", a: 0 },
            { t: "Most common on summer afternoons", a: 0 },
            { t: "Spinning column of air touching the ground", a: 1 },
            { t: "Forms from a thunderstorm", a: 1, why: "Tornadoes come down from thunderstorm clouds." },
            { t: "Usually lasts only minutes", a: 1 },
            { t: "Forms over warm ocean water", a: 2 },
            { t: "Has a calm eye in the middle", a: 2 },
            { t: "Winds of 74 mph or more", a: 2 },
            { t: "Snow with winds of 35 mph or more", a: 3 },
            { t: "So hard to see you can't see 1/4 mile", a: 3 },
            { t: "Lasts 3 hours or more", a: 3 },
            { t: "Water covers land that is usually dry", a: 4 },
            { t: "Flash floods happen in minutes", a: 4 },
            { t: "Caused by heavy rain or ocean water pushed ashore", a: 4 }
          ] },

        { type: "mc", title: "Storms that team up",
          say: ["Some storms happen at the same time."],
          q: "A tornado usually forms from which storm?",
          opts: ["Thunderstorm", "Blizzard", "Flood"], ans: 0, cols: true,
          why: "Tornadoes come down from thunderstorm clouds." },

        { type: "mc", title: "Storms that team up",
          q: "A hurricane drops lots of rain and pushes ocean water onto land. What other severe weather can it cause?",
          opts: ["A blizzard", "A flood", "A tornado that lasts for weeks"], ans: 1,
          why: "Heavy rain and ocean water pushed ashore can flood the land." },

        { type: "quiz", qs: [
          { q: "A storm with an eye that forms over warm ocean water is a…", opts: ["Tornado", "Hurricane", "Blizzard"], ans: 1, cols: true },
          { q: "A spinning column of air that touches the ground is a…", opts: ["Tornado", "Flood", "Thunderstorm"], ans: 0, cols: true },
          { q: "Strong wind, blowing snow, and you cannot see far. This is a…", opts: ["Hurricane", "Blizzard", "Flood"], ans: 1, cols: true },
          { q: "Water covers a road that is usually dry. This is a…", opts: ["Blizzard", "Tornado", "Flood"], ans: 2, cols: true },
          { q: "Which storm has lightning, thunder, and a tall cumulonimbus cloud?", opts: ["Thunderstorm", "Blizzard", "Flood"], ans: 0, cols: true }
        ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Thunderstorms: Lightning, Hail, and Wind",
      blurb: "How thunderstorms grow, and how to stay safe.",
      steps: [
        { type: "learn", title: "Thunderstorm ingredients", pic: "💧☀️⬆️",
          say: ["Thunderstorms are the **most common** severe weather. Every thunderstorm has lightning.",
                "A thunderstorm needs 3 things: **moisture** (water vapor), **warm air that rises**, and **something to lift it**, like a cold front or the hot sun."],
          fact: "Moisture + warm rising air + a lift = thunderstorm" },

        { type: "mc", title: "Ingredient check",
          q: "Which one is **not** a thunderstorm ingredient?",
          opts: ["Moisture (water vapor)", "Warm air that rises", "Snow on the ground", "Something to lift the air, like a cold front"], ans: 2,
          why: "A thunderstorm needs moisture, warm rising air, and a lift." },

        { type: "learn", title: "The cumulonimbus cloud", pic: "anvil",
          say: ["A thunderstorm cloud is called a **cumulonimbus**. It is tall and dark. The top can spread out flat like an **anvil**.",
                "**Updraft**: warm air rushing **up** into the storm.",
                "**Downdraft**: cool air and rain rushing **down**. It can cause damaging straight-line winds."],
          fact: "Remember the red and blue water? Warm rises, cold sinks." },

        { type: "order", title: "3 stages of a thunderstorm",
          say: ["Tap the stages in order, from first to last."],
          items: ["**Cumulus** (developing): warm air rises and the cloud grows taller. Updrafts only.",
                  "**Mature**: heavy rain, lightning, hail, and strong winds. Updrafts and downdrafts.",
                  "**Dissipating**: downdrafts take over, rain gets lighter, and the storm dies out."],
          end: "Cumulus, mature, dissipating! The **mature** stage is the most dangerous." },

        { type: "mc", title: "Danger zone",
          q: "Which stage is the most dangerous?",
          opts: ["Cumulus", "Mature", "Dissipating"], ans: 1, cols: true,
          why: "The mature stage has heavy rain, lightning, hail, and strong winds." },

        { type: "learn", title: "Lightning and thunder", pic: "⚡🔊",
          say: ["**Lightning** is a giant spark of electricity in a storm.",
                "**Thunder** is the sound lightning makes. Lightning heats the air so fast that the air expands with a **boom**.",
                "How far away is the storm? Count the seconds from flash to boom, then **divide by 5**. That's how many miles away it is."],
          fact: "Seconds ÷ 5 = miles away" },

        { type: "lightning", title: "Flash to boom", rounds: [5, 10, 15],
          say: ["Watch the sky. Count out loud until the BOOM. Then figure out the miles."] },

        { type: "learn", title: "Hail", pic: "hail",
          say: ["**Hail** is balls of ice.",
                "Updrafts carry hailstones **up and down** inside the storm. Each trip adds a new **layer of ice**, so the hail gets bigger.",
                "A thunderstorm is **severe** if it has hail **1 inch or bigger**, winds of **58 mph or more**, or a **tornado**."] },

        { type: "learn", title: "Lightning safety", pic: "🏠🚗",
          say: ["Safe places: inside a **building** or a **hard-top car**. Never under a tree.",
                "Wait **30 minutes** after the last thunder before you go back outside."],
          fact: "When thunder roars, go indoors!" },

        { type: "mc", title: "Stay safe",
          q: "Lightning is flashing. Where should you go?",
          opts: ["Under a big tree", "Inside a building", "Out in an open field"], ans: 1, cols: true,
          why: "A building or a hard-top car keeps you safe. Never stand under a tree." },

        { type: "quiz", qs: [
          { q: "What causes thunder?", opts: ["Clouds bumping together", "Lightning heats the air so fast it expands with a boom", "Rain hitting the ground"], ans: 1 },
          { q: "You count 20 seconds from flash to boom. How many miles away is the storm?", num: true, ans: 4, unit: "miles", why: "20 ÷ 5 = 4 miles. Go indoors!" },
          { q: "What is the right order of the 3 stages?", opts: ["Mature, cumulus, dissipating", "Cumulus, mature, dissipating", "Dissipating, mature, cumulus"], ans: 1 },
          { q: "What makes a thunderstorm **severe**?", opts: ["Any rain at all", "Hail 1 inch or bigger, winds of 58 mph or more, or a tornado", "A cloudy sky"], ans: 1 },
          { q: "After the last thunder, how long should you wait before going back outside?", opts: ["5 minutes", "30 minutes", "2 hours"], ans: 1, cols: true }
        ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Weather Tools and Maps",
      blurb: "Be the meteorologist. Great practice for Lab I1!",
      steps: [
        { type: "learn", title: "You're the meteorologist", pic: "🌡️🗺️🛰️",
          say: ["**Meteorologists** are scientists who study weather.",
                "They measure the air every day with special tools, then put their data on **maps**."] },

        { type: "flip", title: "Weather tools",
          say: ["Say what each tool measures, then tap to flip and check."],
          cards: [
            { front: "Thermometer", e: "🌡️", back: "Measures **temperature**" },
            { front: "Barometer", e: "⏲️", back: "Measures **air pressure**\nFalling pressure often means a storm is coming" },
            { front: "Anemometer", e: "💨", back: "Measures **wind speed**\n(it has spinning cups)" },
            { front: "Wind vane", e: "🐓", back: "Shows **wind direction**" },
            { front: "Rain gauge", e: "🧪", back: "Measures **how much rain fell**" },
            { front: "Doppler radar", e: "📡", back: "Shows where **rain, hail, and snow** are, and if a storm is **rotating**" },
            { front: "Weather satellite", e: "🛰️", back: "Takes **pictures of clouds and storms** from space" },
            { front: "Weather balloon", e: "🎈", back: "Measures weather **high up** in the atmosphere\nLaunched twice a day" }
          ] },

        { type: "match", title: "Tool match",
          say: ["Which tool would a meteorologist use?"],
          end: "You matched every tool!",
          choices: [{ t: "Thermometer", e: "🌡️" }, { t: "Barometer", e: "⏲️" }, { t: "Anemometer", e: "💨" }, { t: "Wind vane", e: "🐓" },
                    { t: "Rain gauge", e: "🧪" }, { t: "Doppler radar", e: "📡" }, { t: "Weather satellite", e: "🛰️" }, { t: "Weather balloon", e: "🎈" }],
          items: [
            { t: "How hot or cold the air is", a: 0 },
            { t: "Air pressure", a: 1 },
            { t: "How fast the wind blows", a: 2, hint: "Look for the tool with spinning cups." },
            { t: "Which way the wind blows", a: 3, hint: "Speed and direction use different tools." },
            { t: "How much rain fell", a: 4 },
            { t: "If a storm is rotating", a: 5 },
            { t: "Pictures of clouds from space", a: 6 },
            { t: "Weather high up in the atmosphere", a: 7 }
          ] },

        { type: "mc", title: "Pressure clue",
          q: "The numbers on the barometer keep **falling**. What might happen?",
          opts: ["Clear skies all week", "A storm may be coming", "It will snow for sure"], ans: 1,
          why: "Falling air pressure often means a storm is coming." },

        { type: "learn", title: "Weather map symbols", pic: "map",
          say: ["**Cold front**: blue line with triangles. Cold air pushes in. It can bring thunderstorms, then cooler air.",
                "**Warm front**: red line with half circles. Warm air moves in with clouds and steady rain.",
                "**Stationary front**: a red and blue line with both triangles and half circles. It's not moving, so it can rain for days.",
                "**H** = high pressure: usually clear, calm weather. **L** = low pressure: usually clouds, rain, and storms."] },

        { type: "tap", title: "Read the map", pic: "map",
          end: "You can read a weather map!",
          asks: [
            { q: "Tap the cold front.", hit: "cold", ok: "Blue line with triangles." },
            { q: "Tap the warm front.", hit: "warm", ok: "Red line with half circles." },
            { q: "Tap the high pressure.", hit: "h", ok: "H means high pressure: usually clear, calm weather." },
            { q: "Tap the low pressure.", hit: "l", ok: "L means low pressure: usually clouds, rain, and storms." },
            { q: "Tap the heaviest rain on the radar.", hit: "radar", ok: "Red means heavy rain. See how the storms line up along the cold front?" }
          ] },

        { type: "learn", title: "Radar colors", pic: "🟩🟨🟥🟪",
          say: ["Radar shows rain as colors.",
                "**Green** = light rain. **Yellow** = moderate rain. **Red** = heavy rain. **Purple or pink** = very heavy rain or hail."] },

        { type: "mc", title: "Radar check",
          q: "On radar, what does **purple or pink** usually mean?",
          opts: ["Light rain", "Very heavy rain or hail", "No rain at all"], ans: 1,
          why: "Green, yellow, red, then purple or pink: from light to very heavy." },

        { type: "quiz", qs: [
          { q: "Which tool measures **wind speed**?", opts: ["Wind vane", "Anemometer", "Thermometer"], ans: 1, cols: true, why: "Its spinning cups measure speed. A wind vane shows direction." },
          { q: "Falling numbers on a barometer often mean…", opts: ["A storm is coming", "It will be hot", "The wind stopped"], ans: 0 },
          { q: "Which tool can show if a storm is rotating?", opts: ["Rain gauge", "Doppler radar", "Barometer"], ans: 1, cols: true },
          { q: "On a weather map, what is a blue line with triangles?", opts: ["A warm front", "A cold front", "A river"], ans: 1, cols: true },
          { q: "What weather does an **H** usually bring?", opts: ["Clear, calm weather", "Thunderstorms", "Blizzards"], ans: 0 }
        ] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Sneak Peek: Tornadoes and Hurricanes",
      blurb: "Get a head start on our Jan 8 meeting.",
      steps: [
        { type: "learn", title: "Tornadoes", pic: "tornado",
          say: ["A **tornado** is a spinning column of air that reaches from a thunderstorm cloud **to the ground**.",
                "A **funnel cloud** is spinning too, but it has **not touched the ground** yet.",
                "Most strong tornadoes come from a **supercell**: a strong, rotating thunderstorm."] },

        { type: "mc", title: "Funnel or tornado?",
          q: "A spinning cloud hangs down from a storm, but it does not touch the ground. What is it?",
          opts: ["A tornado", "A funnel cloud", "A hurricane"], ans: 1, cols: true,
          why: "Once it touches the ground, it's a tornado." },

        { type: "learn", title: "The EF scale", pic: "ef",
          say: ["The **EF scale** rates tornadoes by the **damage** they cause.",
                "**EF0** is light damage, with winds of 65 to 85 mph. **EF5** means houses are swept away, with winds over 200 mph."],
          fact: "The EF scale goes from EF0 to EF5." },

        { type: "mc", title: "Rate it",
          q: "A tornado swept houses away. What is its EF rating?",
          opts: ["EF0", "EF2", "EF5"], ans: 2, cols: true,
          why: "EF5 is the top of the scale: houses swept away." },

        { type: "learn", title: "Tornado safety", pic: "🏠⬇️",
          say: ["Go to the **lowest floor**, into a **small inside room** with **no windows**.",
                "Get down and **cover your head**."] },

        { type: "mc", title: "Take cover",
          q: "There's a tornado warning. Where is the safest place in a house?",
          opts: ["A bedroom with big windows", "A small inside room on the lowest floor", "The attic"], ans: 1,
          why: "Low, inside, and no windows." },

        { type: "learn", title: "Hurricanes", pic: "hurricane",
          say: ["A **hurricane** forms over **warm ocean water** (about 80°F). Warm, wet air rises and makes thunderstorms that start to spin.",
                "It grows: **tropical depression** (up to 38 mph), then **tropical storm** (39 to 73 mph), then **hurricane** (74 mph or more).",
                "Hurricanes are rated from **Category 1** (74 mph) to **Category 5** (157 mph or more)."] },

        { type: "tap", title: "Label the hurricane", pic: "hurricane",
          say: ["This is a hurricane seen from above."],
          end: "Eye, eyewall, and rain bands. You've got it!",
          asks: [
            { q: "Tap the eye.", hit: "eye", ok: "The eye is the calm, clear center." },
            { q: "Tap the eyewall.", hit: "eyewall", ok: "The eyewall is the ring of storms around the eye, with the strongest winds." },
            { q: "Tap a rain band.", hit: "bands", ok: "Rain bands are spiral arms of storms and heavy rain." }
          ] },

        { type: "learn", title: "Storm surge", pic: "🌊🏖️",
          say: ["**Storm surge** is ocean water pushed onto land by the wind. It's the most dangerous part near the coast.",
                "Atlantic hurricane season is **June 1 to November 30**.",
                "Be ready: have a kit, **leave if officials say to evacuate**, and stay away from windows."] },

        { type: "mc", title: "A real NC storm: Florence",
          say: ["In September 2018, Hurricane Florence came ashore near Wrightsville Beach, NC, as a **Category 1**. It moved very **slowly**, so it rained on the same places for days. Some towns got more than **30 inches** of rain."],
          q: "Why did a \"weak\" Category 1 storm cause so much flooding?",
          opts: ["It moved slowly, so it rained on the same places for days", "It had the fastest winds ever", "It formed over cold water"], ans: 0,
          why: "Rivers flooded homes, roads, and farms." },

        { type: "match", title: "Tornado or hurricane?",
          say: ["Both have spinning winds. Which one does each clue describe?"],
          end: "You can tell them apart!",
          choices: [{ t: "Tornado", e: "🌪️" }, { t: "Hurricane", e: "🌀" }],
          items: [
            { t: "Forms from a thunderstorm", a: 0 },
            { t: "Forms over warm ocean water", a: 1 },
            { t: "Usually lasts only minutes", a: 0 },
            { t: "Can keep going for days", a: 1 },
            { t: "Rated with the EF scale", a: 0 },
            { t: "Rated Category 1 to 5", a: 1 },
            { t: "Has a calm eye in the middle", a: 1 },
            { t: "Small: usually much less than a mile wide", a: 0 },
            { t: "Huge: can be hundreds of miles wide", a: 1 }
          ] },

        { type: "quiz", qs: [
          { q: "What is the calm, clear center of a hurricane called?", opts: ["The eyewall", "The eye", "A rain band"], ans: 1, cols: true },
          { q: "Where do hurricanes form?", opts: ["Over warm ocean water", "Over snowy mountains", "Over deserts"], ans: 0 },
          { q: "What does the EF scale rate?", opts: ["How much rain fell", "Tornadoes, by the damage they cause", "Hurricanes, by the size of the eye"], ans: 1 },
          { q: "What is storm surge?", opts: ["Ocean water pushed onto land by the wind", "A very fast tornado", "Snow blown by the wind"], ans: 0 },
          { q: "A hurricane has winds of at least how many miles per hour?", num: true, ans: 74, unit: "mph", why: "74 mph or more is a hurricane. 39 to 73 mph is a tropical storm." }
        ] }
      ]
    }
  ],

  /* Pictures. Parts kids can tap carry data-hit; their labels carry data-label. */
  pics: {
    rising: `<svg viewBox="0 0 400 260" role="img" aria-label="Warm, wet air rises from the ground into cold air up high, and a cloud grows">
      <defs><marker id="sc-up" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#E03131"/></marker></defs>
      <rect width="400" height="260" fill="#FFF4E6"/><rect width="400" height="115" fill="#D0EBFF"/>
      <text x="16" y="30" font-family="Lexend,sans-serif" font-weight="700" font-size="18" fill="#1864AB">Cold air up high</text>
      <g fill="#fff"><circle cx="180" cy="78" r="26"/><circle cx="214" cy="62" r="34"/><circle cx="250" cy="80" r="24"/><rect x="156" y="78" width="118" height="26" rx="13"/></g>
      <rect y="226" width="400" height="34" fill="#8CC152"/>
      <g stroke="#E03131" stroke-width="6" fill="none" stroke-linecap="round" marker-end="url(#sc-up)">
        <path d="M140 218C140 180 178 150 190 120"/><path d="M214 218V122"/><path d="M290 218C290 180 250 150 238 120"/></g>
      <text x="16" y="200" font-family="Lexend,sans-serif" font-weight="700" font-size="18" fill="#C92A2A">Warm, wet air rises</text>
      <text x="292" y="58" font-family="Lexend,sans-serif" font-weight="700" font-size="16" fill="#495057">Cloud grows</text>
    </svg>`,

    anvil: `<svg viewBox="0 0 400 300" role="img" aria-label="A tall cumulonimbus thunderstorm cloud with a flat anvil top, an updraft going up, a downdraft coming down, rain and lightning">
      <defs><marker id="sc-r" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#FF6B6B"/></marker>
            <marker id="sc-b" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#74C0FC"/></marker></defs>
      <rect width="400" height="300" fill="#E7F5FF"/>
      <path d="M60 52H340Q352 66 330 78L258 84Q262 150 282 200H112Q136 150 140 84L72 78Q50 66 60 52Z" fill="#5C677D"/>
      <g stroke="#4DABF7" stroke-width="3" stroke-linecap="round"><path d="M206 210l-8 22"/><path d="M226 210l-8 22"/><path d="M246 210l-8 22"/><path d="M216 240l-8 22"/><path d="M236 240l-8 22"/><path d="M256 210l-8 22"/></g>
      <path d="M152 202L138 238H152L134 284L176 228H160L172 202Z" fill="#FFD43B"/>
      <rect y="284" width="400" height="16" fill="#8CC152"/>
      <path d="M180 190V100" stroke="#FF6B6B" stroke-width="8" stroke-linecap="round" marker-end="url(#sc-r)"/>
      <path d="M232 100V190" stroke="#74C0FC" stroke-width="8" stroke-linecap="round" marker-end="url(#sc-b)"/>
      <g font-family="Lexend,sans-serif" font-weight="700" font-size="16">
        <text x="300" y="40" fill="#343A40">Anvil top</text>
        <text x="16" y="140" fill="#C92A2A">Updraft</text><path d="M86 136H168" stroke="#C92A2A" stroke-width="2" stroke-dasharray="4 4"/>
        <text x="300" y="140" fill="#1864AB">Downdraft</text><path d="M244 136H296" stroke="#1864AB" stroke-width="2" stroke-dasharray="4 4"/>
      </g>
    </svg>`,

    hail: `<svg viewBox="0 0 400 260" role="img" aria-label="Hailstones go up and down inside a storm cloud, and each trip adds a layer of ice">
      <defs><marker id="sc-h" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1971C2"/></marker></defs>
      <rect width="400" height="260" fill="#F1F3F5"/>
      <path d="M30 40H200Q214 40 214 54V200Q214 214 200 214H30Q16 214 16 200V54Q16 40 30 40Z" fill="#5C677D"/>
      <path d="M60 190C60 120 80 70 100 70C120 70 120 140 140 140C160 140 160 80 180 70" stroke="#1971C2" stroke-width="5" fill="none" stroke-linecap="round" marker-end="url(#sc-h)"/>
      <path d="M60 190C60 120 80 70 100 70C120 70 120 140 140 140C160 140 160 80 180 70" stroke="#A5D8FF" stroke-width="2" fill="none" stroke-dasharray="2 8"/>
      <circle cx="60" cy="190" r="7" fill="#E7F5FF"/>
      <g transform="translate(300 120)">
        <circle r="62" fill="#D0EBFF" stroke="#74C0FC" stroke-width="3"/><circle r="46" fill="#E7F5FF" stroke="#74C0FC" stroke-width="3"/>
        <circle r="30" fill="#D0EBFF" stroke="#74C0FC" stroke-width="3"/><circle r="14" fill="#fff" stroke="#74C0FC" stroke-width="3"/></g>
      <text x="300" y="216" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="700" font-size="15" fill="#1864AB">Inside a hailstone:</text>
      <text x="300" y="236" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="700" font-size="15" fill="#1864AB">one layer per trip up</text>
      <text x="115" y="238" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="700" font-size="15" fill="#495057">Up and down in the storm</text>
    </svg>`,

    map: `<svg viewBox="0 0 400 280" role="img" aria-label="Weather map with an H, an L, a cold front, a warm front, and a radar patch along the cold front">
      <rect width="400" height="280" fill="#E7F5FF"/>
      <path d="M20 40Q60 15 140 25Q230 10 300 30Q385 45 380 130Q395 215 330 255Q250 275 160 268Q60 272 30 220Q5 150 20 40Z" fill="#EBFBEE" stroke="#8CE99A" stroke-width="3"/>
      <g transform="rotate(132 178 204)">
        <ellipse cx="178" cy="204" rx="60" ry="24" fill="#8CE99A" opacity=".85"/><ellipse cx="178" cy="204" rx="34" ry="14" fill="#FFE066"/></g>
      <g data-hit="cold">
        <path d="M200 155L110 255" stroke="transparent" stroke-width="28"/>
        <path d="M200 155L110 255" stroke="#1C7ED6" stroke-width="5"/>
        <path d="M171.5 186.7L183.5 173.3L187.9 189.4ZM149 211.7L161 198.3L165.4 214.4ZM126.5 236.7L138.5 223.3L142.9 239.4Z" fill="#1C7ED6"/></g>
      <ellipse cx="178" cy="204" rx="18" ry="11" transform="rotate(132 178 204)" fill="#FA5252" data-hit="radar"/>
      <g data-hit="warm">
        <path d="M228 150H352" stroke="transparent" stroke-width="28"/>
        <path d="M228 150H352" stroke="#E03131" stroke-width="5"/>
        <path d="M246 150A9 9 0 0 1 264 150ZM281 150A9 9 0 0 1 299 150ZM316 150A9 9 0 0 1 334 150Z" fill="#E03131"/></g>
      <g font-family="Lexend,sans-serif" font-weight="800">
        <g data-hit="h"><circle cx="86" cy="80" r="30" fill="transparent"/><text x="86" y="97" text-anchor="middle" font-size="48" fill="#1C7ED6">H</text></g>
        <g data-hit="l"><circle cx="210" cy="128" r="28" fill="transparent"/><text x="210" y="145" text-anchor="middle" font-size="46" fill="#E03131">L</text></g>
      </g>
      <g font-family="Lexend,sans-serif" font-weight="700" font-size="14" paint-order="stroke" stroke="#fff" stroke-width="4">
        <text data-label="h" x="86" y="126" text-anchor="middle" fill="#1864AB">High pressure</text>
        <text data-label="l" x="240" y="112" fill="#C92A2A">Low pressure</text>
        <text data-label="cold" x="24" y="262" fill="#1864AB">Cold front</text>
        <text data-label="warm" x="262" y="182" fill="#C92A2A">Warm front</text>
        <text data-label="radar" x="200" y="238" fill="#C92A2A">Heavy rain</text>
      </g>
    </svg>`,

    hurricane: `<svg viewBox="0 0 300 300" role="img" aria-label="A hurricane from above: the calm eye in the center, the eyewall ring around it, and spiral rain bands">
      <rect width="300" height="300" fill="#1C3D5A"/>
      <g data-hit="bands" fill="none" stroke="#A5D8FF" stroke-width="20" stroke-linecap="round" opacity=".9">
        <path d="M195 150C200 210 150 250 80 240"/><path d="M105 150C100 90 150 50 220 60"/>
        <path d="M150 105C210 100 250 150 245 215"/><path d="M150 195C90 200 50 150 55 85"/></g>
      <circle data-hit="eyewall" cx="150" cy="150" r="38" fill="none" stroke="#F8F9FA" stroke-width="22"/>
      <circle data-hit="eye" cx="150" cy="150" r="22" fill="#2B5577"/>
      <g font-family="Lexend,sans-serif" font-weight="800" font-size="14" paint-order="stroke" stroke="#1C3D5A" stroke-width="4" fill="#FFD43B">
        <text data-label="eye" x="150" y="155" text-anchor="middle" stroke-width="0">Eye</text>
        <text data-label="eyewall" x="196" y="104">Eyewall</text>
        <text data-label="bands" x="196" y="286">Rain bands</text>
      </g>
    </svg>`,

    ef: `<svg viewBox="0 0 420 160" role="img" aria-label="The EF scale from EF0, light damage at 65 to 85 mph, to EF5, incredible damage with winds over 200 mph">
      <rect width="420" height="160" fill="#fff"/>
      <g font-family="Lexend,sans-serif" text-anchor="middle">
        <rect x="6" y="40" width="64" height="56" rx="8" fill="#69DB7C"/><text x="38" y="74" font-weight="800" font-size="18" fill="#1B5E2B">EF0</text>
        <rect x="74" y="40" width="64" height="56" rx="8" fill="#C0EB75"/><text x="106" y="74" font-weight="800" font-size="18" fill="#2B5A12">EF1</text>
        <rect x="142" y="40" width="64" height="56" rx="8" fill="#FFD43B"/><text x="174" y="74" font-weight="800" font-size="18" fill="#5C4400">EF2</text>
        <rect x="210" y="40" width="64" height="56" rx="8" fill="#FFA94D"/><text x="242" y="74" font-weight="800" font-size="18" fill="#5C2A00">EF3</text>
        <rect x="278" y="40" width="64" height="56" rx="8" fill="#FF6B6B"/><text x="310" y="74" font-weight="800" font-size="18" fill="#fff">EF4</text>
        <rect x="346" y="40" width="68" height="56" rx="8" fill="#9C36B5"/><text x="380" y="74" font-weight="800" font-size="18" fill="#fff">EF5</text>
        <g font-size="12" font-weight="700" fill="#495057">
          <text x="38" y="30">65–85</text><text x="106" y="30">86–110</text><text x="174" y="30">111–135</text>
          <text x="242" y="30">136–165</text><text x="310" y="30">166–200</text><text x="380" y="30">200+ mph</text></g>
        <g font-size="12" font-weight="700" fill="#343A40">
          <text x="38" y="114">Light</text><text x="106" y="114">Moderate</text><text x="174" y="114">Considerable</text>
          <text x="242" y="114">Severe</text><text x="310" y="114">Devastating</text><text x="380" y="114">Incredible</text></g>
        <text x="210" y="146" font-size="13" font-weight="700" fill="#495057">Rated by damage: EF0 is light, EF5 sweeps houses away</text>
      </g>
    </svg>`,

    tornado: `<svg viewBox="0 0 400 240" role="img" aria-label="Left: a funnel cloud that has not touched the ground. Right: a tornado touching the ground">
      <rect width="400" height="240" fill="#DEE2E6"/>
      <path d="M0 0H400V54Q350 70 300 58Q250 72 200 58Q150 72 100 58Q50 70 0 56Z" fill="#495057"/>
      <rect y="206" width="400" height="34" fill="#8CC152"/>
      <path d="M78 58H128L110 110Q104 128 102 132Q98 126 96 110Z" fill="#6C757D"/>
      <path d="M262 58H322L302 120Q296 160 296 206H288Q286 160 282 120Z" fill="#6C757D"/>
      <g fill="#868E96"><circle cx="276" cy="200" r="4"/><circle cx="306" cy="198" r="3"/><circle cx="270" cy="188" r="3"/><circle cx="312" cy="186" r="4"/></g>
      <g font-family="Lexend,sans-serif" font-weight="800" font-size="16" text-anchor="middle">
        <text x="103" y="170" fill="#343A40">Funnel cloud</text><text x="103" y="190" font-size="13" font-weight="700" fill="#495057">not touching the ground</text>
        <text x="292" y="232" fill="#1B5E2B">Tornado: touches the ground</text></g>
    </svg>`
  }
});
