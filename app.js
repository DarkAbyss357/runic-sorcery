const SOURCES = [
  { name: 'Essence', glyph: 'ᚨ', group: 'Fundamental component' },
  { name: 'Will', glyph: 'ᛏ', group: 'Fundamental component' },
  { name: 'Light', glyph: 'ᛊ', group: 'Fundamental component' },
  { name: 'Heat', glyph: 'ᚲ', group: 'Fundamental component' },
  { name: 'Darkness', glyph: 'ᛁ', group: 'Fundamental component' },
  { name: 'Force', glyph: 'ᚦ', group: 'Fundamental component' },
  { name: 'Electricity', glyph: 'ᚺ', group: 'Fundamental component' },
  { name: 'Sun', glyph: 'ᛞ', group: 'Fundamental Concept' },
  { name: 'Shadow', glyph: 'ᛉ', group: 'Fundamental Concept' },
  { name: 'True Darkness', glyph: 'ᚾ', group: 'Fundamental Concept' },
  { name: 'True Fire', glyph: 'ᚠ', group: 'Fundamental Concept' },
  { name: 'Moon', glyph: 'ᛈ', group: 'Fundamental Concept' },
  { name: 'Anger', glyph: 'ᚢ', group: 'Abstract source' },
  { name: 'Joy', glyph: 'ᚹ', group: 'Abstract source' },
  { name: 'Fear', glyph: 'ᛃ', group: 'Abstract source' }
];

const LOGIC = [
  { name: 'AND', glyph: 'ᚷ', baseCost: 2, inputs: 1, sequence: true, description: 'Adds another operation to the same casting sequence.' },
  { name: 'OR', glyph: 'ᛖ', baseCost: 3, inputs: 2, description: 'Passes a signal when any input is TRUE, allowing alternate triggers.' },
  { name: 'NOT', glyph: 'ᛇ', baseCost: 3, inputs: 1, description: 'Inverts an input so a spell can trigger when a condition is absent.' },
  { name: 'THEN', glyph: 'ᛏ', baseCost: 2, inputs: 1, sequence: true, description: 'Starts the next rune after the incoming operation completes.' }
];

const CONDITIONS = [
  { name: 'Shape', glyph: 'ᛒ', baseCost: 5, description: 'Shapes the payload. Each strength covers 5 square feet.' },
  { name: 'Contain', glyph: 'ᛜ', baseCost: 6, description: 'Holds the payload until it is released. Each full 10 strength adds one round to the hold.' },
  { name: 'Aim', glyph: 'ᛗ', baseCost: 4, description: 'Selects one target at positive strength, plus one per full 10 strength. Any damage is shared among the targets.' },
  { name: 'Propel', glyph: 'ᚱ', baseCost: 5, description: 'Moves the payload. Each strength adds 2 feet of range.' },
  { name: 'Impact', glyph: 'ᛟ', baseCost: 4, description: 'Sends a signal on contact. Each 5 strength adds one foot of trigger reach.' },
  { name: 'Burst', glyph: 'ᛚ', baseCost: 6, description: 'Releases the payload immediately or after a delay. Each full 10 strength grants one round of optional delay.' }
];

