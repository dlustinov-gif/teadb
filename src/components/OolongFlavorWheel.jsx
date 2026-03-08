import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Search, RotateCcw, Leaf, Flame, Beaker, FlaskConical, CircleDot } from "lucide-react";
import { getWheelSectors, teaModel, reactionToStageName } from "@data/teaModel";
import { processLegend } from "@/config/processLegend";

const ICONS = { Leaf, RotateCcw, Flame, Beaker, FlaskConical, CircleDot };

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
  const item = processLegend[label] || { icon: "CircleDot", tone: "bg-slate-100 text-slate-800 border-slate-200" };
  const Icon = ICONS[item.icon] || CircleDot;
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

const PROCESSING_STAGES = [...teaModel.processes].sort((a, b) => a.order - b.order).map((p) => p.name);

export default function OolongFlavorWheel() {
  const sectors = useMemo(() => getWheelSectors(), []);

  const [selectedRaw, setSelectedRaw] = useState(teaModel.rawMaterials[0]);
  const [selectedSeason, setSelectedSeason] = useState(teaModel.seasons[0]);
  const [selectedCultivar, setSelectedCultivar] = useState(teaModel.cultivars[0]);
  const [selectedProcess, setSelectedProcess] = useState(null);
  const [selectedSectorId, setSelectedSectorId] = useState(sectors[0]?.id ?? null);
  const [selectedDescriptor, setSelectedDescriptor] = useState(sectors[0]?.descriptors?.[0] ?? null);
  const [search, setSearch] = useState("");
  const [roastLevel, setRoastLevel] = useState("medium");

  const selectedSector = sectors.find((s) => s.id === selectedSectorId) ?? sectors[0];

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
  }, [sectors, search]);

  const wheelSectors = filteredSectors.length ? filteredSectors : sectors;

  const handleSelectSector = (sector) => {
    setSelectedSectorId(sector.id);
    setSelectedDescriptor(sector.descriptors[0] ?? null);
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

  const geometry = useMemo(() => {
    let currentAngle = -90;
    return wheelSectors.map((sector) => {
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
  }, [wheelSectors]);

  const stageGeometry = useMemo(
    () =>
      PROCESSING_STAGES.map((stage, i) => {
        const span = 360 / PROCESSING_STAGES.length;
        const start = -90 + i * span;
        return { stage, start, end: start + span };
      }),
    []
  );

  const activeStages = useMemo(
    () =>
      new Set(
        (selectedDescriptor?.processes || [])
          .map((p) => reactionToStageName[p] || p)
          .filter((p) => PROCESSING_STAGES.includes(p))
      ),
    [selectedDescriptor]
  );

  const isStageSelection = selectedProcess != null && PROCESSING_STAGES.includes(selectedProcess);
  const stageProcess = isStageSelection
    ? teaModel.processes.find((p) => p.name === selectedProcess)
    : null;
  const reactionsForStage =
    stageProcess != null
      ? teaModel.reactions.filter((r) => r.stageId === stageProcess.id)
      : [];
  const selectedProcessInfo =
    selectedProcess != null
      ? {
          name: selectedProcess,
          stage: isStageSelection ? selectedProcess : reactionToStageName[selectedProcess] ?? "непривязанный этап",
          isStage: isStageSelection,
          reactions: reactionsForStage,
        }
      : null;

  const stageFill = (stage) => (activeStages.has(stage) ? "rgb(251 191 36)" : "rgb(241 245 249)");

  const descriptorPanel = (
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
                {selectedDescriptor?.processes?.map((p) => (
                  <button key={p} type="button" onClick={() => setSelectedProcess(p)}>
                    <ProcessBadge label={p} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 text-sm font-medium">Молекулярная основа</div>
              <div className="flex flex-wrap gap-2">
                {selectedDescriptor?.molecules?.map((m) => (
                  <Badge key={m} className="rounded-full px-3 py-1 text-xs" variant="outline">
                    {m}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
              Подсветка внутреннего кольца показывает, на каком этапе жизненного пути листа этот профиль обычно рождается или ломается.
            </div>
          </motion.div>
        </AnimatePresence>
      </CardContent>
    </Card>
  );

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
                      Интерактивная карта: сырьё → сезон → сорт → этап обработки → химия → дескриптор.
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
                    <Button variant="outline" onClick={() => setSearch("")}>
                      Сброс
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-slate-700">Roast level:</span>
                  {["light", "medium", "heavy"].map((level) => (
                    <Button
                      key={level}
                      size="sm"
                      variant={roastLevel === level ? "default" : "outline"}
                      onClick={() => setRoastLevel(level)}
                    >
                      {level.charAt(0).toUpperCase() + level.slice(1)}
                    </Button>
                  ))}
                </div>
                <div className="grid gap-6 xl:grid-cols-[560px_1fr] xl:items-start">
                  <div className="mx-auto w-full max-w-[560px]">
                    <svg viewBox="0 0 520 520" className="h-auto w-full overflow-visible">
                      <circle cx={cx} cy={cy} r="22" fill="white" stroke="rgb(226 232 240)" />
                      <text x={cx} y={cy - 4} textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">
                        лист
                      </text>
                      <text x={cx} y={cy + 12} textAnchor="middle" className="fill-slate-500 text-[9px]">
                        сырьё
                      </text>
                      {stageGeometry.map(({ stage, start, end }) => {
                        const path = arcPath(cx, cy, stageInner, stageOuter, start, end);
                        const mid = (start + end) / 2;
                        const pos = polar(cx, cy, (stageInner + stageOuter) / 2, mid);
                        return (
                          <g
                            key={stage}
                            style={{ cursor: "pointer" }}
                            onClick={() => setSelectedProcess(stage)}
                          >
                            <path
                              d={path}
                              fill={stageFill(stage)}
                              stroke="white"
                              strokeWidth="2"
                              className="transition-opacity hover:opacity-90"
                            />
                            <text
                              x={pos.x}
                              y={pos.y}
                              style={radialText(pos.x, pos.y, mid)}
                              className="fill-slate-700 text-[9px] font-medium pointer-events-none"
                            >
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
                            <text
                              x={pos.x}
                              y={pos.y}
                              style={radialText(pos.x, pos.y, mid)}
                              className="fill-slate-900 text-[10px] font-medium"
                            >
                              {sector.name}
                            </text>
                          </g>
                        );
                      })}
                      {geometry.flatMap(({ sector, descriptors }) =>
                        descriptors.map(({ descriptor, start, end }) => {
                          const mid = (start + end) / 2;
                          const pos = polar(cx, cy, 222, mid);
                          const isActive =
                            selectedSectorId === sector.id && selectedDescriptor?.name === descriptor.name;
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
                                    animate={{
                                      opacity: isActive ? roastIntensity : 0.72 * roastIntensity,
                                      scale: isActive ? 1.025 : 1,
                                    }}
                                    style={{ transformOrigin: `${cx}px ${cy}px`, cursor: "pointer" }}
                                    onClick={() => handleSelectDescriptor(sector, descriptor)}
                                  />
                                  <text
                                    x={pos.x}
                                    y={pos.y}
                                    style={radialText(pos.x, pos.y, mid)}
                                    className="fill-slate-950 text-[8.5px] font-medium"
                                  >
                                    {descriptor.name}
                                  </text>
                                </g>
                              </TooltipTrigger>
                              <TooltipContent className="max-w-xs rounded-2xl">
                                <div className="space-y-2 text-xs">
                                  <div className="font-semibold">{descriptor.name}</div>
                                  <div className="text-slate-600">{descriptor.note}</div>
                                  <div>
                                    <span className="font-medium">Молекулы:</span> {descriptor.molecules.join(", ")}
                                  </div>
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
                          <div
                            className="mt-1 h-4 w-4 rounded-full border border-white shadow"
                            style={{ background: selectedSector?.color }}
                          />
                          <div>
                            <div className="text-xl font-semibold">{selectedSector?.name}</div>
                            <p className="mt-1 text-sm text-slate-600">{selectedSector?.short}</p>
                          </div>
                        </div>
                        <div>
                          <div className="mb-2 text-sm font-medium">Процессы сектора</div>
                          <div className="flex flex-wrap gap-2">
                            {selectedSector?.processes?.map((p) => (
                              <ProcessBadge key={p} label={p} />
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="mb-2 text-sm font-medium">Базовая химия</div>
                          <p className="text-sm leading-6 text-slate-700">{selectedSector?.chemistry}</p>
                        </div>
                        <div>
                          <div className="mb-2 text-sm font-medium">Ключевые молекулы</div>
                          <div className="flex flex-wrap gap-2">
                            {selectedSector?.molecules?.map((m) => (
                              <Badge key={m} variant="secondary" className="rounded-full px-3 py-1 text-xs">
                                {m}
                              </Badge>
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
                            {selectedProcessInfo.isStage && selectedProcessInfo.reactions?.length > 0 && (
                              <div>
                                <div className="mb-1.5 text-slate-600 font-medium">Реакции и процессы этапа:</div>
                                <div className="flex flex-wrap gap-2">
                                  {selectedProcessInfo.reactions.map((r) => (
                                    <button
                                      key={r.id}
                                      type="button"
                                      onClick={() => setSelectedProcess(r.name)}
                                    >
                                      <ProcessBadge label={r.name} />
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                            <div className="text-slate-600">
                              {selectedProcessInfo.isStage
                                ? "Выбран этап по клику на внутреннее кольцо. Ниже — реакции этого этапа; клик по реакции покажет её отдельно."
                                : "Этот этап влияет на формирование ароматических молекул, текстуры и возможных дефектов."}
                            </div>
                          </div>
                        ) : (
                          <div className="text-sm text-slate-500">
                            Кликни по сегменту внутреннего кольца (этап обработки) или выбери процесс из дескриптора.
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Card className="rounded-3xl border-slate-200">
                      <CardHeader>
                        <CardTitle className="text-lg">Тип сырья</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {teaModel.rawMaterials.map((r) => (
                            <Button
                              key={r.id}
                              size="sm"
                              variant={selectedRaw?.id === r.id ? "default" : "outline"}
                              onClick={() => setSelectedRaw(r)}
                            >
                              {r.name}
                            </Button>
                          ))}
                        </div>
                        <div className="text-sm text-slate-700">
                          <div className="font-semibold">{selectedRaw?.name}</div>
                          <div>{selectedRaw?.description}</div>
                          <div className="mt-2">
                            <span className="font-medium">Химия:</span> {selectedRaw?.chemistry}
                          </div>
                          <div>
                            <span className="font-medium">Влияние на вкус:</span> {selectedRaw?.impact}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="rounded-3xl border-slate-200">
                      <CardHeader>
                        <CardTitle className="text-lg">Сезон сбора</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {teaModel.seasons.map((s) => (
                            <Button
                              key={s.id}
                              size="sm"
                              variant={selectedSeason?.id === s.id ? "default" : "outline"}
                              onClick={() => setSelectedSeason(s)}
                            >
                              {s.name}
                            </Button>
                          ))}
                        </div>
                        <p className="text-sm text-slate-700">{selectedSeason?.description}</p>
                      </CardContent>
                    </Card>

                    <Card className="rounded-3xl border-slate-200">
                      <CardHeader>
                        <CardTitle className="text-lg">Сорт / культивар</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {teaModel.cultivars.map((c) => (
                            <Button
                              key={c.id}
                              size="sm"
                              variant={selectedCultivar?.id === c.id ? "default" : "outline"}
                              onClick={() => setSelectedCultivar(c)}
                            >
                              {c.name}
                            </Button>
                          ))}
                        </div>
                        <p className="text-sm text-slate-700">{selectedCultivar?.description}</p>
                      </CardContent>
                    </Card>

                    {descriptorPanel}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Справочник дескрипторов</CardTitle>
                <p className="text-sm text-slate-600">Быстрый список по секторам.</p>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[760px] pr-4">
                  <div className="space-y-4">
                    {wheelSectors.map((sector) => (
                      <div key={sector.id} className="rounded-2xl border border-slate-200 p-4">
                        <div className="mb-3 flex items-center gap-3">
                          <div
                            className="h-3.5 w-3.5 rounded-full"
                            style={{ background: sector.color }}
                          />
                          <button
                            onClick={() => handleSelectSector(sector)}
                            className="text-left text-base font-semibold hover:underline"
                          >
                            {sector.name}
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {sector.descriptors.map((descriptor) => {
                            const active =
                              selectedSectorId === sector.id && selectedDescriptor?.name === descriptor.name;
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
                <p className="text-sm leading-6 text-slate-700">
                  Показывает этапы обработки. Для выбранного дескриптора нужные стадии подсвечиваются.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="mb-2 text-sm font-semibold">2. Среднее кольцо</div>
                <p className="text-sm leading-6 text-slate-700">
                  Большие домены вкуса: цветы, мёд, обжарка, древесность, зелёные ноты и дефекты.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="mb-2 text-sm font-semibold">3. Внешнее кольцо</div>
                <p className="text-sm leading-6 text-slate-700">
                  Конкретные дескрипторы с привязкой к химии и ошибкам процесса.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </TooltipProvider>
  );
}
