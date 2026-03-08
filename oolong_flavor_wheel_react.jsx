import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Search, RotateCcw, Leaf, Flame, Beaker, FlaskConical, CircleDot } from "lucide-react";

const sectors = [
  {
    id: "floral-fruity",
    name: "Цветочно-фруктовый",
    color: "hsl(330 70% 72%)",
    short: "Орхидея, жасмин, персик, абрикос",
    processes: ["завяливание", "встряхивание / yao qing", "частичное ферментативное окисление", "гидролиз гликозидов"],
    chemistry: "Высвобождение ароматических терпенов и жасмонатных производных из связанных и свободных форм, усиление цветочного профиля на фоне частичного окисления.",
    molecules: ["Linalool", "Geraniol", "Nerolidol", "Phenylacetaldehyde", "Methyl jasmonate", "Hotrienol"],
    descriptors: [
      { name: "орхидея", note: "Высокий цветочный профиль с прозрачной сладостью", molecules: ["Linalool", "Nerolidol", "Methyl jasmonate"], processes: ["завяливание", "частичное окисление"] },
      { name: "жасмин", note: "Теплый цветочный тон с жасмонатным акцентом", molecules: ["Methyl jasmonate", "Linalool"], processes: ["встряхивание", "частичное окисление"] },
      { name: "белые цветы", note: "Лёгкая парфюмерная верхушка", molecules: ["Linalool", "Geraniol", "Hotrienol"], processes: ["завяливание", "гидролиз гликозидов"] },
      { name: "персик", note: "Мягкая сочная фруктовость", molecules: ["Phenylacetaldehyde", "Linalool", "Nerolidol"], processes: ["частичное окисление"] },
      { name: "абрикос", note: "Тёплый косточковый фрукт", molecules: ["Geraniol", "Phenylacetaldehyde"], processes: ["частичное окисление", "завяливание"] },
      { name: "личи", note: "Сладкая тропическая цветочность", molecules: ["Linalool", "Hotrienol", "Geraniol"], processes: ["гидролиз гликозидов", "встряхивание"] },
    ],
  },
  {
    id: "honey-sweet",
    name: "Медово-сладкий",
    color: "hsl(40 88% 70%)",
    short: "Мёд, нектар, сладкие цветы",
    processes: ["завяливание", "частичное окисление", "лёгкий прогрев", "ранний Майяр"],
    chemistry: "Альдегиды и ароматические спирты формируют ощущение нектара и мёда, а мягкий прогрев добавляет тёплую сладость.",
    molecules: ["Phenylacetaldehyde", "2-Phenylethanol", "Benzaldehyde", "Hotrienol"],
    descriptors: [
      { name: "мёд", note: "Густая сладость без сахарной прямолинейности", molecules: ["Phenylacetaldehyde", "2-Phenylethanol"], processes: ["завяливание", "частичное окисление"] },
      { name: "цветочный нектар", note: "Лёгкая сиропная сладость", molecules: ["Hotrienol", "2-Phenylethanol"], processes: ["завяливание"] },
      { name: "акациевый мёд", note: "Светлая тонкая сладость", molecules: ["Phenylacetaldehyde", "Hotrienol"], processes: ["частичное окисление"] },
      { name: "сладкие цветы", note: "Мост между цветами и мёдом", molecules: ["Geraniol", "2-Phenylethanol"], processes: ["гидролиз гликозидов", "лёгкий прогрев"] },
    ],
  },
  {
    id: "roasted-nutty",
    name: "Орехово-жареный",
    color: "hsl(22 72% 62%)",
    short: "Фундук, тост, печенье, семечки",
    processes: ["финальная обжарка", "реакция Майяра", "реакции Стреккера"],
    chemistry: "Аминокислоты реагируют с восстановительными сахарами, образуя пирозины, альдегиды Стреккера и тёплые жареные ноты.",
    molecules: ["2-Methylpyrazine", "2,5-Dimethylpyrazine", "2-Methylbutanal", "3-Methylbutanal"],
    descriptors: [
      { name: "фундук", note: "Сухой ореховый профиль", molecules: ["2,5-Dimethylpyrazine", "2-Methylpyrazine"], processes: ["реакция Майяра"] },
      { name: "жареный орех", note: "Более тёмная обжарка и глубина", molecules: ["2-Methylpyrazine", "3-Methylbutanal"], processes: ["обжарка", "Стреккер"] },
      { name: "тост", note: "Хлебная корочка и сухой жар", molecules: ["2-Methylbutanal", "3-Methylbutanal", "2-Methylpyrazine"], processes: ["обжарка"] },
      { name: "печенье", note: "Мягкая сухая выпечка", molecules: ["Pyrazines", "Strecker aldehydes"], processes: ["Майяр", "Стреккер"] },
      { name: "семечки", note: "Жареная зерновая грань", molecules: ["Pyrazines"], processes: ["обжарка"] },
    ],
  },
  {
    id: "caramel-baked",
    name: "Карамельно-печёный",
    color: "hsl(12 78% 60%)",
    short: "Карамель, сухофрукты, печёное яблоко",
    processes: ["обжарка", "термическая деградация сахаров", "Майяр", "частичная карамелизация"],
    chemistry: "Тепловые превращения сахаров и азотсодержащих соединений дают фураны и сладкие печёные ноты.",
    molecules: ["Furfural", "5-HMF", "Maltol", "Furan derivatives"],
    descriptors: [
      { name: "карамель", note: "Тёплая сладость с жжёным краем", molecules: ["Maltol", "5-HMF"], processes: ["карамелизация", "обжарка"] },
      { name: "ириска", note: "Плотная тягучая сладость", molecules: ["Maltol", "Furfural"], processes: ["Майяр", "обжарка"] },
      { name: "печёное яблоко", note: "Фрукт плюс тепло", molecules: ["Furfural", "5-HMF"], processes: ["термическая деградация сахаров"] },
      { name: "сухофрукты", note: "Концентрированная сладость и глубина", molecules: ["Furan derivatives", "Benzaldehyde"], processes: ["обжарка", "частичное окисление"] },
      { name: "чернослив", note: "Тёмный печёный фрукт", molecules: ["Furfural", "Phenylacetaldehyde"], processes: ["обжарка", "окисление"] },
    ],
  },
  {
    id: "woody-mineral",
    name: "Древесно-минеральный",
    color: "hsl(200 18% 58%)",
    short: "Древесина, кора, сухой камень",
    processes: ["частичное окисление", "полимеризация полифенолов", "длительный прогрев"],
    chemistry: "Окисленные и полимеризованные фенольные соединения дают ощущение структуры, сухости, древесности и условной минеральности.",
    molecules: ["Oxidized polyphenols", "Theasinensins", "Phenolic derivatives"],
    descriptors: [
      { name: "сухая древесина", note: "Сдержанный волокнистый тон", molecules: ["Phenolic derivatives", "Oxidized polyphenols"], processes: ["окисление", "длительный прогрев"] },
      { name: "кора", note: "Более тёмный фенольный профиль", molecules: ["Phenolic derivatives"], processes: ["обжарка", "полимеризация"] },
      { name: "смола", note: "Тёплый древесный резонанс", molecules: ["Phenolic derivatives", "Nerolidol"], processes: ["обжарка"] },
      { name: "минеральность", note: "Скорее текстурный и ассоциативный эффект, чем отдельная молекула", molecules: ["Oxidized polyphenols"], processes: ["полимеризация полифенолов", "частичное окисление"] },
      { name: "сухой камень", note: "Сухость, прохлада, фенольная структура", molecules: ["Oxidized polyphenols", "Phenolic derivatives"], processes: ["окисление"] },
    ],
  },
  {
    id: "spicy-green",
    name: "Пряно-зелёный",
    color: "hsl(105 42% 58%)",
    short: "Трава, лист, специи",
    processes: ["повреждение листа", "LOX-путь", "лёгкая обжарка", "термическая трансформация фенолов"],
    chemistry: "Липоксигеназный путь даёт зелёные летучие молекулы, а мягкий прогрев и фенольная трансформация могут добавлять пряность.",
    molecules: ["Hexanal", "cis-3-Hexenol", "Eugenol"],
    descriptors: [
      { name: "свежая трава", note: "Зелёный верхний тон, более заметный в менее тёмных улунах", molecules: ["Hexanal", "cis-3-Hexenol"], processes: ["LOX-путь"] },
      { name: "зелёный лист", note: "Свежий растительный характер", molecules: ["Hexanal"], processes: ["повреждение листа", "завяливание"] },
      { name: "корица", note: "Тёплая сухая пряность", molecules: ["Eugenol"], processes: ["обжарка", "термическая трансформация фенолов"] },
      { name: "лёгкий перец", note: "Сухой пряный акцент", molecules: ["Eugenol", "Phenolic derivatives"], processes: ["обжарка"] },
    ],
  },
  {
    id: "defects",
    name: "Дефекты и негативные ноты",
    color: "hsl(0 55% 60%)",
    short: "плесень, картон, пережог, сырость, грязное сырьё",
    processes: [
      "плохое сырьё",
      "недостаточное завяливание",
      "пересушка листа",
      "недоокисление",
      "пережог при обжарке",
      "окислительная деградация",
      "неправильное хранение",
      "микробная порча",
    ],
    chemistry: "Негативные ноты возникают либо из-за ошибок обработки, либо из-за хранения. Часто связаны с окислением липидов, разрушением ароматических терпенов или ростом плесени.",
    molecules: ["Hexanal", "Nonanal", "Geosmin", "2-Methylisoborneol", "Smoke phenols", "Lipid oxidation aldehydes"],
    descriptors: [
      { name: "травяная сырость", note: "Лист не прошёл достаточное завяливание или окисление", molecules: ["Hexanal", "cis-3-Hexenol"], processes: ["недостаточное завяливание", "недоокисление"] },
      { name: "пережжённый", note: "Слишком высокая температура обжарки разрушила ароматические молекулы", molecules: ["Smoke phenols"], processes: ["пережог при обжарке"] },
      { name: "картон", note: "Окисление липидов при длительном контакте с воздухом", molecules: ["Hexanal", "Nonanal"], processes: ["окислительная деградация", "старение"] },
      { name: "прогорклость", note: "Разложение жиров и ароматических соединений", molecules: ["Lipid oxidation aldehydes"], processes: ["окисление липидов", "неправильное хранение"] },
      { name: "плесень", note: "Рост грибов при высокой влажности", molecules: ["Geosmin", "2-Methylisoborneol"], processes: ["микробная порча", "влажное хранение"] },
      { name: "грязный лист", note: "Низкое качество сырья: старые листья, пыль, повреждения", molecules: ["Phenolic residues"], processes: ["плохое сырьё"] },
      { name: "дым", note: "Неправильная обжарка на угле или дым от топлива", molecules: ["Smoke phenols"], processes: ["обжарка", "пережог при обжарке"] },
      { name: "сырой подвал", note: "Чай хранился во влажном помещении", molecules: ["Geosmin"], processes: ["высокая влажность", "микробная порча"] },
    ],
  },
];

