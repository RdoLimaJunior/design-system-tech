import { Box, Button, ButtonBase, Stack, Typography } from '@mui/material';
import { useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { brandVar as brand, neutralVar as neutral, radius, semanticVar as semantic, sizes, typography } from '../../theme/tokens';

/** Força da ligação: obrigatória, sugestão ou vinda de fora do sistema. */
export type DependencyKind = 'strong' | 'weak' | 'external';

export interface DependencyMapLane {
  id: string;
  label: string;
}

export interface DependencyMapNode {
  id: string;
  laneId: string;
  title: string;
  /** Linha curta acima do título (ex.: código do artefato). */
  caption?: string;
  /** Selo ao lado do caption (ex.: "MVP"). */
  badge?: string;
  /** Metadados curtos, mostrados em linha abaixo do título. */
  tags?: string[];
  /** Destaca a borda do card (ex.: itens da primeira entrega). */
  highlight?: boolean;
  /** Nó fora do conjunto (entrada externa, agregador): tracejado e não clicável. */
  ghost?: boolean;
}

export interface DependencyMapEdge {
  id: string;
  from: string;
  to: string;
  kind: DependencyKind;
  /** Ligação ainda não validada: cor de Proposta. */
  proposed?: boolean;
  /** O que passa pela seta; aparece quando um nó ligado a ela está em foco. */
  label?: string;
}

export interface DependencyMapProps {
  lanes: DependencyMapLane[];
  nodes: DependencyMapNode[];
  edges: DependencyMapEdge[];
  /** Nome do mapa para leitor de tela. */
  ariaLabel: string;
  /** Cards por linha em cada raia (quebra em mais linhas acima disso). */
  columns?: number;
  /** Nó em foco (controlado). Omitido = o mapa guarda o foco sozinho. */
  selectedId?: string | null;
  onSelectedChange?: (id: string | null) => void;
  /** Textos da legenda. */
  legend?: Partial<Record<DependencyKind | 'proposed', string>>;
}

const M = sizes.map;
const ARC = M.rowGap * 0.8;
const DIM = 0.3;

const defaultLegend: Record<DependencyKind | 'proposed', string> = {
  strong: 'Forte (obrigatória)',
  weak: 'Fraca (sugestão)',
  external: 'Externa',
  proposed: 'Proposta, a validar',
};

type Side = 'T' | 'B' | 'L' | 'R';
type Route = 'side' | 'arc' | 'down' | 'up' | 'gutter';
interface Pos {
  x: number;
  y: number;
  row: number;
  col: number;
}

function strokeOf(e: DependencyMapEdge) {
  if (e.proposed) return semantic.proposal.text;
  return e.kind === 'strong' ? brand.celeste : neutral[400];
}
function dashOf(kind: DependencyKind) {
  return kind === 'weak' ? '6 4' : kind === 'external' ? '2 4' : undefined;
}

/** Polilinha ortogonal com cantos arredondados. */
function rounded(points: [number, number][], r: number) {
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1];
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    const inLen = Math.hypot(x - px, y - py);
    const outLen = Math.hypot(nx - x, ny - y);
    const ri = Math.min(r, inLen / 2, outLen / 2);
    const ax = x - (Math.sign(x - px) * ri), ay = y - (Math.sign(y - py) * ri);
    const bx = x + (Math.sign(nx - x) * ri), by = y + (Math.sign(ny - y) * ri);
    d += ` L${ax},${ay} Q${x},${y} ${bx},${by}`;
  }
  const last = points[points.length - 1];
  return `${d} L${last[0]},${last[1]}`;
}

/**
 * Geometria para a largura disponível: o que sobra além do mínimo vai metade para os cards (até 1,5×) e metade para
 * os corredores, onde correm as setas. Abaixo do mínimo, o mapa mantém o mínimo e rola na horizontal.
 * A margem externa é um corredor inteiro: seta à esquerda da 1ª coluna (ou à direita da última) fica dentro da raia.
 */
