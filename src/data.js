// india: true = officially sold in India
// indiaImport: true = available via import/specialty stores in India

export const categories = [
  { id: "original", label: "Monster Original", color: "#39ff14", bg: "#0a1f05" },
  { id: "ultra", label: "Zero Ultra", color: "#e8e8ff", bg: "#0a0a1f" },
  { id: "juice", label: "Juice Monster", color: "#ff8c00", bg: "#1f0e00" },
  { id: "java", label: "Java Monster", color: "#8B4513", bg: "#150a05" },
  { id: "rehab", label: "Rehab Monster", color: "#00bfff", bg: "#00141a" },
  { id: "hydro", label: "Hydro Monster", color: "#00e5ff", bg: "#001a1f" },
  { id: "nitro", label: "Nitro Monster", color: "#ff4500", bg: "#1f0500" },
  { id: "punch", label: "Punch Monster", color: "#ff1493", bg: "#1f0014" },
  { id: "maxx", label: "Maxx Monster", color: "#ffd700", bg: "#1a1400" },
  { id: "dragon", label: "Dragon Tea", color: "#9b59b6", bg: "#0e0014" },
  { id: "muscle", label: "Muscle Monster", color: "#ff6347", bg: "#1f0a05" },
  { id: "reserve", label: "Monster Reserve", color: "#f39c12", bg: "#1a0f00" },
  { id: "special", label: "Special Edition", color: "#e74c3c", bg: "#1a0000" },
];