const KEY_GROUPS = [
  { name: 'Elements', glyph: 'ᚠ', keys: [
    ["Fire",10,"Ignites combustible material and burns targets.",20,2],
    ["True Fire",12,"Burns through ordinary flame protection. Use the GM’s ruling for magical wards.",20,4],
    ["Water",7,"Creates a flow that douses flames, wets surfaces, or fills a vessel."],
    ["Air",6,"Creates a current that ventilates a space or stirs loose objects."],
    ["Earth",8,"Raises loose soil into cover, a berm, or a shallow barrier."],
    ["Ice",9,"Freezes surfaces and forms shards that cut on contact.",12,2],
    ["Lightning",11,"Discharges a shock along the spell’s routed path.",20,2],
    ["Steam",9,"Creates a hot cloud that scalds and obscures vision.",8,2],
    ["Smoke",7,"Lays a screen that obscures sight."],
    ["Ash",6,"Coats surfaces and reveals footprints or invisible movement through the dust."],
    ["Magma",13,"Creates molten rock that burns on contact and hardens into an obstacle.",20,3]
  ] },
  { name: 'Light and sound', glyph: 'ᛊ', keys: [
    ["Light",5,"Illuminates an area and reveals visible details."],
    ["Sound",6,"Produces an audible tone, voice, or signal."],
    ["Darkness",8,"Suppresses ordinary light in the affected area."],
    ["Shadow",7,"Deepens existing shadows for concealment."],
    ["Echo",5,"Repeats a sound from a chosen direction."],
    ["Silence",8,"Muffles sound passing through the affected area."],
    ["Color",4,"Changes an object’s visible hue for markings or disguise."],
    ["Glow",5,"Marks a target with soft, persistent light."],
    ["Reflection",8,"Makes a surface mirrorlike for observation or redirecting light."],
    ["Vibration",8,"Shakes brittle objects or rattles a target with repeated pulses.",8,2]
  ] },
  { name: 'Weather and sky', glyph: 'ᛞ', keys: [
    ["Rain",7,"Wets an area and puts out small exposed flames."],
    ["Snow",7,"Covers the ground and makes tracks visible."],
    ["Hail",9,"Bombards the area with hard pellets of ice.",10,2],
    ["Fog",7,"Obscures sight across a broad area."],
    ["Mist",5,"Raises a thin veil that softens silhouettes and dampens surfaces."],
    ["Wind",8,"Pushes loose objects and disperses gas or fog."],
    ["Thunder",10,"Creates a concussive report that can stagger targets.",12,2],
    ["Dust",5,"Coats an area in powder that reveals airflow and disturbs vision."],
    ["Sunlight",9,"Floods an area with daylight for visibility and sunlight-sensitive effects."],
    ["Moonlight",6,"Provides dim light suitable for navigation and moon-linked rites."]
  ] },
  { name: 'Stone and metal', glyph: 'ᚦ', keys: [
    ["Stone",9,"Forms dense cover or a blunt projectile.",12,2],
    ["Sand",6,"Fills gaps and makes footing loose."],
    ["Clay",6,"Creates a moldable seal, plug, or anchor."],
    ["Salt",5,"Lays a warding line or preserves perishable material."],
    ["Glass",8,"Makes a clear pane or cutting fragments.",10,2],
    ["Crystal",9,"Forms a focus that channels light or supports a rigid structure."],
    ["Iron",9,"Forms a heavy tool, restraint, or blunt strike.",12,2],
    ["Copper",7,"Creates a conductive path or flexible fitting."],
    ["Silver",10,"Creates a silvered edge or projectile for creatures susceptible to silver.",12,2],
    ["Gold",8,"Forms a soft, corrosion-resistant seal or contact."]
  ] },
  { name: 'Plants and fungi', glyph: 'ᛒ', keys: [
    ["Wood",7,"Forms cover, braces, handles, or a small platform."],
    ["Vine",8,"Grows flexible tendrils to bind or climb."],
    ["Thorn",9,"Creates barbs that puncture targets or deter passage.",10,2],
    ["Root",7,"Anchors a surface or entangles movement near the ground."],
    ["Leaf",4,"Creates light cover or a marker carried by air."],
    ["Flower",5,"Creates a conspicuous bloom to mark a place or attract pollinators."],
    ["Seed",5,"Plants a dormant growth for later cultivation."],
    ["Pollen",6,"Marks surfaces with tiny grains that reveal passage."],
    ["Spore",8,"Spreads fungal growth on a suitable surface."],
    ["Moss",5,"Cushions impacts and softens footsteps."]
  ] },
  { name: 'Body and life', glyph: 'ᛗ', keys: [
    ["Blood",8,"Creates a visible blood trail or a trace for sympathetic magic."],
    ["Bone",9,"Forms rigid splints or piercing fragments.",10,2],
    ["Flesh",10,"Creates living tissue to patch a wound or graft a surface. Healing is adjudicated by the GM."],
    ["Breath",7,"Supplies breathable air to a creature or enclosed pocket."],
    ["Feather",5,"Cushions a fall or carries a lightweight marker."],
    ["Scale",8,"Creates flexible protective plating."],
    ["Venom",11,"Applies a magical toxin that deals poison damage.",12,2],
    ["Bile",9,"Creates a corrosive magical fluid that damages on contact.",10,2],
    ["Silk",7,"Spins fine lines for nets, bindings, or rigging."],
    ["Chitin",8,"Forms lightweight shell armor or a rigid casing."]
  ] },
  { name: 'Forces', glyph: 'ᚱ', keys: [
    ["Force",10,"Delivers a blunt magical impact without a physical projectile.",12,2],
    ["Gravity",12,"Makes an area pull harder or softens a fall by reducing the pull."],
    ["Magnetism",9,"Attracts or repels nearby ferrous objects."],
    ["Pressure",10,"Compresses an area into a crushing pulse.",12,2],
    ["Friction",7,"Makes a surface grip or slip."],
    ["Inertia",10,"Resists a change in an object’s movement."],
    ["Momentum",9,"Transfers motion into a strike or shove.",12,2],
    ["Heat",9,"Raises temperature to warm, soften, or scorch.",10,2],
    ["Cold",9,"Draws out heat and numbs or freezes a target.",10,2],
    ["Electricity",10,"Energizes a conductor or shocks what it touches.",12,2]
  ] },
  { name: 'Mind and senses', glyph: 'ᚹ', keys: [
    ["Fear",9,"Induces unease or hesitation in a creature that can feel fear."],
    ["Joy",7,"Lifts morale and eases despondency."],
    ["Anger",8,"Heightens irritation or draws a creature’s attention toward a grievance."],
    ["Calm",8,"Eases panic and helps interrupt escalating agitation."],
    ["Memory",11,"Brings an existing recollection to the surface for inspection."],
    ["Dream",10,"Sends a symbolic image to a sleeping creature."],
    ["Pain",10,"Inflicts a sharp psychic sensation.",10,2],
    ["Scent",5,"Creates or masks an odor for tracking or misdirection."],
    ["Taste",4,"Changes a perceived flavor."],
    ["Touch",6,"Projects a tactile sensation such as a tap or tingling."]
  ] },
  { name: 'Arcane', glyph: 'ᛟ', keys: [
    ["Essence",9,"Makes magical residue visible for tracing or ritual work."],
    ["Spirit",11,"Makes a spirit perceptible or gives it a way to answer."],
    ["Aether",10,"Carries a brief magical signal across a gap."],
    ["Void",14,"Erodes material or magical barriers where the payload touches.",20,3],
    ["Chaos",11,"Disrupts a predictable magical pattern with interference."],
    ["Order",10,"Stabilizes an unstable magical pattern."],
    ["Time",15,"Delays a brief local change. The GM sets the limit on what can be delayed."],
    ["Space",15,"Bridges a short gap for a small object. The GM sets the destination limits."],
    ["Fortune",12,"Tilts a moment of chance, with the outcome adjudicated by the GM."],
    ["Will",10,"Reinforces concentration against interruption."]
  ] },
  { name: 'Craft materials', glyph: 'ᚷ', keys: [
    ["Oil",6,"Lubricates a mechanism or lays fuel for a separate ignition."],
    ["Wax",5,"Seals cracks or takes an impression."],
    ["Ink",4,"Writes, marks, or stains a surface."],
    ["Paper",4,"Creates a sheet for a note, pattern, or light screen."],
    ["Leather",6,"Forms a flexible strap, wrap, or pad."],
    ["Resin",7,"Bonds surfaces or seals a seam."],
    ["Tar",8,"Creates a sticky patch that hinders movement."],
    ["Ceramic",7,"Forms a heat-resistant vessel, tile, or insulating shell."],
    ["Steel",10,"Forms a sturdy blade, wedge, or cutting projectile.",12,2],
    ["Brine",6,"Creates salty water for preservation or washing away residues."]
  ] }
].map(group => ({
  ...group,
  keys: group.keys.map(([name, baseCost, description, sides, dice], index) => ({
    name,
    glyph: name === 'Fire' ? 'ᚠ' : group.glyph + 'ᚨᚢᚦᚱᚲᚷᚹᚺᚾᛁᛃ'[index],
    baseCost,
    description,
    damage: sides ? { sides, dice, threshold: 30 } : undefined
  }))
}));
const KEYS = KEY_GROUPS.flatMap(group => group.keys);
const KEY_NAMES = new Set(KEYS.map(key => key.name));
const EFFECT_RULES = new Map([...KEYS, ...CONDITIONS].map(rune => [rune.name, rune]));
const LOGIC_RULES = new Map(LOGIC.map(rune => [rune.name, rune]));

function isKey(node) {
  return node?.category === 'effect' && KEY_NAMES.has(node.name);
}

function isCondition(node) {
  return node?.category === 'effect' && !isKey(node);
}

const RUNE_PALETTES = {
  logic: { category: 'logic', runes: LOGIC },
  condition: { category: 'effect', runes: CONDITIONS },
  key: { category: 'effect', runes: KEYS }
};

const STORAGE_KEY = 'runic-array-workshop-v1';
const NS = 'http://www.w3.org/2000/svg';
let state = loadState();
let selected = [];
let boardLayout = new Map();

function logicRule(node) {
  if (node?.category !== 'logic') return undefined;
  if (node.name === 'AND' && node.andMode !== 'sequence') {
    return { inputs: 2, description: 'Passes a signal when both inputs are TRUE.' };
  }
  return LOGIC.find(rule => rule.name === (node.name === 'AND (chain)' ? 'AND' : node.name));
}

