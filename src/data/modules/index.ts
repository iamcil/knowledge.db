import type { DisciplineModuleContent, ModuleManifest } from '../types';

/**
 * Lazy-loaded module registry.
 * Full chapter prose, catalogs, and interactive SVG models are code-split into
 * separate chunks and fetched only when a user opens that discipline.
 *
 * To add a new discipline:
 * 1. Create src/data/modules/<id>.tsx exporting DisciplineModuleContent
 * 2. Add a lightweight ModuleManifest entry here with load: () => import('./<id>')...
 */
export const MODULE_MANIFESTS: Record<string, ModuleManifest> = {
  psychology: {
    disciplineId: 'psychology',
    chapterCount: 24,
    modelCount: 10,
    catalogEntryCount: 77,
    timelineCount: 29,
    schoolCount: 12,
    glossaryCount: 117,
    quizCount: 36,
    chapters: [
      { id: 'ch-01', number: '01', title: 'Foundations & Scientific Method', domain: 'Foundations' },
      { id: 'ch-02', number: '02', title: 'Biological Psychology & The Brain', domain: 'Neurobiology' },
      { id: 'ch-03', number: '03', title: 'Sensation & Perception', domain: 'Perception' },
      { id: 'ch-04', number: '04', title: 'Consciousness, Attention & Sleep', domain: 'Consciousness' },
      { id: 'ch-05', number: '05', title: 'Learning & Conditioning', domain: 'Learning' },
      { id: 'ch-06', number: '06', title: 'Memory Systems & Forgetting', domain: 'Memory' },
      { id: 'ch-07', number: '07', title: 'Cognition, Language & Decision', domain: 'Cognition' },
      { id: 'ch-08', number: '08', title: 'Emotion & Motivation', domain: 'Emotion' },
      { id: 'ch-09', number: '09', title: 'Developmental Psychology', domain: 'Development' },
      { id: 'ch-10', number: '10', title: 'Personality & Individual Differences', domain: 'Personality' },
      { id: 'ch-11', number: '11', title: 'Social Psychology & Influence', domain: 'Social' },
      { id: 'ch-12', number: '12', title: 'Clinical Psychology & Evidence-Based Care', domain: 'Clinical' },
      { id: 'ch-13', number: '13', title: 'Quantitative Methods & Psychometrics', domain: 'Psychometrics' },
      { id: 'ch-14', number: '14', title: 'Behavioral Genetics & Evolutionary Psychology', domain: 'Evolution & Genetics' },
      { id: 'ch-15', number: '15', title: 'Cross-Cultural & Indigenous Psychology', domain: 'Culture' },
      { id: 'ch-16', number: '16', title: 'Psychopharmacology & Neuropsychology', domain: 'Neuropharmacology' },
      { id: 'ch-17', number: '17', title: 'Psychopathology & Diagnostic Spectra', domain: 'Psychopathology' },
      { id: 'ch-18', number: '18', title: 'Psycholinguistics & Communication', domain: 'Language' },
      { id: 'ch-19', number: '19', title: 'Industrial–Organizational Psychology', domain: 'Workplace' },
      { id: 'ch-20', number: '20', title: 'Health, Pain & Behavioral Medicine', domain: 'Health' },
      { id: 'ch-21', number: '21', title: 'Forensic, Legal & Moral Psychology', domain: 'Forensic & Moral' },
      { id: 'ch-22', number: '22', title: 'Educational & Instructional Psychology', domain: 'Education' },
      { id: 'ch-23', number: '23', title: 'Environmental, Spatial & Media Psychology', domain: 'Environment & Media' },
      { id: 'ch-24', number: '24', title: 'Positive, Existential & Performance Psychology', domain: 'Meaning & Performance' },
    ],
    models: [
      { id: 'memory', label: 'Memory Pipeline', chapterRef: 'Ch. 06' },
      { id: 'conditioning', label: 'Conditioning', chapterRef: 'Ch. 05' },
      { id: 'arousal', label: 'Arousal Curve', chapterRef: 'Ch. 08' },
      { id: 'signal-detection', label: 'Signal Detection', chapterRef: 'Ch. 03' },
      { id: 'power', label: 'Statistical Power', chapterRef: 'Ch. 13' },
      { id: 'brain-map', label: 'Brain Networks', chapterRef: 'Ch. 16' },
      { id: 'clinical-spectrum', label: 'HiTOP Spectra', chapterRef: 'Ch. 17' },
      { id: 'big-five', label: 'Big Five Traits', chapterRef: 'Ch. 10' },
      { id: 'dual-process', label: 'Dual-Process', chapterRef: 'Ch. 07' },
      { id: 'gestalt', label: 'Gestalt Laws', chapterRef: 'Ch. 03' },
    ],
    load: async () => (await import('./psychology')).PSYCHOLOGY_MODULE,
  },
  'computer-science': {
    disciplineId: 'computer-science',
    chapterCount: 24,
    modelCount: 10,
    catalogEntryCount: 72,
    timelineCount: 34,
    schoolCount: 12,
    glossaryCount: 177,
    quizCount: 40,
    chapters: [
      { id: 'cs-01', number: '01', title: 'Information, Bits & Boolean Logic', domain: 'Foundations' },
      { id: 'cs-02', number: '02', title: 'Automata & Formal Languages', domain: 'Automata' },
      { id: 'cs-03', number: '03', title: 'Computability & Decidability', domain: 'Computability' },
      { id: 'cs-04', number: '04', title: 'Computational Complexity', domain: 'Complexity' },
      { id: 'cs-05', number: '05', title: 'Logic, Proofs & Type Theory', domain: 'Logic & Types' },
      { id: 'cs-06', number: '06', title: 'Quantum Computing Foundations', domain: 'Quantum' },
      { id: 'cs-07', number: '07', title: 'Core Data Structures', domain: 'Data Structures' },
      { id: 'cs-08', number: '08', title: 'Sorting, Searching & Recursion', domain: 'Algorithms' },
      { id: 'cs-09', number: '09', title: 'Graph Algorithms & Optimization', domain: 'Graphs & DP' },
      { id: 'cs-10', number: '10', title: 'Programming Paradigms & Semantics', domain: 'Languages' },
      { id: 'cs-11', number: '11', title: 'Compilers, Interpreters & Runtimes', domain: 'Compilers' },
      { id: 'cs-12', number: '12', title: 'Software Engineering & Design', domain: 'Engineering' },
      { id: 'cs-13', number: '13', title: 'Computer Architecture & Hardware', domain: 'Architecture' },
      { id: 'cs-14', number: '14', title: 'Operating Systems & Concurrency', domain: 'Operating Systems' },
      { id: 'cs-15', number: '15', title: 'Computer Networks & The Internet', domain: 'Networking' },
      { id: 'cs-16', number: '16', title: 'Databases & Storage Engines', domain: 'Databases' },
      { id: 'cs-17', number: '17', title: 'Distributed Systems & Consensus', domain: 'Distributed' },
      { id: 'cs-18', number: '18', title: 'Systems Performance & Cloud Infrastructure', domain: 'Infrastructure' },
      { id: 'cs-19', number: '19', title: 'Cryptography & Applied Security', domain: 'Security' },
      { id: 'cs-20', number: '20', title: 'Classical AI, Search & Reasoning', domain: 'Classical AI' },
      { id: 'cs-21', number: '21', title: 'Machine Learning Foundations', domain: 'Machine Learning' },
      { id: 'cs-22', number: '22', title: 'Deep Learning & Generative Models', domain: 'Deep Learning' },
      { id: 'cs-23', number: '23', title: 'Computer Graphics, Vision & Geometry', domain: 'Graphics & Vision' },
      { id: 'cs-24', number: '24', title: 'Human–Computer Interaction & Ethics', domain: 'HCI & Ethics' },
    ],
    models: [
      { id: 'big-o', label: 'Big-O Growth', chapterRef: 'Ch. 04' },
      { id: 'sorting-steps', label: 'Sorting Stepper', chapterRef: 'Ch. 08' },
      { id: 'graph-search', label: 'Graph Search', chapterRef: 'Ch. 09' },
      { id: 'hash-collision', label: 'Hash Load Factor', chapterRef: 'Ch. 07' },
      { id: 'cache-hierarchy', label: 'Cache & Amdahl', chapterRef: 'Ch. 13' },
      { id: 'tcp-window', label: 'TCP Congestion', chapterRef: 'Ch. 15' },
      { id: 'cap-pacelc', label: 'CAP & PACELC', chapterRef: 'Ch. 17' },
      { id: 'diffie-hellman', label: 'Diffie–Hellman', chapterRef: 'Ch. 19' },
      { id: 'bias-variance', label: 'Bias–Variance', chapterRef: 'Ch. 21' },
      { id: 'fitts-law', label: 'Fitts’s Law', chapterRef: 'Ch. 24' },
    ],
    load: async () => (await import('./computer-science')).COMPUTER_SCIENCE_MODULE,
  },
};

const moduleCache = new Map<string, DisciplineModuleContent>();
const inflightLoads = new Map<string, Promise<DisciplineModuleContent>>();

export const hasModule = (id: string): boolean => Boolean(MODULE_MANIFESTS[id]);

export const getModuleManifest = (id: string): ModuleManifest | undefined =>
  MODULE_MANIFESTS[id];

export const getAllManifests = (): ModuleManifest[] => Object.values(MODULE_MANIFESTS);

export const getCachedModule = (id: string): DisciplineModuleContent | undefined =>
  moduleCache.get(id);

export const getLoadedModules = (): DisciplineModuleContent[] =>
  Array.from(moduleCache.values());

export async function loadModule(id: string): Promise<DisciplineModuleContent | undefined> {
  const cached = moduleCache.get(id);
  if (cached) return cached;

  const manifest = MODULE_MANIFESTS[id];
  if (!manifest) return undefined;

  const pending = inflightLoads.get(id);
  if (pending) return pending;

  const promise = manifest
    .load()
    .then((mod) => {
      moduleCache.set(id, mod);
      inflightLoads.delete(id);
      return mod;
    })
    .catch((err) => {
      inflightLoads.delete(id);
      throw err;
    });

  inflightLoads.set(id, promise);
  return promise;
}
