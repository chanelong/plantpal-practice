
const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Peace Lily", moisture: 25 },
  { name: "Aloe Vera", moisture: 30 },
  { name: "Fern", moisture: 18 },
];

// This function finds plants that need water.
// Plants with exactly 30% moisture do not need water yet.
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));
