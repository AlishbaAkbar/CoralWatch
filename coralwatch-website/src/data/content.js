export const NAV = [
  { id: 'problem', label: 'The Problem' },
  { id: 'solution', label: 'Solution' },
  { id: 'technology', label: 'Technology' },
  { id: 'classification', label: 'Coral Health' },
  { id: 'research', label: 'Research' },
  { id: 'about', label: 'About' },
];

export const THREATS = [
  ['Coral bleaching', 'Heat-stressed coral expels the algae it depends on, turns pale, and loses its main food source.'],
  ['Coral mortality', 'Prolonged stress leaves colonies dead, and the reef structure that sheltered other species begins to erode.'],
  ['Marine pollution', 'Runoff, plastics and sediment cloud the water and weaken coral and the life around it.'],
  ['Rising ocean temperatures', 'Even small, sustained increases push reefs past the range corals tolerate.'],
  ['Slow manual inspection', 'Divers reviewing reef images by hand cannot keep pace with how fast conditions change.'],
];

export const STEPS = [
  ['Upload underwater images', 'Add reef photos from surveys, divers or fixed cameras.'],
  ['AI processes the image', 'Colour, contrast and clarity are corrected for underwater conditions.'],
  ['Detect coral regions', 'The system locates coral so analysis focuses on the reef, not the water.'],
  ['Classify coral health', 'Each region is assigned a health condition.'],
  ['Generate insights and reports', 'Results are summarised visually so researchers can review and compare.'],
];

export const TECH = [
  ['Computer Vision', 'Reading reef imagery: colour, texture and structure.', 'core'],
  ['Deep Learning', 'Neural networks trained to recognise coral health patterns.', 'core'],
  ['CNN / ResNet50', 'A convolutional baseline built on local visual features.', 'core'],
  ['Vision Transformers (ViT)', 'Attention-based models that look at an image as a set of patches.', 'core'],
  ['Preprocessing and enhancement', 'Correcting the blue-green cast and low contrast of underwater photos.', 'core'],
  ['Coral health classification', 'Four classes: healthy, bleached, dead and diseased.', 'core'],
  ['Detection and segmentation', 'Locating and outlining coral regions within an image.', 'optional'],
];

export const CLASSES = [
  ['Healthy', 'healthy', 'Rich colour and intact tissue. Coral is alive and actively feeding.'],
  ['Bleached', 'bleached', 'Pale or white coral that has lost its algae. Stressed, but sometimes able to recover.'],
  ['Dead', 'dead', 'Skeleton without living tissue, often covered by algae or sediment.'],
  ['Diseased', 'diseased', 'Lesions, discoloured patches or tissue loss that suggest infection.'],
];

export const COMPARE = [
  ['Convolutional networks (ResNet50)', 'Learn from local patterns first, such as edges and textures, then combine them into larger shapes. A well-understood baseline for image classification.'],
  ['Vision Transformers (ViT)', 'Split an image into patches and use attention to relate every patch to every other, so context across the whole scene can inform a decision.'],
];

export const DIRECTIONS = [
  'Comparing CNN and Vision Transformer models on coral health classification',
  'Automating coral health assessment from still images',
  'Image-based monitoring that reduces time spent on manual review',
  'Supporting repeated reef surveys so change can be tracked over time',
];

export const PIPELINE = [
  ['Image input', 'Underwater photograph'],
  ['Preprocessing', 'Enhance and normalise'],
  ['Feature learning', 'CNN or ViT backbone'],
  ['Classification', 'Four health classes'],
  ['Report', 'Visual insights'],
];

export const ABOUT = [
  ['Mission', 'Give reef researchers a faster, more consistent way to assess coral health from images.'],
  ['Vision', 'Routine, image-based reef monitoring that helps conservation teams act before damage becomes permanent.'],
  ['Conservation purpose', 'Healthy reefs protect coastlines and sustain marine life. Earlier, clearer information supports better protection.'],
];

// Add real URLs/addresses here; entries without a value render as plain "coming soon" text, never as dead links.
export const CONTACT = [
  { label: 'Email', value: '', href: '' },
  { label: 'GitHub', value: '', href: '' },
  { label: 'LinkedIn', value: '', href: '' },
];
