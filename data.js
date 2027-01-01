/* ==========================================================================
   GROW A GARDEN: ROBLOX REPLICA - GAME DATA (data.js)
   ========================================================================== */

// ЗӨВХӨН ЧАМД ЗОРИУЛСАН АДМИН ЭРХИЙН НЭР БА НУУЦ ҮГ
const OWNER_CREDENTIALS = {
    username: "owner",
    password: "garden2027"
};

// 1. ЭНГИЙН ҮРНҮҮД (SEEDS - НЭГ УДАА ХУРААНА)
const SEEDS_DATA = [
    { id: "carrot", name: "Лууван", icon: "🥕", sprout: "🌱", cost: 10, currency: "sheckles", baseSell: 24, growSec: 5, xp: 8, stockChance: 1.0, maxStock: 15, baseKg: 0.4 },
    { id: "strawberry", name: "Гүзээлзгэнэ", icon: "🍓", sprout: "🌱", cost: 35, currency: "sheckles", baseSell: 80, growSec: 9, xp: 18, stockChance: 0.95, maxStock: 10, baseKg: 0.2 },
    { id: "blueberry", name: "Нэрс", icon: "🫐", sprout: "🌿", cost: 90, currency: "sheckles", baseSell: 210, growSec: 14, xp: 35, stockChance: 0.9, maxStock: 8, baseKg: 0.3 },
    { id: "tomato", name: "Улаан лооль", icon: "🍅", sprout: "🌿", cost: 220, currency: "sheckles", baseSell: 520, growSec: 20, xp: 75, stockChance: 0.85, maxStock: 7, baseKg: 0.8 },
    { id: "corn", name: "Эрдэнэ шиш", icon: "🌽", sprout: "🌾", cost: 550, currency: "sheckles", baseSell: 1300, growSec: 28, xp: 160, stockChance: 0.8, maxStock: 6, baseKg: 1.2 },
    { id: "daffodil", name: "Наргил цэцэг", icon: "🌼", sprout: "🌱", cost: 1200, currency: "sheckles", baseSell: 2900, growSec: 36, xp: 320, stockChance: 0.7, maxStock: 5, baseKg: 0.5 },
    { id: "watermelon", name: "Тарвас", icon: "🍉", sprout: "🍃", cost: 2800, currency: "sheckles", baseSell: 6800, growSec: 48, xp: 700, stockChance: 0.65, maxStock: 4, baseKg: 8.5 },
    { id: "pumpkin", name: "Алтан Хулуу", icon: "🎃", sprout: "🍃", cost: 6500, currency: "sheckles", baseSell: 16000, growSec: 60, xp: 1500, stockChance: 0.55, maxStock: 3, baseKg: 12.0 },
    { id: "bamboo", name: "Хулс", icon: "🎋", sprout: "🎍", cost: 15000, currency: "sheckles", baseSell: 38000, growSec: 75, xp: 3200, stockChance: 0.45, maxStock: 3, baseKg: 4.5 },
    { id: "mushroom", name: "Шидэт Мөөг", icon: "🍄", sprout: "🌱", cost: 35000, currency: "sheckles", baseSell: 90000, growSec: 95, xp: 7000, stockChance: 0.35, maxStock: 2, baseKg: 1.8 }
];

