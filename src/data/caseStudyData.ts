export type PipelineStageId = 'solar-trap' | 'on-device-ml' | 'lorawan' | 'farmer-alerts';

export interface PipelineStage {
  id: PipelineStageId;
  index: string;
  title: string;
  subtitle: string;
  layerCategory: string;
  accentHex: string;
  badgeBgClass: string;
  badgeBorderClass: string;
  badgeTextClass: string;
  summary: string;
  specs: { label: string; value: string }[];
  offlineBehavior: string;
}

export interface DetectedPest {
  id: string;
  species: string;
  scientificName: string;
  confidence: number;
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
  severity: 'low' | 'moderate' | 'high';
}

export interface TrapScenario {
  id: 'baseline' | 'moderate' | 'outbreak';
  label: string;
  totalCount: number;
  thresholdExceeded: boolean;
  captureWindow: string;
  batteryPct: number;
  solarHarvestW: number;
  inferenceMs: number;
  packetBytes: number;
  detections: DetectedPest[];
}

export interface TimeSeriesPoint {
  hour: number;
  label: string;
  edgeCount: number;
  manualCheckCount: number | null;
  syncedViaLoRa: boolean;
}

export interface NarrativeSection {
  index: string;
  title: string;
  body: string;
  highlightMetric?: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'solar-trap',
    index: '01',
    title: 'Solar Camera Trap',
    subtitle: 'Autonomous optical capture in off-grid fields',
    layerCategory: 'Sensor / Device',
    accentHex: '#5B3CC4',
    badgeBgClass: 'bg-indigo-700',
    badgeBorderClass: 'border-indigo-800',
    badgeTextClass: 'text-indigo-700',
    summary:
      'Weatherproof solar-powered camera trap mounted beside pheromone lures and yellow sticky plates captures high-contrast macro frames at scheduled intervals without grid power.',
    specs: [
      { label: 'Solar Array', value: '5W Monocrystalline' },
      { label: 'Reserve Battery', value: '6,400 mAh LiFePO4 (14-day autonomy)' },
      { label: 'Image Sensor', value: '2MP Global Shutter CMOS' },
      { label: 'Enclosure', value: 'IP66 UV-Stabilized Polycarbonate' },
    ],
    offlineBehavior:
      'Continues scheduled optical capture and wake-on-lure cycles independently of cellular or gateway presence.',
  },
  {
    id: 'on-device-ml',
    index: '02',
    title: 'On-Device ML',
    subtitle: 'Lightweight object detection · Local count & store',
    layerCategory: 'Edge',
    accentHex: '#1B6B3A',
    badgeBgClass: 'bg-emerald-800',
    badgeBorderClass: 'border-emerald-900',
    badgeTextClass: 'text-emerald-800',
    summary:
      'Quantized INT8 object-detection model identifies and counts target pest species directly on the trap microcontroller, committing timestamped counts to local flash memory.',
    specs: [
      { label: 'Model Footprint', value: '1.8 MB Quantized MobileNet-SSD' },
      { label: 'Inference Latency', value: '142 ms / frame on-device' },
      { label: 'Local Retention', value: '90-day circular NOR flash ring' },
      { label: 'Raw Image Upload', value: '0 MB required (processed locally)' },
    ],
    offlineBehavior:
      'Performs full pest classification, species counting, and threshold evaluation locally even during complete multi-day blackouts.',
  },
  {
    id: 'lorawan',
    index: '03',
    title: 'LoRaWAN (when up)',
    subtitle: 'Opportunistic sub-GHz telemetry sync',
    layerCategory: 'Network',
    accentHex: '#475569',
    badgeBgClass: 'bg-slate-600',
    badgeBorderClass: 'border-slate-700',
    badgeTextClass: 'text-slate-700',
    summary:
      'When a regional LoRaWAN gateway is reachable, the trap transmits compact 48-byte species count summaries rather than megabyte raw imagery, conserving airtime and battery.',
    specs: [
      { label: 'Radio Band', value: '868 / 915 MHz Sub-GHz ISM' },
      { label: 'Packet Payload', value: '48 bytes (counts + battery + CRC)' },
      { label: 'Line-of-Sight Range', value: 'Up to 12 km rural radius' },
      { label: 'Queue Recovery', value: 'Automatic FIFO burst flush on reconnect' },
    ],
    offlineBehavior:
      'Connectivity acts purely as an enhancement: unsent packets remain safely queued in flash memory and flush automatically when a link returns.',
  },
  {
    id: 'farmer-alerts',
    index: '04',
    title: 'Farmer Alerts',
    subtitle: 'Threshold-triggered intervention within hours',
    layerCategory: 'Cloud / Action',
    accentHex: '#C2410C',
    badgeBgClass: 'bg-orange-700',
    badgeBorderClass: 'border-orange-800',
    badgeTextClass: 'text-orange-700',
    summary:
      'Agronomists and smallholder farmers receive actionable infestation alerts within hours instead of waiting days for manual field scouting, enabling targeted pesticide application.',
    specs: [
      { label: 'Alert Lead Time', value: '2–4 hours vs. 5–7 days manual' },
      { label: 'Delivery Channels', value: 'SMS / WhatsApp / Field Console' },
      { label: 'Spray Precision', value: 'Plot-level targeted treatment' },
      { label: 'Pesticide Savings', value: 'Reduced blanket spraying volume' },
    ],
    offlineBehavior:
      'On-trap high-intensity amber indicator signals local scouts passing nearby when regional backhaul is unavailable.',
  },
];

