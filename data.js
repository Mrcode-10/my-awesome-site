// =====================================================
//  فقط این فایل رو ویرایش کن. index.html رو دست نزن.
//  هر بخش یه لیسته: یه خط اضافه کن = یه آیتم جدید
// =====================================================
const SITE = {
  studio: "SHADOW CORE STUDIO",
  tagline: "Independent Game Development · Est. 2024",
  footer: "© 2024 SHADOW CORE STUDIO · ALL RIGHTS RESERVED · BUILT IN THE DARK",

  dev: { name: "Mani Ebrahimi", alias: "Shadow Game Dev", age: "21 Years Old", status: "Active Developer" },

  bio: `A 21-year-old creator building worlds from the dark. Passionate about games that leave you speechless, games where you finish and just say: <span class="acc">"Wow."</span>
        High-end graphics, deep concepts, and unforgettable experiences. That's what Shadow Core Studio is all about.
        Currently a student and solo developer, crafting worlds with Godot, Unreal Engine, and Unity.`,

  // [آیکون, اسم]
  skills: [
    ["🤖", "Godot Engine"], ["⚡", "Unreal Engine"], ["🧊", "Unity"],
    ["💻", "GDScript & C++"], ["🎮", "Game Design"], ["🌑", "Dark Worlds"],
    ["🎨", "High-End Graphics"], ["💡", "Concept Dev"], ["🖤", "Solo Studio"]
  ],

  enginesIntro: `I build both <span class="acc">2D and 3D games</span>, and I pick the engine based on the style of the game I'm making.`,
  engines: [
    { icon: "🤖", name: "Godot", tag: "MAIN ENGINE", main: true, desc: "My first choice and my home base, for 2D and 3D projects." },
    { icon: "⚡", name: "Unreal Engine 4", tag: "MOST USED UE", desc: "The Unreal version I reach for most, depending on the style of the game." },
    { icon: "🌌", name: "Unreal Engine 5", desc: "Used when a project's style calls for it." },
    { icon: "🧊", name: "Unity", desc: "Part of the toolkit as well." }
  ],

  teamBanner: "Every role in the studio, one name on all of them.",
  teamPerson: "Mani Ebrahimi",
  teamFoot: "Solo studio · no credits scene needed 😄",
  // [آیکون, نقش]
  team: [
    ["🎬", "Game Director"], ["🧠", "Game Designer"], ["💻", "Gameplay Programmer"],
    ["🧩", "Level Designer"], ["🗿", "3D Artist"], ["🖌️", "2D Artist"],
    ["📱", "UI/UX Designer"], ["🎧", "Sound & Audio"], ["🧪", "QA Tester"],
    ["📋", "Producer / Project Manager"], ["📣", "Marketing & Community"], ["🌐", "Web Developer"]
  ],

  // ---------- بازی‌ها ----------
  // status: "released" | "dev" | "planned"
  // title: برای مخفی نگه داشتن اسم بذار "???" یا "TOP SECRET"
  // link و linkText اختیاری‌ان | cover = آدرس عکس بنر (اختیاری)
  games: [
    {
      title: "SHADOWSHIFT", status: "released", label: "RELEASED · PROTOTYPE",
      desc: "My first released game, a 2D prototype built with Godot. It's playable right now, so go try it and tell me what you think!",
      link: "https://shadow-game-dev-10.itch.io/shadowshift", linkText: "▶ PLAY ON ITCH.IO"
    },
    {
      title: "??? CLASSIFIED ???", status: "dev", label: "IN DEVELOPMENT",
      desc: "A new game is in the works. The name stays secret for now. Follow the YouTube channel for the reveal."
    },
    {
      title: "🎄 CHRISTMAS GAME", status: "planned", label: "PLANNED",
      desc: "A small holiday project I might make for Christmas. Stay tuned."
    }
  ],

  // ---------- بازی‌های پیشنهادی ----------
  recommended: [
    { icon: "📡", name: "Dispatch", tag: "STORY-DRIVEN", why: "Strong narrative and choices that actually matter, exactly the kind of experience I love as a studio." },
    { icon: "🧟", name: "Resident Evil", tag: "SURVIVAL HORROR", why: "Atmosphere, tension, and level design that still inspires horror games today." },
    { icon: "🔫", name: "Resident Evil 4 Remake", tag: "SURVIVAL HORROR", why: "A remake that respects the original and still feels fresh. Pure tension and polish." },
    { icon: "🧙", name: "Hogwarts Legacy", tag: "OPEN WORLD", why: "A world you actually want to live in: magic, exploration, and atmosphere done right." },
    { icon: "🦇", name: "Batman: Arkham Knight", tag: "ACTION", why: "Dark Gotham, smooth combat, and a masterclass in atmosphere." },
    { icon: "🗡️", name: "Hollow Knight", tag: "METROIDVANIA", why: "Haunting art, tight gameplay, and a world full of secrets. Proof that 2D can be unforgettable." },
    { icon: "👦", name: "Inside", tag: "PUZZLE-PLATFORMER", why: "Storytelling without a single word. Dark, tense, and perfectly paced." }
  ],
  inspired: ["🐢 Ninja Turtles", "🔥 Itachi Uchiha", "⚔️ Anime", "💻 Laptops", "🎮 Deep Games", "🌙 Dark Aesthetic", "✨ Creating Things"],

  github: "Mrcode-10",

  contact: {
    email: "maniflashmani@gmail.com",
    youtube: { url: "https://www.youtube.com/@ShadowCoreStudio-i7r", label: "@ShadowCoreStudio" },
    // لینک جدید می‌خوای؟ یه خط اضافه کن: ["آیکون", "برچسب", "متن", "لینک"]
    extra: [
      ["🎮", "ITCH.IO", "shadow-game-dev-10", "https://shadow-game-dev-10.itch.io"]
    ]
  }
};
