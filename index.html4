/* ==========================================================================
   GROW A GARDEN: ROBLOX REPLICA - MAIN ENGINE (game.js)
   ========================================================================== */

let portalMode = "login"; // login | register
let currentUser = null;
let viewingUser = null; // Өөрийн эсвэл бусад тоглогчийн талбайг харах
let activeStoreTab = "seeds";
let handSelection = { category: "seeds", id: "carrot" };

// Дэлгүүрийн нөөц ба таймер
let shopStock = {};
let restockSeconds = 180; // 3 минут тутамд дэлгүүр шинэчлэгдэнэ
let currentWeather = WEATHER_TYPES[0];

// ==========================================================================
// 1. ХЭРЭГЛЭГЧИЙН ӨГӨГДЛИЙН САН (LOCAL MULTI-ACCOUNT STORAGE)
// ==========================================================================
function getAllAccounts() {
    const raw = localStorage.getItem("gag_all_accounts_v2");
    return raw ? JSON.parse(raw) : {};
}

function saveAllAccounts(accounts) {
    localStorage.setItem("gag_all_accounts_v2", JSON.stringify(accounts));
}

function createDefaultAccountData(username, password, isOwner = false) {
    const plots = [];
    for (let i = 0; i < 12; i++) {
        plots.push({
            itemId: null,
            isTree: false,
            progress: 0,
            wet: false,
            sprinkler: "none", // none | basic | godly
            mutation: "none",
            kgMult: 1.0
        });
    }

    return {
        username: username,
        password: password,
        isOwner: isOwner,
        sheckles: isOwner ? 1000000 : 100,
        tokens: isOwner ? 500 : 5,
        level: 1,
        xp: 0,
        plotCount: 12,
        plots: plots,
        bag: [],
        pets: [],
        quests: {
            q_harvest10: { progress: 0, claimed: false },
            q_plant15: { progress: 0, claimed: false },
            q_sell5000: { progress: 0, claimed: false },
            q_mut2: { progress: 0, claimed: false }
        }
    };
}

// ==========================================
// 2. ТУСДАА БҮРТГҮҮЛЭХ & НЭВТРЭХ ЛОГИК
// ==========================================
function setPortalMode(mode) {
    portalMode = mode;
    document.getElementById("btnModeLogin").classList.toggle("active", mode === "login");
    document.getElementById("btnModeReg").classList.toggle("active", mode === "register");
    document.getElementById("btnPortalSubmit").innerText = mode === "login" ? "🚀 Тоглоомд нэвтрэх" : "✨ Шинээр бүртгүүлэх";
    document.getElementById("portalErrorMsg").innerText = "";
}

function submitPortal() {
    const userInput = document.getElementById("inputUser").value.trim();
    const passInput = document.getElementById("inputPass").value.trim();
    const errBox = document.getElementById("portalErrorMsg");

    if (!userInput || !passInput) {
        errBox.innerText = "⚠️ Нэр болон нууц үгээ бүрэн оруулна уу!";
        return;
    }

    const accounts = getAllAccounts();

    // ЗӨВХӨН ЧАМД ЗОРИУЛСАН OWNER ЭРХ ШАЛГАХ
    if (userInput.toLowerCase() === OWNER_CREDENTIALS.username && passInput === OWNER_CREDENTIALS.password) {
        if (!accounts[OWNER_CREDENTIALS.username]) {
            accounts[OWNER_CREDENTIALS.username] = createDefaultAccountData(OWNER_CREDENTIALS.username, OWNER_CREDENTIALS.password, true);
            saveAllAccounts(accounts);
        }
        loginSuccess(OWNER_CREDENTIALS.username);
        return;
    }

    if (portalMode === "register") {
        if (userInput.toLowerCase() === OWNER_CREDENTIALS.username) {
            errBox.innerText = "❌ Энэ нэр тусгай хамгаалалттай тул ашиглах боломжгүй!";
            return;
        }
        if (accounts[userInput]) {
            errBox.innerText = "❌ Энэ хэрэглэгчийн нэр бүртгэлтэй байна. Өөр нэр сонгоно уу!";
            return;
        }
        if (userInput.length < 3 || passInput.length < 4) {
            errBox.innerText = "⚠️ Нэр дор хаяж 3, нууц үг 4 тэмдэгт байх ёстой!";
            return;
        }

        accounts[userInput] = createDefaultAccountData(userInput, passInput, false);
        saveAllAccounts(accounts);
        loginSuccess(userInput);
    } else {
        const acc = accounts[userInput];
        if (!acc || acc.password !== passInput) {
            errBox.innerText = "❌ Хэрэглэгчийн нэр эсвэл нууц үг буруу байна!";
            return;
        }
        loginSuccess(userInput);
    }
}