function geometry(columns: number, available: number) {
  const minWidth = columns * M.nodeWidth + (columns + 1) * M.columnGap;
  const extra = Math.max(0, available - minWidth);
  const nodeWidth = Math.min(M.nodeWidth * 1.5, M.nodeWidth + extra / 2 / columns);
  const width = Math.max(minWidth, available);
  const gap = (width - columns * nodeWidth) / (columns + 1);
  return { nodeWidth, gap, width, spread: Math.max(M.spread, Math.min(gap / 8, M.spread * 2.5)) };
}

function layout(lanes: DependencyMapLane[], nodes: DependencyMapNode[], edges: DependencyMapEdge[], columns: number, available: number) {
  const g = geometry(columns, available);
  const [NW, GAP, PAD] = [g.nodeWidth, g.gap, g.gap];
  const pos = new Map<string, Pos>();
  const laneBoxes: { lane: DependencyMapLane; top: number; height: number }[] = [];
  const rowTop: number[] = [];
  let y = 0;
  let row = 0;
  for (const lane of lanes) {
    const own = nodes.filter((n) => n.laneId === lane.id);
    const rows = Math.max(1, Math.ceil(own.length / columns));
    const top = y;
    y += M.laneHeader;
    for (let r = 0; r < rows; r++) rowTop[row + r] = y + r * (M.nodeHeight + M.rowGap);
    own.forEach((n, i) => {
      const r = Math.floor(i / columns);
      const c = i % columns;
      pos.set(n.id, { x: PAD + c * (NW + GAP), y: rowTop[row + r], row: row + r, col: c });
    });
    y += rows * M.nodeHeight + (rows - 1) * M.rowGap + M.rowGap / 2;
    laneBoxes.push({ lane, top, height: y - top });
    row += rows;
    y += M.laneGap;
  }
  const width = g.width;
  const height = Math.max(0, y - M.laneGap);

  // Corredores horizontais: meio do vão entre uma linha de cards e a seguinte.
  const below = (r: number) => (r + 1 < rowTop.length ? (rowTop[r] + M.nodeHeight + rowTop[r + 1]) / 2 : rowTop[r] + M.nodeHeight + M.rowGap / 4);
  const above = (r: number) => (r > 0 ? (rowTop[r - 1] + M.nodeHeight + rowTop[r]) / 2 : rowTop[r] - M.laneHeader / 2);

  const valid = edges.filter((e) => pos.has(e.from) && pos.has(e.to) && e.from !== e.to);
  const plan = valid.map((e) => {
    const a = pos.get(e.from)!;
    const b = pos.get(e.to)!;
    let route: Route;
    if (a.row === b.row) route = Math.abs(a.col - b.col) === 1 ? 'side' : 'arc';
    else if (b.row === a.row + 1) route = 'down';
    else if (a.row === b.row + 1) route = 'up';
    else route = 'gutter';
    // No corredor, a seta desce (ou sobe) pelo vão ao lado do alvo e entra pela lateral.
    const gutterLeft = a.col <= b.col;
    let sides: [Side, Side];
    if (route === 'side') sides = a.col < b.col ? ['R', 'L'] : ['L', 'R'];
    else if (route === 'arc') sides = ['T', 'T'];
    else if (route === 'down') sides = ['B', 'T'];
    else if (route === 'up') sides = ['T', 'B'];
    else sides = [b.row > a.row ? 'B' : 'T', gutterLeft ? 'L' : 'R'];
    return { e, a, b, route, sides, gutterLeft };
  });

  // Portas: várias setas no mesmo lado do card se espalham, ordenadas pela posição da outra ponta.
  const ports = new Map<string, { id: string; key: number }[]>();
  const addPort = (node: string, side: Side, id: string, key: number) => {
    const k = `${node}|${side}`;
    ports.set(k, [...(ports.get(k) ?? []), { id, key }]);
  };
  for (const p of plan) {
    const vertical = (s: Side) => s === 'T' || s === 'B';
    addPort(p.e.from, p.sides[0], p.e.id, vertical(p.sides[0]) ? p.b.x : p.b.y);
    addPort(p.e.to, p.sides[1], p.e.id, vertical(p.sides[1]) ? p.a.x : p.a.y);
  }
  const port = (node: string, side: Side, id: string): [number, number] => {
    const p = pos.get(node)!;
    const list = [...(ports.get(`${node}|${side}`) ?? [])].sort((u, v) => u.key - v.key);
    const f = (list.findIndex((x) => x.id === id) + 1) / (list.length + 1);
    if (side === 'T') return [p.x + NW * (0.15 + 0.7 * f), p.y];
    if (side === 'B') return [p.x + NW * (0.15 + 0.7 * f), p.y + M.nodeHeight];
    if (side === 'L') return [p.x, p.y + M.nodeHeight * (0.2 + 0.6 * f)];
    return [p.x + NW, p.y + M.nodeHeight * (0.2 + 0.6 * f)];
  };

  const lanesUsed = new Map<string, number>();
  const spread = (key: string) => {
    const n = lanesUsed.get(key) ?? 0;
    lanesUsed.set(key, n + 1);
    return ((n % 5) - 2) * g.spread;
  };

  const paths = plan.map(({ e, a, b, route, sides, gutterLeft }) => {
    const [sx, sy] = port(e.from, sides[0], e.id);
    const [tx, ty] = port(e.to, sides[1], e.id);
    let d: string;
    let lx: number;
    let ly: number;
    if (route === 'side') {
      d = `M${sx},${sy} L${tx},${ty}`;
      [lx, ly] = [(sx + tx) / 2, (sy + ty) / 2];
    } else if (route === 'arc') {
      d = `M${sx},${sy} C${sx},${sy - ARC} ${tx},${ty - ARC} ${tx},${ty}`;
      [lx, ly] = [(sx + tx) / 2, sy - ARC * 0.75];
    } else if (route === 'down' || route === 'up') {
      const m = (sy + ty) / 2;
      d = `M${sx},${sy} C${sx},${m} ${tx},${m} ${tx},${ty}`;
      [lx, ly] = [(sx + tx) / 2, m];
    } else {
      const cy = (b.row > a.row ? below(a.row) : above(a.row)) + spread(`row${a.row}${b.row > a.row ? 'B' : 'T'}`);
      const baseX = gutterLeft ? b.x - GAP / 2 : b.x + NW + GAP / 2;
      const gx = baseX + spread(`col${baseX}`);
      d = rounded(
        [
          [sx, sy],
          [sx, cy],
          [gx, cy],
          [gx, ty],
          [tx, ty],
        ],
        g.spread * 2,
      );
      [lx, ly] = [gx, (cy + ty) / 2];
    }
    return { edge: e, d, lx, ly };
  });

  return { pos, laneBoxes, width, height, paths, nodeWidth: NW };
}