const OBELS_PER_SOURCE = 100;
function runeRule(rune) {
  return rune.category === 'logic' ? LOGIC_RULES.get(rune.name) : EFFECT_RULES.get(rune.name);
}

function catalogCost(rune) {
  return runeRule(rune)?.baseCost ?? (rune.category === 'logic' ? 2 : 5);
}

function runeBaseCost(rune) {
  const cost = Number(rune.obelCost ?? rune.baseJ);
  if (Number.isFinite(cost) && cost > 0) return cost;
  return catalogCost(rune);
}

function runeSize(rune) {
  return rune.category === 'effect' ? Math.min(4, Math.max(.25, Number(rune.size) || 1)) : 1;
}

function allocationWeight(rune) {
  const weight = Number(rune.allocationWeight ?? 1);
  return Number.isFinite(weight) && weight >= 0 && weight <= 100 ? weight : 1;
}

function damageRoll(strength, profile) {
  const equivalentDice = strength * profile.dice / profile.threshold;
  let wholeDice = Math.floor(equivalentDice);
  const averageRoll = sides => sides === 0 ? 0 : (sides + 1) / 2;
  const target = (equivalentDice - wholeDice) * averageRoll(profile.sides);
  const fractionalDie = [4, 6, 8, 10, 12, 20].filter(sides => sides <= profile.sides).reduce((closest, sides) =>
    Math.abs(averageRoll(sides) - target) < Math.abs(averageRoll(closest) - target) ? sides : closest, 0
  );
  if (fractionalDie === profile.sides) wholeDice++;
  const dice = [];
  if (wholeDice) dice.push(`${wholeDice}d${profile.sides}`);
  if (fractionalDie && fractionalDie !== profile.sides) dice.push(`1d${fractionalDie}`);
  return dice.join(' + ') || '0 damage';
}

function allocateEnergy(runes, energy) {
  const totalWeight = runes.reduce((sum, rune) => sum + allocationWeight(rune), 0);
  return runes.map(rune => {
    const assigned = totalWeight ? energy * (allocationWeight(rune) / totalWeight) : 0;
    const strength = assigned * runeSize(rune);
    const profile = isKey(rune) ? runeRule(rune)?.damage : undefined;
    return { rune, assigned, strength, damage: profile ? damageRoll(strength, profile) : '' };
  });
}

function conditionEffect(rune, strength) {
  if (!isCondition(rune)) return null;
  switch (rune.name) {
    case 'Shape': {
      const area = strength * 5;
      const radius = formatNumber(Math.sqrt(area / Math.PI));
      return { outcome: `${radius} ft blast radius`, detail: `${formatNumber(area)} ft² area`, action: `shapes the payload into a ${radius}-foot-radius area` };
    }
    case 'Propel': {
      const range = formatNumber(strength * 2);
      return { outcome: `${range} ft range`, action: `sends the payload to a point up to ${range} feet away` };
    }
    case 'Contain': {
      const rounds = Math.floor(strength / 10);
      const duration = `${rounds} round${rounds === 1 ? '' : 's'}`;
      return { outcome: `${duration} of hold`, action: rounds ? `holds the payload for up to ${duration}` : '' };
    }
    case 'Aim': {
      const count = strength > 0 ? 1 + Math.floor(strength / 10) : 0;
      const targets = `${count} target${count === 1 ? '' : 's'}`;
      return { outcome: targets, action: `aims the payload at up to ${targets}${count > 1 ? ', sharing any damage among them' : ''}` };
    }
    case 'Impact': {
      const reach = formatNumber(strength / 5);
      return { outcome: `${reach} ft trigger reach`, action: `sends a signal on contact within ${reach} feet` };
    }
    case 'Burst': {
      const rounds = Math.floor(strength / 10);
      const duration = `${rounds} round${rounds === 1 ? '' : 's'}`;
      return { outcome: `Up to ${duration} of delay`, action: rounds ? `releases the payload immediately or after a delay of up to ${duration}` : 'releases the payload immediately' };
    }
    default: return null;
  }
}

function interpretCasting(allocations, spellLinks, nodesById) {
  const output = new Map(allocations.map(item => [item.rune.id, item]));
  const outgoing = new Map();
  for (const { from, to } of spellLinks) {
    if (!outgoing.has(from)) outgoing.set(from, []);
    outgoing.get(from).push(to);
  }
  return allocations.filter(({ rune, strength }) => isKey(rune) && strength > 0 &&
    spellLinks.some(link => link.to === rune.id && link.type === 'power')).map(({ rune, damage }) => {
    const steps = [];
    const visited = new Set([rune.id]);
    const pending = [...(outgoing.get(rune.id) ?? [])].reverse().map(id => ({ id, previous: rune }));
    while (pending.length) {
      const { id, previous, gate } = pending.pop();
      if (visited.has(id)) continue;
      visited.add(id);
      const node = nodesById.get(id);
      const isLogic = node.category === 'logic';
      const strength = output.get(id)?.strength ?? 0;
      const action = strength > 0 ? conditionEffect(node, strength)?.action : '';
      if (action) {
        let lead = 'The spell';
        if (gate?.name === 'THEN') lead = previous.name === 'Impact' ? 'On the Impact signal, the spell' :
          previous.category === 'effect' && isKey(previous) ? `After creating ${previous.name}, the spell` : `After ${previous.name}, the spell`;
        if (gate?.name === 'AND') lead = logicRule(gate)?.sequence ? 'The spell also' : 'When both inputs are true, the spell';
        if (gate?.name === 'OR') lead = 'When any input is true, the spell';
        if (gate?.name === 'NOT') lead = 'When the input is false, the spell';
        steps.push(`${lead} ${action}.`);
      }
      for (const next of [...(outgoing.get(id) ?? [])].reverse()) {
        pending.push({ id: next, previous: action ? node : previous, gate: isLogic ? node : undefined });
      }
    }
    const payload = runeRule(rune)?.description || `Creates a ${rune.name} payload.`;
    const damageText = damage && damage !== '0 damage' ? `The payload deals ${damage} damage.` : '';
    return { name: rune.name, text: [payload, ...steps, damageText].filter(Boolean).join(' ') };
  });
}

function normalizeCircles(circles) {
  for (const circle of circles) {
    for (const node of circle.nodes ?? []) {
      if (node.name === 'AND (chain)' && node.category === 'logic') {
        node.name = 'AND';
        node.glyph = 'ᚷ';
        node.andMode = 'sequence';
      }
    }
  }
  return circles;
}

normalizeCircles(state.circles);

function makeCircle(index) {
  return { id: `circle-${Date.now()}-${index}`, name: `Circle ${index}`, source: null, nodes: [] };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.circles) && Array.isArray(saved.links)) return saved;
  } catch (_) {}
  return { circles: [makeCircle(1)], links: [], nextNode: 1 };
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  const status = document.getElementById('saveStatus');
  status.textContent = 'Saved in this browser';
  status.classList.remove('saving');
}

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function sourceNode(circle) {
  if (!circle.source) return null;
  return { id: `source:${circle.id}`, circleId: circle.id, name: circle.source.name, glyph: circle.source.glyph, category: 'source', fixed: true };
}

