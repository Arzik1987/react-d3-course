export const encoders = ["Encoder A", "Encoder B", "Encoder C"];

export const encoderAuc = [
  { dataset: "Dataset 1", scores: [0.70, 0.65, 0.75] },
  { dataset: "Dataset 2", scores: [0.75, 0.80, 0.95] },
  { dataset: "Dataset 3", scores: [0.98, 0.86, 0.60] },
];

export const encoderRanks = encoderAuc.map(({ scores }) => scores.map((score) => {
  const ahead = scores.filter((other) => other > score).length;
  const tied = scores.filter((other) => other === score).length;
  return ahead + (tied + 1) / 2;
}));
