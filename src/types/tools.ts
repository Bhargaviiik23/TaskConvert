export type ToolCategory =
  | 'pdf'
  | 'image'
  | 'video'
  | 'audio'
  | 'document'
  | 'text'
  | 'developer'
  | 'more';

export type ToolId =
  | 'pdf-to-word'
  | 'compress-pdf'
  | 'merge-pdf'
  | 'split-pdf'
  | 'image-compressor'
  | 'image-converter'
  | 'image-resizer'
  | 'video-editor'
  | 'mp4-to-mp3'
  | 'video-frame-extractor'
  | 'audio-trimmer'
  | 'document-converter'
  | 'csv-to-json'
  | 'text-transform'
  | 'word-counter'
  | 'text-diff'
  | 'json-formatter'
  | 'base64-url'
  | 'regex-tester'
  | 'jwt-inspector'
  | 'color-contrast'
  | 'css-shadow'
  | 'gradient-builder'
  | 'password-gen'
  | 'unit-timestamp';

export type ToolIconName =
  | 'FileText'
  | 'Image'
  | 'Play'
  | 'Music'
  | 'FileSpreadsheet'
  | 'Feather'
  | 'Code2'
  | 'LayoutGrid'
  | 'Minimize2'
  | 'Layers'
  | 'Scissors'
  | 'SlidersHorizontal'
  | 'Film'
  | 'AudioLines'
  | 'Table2'
  | 'Braces'
  | 'ArrowLeftRight'
  | 'Regex'
  | 'KeyRound'
  | 'Contrast'
  | 'Palette'
  | 'Type'
  | 'GitCompare'
  | 'ShieldCheck'
  | 'Clock';

export interface CategoryCardDefinition {
  id: ToolCategory;
  title: string;
  navLabel: string;
  description: string;
  iconName: ToolIconName;
  iconBgClass: string;
  iconColorClass: string;
}

export interface ToolDefinition {
  id: ToolId;
  name: string;
  shortName: string;
  category: ToolCategory;
  categoryLabel: string;
  description: string;
  keywords: string[];
  outputFormat: string;
  iconName: ToolIconName;
  iconBgClass: string;
  iconColorClass: string;
  popular?: boolean;
}

export const CATEGORY_CARDS: CategoryCardDefinition[] = [
  {
    id: 'pdf',
    title: 'PDF Tools',
    navLabel: 'PDF',
    description: 'Convert, merge, split and edit PDFs.',
    iconName: 'FileText',
    iconBgClass: 'bg-[#FEECEC]',
    iconColorClass: 'text-[#EF4444]',
  },
  {
    id: 'image',
    title: 'Image Tools',
    navLabel: 'Image',
    description: 'Convert, compress, resize and edit images.',
    iconName: 'Image',
    iconBgClass: 'bg-[#E8F2FF]',
    iconColorClass: 'text-[#2563EB]',
  },
  {
    id: 'video',
    title: 'Video Tools',
    navLabel: 'Video',
    description: 'Convert, compress and edit video files.',
    iconName: 'Play',
    iconBgClass: 'bg-[#EFEAFF]',
    iconColorClass: 'text-[#7C3AED]',
  },
  {
    id: 'audio',
    title: 'Audio Tools',
    navLabel: 'Audio',
    description: 'Convert and edit audio files.',
    iconName: 'Music',
    iconBgClass: 'bg-[#E5F9EE]',
    iconColorClass: 'text-[#10B981]',
  },
  {
    id: 'document',
    title: 'Document Tools',
    navLabel: 'Document',
    description: 'Convert between Word, Excel, PowerPoint and more.',
    iconName: 'FileSpreadsheet',
    iconBgClass: 'bg-[#E8F2FF]',
    iconColorClass: 'text-[#2563EB]',
  },
  {
    id: 'text',
    title: 'Text Tools',
    navLabel: 'Text',
    description: 'Edit, format and convert text online.',
    iconName: 'Feather',
    iconBgClass: 'bg-[#FFF5DC]',
    iconColorClass: 'text-[#EAB308]',
  },
  {
    id: 'developer',
    title: 'Developer Tools',
    navLabel: 'Developer',
    description: 'Format, validate and convert code and data.',
    iconName: 'Code2',
    iconBgClass: 'bg-[#ECEFFF]',
    iconColorClass: 'text-[#4F46E5]',
  },
  {
    id: 'more',
    title: 'More Tools',
    navLabel: 'More',
    description: 'Explore additional useful tools.',
    iconName: 'LayoutGrid',
    iconBgClass: 'bg-[#ECEBFF]',
    iconColorClass: 'text-[#6366F1]',
  },
];