function Swatch({ color, dash }: { color: string; dash?: string }) {
  return (
    <svg width={M.nodeWidth / 6} height={M.spread * 2} aria-hidden="true">
      <line x1={0} x2={M.nodeWidth / 6} y1={M.spread} y2={M.spread} stroke={color} strokeWidth={sizes.border.emphasis} strokeDasharray={dash} />
    </svg>
  );
}

/**
 * Mapa de dependências em raias: cards por raia, setas geradas das ligações (Forte, Fraca, Externa, Proposta).
 * Clicar num card isola o que ele recebe e entrega e mostra o que passa em cada seta; Esc, clique fora ou
 * "Mostrar tudo" voltam ao mapa inteiro. O mapa não conhece o domínio: a tela traduz seus dados em lanes/nodes/edges.
 */
export function DependencyMap({ lanes, nodes, edges, ariaLabel, columns = 4, selectedId, onSelectedChange, legend }: DependencyMapProps) {
  const uid = useId().replace(/:/g, '');
  const [inner, setInner] = useState<string | null>(null);
  const selected = selectedId !== undefined ? selectedId : inner;
  const select = (id: string | null) => {
    setInner(id);
    onSelectedChange?.(id);
  };
  const text = { ...defaultLegend, ...legend };

  // Ocupa a largura do contêiner (mede e acompanha redimensionamento).
  const scroller = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(0);
  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const update = () => setAvailable(el.clientWidth);
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { pos, laneBoxes, width, height, paths, nodeWidth } = useMemo(
    () => layout(lanes, nodes, edges, columns, available),
    [lanes, nodes, edges, columns, available],
  );
  const byId = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  const related = selected ? paths.filter((p) => p.edge.from === selected || p.edge.to === selected) : [];
  const relatedIds = new Set(related.map((p) => p.edge.id));
  const relatedNodes = new Set(related.flatMap((p) => [p.edge.from, p.edge.to]));
  if (selected) relatedNodes.add(selected);
  const focus = selected ? byId.get(selected) : undefined;
  const incoming = related.filter((p) => p.edge.to === selected).length;
  const outgoing = related.filter((p) => p.edge.from === selected).length;

  const markers = [
    { key: 'strong', color: brand.celeste },
    { key: 'muted', color: neutral[400] },
    { key: 'proposed', color: semantic.proposal.text },
  ];
  const markerOf = (e: DependencyMapEdge) => `${uid}-${e.proposed ? 'proposed' : e.kind === 'strong' ? 'strong' : 'muted'}`;
  // Setas em foco por último, para ficarem por cima.
  const ordered = [...paths.filter((p) => !relatedIds.has(p.edge.id)), ...related];

  const onKeyDown = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape' && selected) select(null);
  };

  return (
    <Box onKeyDown={onKeyDown}>
      <Stack direction="row" spacing={2} useFlexGap flexWrap="wrap" alignItems="center" sx={{ mb: 1.5 }}>
        {(
          [
            ['strong', brand.celeste, undefined],
            ['weak', neutral[400], dashOf('weak')],
            ['external', neutral[400], dashOf('external')],
            ['proposed', semantic.proposal.text, undefined],
          ] as const
        ).map(([k, color, dash]) => (
          <Stack key={k} direction="row" spacing={0.75} alignItems="center">
            <Swatch color={color} dash={dash} />
            <Typography variant="caption" color="text.secondary">
              {text[k]}
            </Typography>
          </Stack>
        ))}
        <Box sx={{ flex: 1 }} />
        <Typography variant="caption" aria-live="polite" sx={{ fontWeight: 600 }}>
          {focus ? `${focus.caption ? `${focus.caption} · ` : ''}${focus.title}: recebe ${incoming}, entrega ${outgoing}` : ''}
        </Typography>
        {selected && (
          <Button size="small" variant="outlined" onClick={() => select(null)}>
            Mostrar tudo
          </Button>
        )}
      </Stack>

      <Box ref={scroller} sx={{ overflowX: 'auto', pb: 1 }}>
        <Box
          role="group"
          aria-label={ariaLabel}
          onClick={() => select(null)}
          sx={{ position: 'relative', width, height }}
        >
          {laneBoxes.map(({ lane, top, height: h }) => (
            <Box
              key={lane.id}
              sx={{
                position: 'absolute',
                left: 0,
                right: 0,
                top,
                height: h,
                bgcolor: neutral[50],
                border: `${sizes.border.regular}px solid ${neutral[200]}`,
                borderRadius: `${radius.md}px`,
              }}
            >
              <Typography variant="overline" component="span" color="text.secondary" sx={{ position: 'absolute', left: M.columnGap / 4, top: 0, lineHeight: `${M.laneHeader}px` }}>
                {lane.label}
              </Typography>
            </Box>
          ))}

          <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
            <defs>
              {markers.map((m) => (
                <marker key={m.key} id={`${uid}-${m.key}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0,0 L10,5 L0,10 z" fill={m.color} />
                </marker>
              ))}
            </defs>
            {ordered.map(({ edge, d }) => {
              const on = relatedIds.has(edge.id);
              return (
                <path
                  key={edge.id}
                  d={d}
                  fill="none"
                  stroke={strokeOf(edge)}
                  strokeWidth={on ? sizes.border.emphasis * 1.25 : sizes.border.regular * 1.5}
                  strokeDasharray={dashOf(edge.kind)}
                  markerEnd={`url(#${markerOf(edge)})`}
                  opacity={selected && !on ? DIM / 2 : 1}
                  data-edge={edge.id}
                  data-related={on || undefined}
                />
              );
            })}
          </svg>

          {nodes.map((n) => {
            const p = pos.get(n.id);
            if (!p) return null;
            const dim = selected !== null && !relatedNodes.has(n.id);
            const box = {
              position: 'absolute',
              left: p.x,
              top: p.y,
              width: nodeWidth,
              height: M.nodeHeight,
              zIndex: 2,
              p: 1,
              borderRadius: `${radius.md}px`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              justifyContent: 'space-between',
              textAlign: 'left',
              opacity: dim ? DIM : 1,
              transition: 'opacity 150ms, box-shadow 150ms',
            } as const;
            const content = (
              <>
                <Stack direction="row" spacing={0.75} alignItems="center">
                  <Typography variant="caption" sx={{ fontWeight: 700, color: n.ghost ? 'text.secondary' : brand.navy }}>
                    {n.caption}
                  </Typography>
                  {n.badge && (
                    <Box component="span" sx={{ px: 0.75, borderRadius: `${radius.pill}px`, bgcolor: 'primary.main', color: 'primary.contrastText', fontSize: '0.625rem', fontWeight: 700 }}>
                      {n.badge}
                    </Box>
                  )}
                </Stack>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 600, fontSize: '0.8125rem', lineHeight: 1.25, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
                >
                  {n.title}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap>
                  {n.tags?.join(' · ')}
                </Typography>
              </>
            );
            if (n.ghost) {
              return (
                <Box key={n.id} data-node={n.id} sx={{ ...box, border: `${sizes.border.regular}px dashed ${neutral[400]}`, bgcolor: 'transparent' }}>
                  {content}
                </Box>
              );
            }
            const isSelected = selected === n.id;
            return (
              <ButtonBase
                key={n.id}
                data-node={n.id}
                aria-pressed={isSelected}
                aria-label={[n.caption, n.title, n.badge].filter(Boolean).join(' · ')}
                onClick={(ev) => {
                  ev.stopPropagation();
                  select(isSelected ? null : n.id);
                }}
                sx={{
                  ...box,
                  bgcolor: 'background.paper',
                  border: `${n.highlight ? sizes.border.emphasis : sizes.border.regular}px solid ${n.highlight ? brand.tealDark : neutral[300]}`,
                  boxShadow: isSelected ? `0 0 0 ${sizes.border.emphasis * 1.5}px ${brand.celeste}` : 'none',
                  '&:hover': { boxShadow: isSelected ? undefined : `0 0 0 ${sizes.border.regular}px ${brand.celeste}` },
                  '&.Mui-focusVisible': { outline: `${sizes.border.emphasis}px solid ${brand.celeste}`, outlineOffset: sizes.border.emphasis },
                }}
              >
                {content}
              </ButtonBase>
            );
          })}

          {related.length > 0 && (
            <svg width={width} height={height} aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none' }}>
              {related
                .filter((p) => p.edge.label)
                .map(({ edge, lx, ly }) => {
                  const label = edge.label!;
                  const short = label.length > 34 ? `${label.slice(0, 33)}…` : label;
                  return (
                    <text
                      key={edge.id}
                      x={lx}
                      y={ly}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontFamily={typography.bodyFont}
                      fontSize={M.labelFont}
                      fontWeight={600}
                      fill={neutral[700]}
                      stroke={neutral[0]}
                      strokeWidth={M.spread * 0.75}
                      paintOrder="stroke"
                      strokeLinejoin="round"
                    >
                      <title>{label}</title>
                      {short}
                    </text>
                  );
                })}
            </svg>
          )}
        </Box>
      </Box>
    </Box>
  );
}