export const HERO_METRICS = [
  {
    label: 'Alert Delivery Lead Time',
    value: '2.4 hrs',
    context: 'Down from 5–7 days of manual trap checks',
  },
  {
    label: 'Cloud Inference Dependency',
    value: '0%',
    context: 'Full detection & counting executes on-device',
  },
  {
    label: 'LoRaWAN Summary Payload',
    value: '48 B',
    context: 'Species counts synced vs. 2.4 MB raw frames',
  },
  {
    label: 'Solar Dark-Sky Reserve',
    value: '14 days',
    context: 'Autonomous operation across monsoon cover',
  },
];

export const TRAP_SCENARIOS: Record<TrapScenario['id'], TrapScenario> = {
  baseline: {
    id: 'baseline',
    label: 'Low Baseline (3 pests)',
    totalCount: 3,
    thresholdExceeded: false,
    captureWindow: '06:00 Local · Sector B-04',
    batteryPct: 94,
    solarHarvestW: 4.1,
    inferenceMs: 138,
    packetBytes: 48,
    detections: [
      {
        id: 'det-b1',
        species: 'Green Peach Aphid',
        scientificName: 'Myzus persicae',
        confidence: 0.94,
        xPct: 24,
        yPct: 30,
        wPct: 11,
        hPct: 13,
        severity: 'low',
      },
      {
        id: 'det-b2',
        species: 'Silverleaf Whitefly',
        scientificName: 'Bemisia tabaci',
        confidence: 0.91,
        xPct: 62,
        yPct: 48,
        wPct: 10,
        hPct: 12,
        severity: 'low',
      },
      {
        id: 'det-b3',
        species: 'Green Peach Aphid',
        scientificName: 'Myzus persicae',
        confidence: 0.89,
        xPct: 45,
        yPct: 71,
        wPct: 10,
        hPct: 12,
        severity: 'low',
      },
    ],
  },
  moderate: {
    id: 'moderate',
    label: 'Moderate Infestation (9 pests)',
    totalCount: 9,
    thresholdExceeded: false,
    captureWindow: '12:00 Local · Sector B-04',
    batteryPct: 97,
    solarHarvestW: 4.8,
    inferenceMs: 145,
    packetBytes: 48,
    detections: [
      {
        id: 'det-m1',
        species: 'Fall Armyworm Moth',
        scientificName: 'Spodoptera frugiperda',
        confidence: 0.96,
        xPct: 18,
        yPct: 22,
        wPct: 16,
        hPct: 17,
        severity: 'moderate',
      },
      {
        id: 'det-m2',
        species: 'Silverleaf Whitefly',
        scientificName: 'Bemisia tabaci',
        confidence: 0.92,
        xPct: 49,
        yPct: 28,
        wPct: 10,
        hPct: 12,
        severity: 'low',
      },
      {
        id: 'det-m3',
        species: 'Cotton Bollworm',
        scientificName: 'Helicoverpa armigera',
        confidence: 0.95,
        xPct: 71,
        yPct: 35,
        wPct: 15,
        hPct: 16,
        severity: 'moderate',
      },
      {
        id: 'det-m4',
        species: 'Green Peach Aphid',
        scientificName: 'Myzus persicae',
        confidence: 0.88,
        xPct: 32,
        yPct: 54,
        wPct: 10,
        hPct: 12,
        severity: 'low',
      },
      {
        id: 'det-m5',
        species: 'Fall Armyworm Moth',
        scientificName: 'Spodoptera frugiperda',
        confidence: 0.93,
        xPct: 58,
        yPct: 62,
        wPct: 15,
        hPct: 16,
        severity: 'moderate',
      },
      {
        id: 'det-m6',
        species: 'Silverleaf Whitefly',
        scientificName: 'Bemisia tabaci',
        confidence: 0.9,
        xPct: 16,
        yPct: 70,
        wPct: 10,
        hPct: 12,
        severity: 'low',
      },
      {
        id: 'det-m7',
        species: 'Green Peach Aphid',
        scientificName: 'Myzus persicae',
        confidence: 0.91,
        xPct: 78,
        yPct: 72,
        wPct: 10,
        hPct: 12,
        severity: 'low',
      },
      {
        id: 'det-m8',
        species: 'Silverleaf Whitefly',
        scientificName: 'Bemisia tabaci',
        confidence: 0.87,
        xPct: 42,
        yPct: 79,
        wPct: 10,
        hPct: 11,
        severity: 'low',
      },
      {
        id: 'det-m9',
        species: 'Cotton Bollworm',
        scientificName: 'Helicoverpa armigera',
        confidence: 0.94,
        xPct: 66,
        yPct: 15,
        wPct: 14,
        hPct: 14,
        severity: 'moderate',
      },
    ],
  },
  outbreak: {
    id: 'outbreak',
    label: 'Outbreak Threshold (15 pests)',
    totalCount: 15,
    thresholdExceeded: true,
    captureWindow: '18:00 Local · Sector B-04',
    batteryPct: 89,
    solarHarvestW: 2.3,
    inferenceMs: 151,
    packetBytes: 48,
    detections: [
      {
        id: 'det-o1',
        species: 'Fall Armyworm Moth',
        scientificName: 'Spodoptera frugiperda',
        confidence: 0.97,
        xPct: 12,
        yPct: 16,
        wPct: 15,
        hPct: 16,
        severity: 'high',
      },
      {
        id: 'det-o2',
        species: 'Fall Armyworm Moth',
        scientificName: 'Spodoptera frugiperda',
        confidence: 0.96,
        xPct: 34,
        yPct: 18,
        wPct: 15,
        hPct: 16,
        severity: 'high',
      },
      {
        id: 'det-o3',
        species: 'Cotton Bollworm',
        scientificName: 'Helicoverpa armigera',
        confidence: 0.95,
        xPct: 57,
        yPct: 15,
        wPct: 14,
        hPct: 15,
        severity: 'high',
      },
      {
        id: 'det-o4',
        species: 'Stem Borer',
        scientificName: 'Chilo partellus',
        confidence: 0.92,
        xPct: 77,
        yPct: 22,
        wPct: 13,
        hPct: 15,
        severity: 'high',
      },
      {
        id: 'det-o5',
        species: 'Fall Armyworm Moth',
        scientificName: 'Spodoptera frugiperda',
        confidence: 0.94,
        xPct: 21,
        yPct: 39,
        wPct: 15,
        hPct: 16,
        severity: 'high',
      },
      {
        id: 'det-o6',
        species: 'Cotton Bollworm',
        scientificName: 'Helicoverpa armigera',
        confidence: 0.93,
        xPct: 44,
        yPct: 41,
        wPct: 14,
        hPct: 15,
        severity: 'high',
      },
      {
        id: 'det-o7',
        species: 'Silverleaf Whitefly',
        scientificName: 'Bemisia tabaci',
        confidence: 0.91,
        xPct: 68,
        yPct: 44,
        wPct: 10,
        hPct: 12,
        severity: 'moderate',
      },
      {
        id: 'det-o8',
        species: 'Green Peach Aphid',
        scientificName: 'Myzus persicae',
        confidence: 0.89,
        xPct: 83,
        yPct: 48,
        wPct: 10,
        hPct: 12,
        severity: 'moderate',
      },
      {
        id: 'det-o9',
        species: 'Stem Borer',
        scientificName: 'Chilo partellus',
        confidence: 0.94,
        xPct: 14,
        yPct: 62,
        wPct: 13,
        hPct: 15,
        severity: 'high',
      },
      {
        id: 'det-o10',
        species: 'Fall Armyworm Moth',
        scientificName: 'Spodoptera frugiperda',
        confidence: 0.96,
        xPct: 36,
        yPct: 64,
        wPct: 15,
        hPct: 16,
        severity: 'high',
      },
      {
        id: 'det-o11',
        species: 'Cotton Bollworm',
        scientificName: 'Helicoverpa armigera',
        confidence: 0.92,
        xPct: 58,
        yPct: 65,
        wPct: 14,
        hPct: 15,
        severity: 'high',
      },
      {
        id: 'det-o12',
        species: 'Silverleaf Whitefly',
        scientificName: 'Bemisia tabaci',
        confidence: 0.9,
        xPct: 79,
        yPct: 69,
        wPct: 10,
        hPct: 12,
        severity: 'moderate',
      },
      {
        id: 'det-o13',
        species: 'Green Peach Aphid',
        scientificName: 'Myzus persicae',
        confidence: 0.88,
        xPct: 24,
        yPct: 81,
        wPct: 10,
        hPct: 11,
        severity: 'moderate',
      },
      {
        id: 'det-o14',
        species: 'Stem Borer',
        scientificName: 'Chilo partellus',
        confidence: 0.93,
        xPct: 47,
        yPct: 82,
        wPct: 13,
        hPct: 12,
        severity: 'high',
      },
      {
        id: 'det-o15',
        species: 'Fall Armyworm Moth',
        scientificName: 'Spodoptera frugiperda',
        confidence: 0.95,
        xPct: 69,
        yPct: 82,
        wPct: 14,
        hPct: 13,
        severity: 'high',
      },
    ],
  },
};