function allNodes() {
  return state.circles.flatMap(circle => [ ...(circle.source ? [sourceNode(circle)] : []), ...circle.nodes.map(node => ({ ...node, circleId: circle.id })) ]);
}

function getNode(id) { return allNodes().find(node => node.id === id); }
function getCircle(id) { return state.circles.find(circle => circle.id === id); }
function selectedCircle() { return getCircle(document.getElementById('activeCircle').value) || state.circles[0]; }

function populateSelects() {
  const active = document.getElementById('activeCircle');
  const prior = active.value;
  active.innerHTML = state.circles.map((circle, i) => `<option value="${esc(circle.id)}">${esc(circle.name)}</option>`).join('');
  if (state.circles.some(circle => circle.id === prior)) active.value = prior;
  document.getElementById('sourceSelect').innerHTML = `<option value="">Choose a source…</option>` + SOURCES.map(source => `<option value="${esc(source.name)}">${source.glyph} ${esc(source.name)} · ${esc(source.group)}</option>`).join('');
  document.getElementById('logicSelect').innerHTML = LOGIC.map(rune => `<option value="${esc(rune.name)}">${rune.glyph} ${rune.name}</option>`).join('');
  const runeOptions = runes => runes.map(rune => `<option value="${esc(rune.name)}">${rune.glyph} ${esc(rune.name)}</option>`).join('');
  document.getElementById('conditionSelect').innerHTML = runeOptions(CONDITIONS);
  document.getElementById('keySelect').innerHTML = KEY_GROUPS.map(group =>
    `<optgroup label="${esc(group.name)}">${runeOptions(group.keys)}</optgroup>`
  ).join('');
}

function addSource() {
  const circle = selectedCircle();
  const choice = SOURCES.find(source => source.name === document.getElementById('sourceSelect').value);
  if (!circle || !choice) return toast('Choose a power source first.');
  circle.source = { name: choice.name, glyph: choice.glyph, group: choice.group };
  saveAndRender();
  toast(`${choice.name} source placed in ${circle.name}.`);
}

function runeRadius(node) {
  if (node.category === 'source') return 27;
  if (node.category === 'logic') return 22;
  return 25 * runeSize(node);
}

function layoutCircle(circle) {
  const points = [{ x: 0, y: 0, radius: 27 }];
  for (const [category, radius, offset] of [['logic', 112, 0.5], ['effect', 168, 0]]) {
    const nodes = circle.nodes.filter(node => node.category === category);
    nodes.forEach((node, index) => {
      const angle = -Math.PI / 2 + (index + offset) * 2 * Math.PI / nodes.length;
      points.push({ id: node.id, x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, radius: runeRadius(node) });
    });
  }
  let scale = 1;
  for (const [index, a] of points.entries()) {
    for (const b of points.slice(index + 1)) {
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      scale = Math.max(scale, (a.radius + b.radius + 18) / distance);
    }
  }
  const extent = Math.max(196 * scale, ...points.map(point => Math.hypot(point.x, point.y) * scale + point.radius + 24));
  return { scale, extent, points: new Map(points.map(point => [point.id, point])) };
}

function addNode(palette) {
  const circle = selectedCircle();
  const { category, runes } = RUNE_PALETTES[palette];
  const select = document.getElementById(`${palette}Select`);
  const rune = runes.find(item => item.name === select.value);
  if (!circle || !rune) return;
  const node = { id: `node-${state.nextNode++}`, category, name: rune.name, glyph: rune.glyph, size: 1, requiredAffinity: '', description: rune.description };
  if (category === 'logic' && rune.name === 'AND') node.andMode = 'sequence';
  circle.nodes.push(node);
  selected = [node.id];
  saveAndRender();
  toast(`${rune.name} rune added to ${circle.name}.`);
}

function removeSelected() {
  if (!selected.length) return toast('Select a rune to remove.');
  const remove = new Set(selected);
  for (const circle of state.circles) {
    if (circle.source && remove.has(`source:${circle.id}`)) circle.source = null;
    circle.nodes = circle.nodes.filter(node => !remove.has(node.id));
  }
  state.links = state.links.filter(link => !remove.has(link.from) && !remove.has(link.to));
  selected = [];
  saveAndRender();
}

function connectSelected() {
  if (selected.length !== 2) return toast('Select exactly two runes to connect.');
  const [from, to] = selected.map(getNode);
  if (!from || !to || from.id === to.id) return toast('Those runes cannot be connected.');
  const type = document.getElementById('linkType').value;
  if (type === 'power' && (from.category !== 'source' || (to.category !== 'source' && !(isKey(to) && from.circleId === to.circleId)))) return toast('Use Power from a source to a Key in its circle, or link two sources to pool Obels.');
  if (type === 'affinity' && (from.category !== 'source' || to.category === 'source')) return toast('Affinity links run from a source rune to a logic or effect rune.');
  if (type === 'signal' && to.category !== 'logic' && !(from.category === 'logic' && isCondition(to))) return toast('Any rune can send a signal to logic. Logic can send a signal to a Condition.');
  const duplicate = state.links.some(link => link.from === from.id && link.to === to.id && link.type === type);
  if (duplicate) return toast('That link already exists.');
  state.links.push({ id: `link-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`, from: from.id, to: to.id, type });
  selected = [];
  saveAndRender();
  toast(`${type[0].toUpperCase()}${type.slice(1)} link added.`);
}

function svgEl(tag, attrs = {}, text = null) {
  const element = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, String(value));
  if (text !== null) element.textContent = text;
  return element;
}

function nodePosition(node) {
  const { cx, cy, scale, points } = boardLayout.get(node.circleId);
  const point = points.get(node.id);
  return { x: cx + (point?.x ?? 0) * scale, y: cy + (point?.y ?? 0) * scale };
}

