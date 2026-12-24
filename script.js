const SCI_CHAPTERS = [
  { id: 1, tag: "chem", branch: "Chemistry", title: "Chemical Reactions & Equations", def: "Atoms rearrange to form new substances; mass stays balanced.", key: "2Mg + O₂ → 2MgO | Combination, Decomposition, Displacement, Redox", trap: "Oxidation = gain of O / loss of H; Reduction = loss of O / gain of H." },
  { id: 2, tag: "chem", branch: "Chemistry", title: "Acids, Bases and Salts", def: "Acids release H⁺(aq); bases release OH⁻(aq). Measured on pH 0–14.", key: "Acid + Base → Salt + H₂O | Bleaching Powder: CaOCl₂ | Plaster of Paris: CaSO₄·½H₂O", trap: "Dry HCl gas does NOT turn dry litmus red — water is needed to form H⁺ ions." },
  { id: 3, tag: "chem", branch: "Chemistry", title: "Metals and Non-metals", def: "Metals lose electrons (basic oxides); non-metals gain electrons (acidic oxides).", key: "Reactivity: K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Ag > Au", trap: "Al₂O₃ and ZnO are amphoteric oxides (react with BOTH acids and bases)." },
  { id: 4, tag: "chem", branch: "Chemistry", title: "Carbon and its Compounds", def: "Carbon forms strong covalent bonds due to tetravalency and catenation.", key: "Alkanes CₙH₂ₙ₊₂ | Alkenes CₙH₂ₙ | Alkynes CₙH₂ₙ₋₂ | Ethanol → Ethanoic acid", trap: "Homologous series members differ by –CH₂– unit (14 u mass)." },
  { id: 5, tag: "bio", branch: "Biology", title: "Life Processes", def: "Essential maintenance processes: Nutrition, Respiration, Transportation, Excretion.", key: "6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O | Nephron = functional unit of kidney", trap: "Double circulation in humans prevents mixing of oxygenated & deoxygenated blood." },
  { id: 6, tag: "bio", branch: "Biology", title: "Control and Coordination", def: "Nervous system (fast electrical) + Endocrine hormones (slow chemical).", key: "Reflex arc: Receptor → Sensory → Spinal cord → Motor → Effector | Auxin, Insulin", trap: "Phototropism bends shoots toward light because auxin collects on the SHADY side." },
  { id: 7, tag: "bio", branch: "Biology", title: "How do Organisms Reproduce?", def: "Asexual (fission, budding, spore) vs Sexual reproduction (variation + DNA copying).", key: "Pollination → Fertilization → Zygote → Embryo → Seed (ovule) & Fruit (ovary)", trap: "Ovary develops into FRUIT; Ovule develops into SEED." },
  { id: 8, tag: "bio", branch: "Biology", title: "Heredity", def: "Passing of traits via DNA/genes from parents to offspring.", key: "Mendel F2 Monohybrid: 3:1 (phenotype), 1:2:1 (genotype) | Dihybrid: 9:3:3:1", trap: "Sex of a human child is determined solely by the father's sperm (X or Y)." },
  { id: 9, tag: "phy", branch: "Physics", title: "Light – Reflection and Refraction", def: "Mirrors reflect light; lenses refract light to form real or virtual images.", key: "Mirror: 1/v + 1/u = 1/f | Lens: 1/v − 1/u = 1/f | Power P = 1/f (in m, unit D)", trap: "Sign convention: u is ALWAYS negative. Concave lens always forms virtual, erect, diminished image." },
  { id: 10, tag: "phy", branch: "Physics", title: "The Human Eye & Colourful World", def: "Eye lens adjusts focal length (accommodation) to focus on retina.", key: "Myopia → Concave lens | Hypermetropia → Convex lens | Dispersion: VIBGYOR", trap: "Red scatters least (longest wavelength) — used in danger signals. Blue scatters most." },
  { id: 11, tag: "phy", branch: "Physics", title: "Electricity", def: "Flow of charge driven by potential difference (voltage).", key: "V = IR | R = ρL/A | P = VI = I²R = V²/R | 1 kWh = 3.6 × 10⁶ J", trap: "Series: same I, R_eq = R₁+R₂. Parallel: same V, 1/R_eq = 1/R₁+1/R₂." },
  { id: 12, tag: "phy", branch: "Physics", title: "Magnetic Effects of Electric Current", def: "Current creates a magnetic field around a conductor.", key: "Right-Hand Thumb Rule | Fleming's Left-Hand Rule (Force on conductor) | Solenoid", trap: "Magnetic field lines NEVER intersect each other and form closed loops." },
  { id: 13, tag: "bio", branch: "Biology", title: "Our Environment", def: "Biotic + abiotic ecosystem with unidirectional energy flow.", key: "10% Law: only 10% energy transfers per trophic level | Ozone (O₃) shields UV", trap: "Biomagnification increases toxin concentration at the TOP trophic level." }
];