export const flavors = [
  // ── ORIGINAL LINE ──
  { id: 1, name: "Original Green (OG)", category: "original", india: true, note: "The classic — 160mg caffeine" },
  { id: 2, name: "Monster Lo-Carb (Blue)", category: "original", india: false, indiaImport: true, note: "Lower sugar, blue can" },
  { id: 3, name: "Monster Absolute Zero", category: "original", india: false, note: "Zero calorie original" },
  { id: 4, name: "Monster Zero Sugar", category: "original", india: false, note: "Sugar-free, green label" },
  { id: 5, name: "Monster Assault (Camo)", category: "original", india: false, note: "Cola-flavored energy" },
  { id: 6, name: "Monster Khaos (Orange)", category: "original", india: false, indiaImport: true, note: "50% juice blend" },
  { id: 7, name: "Monster Mixxd", category: "original", india: false, note: "Mixed berry, EU variant" },
  { id: 8, name: "Monster Ripper", category: "original", india: false, note: "Tropical juice, UK-only" },
  { id: 9, name: "Monster Gronk", category: "original", india: false, note: "Gronkowski collab" },
  { id: 10, name: "Monster Import (Black)", category: "original", india: false, indiaImport: true, note: "European style" },
  { id: 11, name: "Monster Lewis Hamilton 44", category: "original", india: false, note: "Peach tea variant" },
  { id: 12, name: "Monster Nasty (Purple)", category: "original", india: false, note: "AU/NZ exclusive" },
  { id: 13, name: "Monster Chaos", category: "original", india: false, note: "Fruity hybrid" },
  { id: 14, name: "Monster Unleaded", category: "original", india: false, note: "Caffeine-free original" },
  { id: 15, name: "Monster Striker (Grape)", category: "original", india: false, note: "AU variant" },

  // ── ULTRA LINE ──
  { id: 20, name: "Ultra Zero (White)", category: "ultra", india: true, note: "Citrus, zero sugar — sold in India" },
  { id: 21, name: "Ultra Red", category: "ultra", india: false, indiaImport: true, note: "Cranberry, zero sugar" },
  { id: 22, name: "Ultra Blue", category: "ultra", india: false, indiaImport: true, note: "Blueberry, zero sugar" },
  { id: 23, name: "Ultra Black", category: "ultra", india: false, note: "Black cherry, zero sugar" },
  { id: 24, name: "Ultra Gold", category: "ultra", india: false, note: "Pineapple, zero sugar" },
  { id: 25, name: "Ultra Violet", category: "ultra", india: false, note: "Grape, zero sugar" },
  { id: 26, name: "Ultra Rosa", category: "ultra", india: false, note: "Pink grapefruit, zero sugar" },
  { id: 27, name: "Ultra Sunrise", category: "ultra", india: false, note: "Orange, zero sugar" },
  { id: 28, name: "Ultra Watermelon", category: "ultra", india: false, note: "Watermelon, zero sugar" },
  { id: 29, name: "Ultra Fiesta (Mango)", category: "ultra", india: false, note: "Mango, zero sugar" },
  { id: 30, name: "Ultra Paradise", category: "ultra", india: false, note: "Kiwi-lime, zero sugar" },
  { id: 31, name: "Ultra Peachy Keen", category: "ultra", india: false, note: "Peach, zero sugar" },
  { id: 32, name: "Ultra Strawberry Dreams", category: "ultra", india: false, note: "Strawberry cream, zero sugar" },
  { id: 33, name: "Ultra Wild Passion Fruit", category: "ultra", india: false, note: "Passion fruit, 2024/25 release" },
  { id: 34, name: "Ultra Orange Dreamsicle", category: "ultra", india: false, note: "Orange cream, 2025" },
  { id: 35, name: "Ultra Cosmic Peach", category: "ultra", india: false, note: "Peach, summer limited" },

  // ── JUICE MONSTER ──
  { id: 40, name: "Pipeline Punch", category: "juice", india: true, note: "Tropical mix — sold in India" },
  { id: 41, name: "Mango Loco", category: "juice", india: false, indiaImport: true, note: "Real mango juice" },
  { id: 42, name: "Pacific Punch", category: "juice", india: false, note: "Tropical punch blend" },
  { id: 43, name: "Bad Apple", category: "juice", india: false, note: "Apple juice, 2025 release" },
  { id: 44, name: "Khaotic (Orange Khaos)", category: "juice", india: false, note: "OJ blend" },
  { id: 45, name: "Mean Green", category: "juice", india: false, note: "Green apple" },
  { id: 46, name: "Passion", category: "juice", india: false, note: "Passion fruit juice" },
  { id: 47, name: "Papillon (Butterfly)", category: "juice", india: false, note: "EU exclusive" },
  { id: 48, name: "Rio Punch", category: "juice", india: false, note: "Mango-papaya exotic" },

  // ── JAVA MONSTER (Coffee) ──
  { id: 50, name: "Java Mean Bean", category: "java", india: false, note: "French vanilla coffee" },
  { id: 51, name: "Java Loca Moca", category: "java", india: false, note: "Mocha latte" },
  { id: 52, name: "Java Kona Blend", category: "java", india: false, note: "Hawaiian kona coffee" },
  { id: 53, name: "Java Salted Caramel", category: "java", india: false, note: "Sweet-salty coffee" },
  { id: 54, name: "Java Irish Blend", category: "java", india: false, note: "Irish cream flavour" },
  { id: 55, name: "Java Farmer's Oats", category: "java", india: false, note: "Oat milk latte" },
  { id: 56, name: "Java 300 Triple Shot", category: "java", india: false, note: "300mg caffeine — strong!" },
  { id: 57, name: "Java Swiss Chocolate", category: "java", india: false, note: "Chocolate mocha" },
  { id: 58, name: "Java Horchata", category: "java", india: false, note: "Cinnamon rice milk" },
  { id: 59, name: "Java French Vanilla Triple Shot", category: "java", india: false, note: "300mg triple shot" },

  // ── REHAB MONSTER ──
  { id: 60, name: "Rehab Lemonade", category: "rehab", india: false, note: "Lemonade + tea blend" },
  { id: 61, name: "Rehab Tea + Orangeade", category: "rehab", india: false, note: "Orange-tea mix" },
  { id: 62, name: "Rehab Tea + Raspberry", category: "rehab", india: false, note: "Raspberry iced tea" },
  { id: 63, name: "Rehab Tea + Peach", category: "rehab", india: false, note: "Peach tea recovery" },
  { id: 64, name: "Rehab Green Tea", category: "rehab", india: false, note: "Green tea base" },
  { id: 65, name: "Rehab Coconut Water", category: "rehab", india: false, note: "Tropical hydration" },
  { id: 66, name: "Rehab Watermelon", category: "rehab", india: false, note: "Watermelon tea blend" },
  { id: 67, name: "Rehab Tea + Strawberry", category: "rehab", india: false, note: "Strawberry iced tea" },
  { id: 68, name: "Rehab Rojo Tea", category: "rehab", india: false, note: "Red hibiscus-tea" },

  // ── HYDRO MONSTER ──
  { id: 70, name: "Hydro Blue Ice", category: "hydro", india: false, note: "Non-carbonated, blue" },
  { id: 71, name: "Hydro Manic Melon", category: "hydro", india: false, note: "Melon hydration" },
  { id: 72, name: "Hydro Orange Sherbet", category: "hydro", india: false, note: "Creamy orange" },
  { id: 73, name: "Hydro Tropical Thunder", category: "hydro", india: false, note: "Tropical still drink" },
  { id: 74, name: "Hydro Zero Sugar Raspberry", category: "hydro", india: false, note: "Zero sugar hydration" },
  { id: 75, name: "Hydro Passion", category: "hydro", india: false, note: "Passion fruit still" },
  { id: 76, name: "Hydro Watermelon", category: "hydro", india: false, note: "Still watermelon" },

  // ── NITRO MONSTER ──
  { id: 80, name: "Nitro Super Dry", category: "nitro", india: false, note: "Nitrogen-infused, dry crisp" },
  { id: 81, name: "Nitro Cosmic Peach", category: "nitro", india: false, note: "Nitrogen + peach" },
  { id: 82, name: "Nitro Strawberry Dreams", category: "nitro", india: false, note: "Nitrogen + strawberry" },
  { id: 83, name: "Nitro Menace (Grape)", category: "nitro", india: false, note: "Nitrogen + grape" },

  // ── PUNCH MONSTER ──
  { id: 90, name: "Punch Baller's Blend", category: "punch", india: false, note: "Tropical punch" },
  { id: 91, name: "Punch Mad Dog", category: "punch", india: false, note: "Wild berry punch" },
  { id: 92, name: "Punch Mixxd Punch", category: "punch", india: false, note: "Mixed fruit" },
  { id: 93, name: "Punch Maui Punch", category: "punch", india: false, note: "Hawaiian tropical" },

  // ── MAXX MONSTER ──
  { id: 100, name: "Maxx Thunder (Grape)", category: "maxx", india: false, note: "Extra strength grape" },
  { id: 101, name: "Maxx Solaris (Orange)", category: "maxx", india: false, note: "High-powered citrus" },
  { id: 102, name: "Maxx Watermelon", category: "maxx", india: false, note: "Watermelon, extra caffeine" },
  { id: 103, name: "Maxx Mango", category: "maxx", india: false, note: "Mango, extra strength" },

  // ── DRAGON TEA ──
  { id: 110, name: "Dragon Tea Green", category: "dragon", india: false, note: "Green tea, low calorie" },
  { id: 111, name: "Dragon Tea White", category: "dragon", india: false, note: "White tea" },
  { id: 112, name: "Dragon Tea Yerba Mate", category: "dragon", india: false, note: "Yerba mate energy tea" },
  { id: 113, name: "Dragon Tea Red", category: "dragon", india: false, note: "Hibiscus-red tea" },

  // ── MUSCLE MONSTER ──
  { id: 120, name: "Muscle Chocolate", category: "muscle", india: false, note: "Protein + energy" },
  { id: 121, name: "Muscle Vanilla", category: "muscle", india: false, note: "Protein + energy" },
  { id: 122, name: "Muscle Coffee", category: "muscle", india: false, note: "Protein + coffee" },
  { id: 123, name: "Muscle Strawberry", category: "muscle", india: false, note: "Protein + strawberry" },

  // ── RESERVE ──
  { id: 130, name: "Reserve White Pineapple", category: "reserve", india: false, note: "Golden pineapple, limited" },
  { id: 131, name: "Reserve Watermelon", category: "reserve", india: false, note: "Reserve watermelon" },
  { id: 132, name: "Reserve Blueberry Dream", category: "reserve", india: false, note: "Blueberry, limited" },
  { id: 133, name: "Reserve Orange Dreamsicle", category: "reserve", india: false, note: "Creamy orange" },
  { id: 134, name: "Reserve Black Cherry", category: "reserve", india: false, note: "Dark cherry reserve" },

  // ── SPECIAL / LIMITED ──
  { id: 140, name: "Monster Killer Brew", category: "special", india: false, note: "Super high caffeine (300mg)" },
  { id: 141, name: "Monster Aussie Style Lemonade", category: "special", india: false, note: "AU exclusive" },
  { id: 142, name: "Monster Energy Strawberry Shot", category: "special", india: false, note: "2026 upcoming release" },
  { id: 143, name: "Monster Caramel Iced Coffee (Can)", category: "special", india: false, note: "AU limited" },
  { id: 144, name: "Monster Espresso Triple Shot", category: "special", india: false, note: "300mg espresso shot" },
  { id: 145, name: "Monster Nitrous Anti-Gravity", category: "special", india: false, note: "CO2 + nitrogen hybrid" },
  { id: 146, name: "Monster BFC (Big F*** Can)", category: "special", india: false, note: "32oz mega can" },
  { id: 147, name: "Monster XXL Tropical", category: "special", india: false, note: "EU jumbo can" },
  { id: 148, name: "Monster Dragon Mega Energy", category: "special", india: false, note: "Dragon-themed collab" },
  { id: 149, name: "Monster HydroSport Recover", category: "special", india: false, note: "Sports recovery formula" },
  { id: 150, name: "Monster Energy ULTRA Cosmic Peach (Limited)", category: "special", india: false, note: "Summer 2024 limited" },
];