// 2. ЖИМСНИЙ МОДНУУД (FRUIT TREES - НЭГ ТАРЬЧИХВАЛ ДАХИН ДАХИН ЖИМС ӨГНӨ!)
const TREES_DATA = [
    { id: "appleTree", name: "Алимны Мод", fruitName: "Алим", icon: "🍎", treeIcon: "🌳", cost: 800, currency: "sheckles", baseSell: 450, growSec: 18, xp: 45, stockChance: 0.8, maxStock: 4, baseKg: 0.6 },
    { id: "peachTree", name: "Тоорын Мод", fruitName: "Тоор", icon: "🍑", treeIcon: "🌳", cost: 2500, currency: "sheckles", baseSell: 1400, growSec: 25, xp: 120, stockChance: 0.7, maxStock: 3, baseKg: 0.7 },
    { id: "coconutTree", name: "Кокосын Мод", fruitName: "Кокос", icon: "🥥", treeIcon: "🌴", cost: 7500, currency: "sheckles", baseSell: 4200, growSec: 35, xp: 340, stockChance: 0.6, maxStock: 3, baseKg: 2.4 },
    { id: "mangoTree", name: "Манго Мод", fruitName: "Манго", icon: "🥭", treeIcon: "🌳", cost: 20000, currency: "sheckles", baseSell: 11500, growSec: 45, xp: 850, stockChance: 0.5, maxStock: 2, baseKg: 1.1 },
    { id: "cactusTree", name: "Кактус Мод", fruitName: "Кактус жимс", icon: "🌵", treeIcon: "🌵", cost: 50000, currency: "sheckles", baseSell: 29000, growSec: 55, xp: 2000, stockChance: 0.4, maxStock: 2, baseKg: 3.0 },
    { id: "dragonTree", name: "Лууны Жимсний Мод", fruitName: "Лууны жимс", icon: "🐉", treeIcon: "🌴", cost: 120000, currency: "sheckles", baseSell: 72000, growSec: 70, xp: 4800, stockChance: 0.3, maxStock: 1, baseKg: 2.8 },
    { id: "beanstalkTree", name: "Шидэт Буурцаг", fruitName: "Алтан буурцаг", icon: "🫛", treeIcon: "🌿", cost: 25, currency: "tokens", baseSell: 180000, growSec: 85, xp: 11000, stockChance: 0.25, maxStock: 1, baseKg: 5.0 },
    { id: "candyBlossom", name: "Чихрийн Сакура", fruitName: "Candy Blossom", icon: "🌸", treeIcon: "🌸", cost: 60, currency: "tokens", baseSell: 450000, growSec: 100, xp: 25000, stockChance: 0.15, maxStock: 1, baseKg: 4.2 }
];

// 3. БАГАЖ ХЭРЭГСЭЛ (GEAR SHOP)
const GEAR_DATA = [
    { id: "waterCan", name: "Услах Сав", icon: "🚿", desc: "Хөрс чийгшүүлж ургацыг 4 сек хурдасгана (Wet мутаци өгөх боломжтой)", cost: 0, currency: "sheckles" },
    { id: "basicSprinkler", name: "Энгийн Услагч", icon: "💦", desc: "Хөрсөн дээр байрлуулбал ургамал 1.5x хурдан ургана", cost: 1500, currency: "sheckles" },
    { id: "godlySprinkler", name: "Алтан Услагч", icon: "⛲", desc: "Ургамал 2.5x хурдан ургаж, том жинтэй болно", cost: 15, currency: "tokens" },
    { id: "superFertilizer", name: "Супер Бордоо", icon: "🧪", desc: "Ургац эсвэл модыг шууд 60% ургуулна", cost: 500, currency: "sheckles" },
    { id: "shovel", name: "Хүрз (Shovel)", icon: "⛏️", desc: "Тариалсан ургамал эсвэл модыг ухаж авна", cost: 0, currency: "sheckles" }
];

// 4. ӨНДӨГ БА ТЭЖЭЭВЭР АМЬТАД (EGGS & PETS)
const EGGS_DATA = [
    { id: "commonEgg", name: "Common Egg", icon: "🥚", cost: 400, currency: "sheckles", pool: ["dog", "rabbit", "bee"] },
    { id: "rareEgg", name: "Rare Egg", icon: "🔵", cost: 3500, currency: "sheckles", pool: ["ant", "chicken", "hedgehog"] },
    { id: "legendaryEgg", name: "Legendary Egg", icon: "🟡", cost: 25000, currency: "sheckles", pool: ["fox", "owl", "cow"] },
    { id: "mythicalEgg", name: "Mythical Egg", icon: "🟣", cost: 20, currency: "tokens", pool: ["dragonfly", "redDragon", "unicorn"] }
];