const SST_CHAPTERS = [
  { id: 101, tag: "his", branch: "History", title: "The Rise of Nationalism in Europe", def: "Spread of nation-states after 1789 French Revolution & 1848 revolutions.", key: "1848 Frankfurt | 1861 Italy unified (Cavour, Garibaldi) | 1871 Germany (Bismarck)", trap: "Marianne = female allegory of France; Germania = female allegory of Germany." },
  { id: 102, tag: "his", branch: "History", title: "Nationalism in India", def: "Mass struggle against British rule led by Gandhiji via Satyagraha.", key: "1919 Jallianwala | 1920 Non-Cooperation | 1930 Dandi March (Salt) | 1931 Gandhi-Irwin", trap: "Chauri Chaura (Feb 1922) led Gandhiji to withdraw the Non-Cooperation Movement." },
  { id: 103, tag: "his", branch: "History", title: "The Making of a Global World", def: "Trade, Silk Routes, food exchange, and colonial global links.", key: "Silk Routes (Asia–Europe–Africa) | Rinderpest (1890s Africa) | Bretton Woods (1944)", trap: "Potatoes, maize, tomatoes came from the Americas to Europe & Asia." },
  { id: 104, tag: "his", branch: "History", title: "Print Culture and the Modern World", def: "Evolution from woodblock printing to Gutenberg press & mass literacy.", key: "1448 Gutenberg Bible | 1878 Vernacular Press Act (India) | Kesari (Tilak)", trap: "Vernacular Press Act 1878 empowered British govt to censor regional newspapers." },
  { id: 105, tag: "geo", branch: "Geography", title: "Resources and Development", def: "Sustainable use & planning of natural resources and soil types.", key: "Alluvial (fertile) | Black/Regur (cotton) | Red & Yellow | Laterite (leaching)", trap: "Black soil is best for cotton and holds moisture tightly." },
  { id: 106, tag: "geo", branch: "Geography", title: "Forest and Wildlife Resources", def: "Biodiversity conservation via Protected Areas & community efforts.", key: "Project Tiger (1973) | Chipko Movement | Joint Forest Management (JFM)", trap: "Reserved Forests hold the strictest protection (more than half of India's total forest area)." },
  { id: 107, tag: "geo", branch: "Geography", title: "Water Resources", def: "Freshwater scarcity, multi-purpose dams, and rainwater harvesting.", key: "Bhakra Nangal (Sutlej) | Hirakud (Mahanadi) | Bamboo drip (Meghalaya)", trap: "Rooftop rainwater harvesting is mandatory in Tamil Nadu." },
  { id: 108, tag: "geo", branch: "Geography", title: "Agriculture", def: "Primitive, intensive, and commercial farming systems in India.", key: "Rabi (Wheat, Nov–Apr) | Kharif (Rice, Jun–Oct) | Zaid (Watermelon)", trap: "Rice needs high temp (>25°C) + high rainfall (>100 cm); Wheat needs cool growing season." },
  { id: 109, tag: "geo", branch: "Geography", title: "Minerals and Energy Resources", def: "Conventional vs non-conventional energy sources & mineral belts.", key: "Iron ore (Magnetite 70% Fe) | Coal (Anthracite best) | Solar, Wind, Tidal", trap: "Ferrous minerals contain iron (Fe); Non-ferrous include copper, bauxite, lead." },
  { id: 110, tag: "geo", branch: "Geography", title: "Manufacturing Industries", def: "Secondary sector converting raw materials into finished goods.", key: "Cotton textile | Iron & Steel (Chota Nagpur plateau) | IT & Electronics (Bengaluru)", trap: "Basic industries supply raw materials to other industries (e.g., Iron & Steel)." },
  { id: 111, tag: "civ", branch: "Civics", title: "Power-sharing", def: "Sharing power prevents conflict & upholds democratic spirit.", key: "Belgium (accommodated Dutch/French) vs Sri Lanka (majoritarianism) | Horizontal/Vertical", trap: "Horizontal = Legislature, Executive, Judiciary; Vertical = Centre, State, Local." },
  { id: 112, tag: "civ", branch: "Civics", title: "Federalism", def: "Division of power between central & state governments by Constitution.", key: "Union List (Defence) | State List (Police) | Concurrent List (Education)", trap: "India is a 'holding together' federation; USA is a 'coming together' federation." },
  { id: 113, tag: "civ", branch: "Civics", title: "Political Parties", def: "Groups contesting elections to form government & shape public opinion.", key: "One-party | Two-party (USA/UK) | Multi-party (India) | National vs State parties", trap: "Anti-defection law stops MLAs/MPs from switching parties after winning elections." },
  { id: 114, tag: "civ", branch: "Civics", title: "Outcomes of Democracy", def: "Evaluates democracy on accountability, dignity, equality & growth.", key: "Accountable, Responsive & Legitimate govt | Transparency (RTI)", trap: "Democracy guarantees political equality, NOT automatic economic equality." },
  { id: 115, tag: "eco", branch: "Economics", title: "Development & Sectors of Economy", def: "Per capita income, HDI, and Primary/Secondary/Tertiary sectors.", key: "HDI = Health + Education + Income | GDP = final goods/services value in a year", trap: "Count only FINAL goods in GDP to avoid double counting intermediate goods." },
  { id: 116, tag: "eco", branch: "Economics", title: "Money, Credit & Globalisation", def: "Formal vs informal credit, RBI supervision, MNCs & trade links.", key: "SHGs (Self Help Groups) | Collateral | WTO | Foreign Trade integrates markets", trap: "RBI monitors formal sector banks (NOT moneylenders/informal lenders)." }
];