function loginSuccess(username) {
    currentUser = username;
    viewingUser = username;
    localStorage.setItem("gag_active_session", username);
    document.getElementById("portalScreen").style.display = "none";

    const acc = getMyAccount();
    document.getElementById("hudUsername").innerText = acc.username;

    // ЗӨВХӨН OWNER ЭРХТЭЙ БОЛ АДМИН ТОВЧ ГАРЧ ИРНЭ
    if (acc.isOwner) {
        document.getElementById("hudOwnerTag").style.display = "inline-block";
        document.getElementById("btnOpenOwnerPanel").style.display = "inline-block";
        toast("👑 Тавтай морил, Эзэмшигч ээ! Админ панел идэвхжлээ.");
    } else {
        document.getElementById("hudOwnerTag").style.display = "none";
        document.getElementById("btnOpenOwnerPanel").style.display = "none";
        toast(`🌱 Тавтай морил, ${acc.username}!`);
    }

    restockStore();
    refreshEverything();
}

function logoutAccount() {
    localStorage.removeItem("gag_active_session");
    currentUser = null;
    viewingUser = null;
    document.getElementById("portalScreen").style.display = "flex";
    document.getElementById("inputPass").value = "";
}

function getMyAccount() {
    const accounts = getAllAccounts();
    return accounts[currentUser];
}

function updateMyAccount(updatedAcc) {
    const accounts = getAllAccounts();
    accounts[currentUser] = updatedAcc;
    saveAllAccounts(accounts);
}

// ==========================================
// 3. ДЭЛГҮҮР БА НӨӨЦ ШИНЭЧЛЭХ (STOCK SYSTEM)
// ==========================================
function restockStore() {
    shopStock = {};
    SEEDS_DATA.forEach(s => {
        shopStock[s.id] = Math.random() <= s.stockChance ? Math.floor(1 + Math.random() * s.maxStock) : 0;
    });
    TREES_DATA.forEach(t => {
        shopStock[t.id] = Math.random() <= t.stockChance ? Math.floor(1 + Math.random() * t.maxStock) : 0;
    });
    // Лууван үргэлж бэлэн байна
    if (shopStock["carrot"] === 0) shopStock["carrot"] = 10;
    renderStore();
}