const rawMaterials = [
  {
    id: "gaoshan",
    name: "Высокогорное сырьё",
    description: "Медленный рост, высокая концентрация ароматических прекурсоров и аминокислот.",
    chemistry: "Больше гликозид-связанных терпенов и теанина.",
    impact: "Даёт более выраженные цветочные и медовые ноты.",
  },
  {
    id: "old-trees",
    name: "Старые деревья",
    description: "Глубокая корневая система и более сложный метаболизм.",
    chemistry: "Больше полифенолов и фенольных производных.",
    impact: "Даёт более плотную текстуру, древесность и долгое послевкусие.",
  },
  {
    id: "plantation",
    name: "Плантационный чай",
    description: "Быстрорастущий лист с более простым профилем.",
    chemistry: "Меньше ароматических прекурсоров.",
    impact: "Более простые травянистые и зелёные ноты.",
  },
  {
    id: "bug-bitten",
    name: "Лист после укусов насекомых",
    description: "Защитная реакция растения запускает образование ароматических соединений.",
    chemistry: "Жасмонаты и фенилэтанол.",
    impact: "Даёт медовые и фруктовые ноты, как в Oriental Beauty.",
  },
];

const processLegend = {
  "сырьё": { icon: Leaf, tone: "bg-slate-100 text-slate-800 border-slate-200" },
  "плохое сырьё": { icon: Leaf, tone: "bg-slate-100 text-slate-800 border-slate-200" },
  "завяливание": { icon: Leaf, tone: "bg-emerald-100 text-emerald-800 border-emerald-200" },
  "недостаточное завяливание": { icon: Leaf, tone: "bg-emerald-100 text-emerald-800 border-emerald-200" },
  "пересушка листа": { icon: Leaf, tone: "bg-orange-100 text-orange-800 border-orange-200" },
  "встряхивание / yao qing": { icon: RotateCcw, tone: "bg-sky-100 text-sky-800 border-sky-200" },
  "встряхивание": { icon: RotateCcw, tone: "bg-sky-100 text-sky-800 border-sky-200" },
  "yao qing": { icon: RotateCcw, tone: "bg-sky-100 text-sky-800 border-sky-200" },
  "повреждение листа": { icon: Leaf, tone: "bg-lime-100 text-lime-800 border-lime-200" },
  "частичное ферментативное окисление": { icon: FlaskConical, tone: "bg-amber-100 text-amber-800 border-amber-200" },
  "частичное окисление": { icon: FlaskConical, tone: "bg-amber-100 text-amber-800 border-amber-200" },
  "недоокисление": { icon: FlaskConical, tone: "bg-amber-100 text-amber-800 border-amber-200" },
  "окисление": { icon: FlaskConical, tone: "bg-amber-100 text-amber-800 border-amber-200" },
  "окислительная деградация": { icon: FlaskConical, tone: "bg-stone-100 text-stone-800 border-stone-200" },
  "окисление липидов": { icon: FlaskConical, tone: "bg-stone-100 text-stone-800 border-stone-200" },
  "гидролиз гликозидов": { icon: Beaker, tone: "bg-violet-100 text-violet-800 border-violet-200" },
  "фиксация": { icon: Flame, tone: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  "лёгкий прогрев": { icon: Flame, tone: "bg-orange-100 text-orange-800 border-orange-200" },
  "ранний Майяр": { icon: Flame, tone: "bg-orange-100 text-orange-800 border-orange-200" },
  "финальная обжарка": { icon: Flame, tone: "bg-rose-100 text-rose-800 border-rose-200" },
  "реакция Майяра": { icon: Flame, tone: "bg-rose-100 text-rose-800 border-rose-200" },
  "Майяр": { icon: Flame, tone: "bg-rose-100 text-rose-800 border-rose-200" },
  "реакции Стреккера": { icon: Beaker, tone: "bg-red-100 text-red-800 border-red-200" },
  "Стреккер": { icon: Beaker, tone: "bg-red-100 text-red-800 border-red-200" },
  "обжарка": { icon: Flame, tone: "bg-rose-100 text-rose-800 border-rose-200" },
  "пережог при обжарке": { icon: Flame, tone: "bg-red-100 text-red-800 border-red-200" },
  "термическая деградация сахаров": { icon: Flame, tone: "bg-orange-100 text-orange-800 border-orange-200" },
  "частичная карамелизация": { icon: Flame, tone: "bg-orange-100 text-orange-800 border-orange-200" },
  "карамелизация": { icon: Flame, tone: "bg-orange-100 text-orange-800 border-orange-200" },
  "полимеризация полифенолов": { icon: FlaskConical, tone: "bg-stone-100 text-stone-800 border-stone-200" },
  "длительный прогрев": { icon: Flame, tone: "bg-stone-100 text-stone-800 border-stone-200" },
  "LOX-путь": { icon: Beaker, tone: "bg-green-100 text-green-800 border-green-200" },
  "термическая трансформация фенолов": { icon: FlaskConical, tone: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  "неправильное хранение": { icon: CircleDot, tone: "bg-slate-100 text-slate-800 border-slate-200" },
  "хранение": { icon: CircleDot, tone: "bg-slate-100 text-slate-800 border-slate-200" },
  "старение": { icon: CircleDot, tone: "bg-slate-100 text-slate-800 border-slate-200" },
  "высокая влажность": { icon: CircleDot, tone: "bg-cyan-100 text-cyan-800 border-cyan-200" },
  "влажное хранение": { icon: CircleDot, tone: "bg-cyan-100 text-cyan-800 border-cyan-200" },
  "микробная порча": { icon: CircleDot, tone: "bg-red-100 text-red-800 border-red-200" },
  "плохая вентиляция": { icon: CircleDot, tone: "bg-slate-100 text-slate-800 border-slate-200" },
};

function polar(cx, cy, r, angle) {
  const a = (angle - 90) * Math.PI / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

function arcPath(cx, cy, innerR, outerR, startAngle, endAngle) {
  const p1 = polar(cx, cy, outerR, startAngle);
  const p2 = polar(cx, cy, outerR, endAngle);
  const p3 = polar(cx, cy, innerR, endAngle);
  const p4 = polar(cx, cy, innerR, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return [
    `M ${p1.x} ${p1.y}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${p4.x} ${p4.y}`,
    "Z",
  ].join(" ");
}

function ProcessBadge({ label }) {
  const item = processLegend[label] || { icon: CircleDot, tone: "bg-slate-100 text-slate-800 border-slate-200" };
  const Icon = item.icon;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs ${item.tone}`}>
      <Icon className="h-3 w-3" />
      {label}
    </span>
  );
}

function radialText(x, y, angle) {
  const normalized = ((angle % 360) + 360) % 360;
  const flip = normalized > 90 && normalized < 270;
  return {
    transform: `rotate(${flip ? angle + 180 : angle} ${x} ${y})`,
    transformOrigin: `${x}px ${y}px`,
    textAnchor: "middle",
    dominantBaseline: "middle",
  };
}

export default function OolongFlavorWheel() {
  const [selectedRaw, setSelectedRaw] = useState(rawMaterials[0]);
  const [selectedProcess, setSelectedProcess] = useState(null);
  const [selectedSectorId, setSelectedSectorId] = useState(sectors[0].id);
  const [selectedDescriptor, setSelectedDescriptor] = useState(sectors[0].descriptors[0]);
  const [search, setSearch] = useState("");
  const [roastLevel, setRoastLevel] = useState("medium");

  const processingStages = ["сырьё", "завяливание", "yao qing", "частичное окисление", "фиксация", "обжарка", "хранение"];

  const selectedSector = sectors.find((s) => s.id === selectedSectorId) || sectors[0];

  const filteredSectors = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return sectors;
    return sectors
      .map((sector) => ({
        ...sector,
        descriptors: sector.descriptors.filter(
          (d) =>
            d.name.toLowerCase().includes(q) ||
            d.molecules.some((m) => m.toLowerCase().includes(q)) ||
            d.processes.some((p) => p.toLowerCase().includes(q)) ||
            sector.name.toLowerCase().includes(q)
        ),
      }))
      .filter((sector) => sector.descriptors.length > 0);
  }, [search]);

  const wheelSectors = filteredSectors.length ? filteredSectors : sectors;

  const handleSelectSector = (sector) => {
    setSelectedSectorId(sector.id);
    setSelectedDescriptor(sector.descriptors[0]);
    setSelectedProcess(sector.descriptors[0]?.processes?.[0] ?? null);
  };

  const handleSelectDescriptor = (sector, descriptor) => {
    setSelectedSectorId(sector.id);
    setSelectedDescriptor(descriptor);
    setSelectedProcess(descriptor?.processes?.[0] ?? null);
  };

  const cx = 260;
  const cy = 260;
  const stageInner = 28;
  const stageOuter = 78;
  const sectorInner = 92;
  const sectorOuter = 180;
  const descriptorInner = 192;
  const descriptorOuter = 252;

  const roastIntensity = { light: 0.78, medium: 0.9, heavy: 1 }[roastLevel];

  let currentAngle = -90;
  const geometry = wheelSectors.map((sector) => {
    const sectorSpan = 360 / wheelSectors.length;
    const start = currentAngle;
    const end = currentAngle + sectorSpan;
    currentAngle = end;
    const descriptorSpan = sectorSpan / Math.max(sector.descriptors.length, 1);
    const descriptors = sector.descriptors.map((descriptor, idx) => ({
      descriptor,
      start: start + idx * descriptorSpan,
      end: start + (idx + 1) * descriptorSpan,
    }));
    return { sector, start, end, descriptors };
  });

  const stageGeometry = processingStages.map((stage, i) => {
    const span = 360 / processingStages.length;
    const start = -90 + i * span;
    const end = start + span;
    return { stage, start, end };
  });

  const descriptorStageMap = {
    "плохое сырьё": "сырьё",
    "грязный лист": "сырьё",
    "недостаточное завяливание": "завяливание",
    "травяная сырость": "завяливание",
    "yao qing": "yao qing",
    "встряхивание / yao qing": "yao qing",
    "встряхивание": "yao qing",
    "повреждение листа": "yao qing",
    "недоокисление": "частичное окисление",
    "частичное окисление": "частичное окисление",
    "частичное ферментативное окисление": "частичное окисление",
    "гидролиз гликозидов": "частичное окисление",
    "фиксация": "фиксация",
    "обжарка": "обжарка",
    "лёгкий прогрев": "обжарка",
    "ранний Майяр": "обжарка",
    "финальная обжарка": "обжарка",
    "реакция Майяра": "обжарка",
    "Майяр": "обжарка",
    "реакции Стреккера": "обжарка",
    "Стреккер": "обжарка",
    "пережог при обжарке": "обжарка",
    "термическая деградация сахаров": "обжарка",
    "частичная карамелизация": "обжарка",
    "карамелизация": "обжарка",
    "неправильное хранение": "хранение",
    "хранение": "хранение",
    "старение": "хранение",
    "высокая влажность": "хранение",
    "влажное хранение": "хранение",
    "микробная порча": "хранение",
    "окислительная деградация": "хранение",
    "окисление липидов": "хранение",
  };

  const activeStages = new Set(
    (selectedDescriptor?.processes || [])
      .map((p) => descriptorStageMap[p] || p)
      .filter((p) => processingStages.includes(p))
  );

  const selectedProcessInfo = selectedProcess
    ? {
        name: selectedProcess,
        stage: descriptorStageMap[selectedProcess] || "непривязанный этап",
      }
    : null;

  const stageFill = (stage) => (activeStages.has(stage) ? "rgb(251 191 36)" : "rgb(241 245 249)");

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-gradient-to-br from-stone-50 via-white to-orange-50 p-6 text-slate-900">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <Card className="rounded-3xl border-slate-200 shadow-sm">
              <CardHeader className="pb-3">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <CardTitle className="text-2xl">Колесо вкусов тёмного улуна</CardTitle>
                    <p className="mt-2 text-sm text-slate-600">
                      Интерактивная карта: сырьё → этап обработки → химия → дескриптор. Да, люди и тут сумели превратить листья в сложную информационную систему.
                    </p>
                  </div>
                  <div className="flex w-full max-w-md items-center gap-2">
                    <div className="relative flex-1">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Ищи дескриптор, молекулу или процесс"
                        className="pl-9"
                      />
                    </div>
                    <Button variant="outline" onClick={() => setSearch("")}>Сброс</Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-slate-700">Roast level:</span>
                  <Button size="sm" variant={roastLevel === "light" ? "default" : "outline"} onClick={() => setRoastLevel("light")}>Light</Button>
                  <Button size="sm" variant={roastLevel === "medium" ? "default" : "outline"} onClick={() => setRoastLevel("medium")}>Medium</Button>
                  <Button size="sm" variant={roastLevel === "heavy" ? "default" : "outline"} onClick={() => setRoastLevel("heavy")}>Heavy</Button>
                </div>
                <div className="grid gap-6 xl:grid-cols-[560px_1fr] xl:items-start">
                  <div className="mx-auto w-full max-w-[560px]">
                    <svg viewBox="0 0 520 520" className="h-auto w-full overflow-visible">
                      <circle cx={cx} cy={cy} r="22" fill="white" stroke="rgb(226 232 240)" />
                      <text x={cx} y={cy - 4} textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">лист</text>
                      <text x={cx} y={cy + 12} textAnchor="middle" className="fill-slate-500 text-[9px]">сырьё</text>

                      {stageGeometry.map(({ stage, start, end }) => {
                        const path = arcPath(cx, cy, stageInner, stageOuter, start, end);
                        const mid = (start + end) / 2;
                        const pos = polar(cx, cy, (stageInner + stageOuter) / 2, mid);
                        return (
                          <g key={stage}>
                            <path d={path} fill={stageFill(stage)} stroke="white" strokeWidth="2" />
                            <text x={pos.x} y={pos.y} style={radialText(pos.x, pos.y, mid)} className="fill-slate-700 text-[9px] font-medium">
                              {stage}
                            </text>
                          </g>
                        );
                      })}

                      {geometry.map(({ sector, start, end }) => {
                        const isActive = selectedSectorId === sector.id;
                        const path = arcPath(cx, cy, sectorInner, sectorOuter, start, end);
                        const mid = (start + end) / 2;
                        const pos = polar(cx, cy, 136, mid);
                        return (
                          <g key={sector.id}>
                            <motion.path
                              d={path}
                              fill={sector.color}
                              stroke="white"
                              strokeWidth="2"
                              initial={false}
                              animate={{ opacity: isActive ? 1 : 0.82, scale: isActive ? 1.02 : 1 }}
                              style={{ transformOrigin: `${cx}px ${cy}px`, cursor: "pointer" }}
                              onClick={() => handleSelectSector(sector)}
                            />
                            <text x={pos.x} y={pos.y} style={radialText(pos.x, pos.y, mid)} className="fill-slate-900 text-[10px] font-medium">
                              {sector.name}
                            </text>
                          </g>
                        );
                      })}

                      {geometry.flatMap(({ sector, descriptors }) =>
                        descriptors.map(({ descriptor, start, end }) => {
                          const mid = (start + end) / 2;
                          const pos = polar(cx, cy, 222, mid);
                          const isActive = selectedSectorId === sector.id && selectedDescriptor?.name === descriptor.name;
                          const path = arcPath(cx, cy, descriptorInner, descriptorOuter, start, end);
                          return (
                            <Tooltip key={`${sector.id}-${descriptor.name}`}>
                              <TooltipTrigger asChild>
                                <g>
                                  <motion.path
                                    d={path}
                                    fill={sector.color}
                                    stroke="white"
                                    strokeWidth="1.5"
                                    initial={false}
                                    animate={{ opacity: isActive ? roastIntensity : 0.72 * roastIntensity, scale: isActive ? 1.025 : 1 }}
                                    style={{ transformOrigin: `${cx}px ${cy}px`, cursor: "pointer" }}
                                    onClick={() => handleSelectDescriptor(sector, descriptor)}
                                  />
                                  <text x={pos.x} y={pos.y} style={radialText(pos.x, pos.y, mid)} className="fill-slate-950 text-[8.5px] font-medium">
                                    {descriptor.name}
                                  </text>
                                </g>
                              </TooltipTrigger>
                              <TooltipContent className="max-w-xs rounded-2xl">
                                <div className="space-y-2 text-xs">
                                  <div className="font-semibold">{descriptor.name}</div>
                                  <div className="text-slate-600">{descriptor.note}</div>
                                  <div><span className="font-medium">Молекулы:</span> {descriptor.molecules.join(", ")}</div>
                                </div>
                              </TooltipContent>
                            </Tooltip>
                          );
                        })
                      )}
                    </svg>
                  </div>

                  <div className="space-y-4">
                    <Card className="rounded-3xl border-slate-200">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg">Выбранный сектор</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-start gap-3">
                          <div className="mt-1 h-4 w-4 rounded-full border border-white shadow" style={{ background: selectedSector.color }} />
                          <div>
                            <div className="text-xl font-semibold">{selectedSector.name}</div>
                            <p className="mt-1 text-sm text-slate-600">{selectedSector.short}</p>
                          </div>
                        </div>
                        <div>
                          <div className="mb-2 text-sm font-medium">Процессы сектора</div>
                          <div className="flex flex-wrap gap-2">
                            {selectedSector.processes.map((p) => (
                              <ProcessBadge key={p} label={p} />
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="mb-2 text-sm font-medium">Базовая химия</div>
                          <p className="text-sm leading-6 text-slate-700">{selectedSector.chemistry}</p>
                        </div>
                        <div>
                          <div className="mb-2 text-sm font-medium">Ключевые молекулы</div>
                          <div className="flex flex-wrap gap-2">
                            {selectedSector.molecules.map((m) => (
                              <Badge key={m} variant="secondary" className="rounded-full px-3 py-1 text-xs">{m}</Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="rounded-3xl border-slate-200">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg">Выбранный процесс обработки</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {selectedProcessInfo ? (
                          <div className="space-y-3 text-sm">
                            <div className="font-semibold">{selectedProcessInfo.name}</div>
                            <div className="text-slate-600">Стадия: {selectedProcessInfo.stage}</div>
                            <div className="text-slate-600">Этот этап влияет на формирование ароматических молекул, текстуры и возможных дефектов.</div>
                          </div>
                        ) : (
                          <div className="text-sm text-slate-500">Выбери процесс из дескриптора.</div>
                        )}
                      </CardContent>
                    </Card>

                    <Card className="rounded-3xl border-slate-200">
                      <CardHeader>
                        <CardTitle className="text-lg">Тип сырья</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {rawMaterials.map((r) => (
                            <Button key={r.id} size="sm" variant={selectedRaw.id === r.id ? "default" : "outline"} onClick={() => setSelectedRaw(r)}>
                              {r.name}
                            </Button>
                          ))}
                        </div>
                        <div className="text-sm text-slate-700">
                          <div className="font-semibold">{selectedRaw.name}</div>
                          <div>{selectedRaw.description}</div>
                          <div className="mt-2"><span className="font-medium">Химия:</span> {selectedRaw.chemistry}</div>
                          <div><span className="font-medium">Влияние на вкус:</span> {selectedRaw.impact}</div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="rounded-3xl border-slate-200">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg">Выбранный дескриптор</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`${selectedSectorId}-${selectedDescriptor?.name}`}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18 }}
                            className="space-y-4"
                          >
                            <div>
                              <div className="text-xl font-semibold">{selectedDescriptor?.name}</div>
                              <p className="mt-1 text-sm text-slate-600">{selectedDescriptor?.note}</p>
                            </div>
                            <div>
                              <div className="mb-2 text-sm font-medium">Этапы и процессы</div>
                              <div className="flex flex-wrap gap-2">
                                {selectedDescriptor?.processes.map((p) => (
                                  <button key={p} type="button" onClick={() => setSelectedProcess(p)}>
                                    <ProcessBadge label={p} />
                                  </button>
                                ))}
                              </div>
                            </div>
                            <div>
                              <div className="mb-2 text-sm font-medium">Молекулярная основа</div>
                              <div className="flex flex-wrap gap-2">
                                {selectedDescriptor?.molecules.map((m) => (
                                  <Badge key={m} className="rounded-full px-3 py-1 text-xs" variant="outline">{m}</Badge>
                                ))}
                              </div>
                            </div>
                            <div className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                              Подсветка внутреннего кольца показывает, на каком этапе жизненного пути листа этот профиль обычно рождается или ломается. Удивительно, как много в чае зависит от аккуратности. Удивительно примерно настолько же, насколько люди неаккуратны.
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Справочник дескрипторов</CardTitle>
                <p className="text-sm text-slate-600">Быстрый список по секторам. Можно выбирать отсюда, если не хочется ловить пальцем тонкий сегмент.</p>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[760px] pr-4">
                  <div className="space-y-4">
                    {wheelSectors.map((sector) => (
                      <div key={sector.id} className="rounded-2xl border border-slate-200 p-4">
                        <div className="mb-3 flex items-center gap-3">
                          <div className="h-3.5 w-3.5 rounded-full" style={{ background: sector.color }} />
                          <button onClick={() => handleSelectSector(sector)} className="text-left text-base font-semibold hover:underline">
                            {sector.name}
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {sector.descriptors.map((descriptor) => {
                            const active = selectedSectorId === sector.id && selectedDescriptor?.name === descriptor.name;
                            return (
                              <button
                                key={descriptor.name}
                                onClick={() => handleSelectDescriptor(sector, descriptor)}
                                className={`rounded-full border px-3 py-1.5 text-sm transition ${
                                  active
                                    ? "border-slate-900 bg-slate-900 text-white"
                                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                                }`}
                              >
                                {descriptor.name}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          <Card className="rounded-3xl border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Как читать это колесо</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="mb-2 text-sm font-semibold">1. Внутреннее кольцо</div>
                <p className="text-sm leading-6 text-slate-700">Показывает этапы обработки. Для выбранного дескриптора нужные стадии подсвечиваются. Так видно, где возник профиль или на каком шаге его испортили.</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="mb-2 text-sm font-semibold">2. Среднее кольцо</div>
                <p className="text-sm leading-6 text-slate-700">Это большие домены вкуса: цветы, мёд, обжарка, древесность, зелёные ноты и дефекты. Они помогают быстро понять общий вектор чая.</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="mb-2 text-sm font-semibold">3. Внешнее кольцо</div>
                <p className="text-sm leading-6 text-slate-700">Конкретные дескрипторы с привязкой к химии и ошибкам процесса. Это уже не просто красивый кружок, а рабочая шпаргалка для дегустации.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </TooltipProvider>
  );
}