const ALL_CH = [...SCI_CHAPTERS, ...SST_CHAPTERS];

const MCQS = [
  { s: "Science", q: "Which oxide is amphoteric in nature?", o: ["Na₂O","SO₂","Al₂O₃","MgO"], a: 2, exp: "Al₂O₃ (and ZnO) react with both acids and bases." },
  { s: "Science", q: "Dry HCl gas does not change dry blue litmus paper because:", o: ["It is weak","No H⁺ ions form without water","It is basic","It is neutral"], a: 1, exp: "Acids produce H⁺ ions only in aqueous solution." },
  { s: "Science", q: "General formula of alkanes is:", o: ["CₙH₂ₙ","CₙH₂ₙ₊₂","CₙH₂ₙ₋₂","CₙHₙ"], a: 1, exp: "Saturated hydrocarbons follow CₙH₂ₙ₊₂." },
  { s: "Science", q: "Functional unit of the human kidney is:", o: ["Neuron","Alveoli","Nephron","Villi"], a: 2, exp: "Each kidney has millions of nephrons filtering blood." },
  { s: "Science", q: "Auxin bends a plant shoot toward light because it:", o: ["Collects on sunny side","Collects on shady side","Stops growth","Kills cells"], a: 1, exp: "Higher auxin on the shady side makes those cells grow longer." },
  { s: "Science", q: "In flowering plants, the fruit develops from the:", o: ["Ovule","Ovary","Petal","Anther"], a: 1, exp: "Ovary becomes fruit; ovule becomes seed." },
  { s: "Science", q: "Phenotypic ratio of Mendel's F2 monohybrid cross is:", o: ["1:2:1","3:1","9:3:3:1","2:1"], a: 1, exp: "3 tall : 1 dwarf (genotype is 1:2:1)." },
  { s: "Science", q: "A concave lens always forms an image that is:", o: ["Real & inverted","Virtual, erect & diminished","Virtual & magnified","Real & same size"], a: 1, exp: "Concave lenses diverge light, forming upright smaller virtual images." },
  { s: "Science", q: "SI unit of electrical power is:", o: ["Volt","Ohm","Watt","Joule"], a: 2, exp: "P = VI = 1 Watt (J/s)." },
  { s: "Science", q: "1 kWh is equal to how many joules?", o: ["3.6 × 10³ J","3.6 × 10⁵ J","3.6 × 10⁶ J","1000 J"], a: 2, exp: "1000 W × 3600 s = 3.6 × 10⁶ J." },
  { s: "Science", q: "Which lens corrects myopia (near-sightedness)?", o: ["Convex","Concave","Bifocal","Plane"], a: 1, exp: "Concave lens diverges rays to focus back on the retina." },
  { s: "Science", q: "Which colour of light scatters the LEAST?", o: ["Violet","Blue","Green","Red"], a: 3, exp: "Red has the longest wavelength so it scatters least." },
  { s: "Science", q: "Only what % of energy transfers to the next trophic level?", o: ["1%","10%","50%","90%"], a: 1, exp: "Lindeman's 10% energy transfer law." },
  { s: "Science", q: "Formula of Plaster of Paris is:", o: ["CaSO₄·2H₂O","CaSO₄·½H₂O","CaOCl₂","NaHCO₃"], a: 1, exp: "Hemihydrate of calcium sulphate." },
  { s: "Science", q: "Magnetic field lines around a bar magnet:", o: ["Intersect at poles","Are open curves","Form closed loops","Never curve"], a: 2, exp: "Outside N→S, inside S→N; they never intersect." },
  { s: "Science", q: "Chemical formula of bleaching powder is:", o: ["CaOCl₂","CaCO₃","Na₂CO₃","NaOH"], a: 0, exp: "Formed by passing Cl₂ over dry slaked lime Ca(OH)₂." },
  { s: "SST", q: "Who led the unification of Germany in 1871?", o: ["Garibaldi","Otto von Bismarck","Napoleon","Cavour"], a: 1, exp: "Bismarck led Prussia's 'blood and iron' policy." },
  { s: "SST", q: "Why did Gandhiji call off the Non-Cooperation Movement in 1922?", o: ["Salt Act","Chauri Chaura incident","World War II","Partition"], a: 1, exp: "Violence broke out at Chauri Chaura in Feb 1922." },
  { s: "SST", q: "Which female allegory represents France?", o: ["Germania","Britannia","Marianne","Bharat Mata"], a: 2, exp: "Marianne symbolized the French nation." },
  { s: "SST", q: "Which crop is a Rabi crop?", o: ["Rice","Maize","Wheat","Cotton"], a: 2, exp: "Wheat is sown in winter (Oct–Dec) and harvested in spring." },
  { s: "SST", q: "Black soil (Regur) is ideal for growing:", o: ["Tea","Cotton","Jute","Rice"], a: 1, exp: "Known as black cotton soil for its moisture retention." },
  { s: "SST", q: "Project Tiger was launched in:", o: ["1952","1973","1980","1992"], a: 1, exp: "Launched in 1973 to conserve tigers." },
  { s: "SST", q: "Rooftop rainwater harvesting is compulsory in which state?", o: ["Kerala","Tamil Nadu","Rajasthan","Gujarat"], a: 1, exp: "Tamil Nadu was the first state to make it mandatory." },
  { s: "SST", q: "Which is the highest quality hard coal?", o: ["Peat","Lignite","Bituminous","Anthracite"], a: 3, exp: "Anthracite has the highest carbon content." },
  { s: "SST", q: "Education falls under which list in the Indian Constitution?", o: ["Union List","State List","Concurrent List","Residuary List"], a: 2, exp: "Both Centre and State can legislate on Concurrent List subjects." },
  { s: "SST", q: "India is an example of which type of federation?", o: ["Coming together","Holding together","Unitary","Confederation"], a: 1, exp: "Central government tends to be more powerful than states." },
  { s: "SST", q: "Belgium successfully solved ethnic tension through:", o: ["Majoritarianism","Power-sharing","Military rule","Partition"], a: 1, exp: "Equal Dutch/French representation and community government." },
  { s: "SST", q: "Who supervises the formal sector loans in India?", o: ["SBI","WTO","RBI","NABARD"], a: 2, exp: "Reserve Bank of India monitors formal banks & cooperatives." },
  { s: "SST", q: "GDP counts the value of:", o: ["All goods","Intermediate goods only","Final goods & services","Exports only"], a: 2, exp: "Counting only final goods prevents double counting." },
  { s: "SST", q: "Vernacular Press Act was passed in:", o: ["1857","1878","1905","1919"], a: 1, exp: "Passed in 1878 to censor vernacular Indian newspapers." },
  { s: "SST", q: "Which plateau is known for iron & steel concentration?", o: ["Deccan","Malwa","Chota Nagpur","Meghalaya"], a: 2, exp: "Rich in iron ore, coal, and cheap labour." },
  { s: "SST", q: "Dandi March (Salt Satyagraha) started in:", o: ["1919","1922","1930","1942"], a: 2, exp: "Launched in March 1930 against the salt tax." }
];

