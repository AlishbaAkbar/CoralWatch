// Service layer: swap these bodies for real HTTP calls later. Components never import mock data directly for dynamic work.
import * as m from '../data/mock.js';
const wait = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
export const getOverview = () => wait(500, { distribution: m.DISTRIBUTION, trend: m.TREND, alerts: m.ALERTS, surveys: m.SURVEYS, totalImages: 168 });
export const getHistory = () => wait(400, m.HISTORY);
export const getModels = () => wait(300, { models: m.MODELS, metrics: m.METRICS, confusion: m.CONFUSION, runs: m.RUNS });
export const runAnalysis = (file, config) => wait(1800, {
  isDemo: true, probabilities: m.SAMPLE_RESULT, category: 'Healthy', confidence: m.SAMPLE_RESULT.Healthy,
  meta: { file: file.name, sizeKB: Math.round(file.size / 1024), model: config.model, type: config.type, preprocessing: config.pre, at: new Date().toISOString() },
});