const PETS_DATA = {
    dog: { name: "Үнэнч Нохой", icon: "🐕", desc: "+12% Sheckles үнэ нэмнэ", speedBonus: 0.05, sellBonus: 0.12, mutBonus: 0 },
    rabbit: { name: "Хурдан Туулай", icon: "🐇", desc: "+18% Ургах хурд", speedBonus: 0.18, sellBonus: 0, mutBonus: 0 },
    bee: { name: "Ажилч Зөгий", icon: "🐝", desc: "+15% Хурд, +3% Мутаци", speedBonus: 0.15, sellBonus: 0.05, mutBonus: 0.03 },
    ant: { name: "Хүчит Шоргоолж", icon: "🐜", desc: "+25% Ургацын жин ба үнэ", speedBonus: 0.10, sellBonus: 0.25, mutBonus: 0.02 },
    chicken: { name: "Алтан Тахиа", icon: "🐓", desc: "+8% Golden мутацийн хувь", speedBonus: 0.12, sellBonus: 0.15, mutBonus: 0.08 },
    hedgehog: { name: "Зараа", icon: "🦔", desc: "+25% Ургах хурд", speedBonus: 0.25, sellBonus: 0.10, mutBonus: 0.03 },
    fox: { name: "Улаан Үнэг", icon: "🦊", desc: "+35% Зарах үнэ, +5% Мутаци", speedBonus: 0.15, sellBonus: 0.35, mutBonus: 0.05 },
    owl: { name: "Шөнийн Шар Шувуу", icon: "🦉", desc: "+30% Хурд, +10% Мутаци", speedBonus: 0.30, sellBonus: 0.20, mutBonus: 0.10 },
    cow: { name: "Сүүн Үнээ", icon: "🐄", desc: "+40% Зарах үнэ", speedBonus: 0.10, sellBonus: 0.40, mutBonus: 0.04 },
    dragonfly: { name: "Алтан Соно", icon: "🪲", desc: "+15% Golden/Rainbow мутаци", speedBonus: 0.35, sellBonus: 0.45, mutBonus: 0.15 },
    redDragon: { name: "Галт Луу", icon: "🐲", desc: "+50% Хурд, +60% Зарах үнэ", speedBonus: 0.50, sellBonus: 0.60, mutBonus: 0.12 },
    unicorn: { name: "Солонгон Ганц Эвэрт", icon: "🦄", desc: "+25% Rainbow мутаци, +55% Үнэ", speedBonus: 0.40, sellBonus: 0.55, mutBonus: 0.25 }
};

// 5. МУТАЦИЙН МЭДЭЭЛЭЛ (MUTATIONS)
const MUTATIONS_INFO = {
    none: { label: "", mult: 1, css: "", pill: "" },
    wet: { label: "WET 2x", mult: 2, css: "mut-wet", pill: "pill-wet" },
    frozen: { label: "FROZEN 5x", mult: 5, css: "mut-frozen", pill: "pill-frozen" },
    shocked: { label: "SHOCKED 10x", mult: 10, css: "mut-shocked", pill: "pill-shocked" },
    golden: { label: "GOLDEN 15x", mult: 15, css: "mut-golden", pill: "pill-golden" },
    rainbow: { label: "RAINBOW 25x", mult: 25, css: "mut-rainbow", pill: "pill-rainbow" }
};

// 6. ЦАГ АГААРЫН ТӨРЛҮҮД (WEATHER)
const WEATHER_TYPES = [
    { id: "sunny", name: "☀️ Нартай", speed: 1.0, sky: "var(--sky-sunny)", mutChance: 0.02 },
    { id: "rain", name: "🌧️ Бороотой", speed: 1.7, sky: "var(--sky-rain)", mutChance: 0.06 },
    { id: "snow", name: "❄️ Цастай", speed: 1.3, sky: "var(--sky-snow)", mutChance: 0.08 },
    { id: "storm", name: "⚡ Аянгатай", speed: 1.6, sky: "var(--sky-storm)", mutChance: 0.12 },
    { id: "rainbow", name: "🌈 Солонготой", speed: 2.3, sky: "var(--sky-rainbow)", mutChance: 0.20 }
];

// 7. ӨДӨР ТУТМЫН ДААЛГАВАР (QUESTS)
const QUESTS_TEMPLATE = [
    { id: "q_harvest10", title: "10 ургац эсвэл жимс хураах", target: 10, rewardTokens: 5, rewardSheckles: 500 },
    { id: "q_plant15", title: "15 үр эсвэл мод тарих", target: 15, rewardTokens: 6, rewardSheckles: 600 },
    { id: "q_sell5000", title: "Нийт 5,000¢ Sheckles олох", target: 5000, rewardTokens: 10, rewardSheckles: 1500 },
    { id: "q_mut2", title: "Мутацитай 2 ургац хураах", target: 2, rewardTokens: 15, rewardSheckles: 2500 }
];