const tBtn = document.getElementById("themeBtn");
tBtn.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  tBtn.textContent = next === "dark" ? "☀️" : "🌙";
});

document.querySelectorAll(".tab-btn").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".tab-btn").forEach(x => x.classList.remove("active"));
  document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
  b.classList.add("active");
  document.getElementById("panel-" + b.dataset.tab).classList.add("active");
}));

let sciBranch = "All", sstBranch = "All";
function renderFilters(containerId, items, active, cb) {
  const box = document.getElementById(containerId);
  box.innerHTML = items.map(x => `<button class="pill-btn ${x===active?'active':''}" data-f="${x}">${x}</button>`).join("");
  box.querySelectorAll("[data-f]").forEach(b => b.addEventListener("click", () => { cb(b.dataset.f); renderFilters(containerId, items, b.dataset.f, cb); }));
}
function cardHTML(c) {
  return `<article class="card"><div class="card-top"><div><span class="sub-tag tag-${c.tag}">${c.branch}</span><div class="card-title">${c.title}</div></div><button class="play-btn" data-play="${c.id}" title="Play Visual">▶</button></div><p class="card-def">${c.def}</p><div class="card-key">${c.key}</div><div class="card-trap"><strong>Trap:</strong> ${c.trap}</div></article>`;
}
function renderSci() {
  const q = document.getElementById("sciSearch").value.trim().toLowerCase();
  const list = SCI_CHAPTERS.filter(c => (sciBranch === "All" || c.branch === sciBranch) && (!q || c.title.toLowerCase().includes(q) || c.def.toLowerCase().includes(q)));
  const g = document.getElementById("sciGrid"); g.innerHTML = list.map(cardHTML).join("");
  g.querySelectorAll("[data-play]").forEach(b => b.addEventListener("click", () => openModal(Number(b.dataset.play))));
}
function renderSst() {
  const q = document.getElementById("sstSearch").value.trim().toLowerCase();
  const list = SST_CHAPTERS.filter(c => (sstBranch === "All" || c.branch === sstBranch) && (!q || c.title.toLowerCase().includes(q) || c.def.toLowerCase().includes(q)));
  const g = document.getElementById("sstGrid"); g.innerHTML = list.map(cardHTML).join("");
  g.querySelectorAll("[data-play]").forEach(b => b.addEventListener("click", () => openModal(Number(b.dataset.play))));
}
renderFilters("sciFilters", ["All","Chemistry","Biology","Physics"], sciBranch, v => { sciBranch = v; renderSci(); });
renderFilters("sstFilters", ["All","History","Geography","Civics","Economics"], sstBranch, v => { sstBranch = v; renderSst(); });
document.getElementById("sciSearch").addEventListener("input", renderSci);
document.getElementById("sstSearch").addEventListener("input", renderSst);
renderSci(); renderSst();