function renderBoard({ refreshInspector = true } = {}) {
  const board = document.getElementById('board');
  boardLayout = new Map();
  let nextX = 29;
  let height = 500;
  for (const circle of state.circles) {
    const layout = layoutCircle(circle);
    layout.cx = nextX + layout.extent;
    layout.cy = 39 + layout.extent;
    nextX += 2 * layout.extent + 78;
    height = Math.max(height, layout.cy + layout.extent + 40);
    boardLayout.set(circle.id, layout);
  }
  const width = Math.max(670, nextX);
  board.setAttribute('viewBox', `0 0 ${width} ${height}`);
  board.setAttribute('width', width);
  board.setAttribute('height', height);
  board.innerHTML = `<defs>
    <marker id="arrow-signal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#6fbca8" /></marker>
    <marker id="arrow-effect" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#e48a5a" /></marker>
    <marker id="arrow-affinity" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#ad9fe6" /></marker>
    <marker id="arrow-power" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d6a94f" /></marker>
  </defs>`;

  state.circles.forEach((circle, i) => {
    const { cx, cy, scale } = boardLayout.get(circle.id);
    const group = svgEl('g', { 'data-circle': circle.id, 'aria-hidden': 'true' });
    group.append(svgEl('text', { x: cx, y: 24, class: 'circle-name' }, circle.name));
    // Engraved bezel: an outer band with degree ticks, heavier every 30°.
    group.append(svgEl('circle', { cx, cy, r: 196 * scale, class: 'circle-outline' }));
    group.append(svgEl('circle', { cx, cy, r: 185 * scale, class: 'circle-outline-inner' }));
    for (let deg = 0; deg < 360; deg += 6) {
      const major = deg % 30 === 0;
      const a = deg * Math.PI / 180;
      const r1 = 185 * scale, r2 = (major ? 196 : 190) * scale;
      group.append(svgEl('line', { x1: cx + Math.cos(a) * r1, y1: cy + Math.sin(a) * r1, x2: cx + Math.cos(a) * r2, y2: cy + Math.sin(a) * r2, class: `tick${major ? ' major' : ''}` }));
    }
    group.append(svgEl('circle', { cx, cy, r: 168 * scale, class: 'ring effect-ring' }));
    group.append(svgEl('circle', { cx, cy, r: 112 * scale, class: 'ring logic-ring' }));
    group.append(svgEl('circle', { cx, cy, r: 52, class: 'source-well' }));
    group.append(svgEl('circle', { cx, cy, r: 52, class: 'ring source-ring' }));
    // Ring names follow the lower arc of each ring, reading left to right.
    const ringLabels = [['Effect ring', 'effect', 152 * scale], ['Logic ring', 'logic', 97 * scale]];
    if (!circle.source) ringLabels.push(['Source', 'source', 40]);
    ringLabels.forEach(([label, kind, r]) => {
      const pathId = `arc-${kind}-${i}`;
      group.append(svgEl('path', { id: pathId, d: `M ${cx - r} ${cy} A ${r} ${r} 0 0 0 ${cx + r} ${cy}`, fill: 'none' }));
      const text = svgEl('text', { class: `ring-label ${kind}` });
      const tp = svgEl('textPath', { href: `#${pathId}`, startOffset: '50%', 'text-anchor': 'middle' }, label);
      text.append(tp);
      group.append(text);
    });
    board.append(group);
    if (circle.source) renderNode(board, sourceNode(circle), true);
    else {
      const g = svgEl('g', { class: 'source-empty', tabindex: 0, role: 'button', 'aria-label': `Choose a source for ${circle.name}` });
      g.append(svgEl('circle', { cx, cy, r: 27, class: 'source-placeholder' }));
      g.append(svgEl('text', { x: cx, y: cy, class: 'source-plus' }, '+'));
      g.addEventListener('click', () => { document.getElementById('activeCircle').value = circle.id; document.getElementById('sourceSelect').focus(); toast(`Choose a source, then press Place for ${circle.name}.`); });
      board.append(g);
    }
    circle.nodes.forEach(node => renderNode(board, { ...node, circleId: circle.id }, false));
  });

  for (const link of state.links) renderLink(board, link);
  updateAnalyzer();
  if (refreshInspector) renderInspector();
  updateSelectionNote();
}

function renderNode(board, node, isSource) {
  const pos = nodePosition(node);
  const r = runeRadius(node);
  const classes = ['node', node.category, ...(selected.includes(node.id) ? ['selected'] : [])].join(' ');
  const g = svgEl('g', { class: classes, 'data-node-id': node.id, tabindex: 0, role: 'button', 'aria-label': `${node.category}: ${node.name}` });
  g.append(svgEl('circle', { cx: pos.x, cy: pos.y, r: r + 6, class: 'node-halo' }));
  g.append(svgEl('circle', { cx: pos.x, cy: pos.y, r, class: 'node-bg' }));
  g.append(svgEl('text', { x: pos.x, y: pos.y, class: 'node-glyph', 'font-size': Math.min(24, r * .9) }, node.glyph));
  if (!isSource) {
    const size = Number(node.size) || 1;
    const sizeText = node.category === 'effect' && size !== 1 ? ` ×${formatNumber(size)}` : '';
    g.append(svgEl('text', { x: pos.x, y: pos.y + r + 12, class: 'node-label' }, `${node.name}${sizeText}`));
  } else {
    g.append(svgEl('text', { x: pos.x, y: pos.y + 40, class: 'node-label' }, node.name));
  }
  g.addEventListener('click', event => {
    event.stopPropagation();
    if (event.shiftKey) {
      if (selected.includes(node.id)) selected = selected.filter(id => id !== node.id);
      else if (selected.length < 2) selected.push(node.id);
      else selected = [selected[1], node.id];
    } else if (selected.length === 1 && selected[0] !== node.id) {
      selected = [selected[0], node.id];
    } else {
      selected = [node.id];
    }
    renderBoard();
  });
  board.append(g);
}

function renderLink(board, link) {
  const from = getNode(link.from), to = getNode(link.to);
  if (!from || !to) return;
  const a = nodePosition(from), b = nodePosition(to);
  const dx = b.x - a.x, dy = b.y - a.y;
  const bend = Math.min(42, Math.abs(dx) * .08 + 10);
  const d = Math.abs(dx) < 12 ? `M ${a.x} ${a.y} C ${a.x + 44} ${a.y + bend}, ${b.x + 44} ${b.y - bend}, ${b.x} ${b.y}` : `M ${a.x} ${a.y} C ${a.x + dx * .42} ${a.y - bend}, ${b.x - dx * .42} ${b.y + bend}, ${b.x} ${b.y}`;
  const path = svgEl('path', { d, class: `link ${link.type}`, 'data-link-id': link.id });
  const firstRune = board.querySelector('.node, .source-empty');
  if (firstRune) board.insertBefore(path, firstRune); else board.append(path);
}

function reachable(start, end, type, links = state.links) {
  const queue = [start], visited = new Set(queue);
  while (queue.length) {
    const current = queue.shift();
    if (current === end) return true;
    for (const link of links) {
      if (link.type === type && link.from === current && !visited.has(link.to)) { visited.add(link.to); queue.push(link.to); }
    }
  }
  return false;
}

function powerGroup(circleId) {
  const circle = getCircle(circleId);
  if (!circle) return [];
  const ids = new Set([`source:${circle.id}`]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const link of state.links.filter(item => item.type === 'power' && getNode(item.from)?.category === 'source' && getNode(item.to)?.category === 'source')) {
      if (ids.has(link.from) && !ids.has(link.to)) { ids.add(link.to); changed = true; }
      if (ids.has(link.to) && !ids.has(link.from)) { ids.add(link.from); changed = true; }
    }
  }
  return state.circles.filter(item => ids.has(`source:${item.id}`));
}

