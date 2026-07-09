export interface FormulaSheet {
  /** matches chapterKey(subjectId, order) */
  key: string
  chapter: string
  formulas: string[]
  examples: { q: string; a: string }[]
  mistakes: string[]
  pyq: { q: string; a: string; year: string }[]
}

export const formulaSheets: FormulaSheet[] = [
  {
    key: 'quant:2',
    chapter: 'Percentage',
    formulas: [
      'x% of N = (x / 100) × N',
      'Change % = (Change / Original) × 100',
      'Successive change: a% then b% → net = a + b + ab/100',
      'If price rises x%, consumption must fall by 100x / (100 + x) % to keep spend equal',
      'Fraction table (instant recall): 1/8 = 12.5%, 1/12 = 8.33%, 1/16 = 6.25%',
    ],
    examples: [
      { q: 'A number is increased by 20% and then decreased by 20%. Net change?', a: 'Net = 20 − 20 + (20 × −20)/100 = −4% (a 4% decrease).' },
      { q: 'If 35% of a number is 91, find the number.', a: 'N = 91 × 100 / 35 = 260.' },
    ],
    mistakes: [
      'Taking the wrong base in successive percentage — the second % applies to the NEW value.',
      'Confusing percentage points with percentage change.',
    ],
    pyq: [
      { q: 'The price of sugar rises 25%. By what % should consumption fall so expenditure stays the same?', a: '100 × 25 / 125 = 20%', year: 'CGL 2023' },
      { q: 'If A\u2019s income is 25% more than B\u2019s, B\u2019s income is what % less than A\u2019s?', a: '25/125 × 100 = 20%', year: 'CGL 2022' },
    ],
  },
  {
    key: 'quant:3',
    chapter: 'Ratio & Proportion',
    formulas: [
      'a : b = ka : kb for any k ≠ 0',
      'Combine A:B and B:C by equalising B (LCM of the two B values)',
      'Third proportional of a, b = b²/a · Mean proportional of a, b = √(ab)',
      'If a/b = c/d then (a+b)/(a−b) = (c+d)/(c−d) (componendo-dividendo)',
    ],
    examples: [
      { q: 'A:B = 2:3, B:C = 4:5. Find A:B:C.', a: 'B → LCM(3,4)=12 → A:B:C = 8:12:15.' },
      { q: 'Divide ₹1,540 in ratio 2:3:6.', a: 'Parts = 11 → ₹280, ₹420, ₹840.' },
    ],
    mistakes: [
      'Combining three-part ratios without equalising the common term first.',
      'Forgetting that ratios need the same units before comparing.',
    ],
    pyq: [
      { q: 'The ratio of two numbers is 3:4 and their HCF is 5. Their LCM is?', a: '3×4×5 = 60', year: 'CGL 2023' },
    ],
  },
  {
    key: 'quant:4',
    chapter: 'Average',
    formulas: [
      'Average = Sum / Count',
      'New member changes average by d → new value = old average + (n+1)d (joining) ',
      'Weighted average = (n₁a₁ + n₂a₂) / (n₁ + n₂)',
      'Average of first n natural numbers = (n + 1)/2',
    ],
    examples: [
      { q: 'Average of 11 results is 50; first 6 average 49, last 6 average 52. Find the 6th.', a: '6×49 + 6×52 − 11×50 = 294 + 312 − 550 = 56.' },
    ],
    mistakes: [
      'Using simple average where a weighted average is needed.',
      'Sign errors when a member joins vs leaves the group.',
    ],
    pyq: [
      { q: 'The average weight of a class increases by 0.5 kg when a 60 kg student replaces one weighing 45 kg. Class size?', a: '(60−45)/0.5 = 30', year: 'CGL 2024' },
    ],
  },
  {
    key: 'quant:5',
    chapter: 'Profit, Loss & Discount',
    formulas: [
      'Profit % = (SP − CP)/CP × 100 (base is ALWAYS CP)',
      'SP = CP × (100 + p)/100 · SP = MP × (100 − d)/100',
      'Successive discounts a%, b% → net = a + b − ab/100',
      'False weight: gain % = (error / (true value − error)) × 100',
    ],
    examples: [
      { q: 'MP is 40% above CP; a 25% discount is given. Profit %?', a: 'SP = 1.4 × 0.75 = 1.05 × CP → 5% profit.' },
    ],
    mistakes: [
      'Computing profit % on SP instead of CP.',
      'Adding successive discounts directly instead of using the net formula.',
    ],
    pyq: [
      { q: 'Two successive discounts of 20% and 10% equal a single discount of?', a: '20 + 10 − 200/100 = 28%', year: 'CGL 2023' },
    ],
  },
  {
    key: 'quant:6',
    chapter: 'Simple & Compound Interest',
    formulas: [
      'SI = PRT/100 · Amount = P(1 + r/100)ᵗ for CI',
      'CI − SI (2 yrs) = P(r/100)²',
      'CI − SI (3 yrs) = P(r/100)²(3 + r/100)',
      'Half-yearly compounding: rate → r/2, time → 2t',
    ],
    examples: [
      { q: 'CI − SI for 2 years at 10% is ₹25. Find P.', a: 'P × (0.1)² = 25 → P = ₹2,500.' },
    ],
    mistakes: [
      'Forgetting to halve the rate and double the time for half-yearly compounding.',
      'Using the 2-year difference formula for 3 years.',
    ],
    pyq: [
      { q: 'A sum doubles in 5 years at SI. In how many years does it become 4×?', a: 'Triple growth needed → 15 years', year: 'CHSL 2023' },
    ],
  },
  {
    key: 'quant:7',
    chapter: 'Time & Work + Pipes',
    formulas: [
      'Take total work = LCM of given days; efficiency = work/day',
      'A in a days, B in b days → together = ab/(a+b) days',
      'M₁D₁H₁/W₁ = M₂D₂H₂/W₂',
      'Inlet fills in a, outlet empties in b → net time = ab/(b−a) (b > a)',
    ],
    examples: [
      { q: 'A does a job in 12 days, B in 18. Together?', a: 'LCM 36: eff 3 + 2 = 5 → 36/5 = 7.2 days.' },
    ],
    mistakes: [
      'Inverting efficiency and days mid-solution.',
      'Ignoring the sign of an outlet pipe (negative work).',
    ],
    pyq: [
      { q: 'A is thrice as efficient as B and finishes 60 days earlier. B alone takes?', a: 'Diff = 2 units of B-time → B = 90 days', year: 'CGL 2022' },
    ],
  },
  {
    key: 'quant:8',
    chapter: 'Time, Speed & Distance',
    formulas: [
      'D = S × T · km/h → m/s: × 5/18 · m/s → km/h: × 18/5',
      'Average speed (equal distances) = 2xy/(x+y)',
      'Trains: time to cross = (L₁ + L₂) / relative speed',
      'Boats: downstream = b + s, upstream = b − s; b = (D + U)/2',
    ],
    examples: [
      { q: 'A 150 m train at 54 km/h crosses a pole in?', a: '54 × 5/18 = 15 m/s → 150/15 = 10 s.' },
    ],
    mistakes: [
      'Skipping the km/h ↔ m/s conversion.',
      'Using sum of speeds for same-direction crossing (it is the difference).',
    ],
    pyq: [
      { q: 'A boat goes 20 km downstream in 2 h and returns in 4 h. Speed of stream?', a: '(10 − 5)/2 = 2.5 km/h', year: 'CGL 2023' },
    ],
  },
  {
    key: 'quant:9',
    chapter: 'Number System',
    formulas: [
      'Divisibility: 3/9 → digit sum · 11 → alternating digit sum',
      'HCF × LCM = product of the two numbers',
      'Unit digit cycles: 2,3,7,8 repeat every 4 powers',
      'Sum of first n naturals = n(n+1)/2 · squares = n(n+1)(2n+1)/6',
    ],
    examples: [
      { q: 'Unit digit of 7⁹⁵?', a: '95 mod 4 = 3 → cycle (7,9,3,1) → 3.' },
    ],
    mistakes: [
      'Applying HCF×LCM = product to three numbers (it only holds for two).',
      'Remainder errors with negative remainders.',
    ],
    pyq: [
      { q: 'Largest number dividing 1305, 4665, 6905 leaving the same remainder?', a: 'HCF of differences = 1120', year: 'CGL 2022' },
    ],
  },
  {
    key: 'quant:10',
    chapter: 'Mixture & Alligation',
    formulas: [
      'Alligation cross: (cheap qty)/(dear qty) = (dear price − mean)/(mean − cheap price)',
      'Repeated replacement: final = initial × (1 − x/V)ⁿ',
    ],
    examples: [
      { q: 'Mix ₹30/kg and ₹45/kg rice for ₹40/kg mean. Ratio?', a: '(45−40):(40−30) = 5:10 = 1:2.' },
    ],
    mistakes: [
      'Placing values on the wrong arms of the cross.',
      'Using replacement formula when quantities are added, not replaced.',
    ],
    pyq: [
      { q: 'From 40 L milk, 4 L replaced with water twice. Milk left?', a: '40 × (0.9)² = 32.4 L', year: 'CHSL 2022' },
    ],
  },
  {
    key: 'quant:11',
    chapter: 'Algebra',
    formulas: [
      '(a±b)² = a² ± 2ab + b² · a² − b² = (a+b)(a−b)',
      'a³ ± b³ = (a ± b)(a² ∓ ab + b²)',
      'a + 1/a = k → a² + 1/a² = k² − 2 · a³ + 1/a³ = k³ − 3k',
      'a + b + c = 0 → a³ + b³ + c³ = 3abc',
    ],
    examples: [
      { q: 'If a + 1/a = 5, find a³ + 1/a³.', a: '5³ − 3×5 = 125 − 15 = 110.' },
    ],
    mistakes: [
      'Not recognising the a+1/a family on sight — these are meant to be instant.',
      'Sign slips in a³ − b³ expansion.',
    ],
    pyq: [
      { q: 'If x + y + z = 0, then (x³ + y³ + z³)/xyz = ?', a: '3', year: 'CGL 2023' },
    ],
  },
  {
    key: 'quant:12',
    chapter: 'Geometry',
    formulas: [
      'Triangle angle sum 180° · exterior angle = sum of opposite interiors',
      'Centroid divides median 2:1 · in a right triangle, circumradius = hypotenuse/2',
      'Circle: angle in semicircle = 90° · equal chords subtend equal angles',
      'Tangent lengths from an external point are equal · PT² = PA × PB (secant-tangent)',
      'Cyclic quadrilateral: opposite angles sum to 180°',
    ],
    examples: [
      { q: 'In a right triangle with hypotenuse 26 cm, the circumradius is?', a: '26/2 = 13 cm.' },
    ],
    mistakes: [
      'Solving without drawing the figure — always draw.',
      'Mixing incentre/circumcentre/centroid properties.',
    ],
    pyq: [
      { q: 'Two chords AB, CD intersect at P inside the circle. AP=4, PB=6, CP=3. PD=?', a: '4×6/3 = 8', year: 'CGL 2024' },
    ],
  },
  {
    key: 'quant:13',
    chapter: 'Mensuration',
    formulas: [
      'Circle A = πr², C = 2πr · sector A = (θ/360)πr²',
      'Cylinder: CSA 2πrh, TSA 2πr(r+h), V πr²h',
      'Cone: CSA πrl, V (1/3)πr²h, l² = r² + h²',
      'Sphere: SA 4πr², V (4/3)πr³ · hemisphere TSA 3πr²',
      'Equilateral triangle A = (√3/4)a²',
    ],
    examples: [
      { q: 'A cone and cylinder share radius and height. Ratio of volumes?', a: '1 : 3.' },
    ],
    mistakes: [
      'CSA vs TSA vs volume mix-ups — read what is asked twice.',
      'Using diameter where the formula needs radius.',
    ],
    pyq: [
      { q: 'A sphere of radius 3 cm is melted into a wire of radius 0.1 cm. Length?', a: 'V equal → 36π = π(0.01)L → 3,600 cm = 36 m', year: 'CGL 2023' },
    ],
  },
  {
    key: 'quant:14',
    chapter: 'Trigonometry + Heights & Distances',
    formulas: [
      'sin²θ + cos²θ = 1 · 1 + tan²θ = sec²θ · 1 + cot²θ = cosec²θ',
      'Standard table: sin 0°,30°,45°,60°,90° = 0, 1/2, 1/√2, √3/2, 1',
      'sin(90°−θ) = cos θ (complementary pairs)',
      'H&D: tan θ = height / base — always draw the right triangle',
    ],
    examples: [
      { q: 'If tan θ = 3/4, find sin θ (θ acute).', a: 'Triangle 3-4-5 → sin θ = 3/5.' },
    ],
    mistakes: [
      'H&D diagram drawn with the angle at the wrong vertex.',
      'Standard-angle values not instant — the table must be cold memory.',
    ],
    pyq: [
      { q: 'The angle of elevation of a tower changes from 30° to 60° on walking 40 m closer. Height?', a: 'h = 40 × √3/2 = 20√3 m', year: 'CGL 2022' },
    ],
  },
  {
    key: 'quant:15',
    chapter: 'DI + Statistics',
    formulas: [
      'Read the graph title, units and axis before any question',
      'Mean = Σx/n · Median = middle value (sorted) · Mode = most frequent',
      'DI answers are mostly % change and ratio — reuse the % toolkit',
    ],
    examples: [
      { q: 'Sales rise from 240 to 300 across two years on a bar chart. Growth %?', a: '(60/240) × 100 = 25%.' },
    ],
    mistakes: [
      'Misreading the scale or units (thousands vs lakhs).',
      'Recomputing totals that the question already gives.',
    ],
    pyq: [
      { q: 'The mean of 5 observations is 12; four are 10, 11, 13, 14. The fifth?', a: '60 − 48 = 12', year: 'CHSL 2023' },
    ],
  },
  {
    key: 'quant:1',
    chapter: 'Simplification & Approximation',
    formulas: [
      'BODMAS: Brackets → Of → Division → Multiplication → Addition → Subtraction',
      'Squares to 30 and cubes to 15 memorised cold',
      '(a+b)² tricks for near-round numbers: 98² = (100−2)² = 9604',
    ],
    examples: [
      { q: 'Evaluate 12 + 8 ÷ 4 × 3.', a: '8÷4=2 → 2×3=6 → 12+6 = 18 (never 15).' },
    ],
    mistakes: [
      'Doing addition before division/multiplication.',
      'Weak tables forcing written work where recall should be instant.',
    ],
    pyq: [
      { q: '√(0.0081) = ?', a: '0.09', year: 'CHSL 2022' },
    ],
  },
]

export function getFormulaSheet(key: string): FormulaSheet | undefined {
  return formulaSheets.find((f) => f.key === key)
}
