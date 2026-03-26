/**
 * Evaluation system types — 6-dimension grading framework.
 *
 * Dimensions: A (Technical), B (Anti-Slop), C (Technique),
 *             D (Brand), E (VLM Visual), F (Content)
 */

import type { FormatName } from './format';

// ── Criterion types ────────────────────────────────────────────────────────

/** All supported criterion check types */
export type CriterionType =
  | 'html-present' | 'html-absent'
  | 'css-present'  | 'css-absent'
  | 'tsx-present'  | 'tsx-absent'
  | 'js-present'   | 'js-absent'
  | 'any-present'  | 'any-absent'
  | 'dom-present'  | 'dom-absent' | 'dom-count'
  | 'dom-attr'     | 'dom-style';

/** A single evaluation criterion */
export interface Criterion {
  name: string;
  weight: number;
  type: CriterionType;
  pattern: RegExp | string;
  detail: string;
  /** For dom-count: minimum element count */
  min?: number;
  /** For dom-count: maximum element count */
  max?: number;
  /** For dom-attr: CSS selector */
  selector?: string;
}

// ── Grader results ─────────────────────────────────────────────────────────

/** Single criterion result */
export interface CriterionResult {
  name: string;
  weight: number;
  pass: boolean;
  detail: string;
}

/** Grader output for a dimension */
export interface GradeResult {
  results: CriterionResult[];
  score: number;
  max: number;
  filesChecked?: number;
}

/** Text corpus extracted from output files */
export interface Corpus {
  html: string;
  css: string;
  tsx: string;
  js: string;
}

/** Collected file with content */
export interface CollectedFile {
  path: string;
  content: string;
}

// ── Slop patterns ──────────────────────────────────────────────────────────

/** Anti-slop pattern definition */
export interface SlopPattern {
  name: string;
  pattern: RegExp;
  detail: string;
}

/** Slop check result */
export interface SlopResult {
  name: string;
  detail: string;
  found: boolean;
}

// ── Technique patterns ─────────────────────────────────────────────────────

/** Advanced technique pattern */
export interface TechniquePattern {
  name: string;
  pattern: RegExp;
  detail: string;
}

/** Technique grader result (extends GradeResult) */
export interface TechniqueGradeResult extends GradeResult {
  techniques: string[];
}

// ── VLM types ──────────────────────────────────────────────────────────────

/** VLM visual quality aspect */
export interface VLMAspect {
  id: string;
  name: string;
  description: string;
}

/** VLM grading context (style info for fidelity scoring) */
export interface VLMContext {
  styleName: string;
  styleDNA: string;
  format: string;
}

/** VLM scores returned by Claude vision */
export interface VLMScores {
  composition: number;
  typography: number;
  color: number;
  style_fidelity: number;
  finish: number;
  notes: string;
}

/** VLM grader options */
export interface VLMGraderOptions {
  apiKey?: string;
  model?: string;
}

// ── Scenario ───────────────────────────────────────────────────────────────

/** Content richness grading config */
export interface ContentConfig {
  minWordCount: number;
  minSections: number;
  requireBilingual: boolean;
  maxEmptySections: number;
}

/** Full scenario definition */
export interface Scenario {
  id: string;
  format: FormatName | string;
  prompt: string;
  skill: string;
  style: string;
  outputGlob: string;
  /** Dimension A: Technical Correctness criteria */
  criteria: Criterion[];
  /** Dimension B: Extra scenario-specific slop patterns */
  slopOverrides: Criterion[];
  /** Dimension D: Brand consistency checks */
  brandChecks: Criterion[];
  /** Dimension E: VLM visual quality context (null = skip VLM) */
  vlmContext: VLMContext | null;
  /** Dimension F: Content richness config */
  contentConfig: ContentConfig;
}

// ── Dimensions & scoring ───────────────────────────────────────────────────

/** The 6 grading dimension keys */
export type DimensionKey = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

/** Dimension definition */
export interface Dimension {
  name: string;
  weight: number;
}

/** Per-dimension score */
export interface DimensionScore {
  score: number;
  max: number;
}

/** Aggregated scenario score */
export interface ScenarioScore {
  score: number;
  max: number;
  pct: number;
}

/** Suite-level score */
export interface SuiteScore {
  score: number;
  formats: number;
}

// ── Baseline ───────────────────────────────────────────────────────────────

/** Single baseline entry (append-only) */
export interface BaselineEntry {
  timestamp: string;
  suiteScore: number;
  vlmEnabled: boolean;
  formatScores: Record<string, number>;
  scenarioScores: Record<string, number>;
}

/** Baseline file structure */
export interface BaselineFile {
  entries: BaselineEntry[];
}

// ── Screenshot ─────────────────────────────────────────────────────────────

/** Screenshot capture options */
export interface CaptureOptions {
  width?: number;
  height?: number;
  dpr?: number;
  pages?: string[];
  screenshotDir?: string;
}

/** Captured screenshot info */
export interface ScreenshotInfo {
  page: string;
  path: string;
  width: number;
  height: number;
}