function updateAnalyzer() {
  const summary = document.getElementById('analyzerSummary');
  const checks = document.getElementById('checkList');
  const chip = document.getElementById('validityChip');
  const all = allNodes();
  const nodesById = new Map(all.map(node => [node.id, node]));
  const spellLinks = state.links.filter(link => {
    const from = nodesById.get(link.from);
    const to = nodesById.get(link.to);
    if (!from || !to || from.circleId !== to.circleId) return false;
    if (link.type === 'power') return from.category === 'source' && isKey(to);
    return link.type === 'signal' && (
      (from.category === 'effect' && to.category === 'logic') ||
      (from.category === 'logic' && isCondition(to))
    );
  });
  const sources = state.circles.filter(circle => circle.source);
  const effects = all.filter(node => node.category === 'effect');
  const logic = all.filter(node => node.category === 'logic');
  const checksData = [];
  let hasError = false, hasWarning = false;
  const addCheck = (kind, message) => { checksData.push({ kind, message }); if (kind === 'error') hasError = true; if (kind === 'warning') hasWarning = true; };
  for (const circle of state.circles) {
    if (!circle.source) addCheck('error', `${circle.name} needs exactly one center source rune.`);
    const keys = circle.nodes.filter(isKey);
    const conditions = circle.nodes.filter(isCondition);
    if (!keys.length) addCheck('error', `${circle.name} needs a Key rune to start its spell.`);
    if (!conditions.length) addCheck('error', `${circle.name} needs a Condition rune to shape its output.`);
    const sourceId = `source:${circle.id}`;
    const routed = new Set([sourceId]);
    const pending = [sourceId];
    for (const id of pending) {
      for (const link of spellLinks) {
        if (link.from !== id || routed.has(link.to)) continue;
        routed.add(link.to);
        pending.push(link.to);
      }
    }
    for (const key of keys) {
      if (!routed.has(key.id)) addCheck('error', `${circle.name}: connect its source to ${key.name} with Power.`);
    }
    for (const condition of conditions) {
      if (!routed.has(condition.id)) addCheck('error', `${circle.name}: route ${condition.name} from a powered Key through a logic rune.`);
    }
  }
  if (state.links.some(link => link.type === 'effect')) addCheck('error', 'Replace direct Effect links with Signal links through a logic rune.');
  if (sources.length) addCheck('ok', `${sources.length} source${sources.length === 1 ? '' : 's'} placed. Each source has one affinity.`);
  if (effects.length === 0) addCheck('warning', 'No effect runes yet, so the array has no output.');
  else addCheck('ok', `${effects.length} effect rune${effects.length === 1 ? '' : 's'} in the output network.`);

  for (const node of logic) {
    const count = state.links.filter(link => link.type === 'signal' && link.to === node.id).length;
    const gate = logicRule(node);
    const required = gate?.inputs ?? 1;
    if (count < required) addCheck('error', `${node.name} needs ${required} incoming signal${required === 1 ? '' : 's'}; it has ${count}.`);
    if (gate?.sequence && !state.links.some(link => link.type === 'signal' && link.from === node.id)) {
      addCheck('error', `${node.name} needs an outgoing signal to continue the chain.`);
    }
  }
  for (const node of all.filter(item => item.category !== 'source')) {
    const circle = getCircle(node.circleId);
    if (!circle?.source) addCheck('error', `${node.name} is in a circle with no power source.`);
    const requiredAffinity = node.requiredAffinity || '';
    if (requiredAffinity) {
      const matchingSource = state.circles.some(sourceCircle => sourceCircle.source?.name === requiredAffinity && reachable(`source:${sourceCircle.id}`, node.id, 'affinity'));
      if (!matchingSource) addCheck('error', `${node.name} requires a routed ${requiredAffinity} affinity.`);
    }
  }
  if (logic.length && effects.length && !state.links.some(link => link.type === 'signal' && getNode(link.from)?.category === 'logic' && getNode(link.to)?.category === 'effect')) {
    addCheck('warning', 'Logic runes are not connected to an effect rune, so they do not currently control an output.');
  }

  const groups = [];
  const groupedCircleIds = new Set();
  for (const circle of state.circles.filter(item => item.source)) {
    if (groupedCircleIds.has(circle.id)) continue;
    const memberCircles = powerGroup(circle.id);
    memberCircles.forEach(member => groupedCircleIds.add(member.id));
    groups.push(memberCircles);
  }
  const activeCircle = selectedCircle();
  let activeBudget;
  for (const members of groups) {
    const memberIds = new Set(members.map(circle => circle.id));
    const runes = all.filter(node => node.category !== 'source' && memberIds.has(node.circleId));
    const startingEnergy = members.length * OBELS_PER_SOURCE;
    const runeCosts = runes.map(rune => ({ rune, cost: runeBaseCost(rune) * runeSize(rune) ** 2 }));
    const cost = runeCosts.reduce((sum, entry) => sum + entry.cost, 0);
    const margin = startingEnergy - cost;
    const tolerance = Number.EPSILON * Math.max(startingEnergy, cost) * (members.length + runes.length);
    const short = margin < -tolerance;
    const remaining = margin > tolerance ? margin : 0;
    const names = members.map(circle => circle.name).join(' + ');
    const keys = runes.filter(isKey);
    const conditions = runes.filter(isCondition);
    for (const [label, pool] of [['Key', keys], ['Condition', conditions]]) {
      if (remaining > 0 && pool.length && pool.every(rune => allocationWeight(rune) === 0)) {
        addCheck('error', `${names} needs at least one ${label} with a positive allocation weight.`);
      }
    }
    if (memberIds.has(activeCircle?.id)) {
      const allocations = [...allocateEnergy(keys, remaining * 2 / 3), ...allocateEnergy(conditions, remaining / 3)];
      activeBudget = { names, linked: members.length > 1, startingEnergy, cost, margin, short, remaining, allocations, runeCosts };
    }
    if (short) {
      addCheck('error', `${names} needs ${formatObels(-margin)} more Obels to cast.`);
    } else if (remaining === 0) {
      addCheck('error', `${names} spends all its Obels activating runes. Reduce a cost or link another source to leave energy for output.`);
    } else if (runes.length) {
      addCheck('ok', `${names} has enough power to cast.`);
    }
  }
  if (!hasError && !hasWarning && effects.length) addCheck('ok', 'No structural or energy issues found with the values entered.');

  const budget = activeBudget;
  const flowLinks = spellLinks;
  const flowStarts = all.filter(node => !flowLinks.some(link => link.to === node.id) &&
    (node.category === 'effect' || flowLinks.some(link => link.from === node.id)));
  const effectChains = flowStarts.map(start => {
    const chain = [start.name]; let current = start.id; const seen = new Set([current]);
    while (true) {
      const link = flowLinks.find(item => item.from === current && !seen.has(item.to));
      if (!link) break;
      const next = getNode(link.to); if (!next) break;
      chain.push(next.name); current = next.id; seen.add(current);
    }
    return chain.join(' → ');
  });
  const detailsOpen = summary.querySelector('details')?.open;
  const costsOpen = summary.querySelector('.rune-costs')?.open;
  const allocations = (budget?.allocations ?? []).map(({ rune, assigned, strength, damage }) => {
    const label = esc(`${rune.name}${budget.linked ? ` · ${getCircle(rune.circleId)?.name || ''}` : ''}`);
    const effect = conditionEffect(rune, strength);
    const details = [`${formatObels(assigned)} Obels`, `${formatNumber(strength)} strength`];
    if (effect?.detail) details.push(effect.detail);
    return { label, outcome: effect?.outcome || damage, details: details.join(' · ') };
  });
  const casting = hasError ? [] : interpretCasting(budget?.allocations ?? [], spellLinks, nodesById);
  summary.innerHTML = `
    ${budget ? `<div class="summary-line"><span>${budget.short ? 'Energy deficit' : 'Energy after costs'}</span><strong>${budget.short ? formatObels(-budget.margin) : `${formatObels(budget.remaining)} / ${formatObels(budget.startingEnergy)}`} Obels</strong></div>
    ${allocations.filter(item => item.outcome).map(item =>
      `<div class="summary-line"><span>${item.label}</span><strong>${item.outcome}</strong></div>`
    ).join('')}` : '<div class="summary-line"><span>Place a source to see the casting budget.</span></div>'}
    ${casting.length ? `<section class="casting-readout" aria-label="When cast">
    <h3>When cast</h3>
    ${casting.map(spell => `<p>${casting.length > 1 ? `<strong>${esc(spell.name)}.</strong> ` : ''}${esc(spell.text)}</p>`).join('')}
    </section>` : ''}
    ${budget || effectChains.length ? `<details class="analyzer-details"${detailsOpen ? ' open' : ''}>
    <summary>Array details</summary>
    ${budget ? `<div class="summary-line"><span>Power pool</span><strong>${esc(budget.names)}</strong></div>
    <details class="rune-costs"${costsOpen ? ' open' : ''}><summary class="summary-line"><span>Rune costs ▸</span><strong>${formatObels(budget.cost)} Obels</strong></summary>
    ${budget.runeCosts.map(({ rune, cost }) =>
      `<div class="summary-line"><span>${esc(rune.name)} · ${esc(getCircle(rune.circleId)?.name || '')}</span><strong>${formatObels(cost)} Obels</strong></div>`
    ).join('')}</details>
    <div class="summary-line"><span>Key output · ⅔</span><strong>${formatObels(budget.remaining * 2 / 3)} Obels</strong></div>
    <div class="summary-line"><span>Condition pool · ⅓</span><strong>${formatObels(budget.remaining / 3)} Obels</strong></div>
    ${allocations.map(item => `<div class="summary-line summary-stack"><span>${item.label}</span><strong>${item.details}</strong></div>`).join('')}` : ''}
    ${effectChains.length ? `<div class="summary-line summary-stack"><span>Effect flow</span><strong>${effectChains.map(esc).join('<br>')}</strong></div>` : ''}
    </details>` : ''}`;
  checks.innerHTML = checksData.filter(item => item.kind !== 'ok').map(item => `<div class="check-item ${item.kind}"><span class="check-icon">${item.kind === 'warning' ? '!' : '×'}</span><span>${esc(item.message)}</span></div>`).join('');
  chip.className = `status-chip ${hasError ? 'bad' : hasWarning ? 'warn' : 'good'}`;
  chip.textContent = hasError ? 'Invalid' : hasWarning ? 'Needs input' : 'Ready';
}

