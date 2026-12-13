import { SpriteGridSize } from './spriteProcessor';

export interface SampleSheetSpec {
  id: string;
  name: string;
  grid: SpriteGridSize;
  description: string;
  defaultFps: number;
}

export const SAMPLE_SPRITE_SHEETS: SampleSheetSpec[] = [
  {
    id: 'spider-glitch-3x3',
    name: 'Spider-Verse Glitch Web (3x3)',
    grid: 3,
    description: '9-frame crimson-and-cyan chromatic glitch web loop on solid #FFFFFF with drifting snow specs.',
    defaultFps: 9,
  },
  {
    id: 'winter-lights-2x2',
    name: 'Holiday Fairy Lights Wreath (2x2)',
    grid: 2,
    description: '4-frame twinkling evergreen wreath with enclosed white snow highlights on solid #FFFFFF.',
    defaultFps: 4,
  },
  {
    id: 'vice-neon-3x3',
    name: 'Vice City Neon Sunset (3x3)',
    grid: 3,
    description: '9-frame magenta-orange outrun neon ring with orbiting chrome glint on solid #FFFFFF.',
    defaultFps: 9,
  },
];

export function drawSampleSpriteSheet(
  canvas: HTMLCanvasElement,
  sampleId: string,
): SpriteGridSize {
  const spec = SAMPLE_SPRITE_SHEETS.find((s) => s.id === sampleId) ?? SAMPLE_SPRITE_SHEETS[0];
  const grid = spec.grid;
  const cellSize = grid === 3 ? 160 : grid === 2 ? 200 : 300;
  const totalSize = cellSize * grid;

  canvas.width = totalSize;
  canvas.height = totalSize;
  const ctx = canvas.getContext('2d');
  if (!ctx) return grid;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, totalSize, totalSize);

  const totalFrames = grid * grid;
  for (let i = 0; i < totalFrames; i++) {
    const col = i % grid;
    const row = Math.floor(i / grid);
    const ox = col * cellSize;
    const oy = row * cellSize;

    ctx.save();
    ctx.translate(ox, oy);
    const scale = cellSize / 200;
    ctx.scale(scale, scale);

    if (sampleId === 'winter-lights-2x2') {
      drawWinterLightsFrame(ctx, i);
    } else if (sampleId === 'vice-neon-3x3') {
      drawViceNeonFrame(ctx, i, totalFrames);
    } else {
      drawSpiderGlitchFrame(ctx, i, totalFrames);
    }

    ctx.restore();
  }

  return grid;
}

function drawSpiderGlitchFrame(
  ctx: CanvasRenderingContext2D,
  frameIndex: number,
  totalFrames: number,
) {
  const jitter = frameIndex % 3 === 0 ? 2.5 : frameIndex % 3 === 1 ? -2.5 : 0;

  // Cyan & crimson chromatic split rings
  ctx.beginPath();
  ctx.arc(100 - jitter, 100, 77, 0, Math.PI * 2);
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(100 + jitter, 100, 77, 0, Math.PI * 2);
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Matte black & crimson main ring
  ctx.beginPath();
  ctx.arc(100, 100, 76, 0, Math.PI * 2);
  ctx.lineWidth = 18;
  ctx.strokeStyle = '#0B0D12';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(100, 100, 76, 0, Math.PI * 2);
  ctx.lineWidth = 9;
  ctx.strokeStyle = '#DC2626';
  ctx.stroke();

  // Enclosed white highlight dots inside ring (tests flood-fill preservation)
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(100, 24, 3.2, 0, Math.PI * 2);
  ctx.arc(100, 176, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Orbiting cyan-red comic spark
  const angle = (frameIndex / totalFrames) * Math.PI * 2 - Math.PI / 2;
  const sx = 100 + Math.cos(angle) * 86;
  const sy = 100 + Math.sin(angle) * 86;
  ctx.fillStyle = '#38BDF8';
  ctx.beginPath();
  ctx.arc(sx, sy, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#0B0D12';
  ctx.stroke();
}

function drawWinterLightsFrame(ctx: CanvasRenderingContext2D, frameIndex: number) {
  // Evergreen pine wreath ring
  ctx.beginPath();
  ctx.arc(100, 100, 76, 0, Math.PI * 2);
  ctx.lineWidth = 22;
  ctx.strokeStyle = '#052E16';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(100, 100, 76, 0, Math.PI * 2);
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#15803D';
  ctx.stroke();

  // Alternating warm fairy lights + enclosed white snow specks
  const bulbs = 8;
  for (let b = 0; b < bulbs; b++) {
    const a = (b / bulbs) * Math.PI * 2;
    const bx = 100 + Math.cos(a) * 76;
    const by = 100 + Math.sin(a) * 76;
    const isBright = (b + frameIndex) % 2 === 0;
    ctx.fillStyle = isBright ? '#FDE047' : '#FB923C';
    ctx.beginPath();
    ctx.arc(bx, by, isBright ? 6.2 : 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#052E16';
    ctx.stroke();
  }

  // Crimson bow at top
  ctx.fillStyle = '#DC2626';
  ctx.strokeStyle = '#450A0A';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(84, 24, 15, 10, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(116, 24, 15, 10, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(82, 22, 2.8, 0, Math.PI * 2);
  ctx.arc(118, 22, 2.8, 0, Math.PI * 2);
  ctx.fill();
}

function drawViceNeonFrame(
  ctx: CanvasRenderingContext2D,
  frameIndex: number,
  totalFrames: number,
) {
  const grad = ctx.createLinearGradient(20, 20, 180, 180);
  grad.addColorStop(0, '#F472B6');
  grad.addColorStop(0.5, '#FB923C');
  grad.addColorStop(1, '#A855F7');

  ctx.beginPath();
  ctx.arc(100, 100, 76, 0, Math.PI * 2);
  ctx.lineWidth = 22;
  ctx.strokeStyle = '#1A0B2E';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(100, 100, 76, 0, Math.PI * 2);
  ctx.lineWidth = 14;
  ctx.strokeStyle = grad;
  ctx.stroke();

  // Orbiting neon sunset orb
  const angle = (frameIndex / totalFrames) * Math.PI * 2 - Math.PI / 2;
  const gx = 100 + Math.cos(angle) * 84;
  const gy = 100 + Math.sin(angle) * 84;
  ctx.fillStyle = '#FDE047';
  ctx.beginPath();
  ctx.arc(gx, gy, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#EC4899';
  ctx.stroke();
}
