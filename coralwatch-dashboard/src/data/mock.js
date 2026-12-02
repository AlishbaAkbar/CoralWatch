// All values below are SAMPLE DATA for UI development. Replace via src/services/api.js.
export const CLASSES = ['Healthy', 'Bleached', 'Dead', 'Diseased'];
export const COLORS = { Healthy: '#2ec4b6', Bleached: '#e8d9a8', Dead: '#6b7c85', Diseased: '#ff7a59' };
export const MODELS = [
  { id: 'resnet50', name: 'ResNet50 (CNN)', type: 'Convolutional network', status: 'Not trained', notes: 'Baseline classifier.' },
  { id: 'vit', name: 'Vision Transformer (ViT)', type: 'Attention-based', status: 'Not trained', notes: 'Patch-based classifier.' },
];
export const DISTRIBUTION = [
  { name: 'Healthy', value: 46 }, { name: 'Bleached', value: 27 }, { name: 'Dead', value: 14 }, { name: 'Diseased', value: 13 },
];
export const TREND = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'].map((m, i) => ({ month: m, analyses: [12, 18, 26, 22, 35, 41][i] }));
export const ALERTS = [
  { id: 1, level: 'warn', text: 'Site B: bleached share rose between the last two sample surveys.' },
  { id: 2, level: 'info', text: 'Class labels are provisional until the real dataset is confirmed.' },
];
export const SURVEYS = [
  { site: 'Site A (sample)', date: '2026-11-18', images: 42 }, { site: 'Site B (sample)', date: '2026-11-09', images: 37 }, { site: 'Site C (sample)', date: '2026-10-27', images: 29 },
];
const cats = CLASSES, mods = ['ResNet50 (CNN)', 'Vision Transformer (ViT)'], sts = ['Completed', 'Completed', 'Completed', 'Failed'];
export const HISTORY = Array.from({ length: 26 }, (_, i) => ({
  id: `AN-${1001 + i}`, file: `reef_img_${String(i + 1).padStart(3, '0')}.jpg`,
  date: new Date(Date.UTC(2026, 10, 28 - i)).toISOString().slice(0, 10),
  category: cats[(i * 3) % 4], confidence: 0.55 + ((i * 7) % 40) / 100, model: mods[i % 2], status: sts[i % 4],
}));
export const METRICS = { resnet50: { accuracy: 0.82, precision: 0.8, recall: 0.79, f1: 0.79 }, vit: { accuracy: 0.85, precision: 0.84, recall: 0.82, f1: 0.83 } };
export const CONFUSION = {
  resnet50: [[40, 4, 1, 5], [5, 34, 3, 8], [1, 3, 38, 8], [4, 6, 5, 35]],
  vit: [[42, 3, 1, 4], [4, 36, 3, 7], [1, 2, 40, 7], [3, 5, 4, 38]],
};
export const RUNS = [
  { id: 'run-01', model: 'ResNet50 (CNN)', epochs: 30, date: '2026-10-02', status: 'Sample' },
  { id: 'run-02', model: 'Vision Transformer (ViT)', epochs: 40, date: '2026-10-09', status: 'Sample' },
];
export const SAMPLE_RESULT = { Healthy: 0.71, Bleached: 0.16, Dead: 0.04, Diseased: 0.09 };