function formatNumber(num) { return new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(num); }
function formatObels(num) { return num > 0 && num < 0.5 ? 'under 1' : formatNumber(Math.round(num)); }

function renderInspector() {
  const title = document.getElementById('inspectorTitle');
  const body = document.getElementById('inspectorBody');
  const selectedNode = selected.length === 1 ? getNode(selected[0]) : null;
  const circle = getCircle(selectedNode?.circleId);
  const node = selectedNode?.category === 'source' ? selectedNode : circle?.nodes.find(item => item.id === selectedNode.id);
  if (!node) {
    title.textContent = selected.length > 1 ? `${selected.length} runes selected` : 'Select a rune';
    body.innerHTML = `<p class="muted">${selected.length > 1 ? 'Choose a link type, then connect them.' : 'Rune settings appear here when you select one.'}</p>`;
    return;
  }
  title.textContent = node.name;
  if (node.category === 'source') {
    body.innerHTML = `<div class="inspector-rune"><div class="inspector-glyph">${node.glyph}</div><div><div class="inspector-name">${esc(node.name)}</div><div class="inspector-type">${esc(circle?.source?.group || 'Power source')}</div></div></div>
      <p>Provides ${OBELS_PER_SOURCE} Obels per casting.</p>`;
    return;
  }
  const rule = runeRule(node);
  const description = logicRule(node)?.description || rule?.description || node.description || '';
  const isEffect = node.category === 'effect';
  const runeType = isEffect ? (isKey(node) ? 'Key' : 'Condition') : 'Logic';
  const isAnd = node.category === 'logic' && node.name === 'AND';
  body.innerHTML = `<div class="inspector-rune"><div class="inspector-glyph">${node.glyph}</div><div><div class="inspector-name">${esc(node.name)}</div><div class="inspector-type">${runeType} rune · ${esc(circle.name)}</div></div></div>
    <p class="muted">${esc(description)}</p>
    ${rule?.damage ? `<p class="muted">${rule.damage.dice}d${rule.damage.sides} per ${rule.damage.threshold} strength</p>` : ''}
    ${isAnd ? `<div class="inspector-field"><label for="andMode">AND behavior</label><select id="andMode" class="select-control"><option value="sequence" ${node.andMode === 'sequence' ? 'selected' : ''}>Continue spell chain</option><option value="boolean" ${node.andMode !== 'sequence' ? 'selected' : ''}>Require both inputs</option></select></div>` : ''}
    ${isEffect ? `<div class="inspector-field"><label for="sizeInput">Effect rune size <span class="note">0.25× to 4×</span></label><input id="sizeInput" class="number-control" type="number" min="0.25" max="4" step="0.05" value="${Number(node.size || 1).toFixed(2)}" /></div>` : ''}
    <div class="inspector-field"><label for="costInput">Base cost <span class="note">${isEffect ? 'Obels at 1× · cost scales with size²' : 'Obels per casting'}</span></label><input id="costInput" class="number-control" type="number" step="any" value="${runeBaseCost(node)}" /></div>
    ${runeBaseCost(node) !== catalogCost(node) ? `<button id="resetCostButton" class="button button-quiet button-full" type="button">Use default cost · ${catalogCost(node)} Obels</button>` : ''}
    ${isEffect ? `<div class="inspector-field"><label for="weightInput">Allocation weight <span class="note">0 to 100</span></label><input id="weightInput" class="number-control" type="number" min="0" max="100" step="any" value="${allocationWeight(node)}" /><p class="helper-text">Weights divide the ${runeType} pool. Equal weights give equal shares.</p></div>` : ''}
    <div class="inspector-field"><label for="affinityInput">Required affinity <span class="note">must be routed</span></label><select id="affinityInput" class="select-control"><option value="">No affinity required</option>${SOURCES.map(source => `<option value="${esc(source.name)}" ${node.requiredAffinity === source.name ? 'selected' : ''}>${source.glyph} ${esc(source.name)}</option>`).join('')}</select></div>
    `;
  if (isEffect) {
    const sizeInput = document.getElementById('sizeInput');
    const minSize = Number(sizeInput.min);
    const maxSize = Number(sizeInput.max);
    const applySize = size => {
      if (size === Number(node.size || 1)) return;
      node.size = size;
      saveState();
      renderBoard({ refreshInspector: false });
    };
    sizeInput.addEventListener('input', () => {
      const size = sizeInput.valueAsNumber;
      if (size >= minSize && size <= maxSize) applySize(size);
    });
    sizeInput.addEventListener('change', () => {
      const enteredSize = sizeInput.valueAsNumber;
      const size = Number.isFinite(enteredSize) ? Math.min(maxSize, Math.max(minSize, enteredSize)) : Number(node.size || 1);
      applySize(size);
      sizeInput.value = String(size);
    });
    const weightInput = document.getElementById('weightInput');
    weightInput.addEventListener('input', () => {
      const weight = weightInput.valueAsNumber;
      if (!(weight >= 0 && weight <= 100)) return;
      node.allocationWeight = weight;
      saveState();
      updateAnalyzer();
    });
    weightInput.addEventListener('change', () => { weightInput.value = String(allocationWeight(node)); });
  }
  if (isAnd) document.getElementById('andMode').addEventListener('change', event => { node.andMode = event.target.value; saveAndRender(); });
  const costInput = document.getElementById('costInput');
  costInput.addEventListener('input', () => {
    if (!Number.isFinite(costInput.valueAsNumber) || costInput.valueAsNumber <= 0) return;
    node.obelCost = costInput.valueAsNumber;
    saveState();
    updateAnalyzer();
  });
  costInput.addEventListener('change', () => { costInput.value = String(runeBaseCost(node)); });
  document.getElementById('resetCostButton')?.addEventListener('click', () => {
    delete node.obelCost;
    delete node.baseJ;
    saveAndRender();
  });
  document.getElementById('affinityInput').addEventListener('change', event => { node.requiredAffinity = event.target.value; saveAndRender(); });
}

