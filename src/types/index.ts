// Style change types
export interface StyleChange {
  property: string;
  oldValue: string | null;
  newValue: string | null;
  type: 'added' | 'removed' | 'modified';
}

// Text content change
export interface TextChange {
  location: string;
  oldText: string | null;
  newText: string | null;
  type: 'added' | 'removed' | 'modified';
}

// Child component change
export interface ChildChange {
  componentName: string;
  location: string;
  type: 'added' | 'removed' | 'modified';
  props?: PropChange[];
}

// Prop change
export interface PropChange {
  name: string;
  oldValue: string | null;
  newValue: string | null;
  type: 'added' | 'removed' | 'modified';
}

// Extracted styles from a component
export interface ExtractedStyles {
  colors: StyleEntry[];
  spacing: StyleEntry[];
  typography: StyleEntry[];
  other: StyleEntry[];
}

export interface StyleEntry {
  property: string;
  value: string;
  source: 'tailwind' | 'styled-components' | 'css-modules' | 'inline';
  raw?: string;
}

// Component child representation
export interface ComponentChild {
  name: string;
  props: PropEntry[];
  children: ComponentChild[];
  textContent?: string;
  location: {
    start: { line: number; column: number };
    end: { line: number; column: number };
  };
}

export interface PropEntry {
  name: string;
  value: string;
  isExpression: boolean;
}

// Parsed component structure
export interface ParsedComponent {
  name: string;
  children: ComponentChild[];
  props: PropEntry[];
  styles: ExtractedStyles;
  imports: ImportInfo[];
}

export interface ImportInfo {
  source: string;
  specifiers: string[];
  isDefault: boolean;
  isStyleModule: boolean;
}

// Comparison result
export interface ComparisonResult {
  summary: string;
  changes: {
    text: TextChange[];
    children: ChildChange[];
    props: PropChange[];
    styles: {
      colors: StyleChange[];
      spacing: StyleChange[];
      typography: StyleChange[];
    };
  };
}

// Analysis result
export interface AnalysisResult {
  name: string;
  children: ComponentChild[];
  props: PropEntry[];
  styles: ExtractedStyles;
}

// Tailwind class categories
export type TailwindCategory = 'colors' | 'spacing' | 'typography' | 'other';

export interface TailwindClassInfo {
  className: string;
  category: TailwindCategory;
  property: string;
  value: string;
}
