import crypto from 'crypto';

// ─────────────────────────────────────────────
// LOTTERY CONFIGURATIONS
// All lottery rules live server-side — never exposed to the browser
// ─────────────────────────────────────────────
const LOTTERIES = {
  uk:        { name: 'UK Lotto',          pool: 59, pick: 6, price: '£2.00', bonus: true,  bonusPool: 59  },
  euro:      { name: 'EuroMillions',      pool: 50, pick: 5, price: '£2.50', bonus: true,  bonusPool: 12  },
  powerball: { name: 'US Powerball',      pool: 69, pick: 5, price: '$2.00', bonus: true,  bonusPool: 26  },
  irish:     { name: 'Irish Lotto',       pool: 47, pick: 6, price: '€2.00', bonus: true,  bonusPool: 47  },
  italy:     { name: 'SuperEnalotto',     pool: 90, pick: 6, price: '€1.00', bonus: false, bonusPool: 90  },
  spain:     { name: 'La Primitiva',      pool: 49, pick: 6, price: '€1.00', bonus: true,  bonusPool: 10  },
  france:    { name: 'Loto France',       pool: 49, pick: 5, price: '€2.20', bonus: true,  bonusPool: 10  },
  germany:   { name: 'Lotto 6aus49',      pool: 49, pick: 6, price: '€1.20', bonus: true,  bonusPool: 10  },
  elgordo:   { name: 'El Gordo',          pool: 54, pick: 5, price: '€1.50', bonus: true,  bonusPool: 10  },
};

// ─────────────────────────────────────────────
// PRIMITIVES FILTER
// Rejects any ticket containing uniform gaps at pair or trio level
// ─────────────────────────────────────────────
function hasUniformGaps(nums) {
  const gaps = [];
  for (let i = 0; i < nums.length - 1; i++) gaps.push(nums[i + 1] - nums[i]);
  return new Set(gaps).size === 1;
}

function combinations(arr, k) {
  if (k === 1) return arr.map(x => [x]);
  const result = [];
  for (let i = 0; i <= arr.length - k; i++) {
    const rest = combinations(arr.slice(i + 1), k - 1);
    rest.forEach(combo => result.push([arr[i], ...combo]));
  }
  return result;
}

function isPrimitive(ticket) {
  const t = [...ticket].sort((a, b) => a - b);
  // No consecutive pairs
  for (let i = 0; i < t.length - 1; i++) {
    if (t[i + 1] - t[i] === 1) return false;
  }
  // No uniform gap trios
  for (const combo of combinations(t, 3)) {
    if (hasUniformGaps(combo)) return false;
  }
  return true;
}

// ─────────────────────────────────────────────
// TICKET GENERATION
// SHA-256 hash of dream string → candidate numbers → Primitives filter
// Retries with deterministic salt until a valid Primitive is found
// ─────────────────────────────────────────────
function generateTicket(dream, pool, pick) {
  let attempt = 0;
  while (attempt < 10000) {
    const hash = crypto
      .createHash('sha256')
      .update(`${dream}:${attempt}`)
      .digest('hex');

    const numbers = new Set();
    for (let i = 0; i < hash.length - 1; i += 2) {
      const val = parseInt(hash.slice(i, i + 2), 16);
      const num = (val % pool) + 1;
      numbers.add(num);
      if (numbers.size >= pick) break;
    }

    if (numbers.size >= pick) {
      const ticket = [...numbers].slice(0, pick).sort((a, b) => a - b);
      if (isPrimitive(ticket)) return { ticket, attempts: attempt + 1 };
    }
    attempt++;
  }
  throw new Error('Could not generate valid ticket');
}

function generateBonus(dream, bonusPool, mainNumbers) {
  let attempt = 0;
  while (attempt < 10000) {
    const hash = crypto
      .createHash('sha256')
      .update(`${dream}:bonus:${attempt}`)
      .digest('hex');
    const val = parseInt(hash.slice(0, 2), 16);
    const num = (val % bonusPool) + 1;
    if (!mainNumbers.includes(num)) return num;
    attempt++;
  }
  return null;
}

// ─────────────────────────────────────────────
// API HANDLER
// ─────────────────────────────────────────────
export default function handler(req, res) {
  // CORS — allow any origin for the demo
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { dream, lotteryKey } = req.body;

    // Validate inputs
    if (!dream || typeof dream !== 'string' || dream.trim().length < 3) {
      return res.status(400).json({ error: 'Please describe your dream in a little more detail' });
    }
    if (!lotteryKey || !LOTTERIES[lotteryKey]) {
      return res.status(400).json({ error: 'Please select a valid lottery' });
    }

    const lottery = LOTTERIES[lotteryKey];
    const cleanDream = dream.trim();

    // Generate main numbers
    const { ticket } = generateTicket(cleanDream, lottery.pool, lottery.pick);

    // Generate bonus ball if applicable
    const bonus = lottery.bonus ? generateBonus(cleanDream, lottery.bonusPool, ticket) : null;

    return res.status(200).json({
      numbers: ticket,
      bonus,
      lottery: lottery.name,
      price: lottery.price,
    });

  } catch (err) {
    console.error('Generation error:', err);
    return res.status(500).json({ error: 'Something went wrong generating your ticket' });
  }
}