function updateSelectionNote() {
  const note = document.getElementById('selectionNote');
  if (!selected.length) note.textContent = 'No runes selected';
  else if (selected.length === 1) note.textContent = `Selected: ${getNode(selected[0])?.name || 'rune'} · Shift-click another rune to select a pair.`;
  else note.textContent = `Selected: ${selected.map(id => getNode(id)?.name || 'rune').join(' → ')}`;
}

function saveAndRender() { saveState(); populateSelects(); renderBoard(); }

function toast(message) {
  const prior = document.querySelector('.toast');
  if (prior) prior.remove();
  const el = document.createElement('div'); el.className = 'toast'; el.textContent = message; document.body.append(el);
  setTimeout(() => el.remove(), 2600);
}

function exportArray() {
  const data = JSON.stringify(state, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a'); link.href = url; link.download = 'runic-array.json'; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  // Also copy to the clipboard, for browsers or embedded views that block downloads.
  navigator.clipboard?.writeText(data).then(() => toast('Array exported. The JSON is also on your clipboard.'), () => toast('Array exported as JSON.'));
}

function importArray(text) {
  try {
    const data = JSON.parse(text);
    if (!Array.isArray(data.circles) || !Array.isArray(data.links)) throw new Error('Invalid array file.');
    state = data;
    if (!Number.isFinite(state.nextNode)) state.nextNode = 1;
    state.circles.forEach((circle, i) => { if (!circle.name) circle.name = `Circle ${i + 1}`; if (!Array.isArray(circle.nodes)) circle.nodes = []; });
    normalizeCircles(state.circles);
    selected = [];
    saveAndRender();
    return true;
  } catch (error) { toast(`Could not import: ${error.message}`); return false; }
}

document.getElementById('addCircleButton').addEventListener('click', () => {
  const circle = makeCircle(state.circles.length + 1);
  state.circles.push(circle);
  saveAndRender();
  document.getElementById('activeCircle').value = circle.id;
  renderBoard();
  toast(`${circle.name} added. Place a source to provide 100 Obels.`);
});
document.getElementById('addSourceButton').addEventListener('click', addSource);
document.getElementById('addLogicButton').addEventListener('click', () => addNode('logic'));
document.getElementById('addConditionButton').addEventListener('click', () => addNode('condition'));
document.getElementById('addKeyButton').addEventListener('click', () => addNode('key'));
document.getElementById('connectButton').addEventListener('click', connectSelected);
document.getElementById('disconnectButton').addEventListener('click', () => {
  if (selected.length !== 2) return toast('Select two linked runes to disconnect them.');
  const remaining = state.links.filter(link => !(selected.includes(link.from) && selected.includes(link.to)));
  if (remaining.length === state.links.length) return toast('There are no links between those runes.');
  state.links = remaining;
  saveAndRender();
  toast('Links between the selected runes removed.');
});
document.getElementById('deleteSelectedButton').addEventListener('click', removeSelected);
document.getElementById('activeCircle').addEventListener('change', () => renderBoard());
document.getElementById('exportButton').addEventListener('click', exportArray);
document.getElementById('importOpenButton').addEventListener('click', () => document.getElementById('importDialog').showModal());
document.getElementById('resetButton').addEventListener('click', () => document.getElementById('resetDialog').showModal());
document.getElementById('confirmResetButton').addEventListener('click', () => {
  state = { circles: [makeCircle(1)], links: [], nextNode: 1 }; selected = []; saveAndRender(); toast('Workshop reset.');
});
document.getElementById('importButton').addEventListener('click', event => {
  event.preventDefault();
  if (importArray(document.getElementById('importText').value)) document.getElementById('importDialog').close();
});
document.getElementById('fileInput').addEventListener('change', event => {
  const file = event.target.files?.[0]; if (!file) return;
  const reader = new FileReader(); reader.onload = () => importArray(String(reader.result)); reader.readAsText(file);
});

populateSelects();
renderBoard();