export const CASE_STUDY_NARRATIVE: NarrativeSection[] = [
  {
    index: '01',
    title: 'Context',
    body: 'An agri-tech company wanted to alert farmers to pest infestations early, in regions with poor connectivity.',
  },
  {
    index: '02',
    title: 'Challenge',
    body: 'Rural farms often had little to no reliable internet, ruling out cloud-dependent detection.',
  },
  {
    index: '03',
    title: 'Architecture — Hardware',
    body: 'Solar-powered camera traps with on-device compute.',
  },
  {
    index: '04',
    title: 'Architecture — Software',
    body: 'Lightweight on-device object-detection model identifying and counting target pest species locally; results stored and periodically synced via low-bandwidth LoRaWAN when connectivity allowed.',
  },
  {
    index: '05',
    title: 'Outcome',
    body: 'Farmers received pest alerts within hours instead of days (previously dependent on manual trap checks), enabling earlier, more targeted pesticide application.',
  },
  {
    index: '06',
    title: 'Key Takeaways',
    body: 'Edge ML enables intelligent functionality to continue even with sparse or no connectivity — the device should be useful standalone, with connectivity as an enhancement, not a dependency.',
  },
];

export const INITIAL_TIMESERIES: TimeSeriesPoint[] = [
  { hour: 0, label: 'Day 1 · 00h', edgeCount: 2, manualCheckCount: null, syncedViaLoRa: true },
  { hour: 12, label: 'Day 1 · 12h', edgeCount: 3, manualCheckCount: null, syncedViaLoRa: true },
  { hour: 24, label: 'Day 2 · 00h', edgeCount: 5, manualCheckCount: null, syncedViaLoRa: false },
  { hour: 36, label: 'Day 2 · 12h', edgeCount: 8, manualCheckCount: null, syncedViaLoRa: false },
  { hour: 48, label: 'Day 3 · 00h', edgeCount: 12, manualCheckCount: null, syncedViaLoRa: true },
  { hour: 60, label: 'Day 3 · 12h', edgeCount: 15, manualCheckCount: null, syncedViaLoRa: true },
  { hour: 72, label: 'Day 4 · 00h', edgeCount: 17, manualCheckCount: null, syncedViaLoRa: false },
  { hour: 84, label: 'Day 4 · 12h', edgeCount: 19, manualCheckCount: null, syncedViaLoRa: true },
  { hour: 96, label: 'Day 5 · 00h', edgeCount: 21, manualCheckCount: 21, syncedViaLoRa: true },
];