function switchStoreTab(tab, btn) {
    activeStoreTab = tab;
    document.querySelectorAll(".side-panel:first-child .nav-tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderStore();
}

function selectHandItem(category, id) {
    handSelection = { category, id };
    renderStore();
    updateHud();
}

function renderStore() {
    const box = document.getElementById("storeItemsContainer");
    box.innerHTML = "";

    if (activeStoreTab === "seeds") {
        SEEDS_DATA.forEach(s => {
            const stock = shopStock[s.id] || 0;
            const isSel = handSelection.category === "seeds" && handSelection.id === s.id;
            const btn = document.createElement("button");
            btn.className = `store-card ${isSel ? "active-card" : ""}`;
            btn.disabled = stock <= 0;
            btn.onclick = () => selectHandItem("seeds", s.id);
            btn.innerHTML = `
                <div class="card-left">
                    <span class="card-icon">${s.icon}</span>
                    <div>
                        <div class="card-title">${s.name} <span class="badge-type type-seed">Seed</span></div>
                        <div class="card-sub">Ургах: ${s.growSec}с | Үнэ: ¢${s.baseSell} | Нөөц: <strong>${stock}ш</strong></div>
                    </div>
                </div>
                <div class="card-price price-sheckle">¢ ${s.cost.toLocaleString()}</div>
            `;
            box.appendChild(btn);
        });
    } else if (activeStoreTab === "trees") {
        TREES_DATA.forEach(t => {
            const stock = shopStock[t.id] || 0;
            const isSel = handSelection.category === "trees" && handSelection.id === t.id;
            const btn = document.createElement("button");
            btn.className = `store-card ${isSel ? "active-card" : ""}`;
            btn.disabled = stock <= 0;
            btn.onclick = () => selectHandItem("trees", t.id);
            const priceText = t.currency === "sheckles" ? `¢ ${t.cost.toLocaleString()}` : `🪙 ${t.cost}`;
            const priceCls = t.currency === "sheckles" ? "price-sheckle" : "price-token";
            btn.innerHTML = `
                <div class="card-left">
                    <span class="card-icon">${t.treeIcon}</span>
                    <div>
                        <div class="card-title">${t.name} <span class="badge-type type-tree">Олон жимс</span></div>
                        <div class="card-sub">Жимс: ${t.icon} ¢${t.baseSell} | Нөөц: <strong>${stock}ш</strong></div>
                    </div>
                </div>
                <div class="card-price ${priceCls}">${priceText}</div>
            `;
            box.appendChild(btn);
        });
    } else if (activeStoreTab === "gear") {
        GEAR_DATA.forEach(g => {
            const isSel = handSelection.category === "gear" && handSelection.id === g.id;
            const btn = document.createElement("button");
            btn.className = `store-card ${isSel ? "active-card" : ""}`;
            btn.onclick = () => selectHandItem("gear", g.id);
            const priceText = g.cost === 0 ? "Үнэгүй" : (g.currency === "sheckles" ? `¢ ${g.cost.toLocaleString()}` : `🪙 ${g.cost}`);
            const priceCls = g.currency === "sheckles" ? "price-sheckle" : "price-token";
            btn.innerHTML = `
                <div class="card-left">
                    <span class="card-icon">${g.icon}</span>
                    <div>
                        <div class="card-title">${g.name}</div>
                        <div class="card-sub">${g.desc}</div>
                    </div>
                </div>
                <div class="card-price ${priceCls}">${priceText}</div>
            `;
            box.appendChild(btn);
        });
    } else if (activeStoreTab === "eggs") {
        EGGS_DATA.forEach(e => {
            const btn = document.createElement("button");
            btn.className = "store-card";
            btn.onclick = () => hatchEgg(e);
            const priceText = e.currency === "sheckles" ? `¢ ${e.cost.toLocaleString()}` : `🪙 ${e.cost}`;
            const priceCls = e.currency === "sheckles" ? "price-sheckle" : "price-token";
            btn.innerHTML = `
                <div class="card-left">
                    <span class="card-icon">${e.icon}</span>
                    <div>
                        <div class="card-title">${e.name}</div>
                        <div class="card-sub">Дарж ховор амьтан гаргаж авна</div>
                    </div>
                </div>
                <div class="card-price ${priceCls}">${priceText}</div>
            `;
            box.appendChild(btn);
        });
    }
}

// ==========================================
// 4. ЦЭЦЭРЛЭГИЙН ҮЙЛДЭЛ (ТАРИХ, МОД, ХУРААХ)
// ==========================================
function clickSoilTile(index) {
    if (viewingUser !== currentUser) {
        toast("👀 Та зөвхөн өөрийн цэцэрлэг дээр ажиллах боломжтой!");
        return;
    }

    const acc = getMyAccount();
    const plot = acc.plots[index];

    // 1. Бүрэн ургасан ургац эсвэл жимсний модыг хураах
    if (plot.itemId) {
        const itemData = getPlantMeta(plot.itemId, plot.isTree);
        if (plot.progress >= itemData.growSec) {
            harvestSinglePlot(acc, index);
            updateMyAccount(acc);
            refreshEverything();
            return;
        }
    }

    // 2. Багаж (Gear) ашиглах
    if (handSelection.category === "gear") {
        const gId = handSelection.id;
        if (gId === "waterCan") {
            if (!plot.itemId) return toast("Энд ургамал алга!");
            plot.wet = true;
            plot.progress += 4;
            if (plot.mutation === "none" && Math.random() < 0.25) plot.mutation = "wet";
            toast("🚿 Усаллаа! (+4 сек)");
        } else if (gId === "basicSprinkler") {
            if (plot.sprinkler !== "none") return toast("Энд услагч аль хэдийн байна!");
            if (acc.sheckles < 1500) return toast("❌ Sheckles хүрэлцэхгүй байна!");
            acc.sheckles -= 1500;
            plot.sprinkler = "basic";
            toast("💦 Энгийн услагч тавилаа!");
        } else if (gId === "godlySprinkler") {
            if (plot.sprinkler === "godly") return toast("Энд Алтан услагч байна!");
            if (acc.tokens < 15) return toast("❌ Tokens хүрэлцэхгүй байна!");
            acc.tokens -= 15;
            plot.sprinkler = "godly";
            toast("⛲ Алтан услагч тавилаа!");
        } else if (gId === "superFertilizer") {
            if (!plot.itemId) return toast("Энд ургамал алга!");
            if (acc.sheckles < 500) return toast("❌ Sheckles хүрэлцэхгүй байна!");
            const meta = getPlantMeta(plot.itemId, plot.isTree);
            acc.sheckles -= 500;
            plot.progress += meta.growSec * 0.6;
            toast("🧪 Супер бордоо хэрэглэлээ!");
        } else if (gId === "shovel") {
            if (!plot.itemId) return toast("Ухах зүйл алга!");
            plot.itemId = null;
            plot.isTree = false;
            plot.progress = 0;
            plot.mutation = "none";
            toast("⛏️ Хөрсийг цэвэрлэлээ.");
        }
        updateMyAccount(acc);
        refreshEverything();
        return;
    }

    // 3. Шинэ үр эсвэл Жимсний мод тарих
    if (handSelection.category === "seeds" || handSelection.category === "trees") {
        if (plot.itemId) return toast("⏳ Энэ хөрс дээр өөр ургамал байна!");

        const isTree = handSelection.category === "trees";
        const meta = getPlantMeta(handSelection.id, isTree);
        const stock = shopStock[meta.id] || 0;

        if (stock <= 0) return toast("❌ Дэлгүүрт энэ үрийн нөөц дууссан байна!");

        if (meta.currency === "sheckles") {
            if (acc.sheckles < meta.cost) return toast("❌ Sheckles хүрэлцэхгүй байна!");
            acc.sheckles -= meta.cost;
        } else {
            if (acc.tokens < meta.cost) return toast("❌ Tokens хүрэлцэхгүй байна!");
            acc.tokens -= meta.cost;
        }

        shopStock[meta.id]--;

        // Мутаци ба Жин тооцоолох
        const petBonus = calcPetBonuses(acc);
        const mutRoll = Math.random();
        const totalMutChance = currentWeather.mutChance + petBonus.mutBonus;
        let mutation = "none";

        if (mutRoll < totalMutChance * 0.2) mutation = "rainbow";
        else if (mutRoll < totalMutChance * 0.5) mutation = "golden";
        else if (currentWeather.id === "snow" && Math.random() < 0.35) mutation = "frozen";
        else if (currentWeather.id === "rain" && Math.random() < 0.4) mutation = "wet";

        const weightMult = Number((0.85 + Math.random() * 1.45 + (plot.sprinkler === "godly" ? 0.5 : 0)).toFixed(2));

        plot.itemId = meta.id;
        plot.isTree = isTree;
        plot.progress = 0;
        plot.mutation = mutation;
        plot.kgMult = weightMult;

        // Даалгавар ахиулах
        advanceQuest(acc, "q_plant15", 1);

        if (mutation !== "none") {
            toast(`✨ ГАЙХАЛТАЙ! ${MUTATIONS_INFO[mutation].label} мутацитай ургаж эхэллээ!`);
        }

        updateMyAccount(acc);
        refreshEverything();
    }
}

function harvestSinglePlot(acc, index) {
    const plot = acc.plots[index];
    if (!plot.itemId) return;

    const meta = getPlantMeta(plot.itemId, plot.isTree);
    if (plot.progress < meta.growSec) return;

    const kg = Number((meta.baseKg * plot.kgMult).toFixed(2));
    const mutMult = MUTATIONS_INFO[plot.mutation].mult;
    const petSellBonus = calcPetBonuses(acc).sellBonus;
    const finalSell = Math.round(meta.baseSell * plot.kgMult * mutMult * (1 + petSellBonus));

    acc.bag.push({
        uid: Date.now() + Math.random(),
        name: plot.isTree ? meta.fruitName : meta.name,
        icon: meta.icon,
        mutation: plot.mutation,
        kg: kg,
        price: finalSell
    });

    // XP болон Даалгавар
    addPlayerXp(acc, meta.xp);
    advanceQuest(acc, "q_harvest10", 1);
    if (plot.mutation !== "none") {
        advanceQuest(acc, "q_mut2", 1);
        acc.tokens += 1;
        toast("🪙 Мутацитай ургац хурааж +1 Token авлаа!");
    }

    // ХЭРЭВ ЖИМСНИЙ МОД БОЛ МОД НЬ УСТАХГҮЙ, ДАХИН ЖИМС УРГАНА!
    if (plot.isTree) {
        plot.progress = 0;
        plot.mutation = Math.random() < 0.08 ? "golden" : "none";
        plot.kgMult = Number((0.9 + Math.random() * 1.3).toFixed(2));
    } else {
        plot.itemId = null;
        plot.isTree = false;
        plot.progress = 0;
        plot.wet = false;
        plot.mutation = "none";
    }
}

function collectAllReady() {
    if (viewingUser !== currentUser) return;
    const acc = getMyAccount();
    let count = 0;
    acc.plots.forEach((p, idx) => {
        if (p.itemId) {
            const meta = getPlantMeta(p.itemId, p.isTree);
            if (p.progress >= meta.growSec) {
                harvestSinglePlot(acc, idx);
                count++;
            }
        }
    });
    if (count > 0) {
        updateMyAccount(acc);
        refreshEverything();
        toast(`🌾 Нийт ${count} ургац/жимс хурааж цүнхэнд хийлээ!`);
    } else {
        toast("Хураахад бэлэн ургац алга.");
    }
}

function expandPlots() {
    if (viewingUser !== currentUser) return;
    const acc = getMyAccount();
    const cost = acc.plotCount * 100;
    if (acc.plotCount >= 36) return toast("Талбай хамгийн дээд хэмжээндээ хүрсэн!");
    if (acc.sheckles < cost) return toast(`❌ Талбай тэлэхэд ¢${cost.toLocaleString()} хэрэгтэй!`);

    acc.sheckles -= cost;
    acc.plotCount += 4;
    for (let i = 0; i < 4; i++) {
        acc.plots.push({ itemId: null, isTree: false, progress: 0, wet: false, sprinkler: "none", mutation: "none", kgMult: 1.0 });
    }
    updateMyAccount(acc);
    refreshEverything();
    toast("🏡 Цэцэрлэг 4 хөрсөөр тэллээ!");
}

// ==========================================
// 5. ЦҮНХ, АМЬТАД, ДААЛГАВАР, ТОГЛОГЧИД
// ==========================================
function sellSingleBagItem(uid) {
    const acc = getMyAccount();
    const idx = acc.bag.findIndex(b => b.uid === uid);
    if (idx === -1) return;

    const item = acc.bag[idx];
    acc.sheckles += item.price;
    advanceQuest(acc, "q_sell5000", item.price);
    acc.bag.splice(idx, 1);

    updateMyAccount(acc);
    refreshEverything();
    toast(`¢ ${item.name} зарж +${item.price.toLocaleString()} Sheckles авлаа!`);
}

function sellEntireBag() {
    const acc = getMyAccount();
    if (acc.bag.length === 0) return toast("Цүнх хоосон байна!");
    let total = 0;
    acc.bag.forEach(b => total += b.price);
    acc.sheckles += total;
    advanceQuest(acc, "q_sell5000", total);
    acc.bag = [];

    updateMyAccount(acc);
    refreshEverything();
    toast(`¢ Бүх ургацыг зарж +${total.toLocaleString()} Sheckles авлаа!`);
}

function hatchEgg(egg) {
    const acc = getMyAccount();
    if (egg.currency === "sheckles") {
        if (acc.sheckles < egg.cost) return toast("❌ Sheckles хүрэлцэхгүй байна!");
        acc.sheckles -= egg.cost;
    } else {
        if (acc.tokens < egg.cost) return toast("❌ Tokens хүрэлцэхгүй байна!");
        acc.tokens -= egg.cost;
    }

    const petKey = egg.pool[Math.floor(Math.random() * egg.pool.length)];
    const petMeta = PETS_DATA[petKey];
    const equippedCount = acc.pets.filter(p => p.equipped).length;

    acc.pets.push({
        uid: Date.now() + Math.random(),
        type: petKey,
        equipped: equippedCount < 3
    });

    updateMyAccount(acc);
    refreshEverything();
    toast(`🎉 ${egg.name} хагарч ${petMeta.icon} ${petMeta.name} гарлаа!`);
}

function togglePetEquip(uid) {
    const acc = getMyAccount();
    const pet = acc.pets.find(p => p.uid === uid);
    if (!pet) return;

    if (!pet.equipped) {
        if (acc.pets.filter(p => p.equipped).length >= 3) {
            return toast("❌ Хамгийн ихдээ 3 амьтан зэрэг дагуулна!");
        }
        pet.equipped = true;
    } else {
        pet.equipped = false;
    }
    updateMyAccount(acc);
    renderPetsPanel();
}

function advanceQuest(acc, qId, amount) {
    const qState = acc.quests[qId];
    const qMeta = QUESTS_TEMPLATE.find(q => q.id === qId);
    if (!qState || qState.claimed) return;
    qState.progress = Math.min(qMeta.target, qState.progress + amount);
}

function claimQuestReward(qId) {
    const acc = getMyAccount();
    const qState = acc.quests[qId];
    const qMeta = QUESTS_TEMPLATE.find(q => q.id === qId);
    if (!qState || qState.claimed || qState.progress < qMeta.target) return;

    qState.claimed = true;
    acc.tokens += qMeta.rewardTokens;
    acc.sheckles += qMeta.rewardSheckles;
    updateMyAccount(acc);
    refreshEverything();
    toast(`🎁 Шагнал авлаа: +${qMeta.rewardTokens} 🪙 & +${qMeta.rewardSheckles} ¢!`);
}

// Бусад тоглогчдын цэцэрлэгээр зочлох
function visitPlayerGarden(targetName) {
    viewingUser = targetName;
    document.getElementById("btnBackHome").style.display = targetName === currentUser ? "none" : "inline-block";
    renderGardenPlots();
    toast(`🌍 ${targetName}-ийн цэцэрлэгт зочиллоо!`);
}

function goBackMyGarden() {
    viewingUser = currentUser;
    document.getElementById("btnBackHome").style.display = "none";
    renderGardenPlots();
}

// ==========================================
// 6. ЗӨВХӨН ЧАМД ЗОРИУЛСАН OWNER ADMIN ФУНКЦҮҮД
// ==========================================
function toggleOwnerModal(show) {
    const acc = getMyAccount();
    if (!acc || !acc.isOwner) return; // Энгийн тоглогч нээж чадахгүй!

    const modal = document.getElementById("ownerAdminModal");
    modal.style.display = show ? "flex" : "none";
    if (show) populateOwnerDropdowns();
}

function populateOwnerDropdowns() {
    const accounts = getAllAccounts();
    const names = Object.keys(accounts);

    const sel1 = document.getElementById("admSelectPlayer");
    const sel2 = document.getElementById("admSelectTargetManage");
    sel1.innerHTML = "";
    sel2.innerHTML = "";

    names.forEach(n => {
        sel1.innerHTML += `<option value="${n}">${n}</option>`;
        if (n !== OWNER_CREDENTIALS.username) {
            sel2.innerHTML += `<option value="${n}">${n}</option>`;
        }
    });

    const petSel = document.getElementById("admSelectPet");
    petSel.innerHTML = "";
    Object.keys(PETS_DATA).forEach(k => {
        petSel.innerHTML += `<option value="${k}">${PETS_DATA[k].icon} ${PETS_DATA[k].name}</option>`;
    });
}

function ownerGiveCurrency(type) {
    const target = document.getElementById("admSelectPlayer").value;
    const accounts = getAllAccounts();
    if (!accounts[target]) return;

    if (type === "sheckles") {
        const val = parseInt(document.getElementById("admInputSheckles").value) || 0;
        accounts[target].sheckles += val;
        toast(`👑 ${target}-д +${val.toLocaleString()} Sheckles өглөө!`);
    } else {
        const val = parseInt(document.getElementById("admInputTokens").value) || 0;
        accounts[target].tokens += val;
        toast(`👑 ${target}-д +${val} Tokens өглөө!`);
    }
    saveAllAccounts(accounts);
    refreshEverything();
}

function ownerForceWeather(wId) {
    const w = WEATHER_TYPES.find(x => x.id === wId);
    if (!w) return;
    applyWeather(w);
    toast(`👑 Цаг агаарыг ${w.name} болгож өөрчиллөө!`);
}

function ownerGivePet() {
    const petKey = document.getElementById("admSelectPet").value;
    const acc = getMyAccount();
    acc.pets.push({ uid: Date.now() + Math.random(), type: petKey, equipped: acc.pets.filter(p => p.equipped).length < 3 });
    updateMyAccount(acc);
    refreshEverything();
    toast(`👑 ${PETS_DATA[petKey].name} амьтныг авлаа!`);
}

function ownerRestockAll() {
    SEEDS_DATA.forEach(s => shopStock[s.id] = s.maxStock);
    TREES_DATA.forEach(t => shopStock[t.id] = t.maxStock);
    renderStore();
    toast("👑 Дэлгүүрийн бүх үр, мод дүүрлээ!");
}

function ownerGrowAllInstant() {
    const acc = getMyAccount();
    acc.plots.forEach(p => {
        if (p.itemId) {
            const meta = getPlantMeta(p.itemId, p.isTree);
            p.progress = meta.growSec;
        }
    });
    updateMyAccount(acc);
    renderGardenPlots();
    toast("👑 Бүх ургац шууд ургаж дууслаа!");
}

function ownerMutateAllRainbow() {
    const acc = getMyAccount();
    acc.plots.forEach(p => {
        if (p.itemId) p.mutation = "rainbow";
    });
    updateMyAccount(acc);
    renderGardenPlots();
    toast("🌈 Бүх ургацыг RAINBOW мутацитай болголоо!");
}

function ownerResetAccount() {
    const target = document.getElementById("admSelectTargetManage").value;
    if (!target) return;
    const accounts = getAllAccounts();
    const pass = accounts[target].password;
    accounts[target] = createDefaultAccountData(target, pass, false);
    saveAllAccounts(accounts);
    populateOwnerDropdowns();
    toast(`🔄 ${target}-ийн бүртгэлийг тэглэлээ.`);
}

function ownerDeleteAccount() {
    const target = document.getElementById("admSelectTargetManage").value;
    if (!target) return;
    const accounts = getAllAccounts();
    delete accounts[target];
    saveAllAccounts(accounts);
    populateOwnerDropdowns();
    renderPlayersPanel();
    toast(`🗑️ ${target}-ийн бүртгэлийг устгалаа.`);
}

// ==========================================
// 7. ДЭЛГЭЦ ЗУРАХ (RENDERING) БА ТУСЛАХ ФУНКЦҮҮД
// ==========================================
function getPlantMeta(id, isTree) {
    return isTree ? TREES_DATA.find(t => t.id === id) : SEEDS_DATA.find(s => s.id === id);
}

function calcPetBonuses(acc) {
    let speedBonus = 0, sellBonus = 0, mutBonus = 0;
    acc.pets.filter(p => p.equipped).forEach(p => {
        const m = PETS_DATA[p.type];
        if (m) {
            speedBonus += m.speedBonus;
            sellBonus += m.sellBonus;
            mutBonus += m.mutBonus;
        }
    });
    return { speedBonus, sellBonus, mutBonus };
}

function addPlayerXp(acc, amount) {
    acc.xp += amount;
    let req = acc.level * 100;
    while (acc.xp >= req) {
        acc.xp -= req;
        acc.level++;
        acc.tokens += 3;
        toast(`⭐ ТҮВШИН АХИЛАА! Level ${acc.level} (+3 🪙 Tokens)`);
        req = acc.level * 100;
    }
}

function applyWeather(w) {
    currentWeather = w;
    document.body.style.background = w.sky;
    document.getElementById("hudWeather").innerText = `${w.name} (${w.speed}x)`;

    const layer = document.getElementById("weatherLayer");
    layer.innerHTML = "";
    if (w.id === "rain" || w.id === "storm") {
        for (let i = 0; i < 45; i++) {
            const d = document.createElement("div");
            d.className = "drop-rain";
            d.style.left = Math.random() * 100 + "vw";
            d.style.animationDuration = (0.4 + Math.random() * 0.4) + "s";
            layer.appendChild(d);
        }
    } else if (w.id === "snow") {
        for (let i = 0; i < 40; i++) {
            const s = document.createElement("div");
            s.className = "drop-snow";
            s.style.left = Math.random() * 100 + "vw";
            s.style.animationDuration = (2 + Math.random() * 2) + "s";
            layer.appendChild(s);
        }
    }
}

function switchRightTab(tab, btn) {
    document.querySelectorAll(".side-panel:last-child .nav-tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("right-bag").style.display = tab === "bag" ? "block" : "none";
    document.getElementById("right-pets").style.display = tab === "pets" ? "flex" : "none";
    document.getElementById("right-quests").style.display = tab === "quests" ? "flex" : "none";
    document.getElementById("right-server").style.display = tab === "server" ? "flex" : "none";

    if (tab === "pets") renderPetsPanel();
    if (tab === "quests") renderQuestsPanel();
    if (tab === "server") renderPlayersPanel();
}

function updateHud() {
    const acc = getMyAccount();
    if (!acc) return;

    document.getElementById("hudSheckles").innerText = acc.sheckles.toLocaleString();
    document.getElementById("hudTokens").innerText = acc.tokens.toLocaleString();
    document.getElementById("hudLevel").innerText = acc.level;
    document.getElementById("hudXp").innerText = acc.xp;
    document.getElementById("hudMaxXp").innerText = acc.level * 100;

    const expandCost = acc.plotCount * 100;
    const expBtn = document.getElementById("btnExpandGarden");
    expBtn.innerText = acc.plotCount >= 36 ? "✅ Дээд хэмжээ" : `➕ Талбай тэлэх (¢${expandCost.toLocaleString()})`;

    if (handSelection.category === "seeds") {
        const s = SEEDS_DATA.find(x => x.id === handSelection.id);
        document.getElementById("activeHandText").innerText = `${s.icon} ${s.name}`;
    } else if (handSelection.category === "trees") {
        const t = TREES_DATA.find(x => x.id === handSelection.id);
        document.getElementById("activeHandText").innerText = `${t.treeIcon} ${t.name}`;
    } else {
        const g = GEAR_DATA.find(x => x.id === handSelection.id);
        document.getElementById("activeHandText").innerText = `${g.icon} ${g.name}`;
    }
}

function renderGardenPlots() {
    const accounts = getAllAccounts();
    const targetAcc = accounts[viewingUser] || getMyAccount();
    if (!targetAcc) return;

    document.getElementById("gardenTitleText").innerText = viewingUser === currentUser
        ? `🏡 Миний Цэцэрлэг (${targetAcc.plotCount} хөрс)`
        : `👀 ${targetAcc.username}-ийн Цэцэрлэг`;

    const grid = document.getElementById("soilGrid");
    grid.innerHTML = "";

    targetAcc.plots.forEach((plot, idx) => {
        const tile = document.createElement("div");
        tile.className = "plot-tile";
        if (plot.wet) tile.classList.add("is-wet");
        tile.onclick = () => clickSoilTile(idx);

        let sprinklerHtml = "";
        if (plot.sprinkler === "basic") sprinklerHtml = `<span class="tree-tag">💦 1.5x</span>`;
        if (plot.sprinkler === "godly") sprinklerHtml = `<span class="tree-tag">⛲ 2.5x</span>`;

        if (!plot.itemId) {
            tile.innerHTML = `${sprinklerHtml}<span style="color:#bcaaa4; font-size:0.75rem; font-weight:700;">Хоосон хөрс</span>`;
        } else {
            const meta = getPlantMeta(plot.itemId, plot.isTree);
            const pct = Math.min(100, (plot.progress / meta.growSec) * 100);
            const ready = pct >= 100;

            tile.classList.add("occupied");
            if (plot.isTree) tile.classList.add("is-tree");
            if (ready) tile.classList.add("harvestable");

            const mutInfo = MUTATIONS_INFO[plot.mutation];
            if (mutInfo.css) tile.classList.add(mutInfo.css);

            const mutHtml = plot.mutation !== "none" ? `<span class="mut-pill ${mutInfo.pill}">${mutInfo.label}</span>` : "";
            const treeBadge = plot.isTree ? `<span class="tree-tag">🌳 Мод</span>` : sprinklerHtml;

            let emoji = "";
            if (plot.isTree) {
                emoji = ready ? `${meta.treeIcon}${meta.icon}` : meta.treeIcon;
            } else {
                emoji = ready ? meta.icon : (pct > 50 ? "🌿" : meta.sprout);
            }

            const kgText = (meta.baseKg * plot.kgMult).toFixed(2);

            tile.innerHTML = `
                ${treeBadge}
                ${mutHtml}
                <div class="plant-emoji">${emoji}</div>
                <div class="kg-label">${kgText} кг</div>
                <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
            `;
        }
        grid.appendChild(tile);
    });
}

function renderBagPanel() {
    const acc = getMyAccount();
    document.getElementById("bagTotalCount").innerText = acc.bag.length;
    const grid = document.getElementById("bagItemsGrid");
    grid.innerHTML = "";

    if (acc.bag.length === 0) {
        grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:#94a3b8; padding:20px;">Цүнх хоосон байна.</p>`;
        return;
    }

    acc.bag.forEach(item => {
        const mutInfo = MUTATIONS_INFO[item.mutation];
        const badge = item.mutation !== "none" ? `<span class="mut-pill ${mutInfo.pill}">${mutInfo.label}</span>` : "";
        const card = document.createElement("div");
        card.className = "bag-item";
        card.innerHTML = `
            ${badge}
            <div style="font-size:2rem;">${item.icon}</div>
            <div style="font-weight:800; font-size:0.88rem;">${item.name}</div>
            <div style="font-size:0.74rem; color:#64748b;">Жин: ${item.kg} кг</div>
            <button class="btn-sell-item" onclick="sellSingleBagItem(${item.uid})">Зарах (¢${item.price.toLocaleString()})</button>
        `;
        grid.appendChild(card);
    });
}

function renderPetsPanel() {
    const acc = getMyAccount();
    const box = document.getElementById("petListContainer");
    box.innerHTML = "";

    if (acc.pets.length === 0) {
        box.innerHTML = `<p style="color:#94a3b8; text-align:center;">Танд одоогоор амьтан алга.</p>`;
        return;
    }

    acc.pets.forEach(p => {
        const meta = PETS_DATA[p.type];
        const row = document.createElement("div");
        row.className = "list-card";
        row.innerHTML = `
            <div style="display:flex; align-items:center; gap:10px;">
                <span style="font-size:1.9rem;">${meta.icon}</span>
                <div>
                    <div style="font-weight:800;">${meta.name}</div>
                    <div style="font-size:0.75rem; color:#27ae60;">${meta.desc}</div>
                </div>
            </div>
            <button class="action-btn" style="background:${p.equipped ? "#27ae60" : "#95a5a6"};" onclick="togglePetEquip(${p.uid})">
                ${p.equipped ? "Дагуулсан" : "Сонгох"}
            </button>
        `;
        box.appendChild(row);
    });
}

function renderQuestsPanel() {
    const acc = getMyAccount();
    const box = document.getElementById("questListContainer");
    box.innerHTML = "";

    QUESTS_TEMPLATE.forEach(q => {
        const st = acc.quests[q.id];
        const done = st.progress >= q.target;
        const row = document.createElement("div");
        row.className = "list-card";
        row.innerHTML = `
            <div>
                <div style="font-weight:800; font-size:0.88rem;">${q.title}</div>
                <div style="font-size:0.75rem; color:#64748b;">Явц: ${st.progress} / ${q.target} | Шагнал: +${q.rewardTokens} 🪙</div>
            </div>
            <button class="action-btn" style="background:${st.claimed ? "#95a5a6" : (done ? "#f39c12" : "#cbd5e1")};" 
                ${!done || st.claimed ? "disabled" : ""} onclick="claimQuestReward('${q.id}')">
                ${st.claimed ? "Авсан" : (done ? "Авах" : "Дутуу")}
            </button>
        `;
        box.appendChild(row);
    });
}

function renderPlayersPanel() {
    const accounts = getAllAccounts();
    const box = document.getElementById("playerListContainer");
    box.innerHTML = "";

    Object.values(accounts).forEach(acc => {
        const row = document.createElement("div");
        row.className = "list-card";
        const ownerTag = acc.isOwner ? `<span class="owner-badge">👑 OWNER</span>` : "";
        row.innerHTML = `
            <div>
                <div style="font-weight:800;">👤 ${acc.username} ${ownerTag}</div>
                <div style="font-size:0.75rem; color:#64748b;">Lvl ${acc.level} | ¢${acc.sheckles.toLocaleString()}</div>
            </div>
            <button class="action-btn" style="background:#3498db;" onclick="visitPlayerGarden('${acc.username}')">
                👀 Зочлох
            </button>
        `;
        box.appendChild(row);
    });
}

function refreshEverything() {
    updateHud();
    renderStore();
    renderGardenPlots();
    renderBagPanel();
}

function toast(msg) {
    const stack = document.getElementById("notifyStack");
    const el = document.createElement("div");
    el.className = "notify-item";
    el.innerText = msg;
    stack.appendChild(el);
    setTimeout(() => {
        el.style.opacity = "0";
        setTimeout(() => el.remove(), 300);
    }, 2600);
}

// ==========================================
// 8. ҮНДСЭН ТОГЛООМЫН ТАЙМЕРҮҮД
// ==========================================
// Ургамал ба Жимсний мод ургах цикл (0.5 сек тутамд)
setInterval(() => {
    if (!currentUser) return;
    const acc = getMyAccount();
    if (!acc) return;

    const petSpeed = calcPetBonuses(acc).speedBonus;
    let changed = false;

    acc.plots.forEach(plot => {
        if (plot.itemId) {
            const meta = getPlantMeta(plot.itemId, plot.isTree);
            if (plot.progress < meta.growSec) {
                let mult = currentWeather.speed + petSpeed;
                if (plot.wet) mult += 0.25;
                if (plot.sprinkler === "basic") mult += 0.5;
                if (plot.sprinkler === "godly") mult += 1.5;

                plot.progress += 0.5 * mult;
                changed = true;
            }
        }
    });

    if (changed) {
        updateMyAccount(acc);
        if (viewingUser === currentUser) renderGardenPlots();
    }
}, 500);

// Дэлгүүрийн нөөц шинэчлэх цаг (1 сек тутамд)
setInterval(() => {
    if (!currentUser) return;
    restockSeconds--;
    if (restockSeconds <= 0) {
        restockSeconds = 180;
        restockStore();
        toast("🔄 Дэлгүүрийн үр болон модны нөөц шинэчлэгдлээ!");
    }
    const mins = String(Math.floor(restockSeconds / 60)).padStart(2, "0");
    const secs = String(restockSeconds % 60).padStart(2, "0");
    document.getElementById("storeCountdown").innerText = `${mins}:${secs}`;
}, 1000);

// Санамсаргүй цаг агаар солих (50 сек тутамд)
setInterval(() => {
    if (!currentUser) return;
    const nextW = WEATHER_TYPES[Math.floor(Math.random() * WEATHER_TYPES.length)];
    applyWeather(nextW);
}, 50000);

// Өмнө нь нэвтэрсэн байсан бол шууд оруулах
window.onload = () => {
    const savedSession = localStorage.getItem("gag_active_session");
    const accounts = getAllAccounts();
    if (savedSession && accounts[savedSession]) {
        loginSuccess(savedSession);
    }
};