let activeCh = null, animT = 0;
function openModal(id) {
  activeCh = ALL_CH.find(x => x.id === id);
  document.getElementById("mSub").textContent = activeCh.branch.toUpperCase();
  document.getElementById("mTitle").textContent = activeCh.title;
  document.getElementById("mDef").textContent = activeCh.def;
  document.getElementById("mKey").textContent = activeCh.key;
  document.getElementById("mTrap").textContent = activeCh.trap;
  document.getElementById("animModal").classList.add("open");
}
document.getElementById("mClose").addEventListener("click", () => document.getElementById("animModal").classList.remove("open"));
document.getElementById("animModal").addEventListener("click", e => { if (e.target.id === "animModal") document.getElementById("animModal").classList.remove("open"); });

function drawStage() {
  if (document.getElementById("animModal").classList.contains("open") && activeCh) {
    animT += 0.03;
    const c = document.getElementById("stageCanvas"), ctx = c.getContext("2d");
    const W = c.width, H = c.height, cx = W/2, cy = H/2;
    ctx.clearRect(0, 0, W, H);
    const colMap = { chem:"#38bdf8", bio:"#22c55e", phy:"#a78bfa", his:"#f59e0b", geo:"#2dd4bf", civ:"#fb7185", eco:"#60a5fa" };
    const col = colMap[activeCh.tag] || "#38bdf8";
    if (activeCh.id === 2) {
      const gr = ctx.createLinearGradient(90, 0, W-90, 0);
      gr.addColorStop(0,"#ef4444"); gr.addColorStop(0.5,"#22c55e"); gr.addColorStop(1,"#3b82f6");
      ctx.fillStyle = gr; ctx.fillRect(90, cy-22, W-180, 44);
      const px = 90 + (0.5 + 0.45 * Math.sin(animT*0.9)) * (W-180);
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(px, cy, 18, 0, Math.PI*2); ctx.fill();
      ctx.font = "800 18px sans-serif"; ctx.textAlign = "center"; ctx.fillText("pH " + ((px - 90) / (W-180) * 14).toFixed(1), px, cy - 38);
      ctx.fillStyle = "#cbd5e1"; ctx.font = "700 13px sans-serif";
      ctx.fillText("Acidic (0–6.9)", 140, cy + 52); ctx.fillText("Neutral (7)", cx, cy + 52); ctx.fillText("Basic (7.1–14)", W-140, cy + 52);
    } else if (activeCh.id === 9) {
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx + 220, cy, 190, Math.PI - 0.52, Math.PI + 0.52); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.4)"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(60, cy); ctx.lineTo(W-60, cy); ctx.stroke();
      const rx = 100 + ((animT * 90) % 210);
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(100, cy-48); ctx.lineTo(cx+32, cy-48); ctx.lineTo(cx-60, cy+20); ctx.stroke();
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(rx, cy-48, 6, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "700 13px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("Parallel ray reflects through Focus (F)", cx, H - 30);
    } else if (activeCh.id === 11) {
      ctx.strokeStyle = "#a78bfa"; ctx.lineWidth = 4; ctx.strokeRect(cx-190, cy-85, 380, 170);
      for (let i = 0; i < 12; i++) {
        const f = ((animT * 0.25 + i / 12) % 1);
        let x, y;
        if (f < 0.25) { x = cx-190 + (f/0.25)*380; y = cy-85; }
        else if (f < 0.5) { x = cx+190; y = cy-85 + ((f-0.25)/0.25)*170; }
        else if (f < 0.75) { x = cx+190 - ((f-0.5)/0.25)*380; y = cy+85; }
        else { x = cx-190; y = cy+85 - ((f-0.75)/0.25)*170; }
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI*2); ctx.fill();
      }
      ctx.fillStyle = "#fff"; ctx.font = "800 22px sans-serif"; ctx.textAlign = "center"; ctx.fillText("V = I × R", cx, cy + 6);
    } else {
      for (let r = 0; r < 3; r++) {
        ctx.strokeStyle = col + "55"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, 55 + r*40 + Math.sin(animT + r)*6, 0, Math.PI*2); ctx.stroke();
      }
      for (let i = 0; i < 5; i++) {
        const a = animT * (0.7 + i*0.12) + i * 1.25;
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx + Math.cos(a)*(80+(i%2)*45), cy + Math.sin(a)*(50+(i%2)*25), 9, 0, Math.PI*2); ctx.fill();
      }
      ctx.fillStyle = "#0b1426"; ctx.strokeStyle = col; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, 46, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.font = "800 13px sans-serif"; ctx.textAlign = "center"; ctx.fillText(activeCh.branch.toUpperCase(), cx, cy + 4);
      ctx.fillStyle = "#cbd5e1"; ctx.font = "700 13px sans-serif"; ctx.fillText(activeCh.key.split("|")[0].trim(), cx, H - 28);
    }
  }
  requestAnimationFrame(drawStage);
}
requestAnimationFrame(drawStage);