export const CATEGORY_BY_ID: Record<ToolCategory, CategoryCardDefinition> =
  CATEGORY_CARDS.reduce(
    (acc, cat) => {
      acc[cat.id] = cat;
      return acc;
    },
    {} as Record<ToolCategory, CategoryCardDefinition>
  );

export const TOOLS: ToolDefinition[] = [
  // PDF Tools
  {
    id: 'pdf-to-word',
    name: 'PDF to Word',
    shortName: 'PDF to Word',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Extract readable content from PDF documents and export editable Word (.doc) files.',
    keywords: ['pdf', 'word', 'doc', 'docx', 'convert', 'extract'],
    outputFormat: 'DOC',
    iconName: 'FileText',
    iconBgClass: 'bg-[#E8F2FF]',
    iconColorClass: 'text-[#2563EB]',
    popular: true,
  },
  {
    id: 'compress-pdf',
    name: 'Compress PDF',
    shortName: 'Compress PDF',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Optimize PDF structure, strip unused metadata, and reduce file size locally.',
    keywords: ['pdf', 'compress', 'reduce', 'optimize', 'shrink', 'size'],
    outputFormat: 'PDF',
    iconName: 'Minimize2',
    iconBgClass: 'bg-[#EFEAFF]',
    iconColorClass: 'text-[#7C3AED]',
    popular: true,
  },
  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    shortName: 'Merge PDF',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Combine multiple PDF documents into one ordered PDF file directly in your browser.',
    keywords: ['pdf', 'merge', 'combine', 'join', 'stitch'],
    outputFormat: 'PDF',
    iconName: 'Layers',
    iconBgClass: 'bg-[#FCEAF2]',
    iconColorClass: 'text-[#EC4899]',
    popular: true,
  },
  {
    id: 'split-pdf',
    name: 'Split PDF',
    shortName: 'Split PDF',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Extract specific page ranges from a PDF document into a clean new file.',
    keywords: ['pdf', 'split', 'extract', 'pages', 'cut'],
    outputFormat: 'PDF',
    iconName: 'Scissors',
    iconBgClass: 'bg-[#FEECEC]',
    iconColorClass: 'text-[#EF4444]',
  },

  // Image Tools
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    shortName: 'Image Compressor',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Compress JPG, PNG, and WebP images with live quality control and instant savings.',
    keywords: ['image', 'compress', 'jpg', 'png', 'webp', 'optimize', 'photo'],
    outputFormat: 'JPG / WebP',
    iconName: 'Image',
    iconBgClass: 'bg-[#E5F9EE]',
    iconColorClass: 'text-[#10B981]',
    popular: true,
  },
  {
    id: 'image-converter',
    name: 'Image Converter',
    shortName: 'Image Converter',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert images seamlessly between WebP, JPEG, and PNG formats locally.',
    keywords: ['image', 'convert', 'png', 'jpeg', 'webp', 'format'],
    outputFormat: 'WebP / PNG',
    iconName: 'ArrowLeftRight',
    iconBgClass: 'bg-[#E8F2FF]',
    iconColorClass: 'text-[#2563EB]',
  },
  {
    id: 'image-resizer',
    name: 'Image Resizer',
    shortName: 'Image Resizer',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Resize photos to exact pixel dimensions with optional aspect-ratio locking.',
    keywords: ['image', 'resize', 'dimensions', 'scale', 'crop', 'width'],
    outputFormat: 'Image',
    iconName: 'SlidersHorizontal',
    iconBgClass: 'bg-[#E8F2FF]',
    iconColorClass: 'text-[#2563EB]',
  },

  // Video Tools
  {
    id: 'video-editor',
    name: 'Video Editor Studio',
    shortName: 'Video Editor',
    category: 'video',
    categoryLabel: 'Video Tools',
    description: 'Edit multi-track video timelines, titles, filters, and audio with live preview and export.',
    keywords: ['video', 'editor', 'timeline', 'trim', 'cut', 'studio', 'filters', 'titles'],
    outputFormat: 'WebM / PNG',
    iconName: 'Film',
    iconBgClass: 'bg-[#EFEAFF]',
    iconColorClass: 'text-[#7C3AED]',
  },
  {
    id: 'mp4-to-mp3',
    name: 'MP4 to MP3',
    shortName: 'MP4 to MP3',
    category: 'video',
    categoryLabel: 'Video Tools',
    description: 'Extract clean audio tracks from video clips and download ready-to-play audio.',
    keywords: ['mp4', 'mp3', 'video', 'audio', 'extract', 'convert', 'wav'],
    outputFormat: 'Audio',
    iconName: 'Play',
    iconBgClass: 'bg-[#E8F2FF]',
    iconColorClass: 'text-[#2563EB]',
    popular: true,
  },
  {
    id: 'video-frame-extractor',
    name: 'Video Frame Extractor',
    shortName: 'Frame Extractor',
    category: 'video',
    categoryLabel: 'Video Tools',
    description: 'Scrub any video clip and capture full-resolution PNG stills from exact timestamps.',
    keywords: ['video', 'frame', 'screenshot', 'still', 'png', 'thumbnail'],
    outputFormat: 'PNG',
    iconName: 'Film',
    iconBgClass: 'bg-[#EFEAFF]',
    iconColorClass: 'text-[#7C3AED]',
  },

  // Audio Tools
  {
    id: 'audio-trimmer',
    name: 'Audio Trimmer & Converter',
    shortName: 'Audio Trimmer',
    category: 'audio',
    categoryLabel: 'Audio Tools',
    description: 'Trim start and end times, preview waveforms, and export lossless WAV audio.',
    keywords: ['audio', 'trim', 'cut', 'wav', 'mp3', 'sound', 'clip'],
    outputFormat: 'WAV',
    iconName: 'AudioLines',
    iconBgClass: 'bg-[#E5F9EE]',
    iconColorClass: 'text-[#10B981]',
  },

  // Document Tools
  {
    id: 'document-converter',
    name: 'Document Converter',
    shortName: 'Document Converter',
    category: 'document',
    categoryLabel: 'Document Tools',
    description: 'Convert Markdown, HTML, and plain text into formatted Word (.doc) or HTML files.',
    keywords: ['document', 'word', 'markdown', 'html', 'doc', 'export'],
    outputFormat: 'DOC / HTML',
    iconName: 'FileSpreadsheet',
    iconBgClass: 'bg-[#E8F2FF]',
    iconColorClass: 'text-[#2563EB]',
  },
  {
    id: 'csv-to-json',
    name: 'CSV & Spreadsheet Converter',
    shortName: 'CSV Converter',
    category: 'document',
    categoryLabel: 'Document Tools',
    description: 'Convert CSV spreadsheet tables to structured JSON or formatted Markdown tables.',
    keywords: ['csv', 'excel', 'spreadsheet', 'json', 'table', 'tsv'],
    outputFormat: 'JSON / CSV',
    iconName: 'Table2',
    iconBgClass: 'bg-[#E8F2FF]',
    iconColorClass: 'text-[#2563EB]',
  },

  // Text Tools
  {
    id: 'text-transform',
    name: 'Case Converter & Cleaner',
    shortName: 'Text Cleaner',
    category: 'text',
    categoryLabel: 'Text Tools',
    description: 'Convert text casing, remove duplicates, trim whitespace, sort lines, and build slugs.',
    keywords: ['text', 'case', 'camel', 'snake', 'kebab', 'slug', 'sort', 'clean'],
    outputFormat: 'Text',
    iconName: 'Type',
    iconBgClass: 'bg-[#FFF5DC]',
    iconColorClass: 'text-[#D97706]',
  },
  {
    id: 'word-counter',
    name: 'Word Counter & Readability',
    shortName: 'Word Counter',
    category: 'text',
    categoryLabel: 'Text Tools',
    description: 'Measure word count, characters, reading time, sentences, and top keyword density.',
    keywords: ['word', 'character', 'count', 'readability', 'text', 'reading time'],
    outputFormat: 'Metrics',
    iconName: 'Feather',
    iconBgClass: 'bg-[#FFF5DC]',
    iconColorClass: 'text-[#D97706]',
  },
  {
    id: 'text-diff',
    name: 'Line-by-Line Text Diff',
    shortName: 'Text Diff',
    category: 'text',
    categoryLabel: 'Text Tools',
    description: 'Compare two text drafts line by line to inspect additions and removals clearly.',
    keywords: ['diff', 'compare', 'changes', 'text', 'patch'],
    outputFormat: 'Diff',
    iconName: 'GitCompare',
    iconBgClass: 'bg-[#FFF5DC]',
    iconColorClass: 'text-[#D97706]',
  },

  // Developer Tools
  {
    id: 'json-formatter',
    name: 'JSON Formatter & Validator',
    shortName: 'JSON Formatter',
    category: 'developer',
    categoryLabel: 'Developer Tools',
    description: 'Prettify, minify, sort object keys recursively, and pinpoint JSON syntax errors.',
    keywords: ['json', 'format', 'pretty', 'minify', 'validate', 'developer'],
    outputFormat: 'JSON',
    iconName: 'Braces',
    iconBgClass: 'bg-[#ECEFFF]',
    iconColorClass: 'text-[#4F46E5]',
  },
  {
    id: 'base64-url',
    name: 'Base64 & URL Encoder',
    shortName: 'Base64 & URL',
    category: 'developer',
    categoryLabel: 'Developer Tools',
    description: 'UTF-8 safe Base64 and URL component encoding and decoding with byte counts.',
    keywords: ['base64', 'url', 'encode', 'decode', 'utf8', 'developer'],
    outputFormat: 'String',
    iconName: 'ArrowLeftRight',
    iconBgClass: 'bg-[#ECEFFF]',
    iconColorClass: 'text-[#4F46E5]',
  },
  {
    id: 'regex-tester',
    name: 'Regular Expression Tester',
    shortName: 'Regex Tester',
    category: 'developer',
    categoryLabel: 'Developer Tools',
    description: 'Evaluate regular expressions live with highlighted matches and capture groups.',
    keywords: ['regex', 'regexp', 'pattern', 'match', 'developer'],
    outputFormat: 'Matches',
    iconName: 'Regex',
    iconBgClass: 'bg-[#ECEFFF]',
    iconColorClass: 'text-[#4F46E5]',
  },
  {
    id: 'jwt-inspector',
    name: 'JWT Token Inspector',
    shortName: 'JWT Inspector',
    category: 'developer',
    categoryLabel: 'Developer Tools',
    description: 'Decode JWT headers, payload claims, and expiration timestamps locally.',
    keywords: ['jwt', 'token', 'auth', 'decode', 'claims', 'developer'],
    outputFormat: 'Claims',
    iconName: 'KeyRound',
    iconBgClass: 'bg-[#ECEFFF]',
    iconColorClass: 'text-[#4F46E5]',
  },

  // More Tools
  {
    id: 'color-contrast',
    name: 'Color & WCAG Contrast Checker',
    shortName: 'Color Contrast',
    category: 'more',
    categoryLabel: 'More Tools',
    description: 'Convert HEX, RGB, and HSL while testing WCAG 2.1 AA and AAA contrast ratios.',
    keywords: ['color', 'hex', 'rgb', 'hsl', 'wcag', 'contrast'],
    outputFormat: 'HEX / Ratio',
    iconName: 'Contrast',
    iconBgClass: 'bg-[#ECEBFF]',
    iconColorClass: 'text-[#6366F1]',
  },
  {
    id: 'css-shadow',
    name: 'CSS Shadow Studio',
    shortName: 'CSS Shadow',
    category: 'more',
    categoryLabel: 'More Tools',
    description: 'Fine-tune elevation shadows and corner radii with live light/dark canvas previews.',
    keywords: ['css', 'shadow', 'box-shadow', 'radius', 'design'],
    outputFormat: 'CSS',
    iconName: 'Layers',
    iconBgClass: 'bg-[#ECEBFF]',
    iconColorClass: 'text-[#6366F1]',
  },
  {
    id: 'gradient-builder',
    name: 'CSS Gradient Builder',
    shortName: 'Gradient Builder',
    category: 'more',
    categoryLabel: 'More Tools',
    description: 'Build multi-stop linear and radial CSS gradients with angle and stop sliders.',
    keywords: ['gradient', 'css', 'linear', 'radial', 'colors'],
    outputFormat: 'CSS',
    iconName: 'Palette',
    iconBgClass: 'bg-[#ECEBFF]',
    iconColorClass: 'text-[#6366F1]',
  },
  {
    id: 'password-gen',
    name: 'Password Generator',
    shortName: 'Password Gen',
    category: 'more',
    categoryLabel: 'More Tools',
    description: 'Generate cryptographically random passwords or passphrases with live entropy math.',
    keywords: ['password', 'passphrase', 'security', 'random', 'crypto'],
    outputFormat: 'Secret',
    iconName: 'ShieldCheck',
    iconBgClass: 'bg-[#ECEBFF]',
    iconColorClass: 'text-[#6366F1]',
  },
  {
    id: 'unit-timestamp',
    name: 'Unix Epoch & Unit Converter',
    shortName: 'Epoch & Units',
    category: 'more',
    categoryLabel: 'More Tools',
    description: 'Convert Unix timestamps to ISO/UTC dates and calculate PX/REM and data storage.',
    keywords: ['unix', 'epoch', 'timestamp', 'date', 'px', 'rem', 'bytes'],
    outputFormat: 'Units',
    iconName: 'Clock',
    iconBgClass: 'bg-[#ECEBFF]',
    iconColorClass: 'text-[#6366F1]',
  },
];

export const TOOL_BY_ID: Record<ToolId, ToolDefinition> = TOOLS.reduce(
  (acc, tool) => {
    acc[tool.id] = tool;
    return acc;
  },
  {} as Record<ToolId, ToolDefinition>
);

export const POPULAR_TOOL_IDS: ToolId[] = [
  'pdf-to-word',
  'compress-pdf',
  'image-compressor',
  'mp4-to-mp3',
  'merge-pdf',
];