let mcqFilter = "All", rightC = 0, wrongC = 0, ans = {};
function renderMcqs() {
  const list = MCQS.filter(q => mcqFilter === "All" || q.s === mcqFilter);
  document.getElementById("mcqScore").textContent = `Correct: ${rightC} • Wrong: ${wrongC}`;
  document.getElementById("mcqList").innerHTML = list.map((q, idx) => `<div class="mcq-card"><span class="sub-tag ${q.s==='Science'?'tag-chem':'tag-his'}">${q.s}</span><p class="mcq-q">${idx+1}. ${q.q}</p><div class="opts">${q.o.map((op, oi) => `<button class="opt-btn" data-orig="${MCQS.indexOf(q)}" data-oi="${oi}">${String.fromCharCode(65+oi)}. ${op}</button>`).join("")}</div><div class="sol-box" id="msol-${MCQS.indexOf(q)}"></div></div>`).join("");
  document.querySelectorAll("[data-orig]").forEach(btn => btn.addEventListener("click", () => {
    const qid = Number(btn.dataset.orig), oi = Number(btn.dataset.oi);
    if (ans[qid] !== undefined) return;
    const q = MCQS[qid], ok = oi === q.a;
    ans[qid] = ok; if (ok) rightC++; else wrongC++;
    btn.parentElement.querySelectorAll(".opt-btn").forEach((b, bi) => { if (bi === q.a) b.classList.add("correct"); else if (bi === oi && !ok) b.classList.add("wrong"); });
    const sol = document.getElementById("msol-" + qid);
    sol.className = "sol-box show " + (ok ? "good" : "bad");
    sol.innerHTML = (ok ? "<strong>Correct!</strong> " : "<strong>Wrong.</strong> ") + q.exp;
    document.getElementById("mcqScore").textContent = `Correct: ${rightC} • Wrong: ${wrongC}`;
  }));
}
renderFilters("mcqFilters", ["All","Science","SST"], mcqFilter, v => { mcqFilter = v; renderMcqs(); });
renderMcqs();

let fcI = 0, fcFlip = false;
function renderFc() {
  const c = ALL_CH[fcI];
  document.getElementById("fcTag").textContent = `${c.branch} • ${fcI+1}/${ALL_CH.length} • ${fcFlip ? 'ANSWER' : 'TAP TO FLIP'}`;
  document.getElementById("fcMain").textContent = fcFlip ? c.def : c.title;
  document.getElementById("fcSub").textContent = fcFlip ? `${c.key} | Trap: ${c.trap}` : "Recall key points, formulas or dates before flipping.";
}
document.getElementById("fcCard").addEventListener("click", () => { fcFlip = !fcFlip; renderFc(); });
document.getElementById("fcPrev").addEventListener("click", () => { fcI = (fcI - 1 + ALL_CH.length) % ALL_CH.length; fcFlip = false; renderFc(); });
document.getElementById("fcNext").addEventListener("click", () => { fcI = (fcI + 1) % ALL_CH.length; fcFlip = false; renderFc(); });
renderFc();

const chkSave = JSON.parse(localStorage.getItem("cbse10_chk") || "{}");
function renderChk() {
  document.getElementById("chkGrid").innerHTML = ALL_CH.map(c => { const k = "c" + c.id; return `<label class="chk-item ${chkSave[k]?'done':''}"><input type="checkbox" data-ck="${k}" ${chkSave[k]?'checked':''}> [${c.branch}] ${c.title}</label>`; }).join("");
  document.querySelectorAll("[data-ck]").forEach(cb => cb.addEventListener("change", () => {
    chkSave[cb.dataset.ck] = cb.checked; localStorage.setItem("cbse10_chk", JSON.stringify(chkSave));
    cb.parentElement.classList.toggle("done", cb.checked); updateChk();
  }));
  updateChk();
}
function updateChk() {
  const d = Object.values(chkSave).filter(Boolean).length;
  document.getElementById("chkText").textContent = `${d} / ${ALL_CH.length} done`;
  document.getElementById("chkBar").style.width = (d / ALL_CH.length * 100) + "%";
}
renderChk();
