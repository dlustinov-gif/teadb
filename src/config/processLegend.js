/**
 * Map process/reaction label (name) to icon key and Tailwind tone.
 * Used by ProcessBadge. Icon key is resolved to Lucide component in the component.
 */
export const processLegendEntries = [
  ["сырьё", "Leaf", "bg-slate-100 text-slate-800 border-slate-200"],
  ["плохое сырьё", "Leaf", "bg-slate-100 text-slate-800 border-slate-200"],
  ["завяливание", "Leaf", "bg-emerald-100 text-emerald-800 border-emerald-200"],
  ["недостаточное завяливание", "Leaf", "bg-emerald-100 text-emerald-800 border-emerald-200"],
  ["пересушка листа", "Leaf", "bg-orange-100 text-orange-800 border-orange-200"],
  ["встряхивание / yao qing", "RotateCcw", "bg-sky-100 text-sky-800 border-sky-200"],
  ["встряхивание", "RotateCcw", "bg-sky-100 text-sky-800 border-sky-200"],
  ["yao qing", "RotateCcw", "bg-sky-100 text-sky-800 border-sky-200"],
  ["повреждение листа", "Leaf", "bg-lime-100 text-lime-800 border-lime-200"],
  ["частичное ферментативное окисление", "FlaskConical", "bg-amber-100 text-amber-800 border-amber-200"],
  ["частичное окисление", "FlaskConical", "bg-amber-100 text-amber-800 border-amber-200"],
  ["недоокисление", "FlaskConical", "bg-amber-100 text-amber-800 border-amber-200"],
  ["окисление", "FlaskConical", "bg-amber-100 text-amber-800 border-amber-200"],
  ["окислительная деградация", "FlaskConical", "bg-stone-100 text-stone-800 border-stone-200"],
  ["окисление липидов", "FlaskConical", "bg-stone-100 text-stone-800 border-stone-200"],
  ["гидролиз гликозидов", "Beaker", "bg-violet-100 text-violet-800 border-violet-200"],
  ["фиксация", "Flame", "bg-yellow-100 text-yellow-800 border-yellow-200"],
  ["лёгкий прогрев", "Flame", "bg-orange-100 text-orange-800 border-orange-200"],
  ["ранний Майяр", "Flame", "bg-orange-100 text-orange-800 border-orange-200"],
  ["финальная обжарка", "Flame", "bg-rose-100 text-rose-800 border-rose-200"],
  ["реакция Майяра", "Flame", "bg-rose-100 text-rose-800 border-rose-200"],
  ["Майяр", "Flame", "bg-rose-100 text-rose-800 border-rose-200"],
  ["реакции Стреккера", "Beaker", "bg-red-100 text-red-800 border-red-200"],
  ["Стреккер", "Beaker", "bg-red-100 text-red-800 border-red-200"],
  ["обжарка", "Flame", "bg-rose-100 text-rose-800 border-rose-200"],
  ["пережог при обжарке", "Flame", "bg-red-100 text-red-800 border-red-200"],
  ["термическая деградация сахаров", "Flame", "bg-orange-100 text-orange-800 border-orange-200"],
  ["частичная карамелизация", "Flame", "bg-orange-100 text-orange-800 border-orange-200"],
  ["карамелизация", "Flame", "bg-orange-100 text-orange-800 border-orange-200"],
  ["полимеризация полифенолов", "FlaskConical", "bg-stone-100 text-stone-800 border-stone-200"],
  ["длительный прогрев", "Flame", "bg-stone-100 text-stone-800 border-stone-200"],
  ["LOX-путь", "Beaker", "bg-green-100 text-green-800 border-green-200"],
  ["термическая трансформация фенолов", "FlaskConical", "bg-yellow-100 text-yellow-800 border-yellow-200"],
  ["неправильное хранение", "CircleDot", "bg-slate-100 text-slate-800 border-slate-200"],
  ["хранение", "CircleDot", "bg-slate-100 text-slate-800 border-slate-200"],
  ["старение", "CircleDot", "bg-slate-100 text-slate-800 border-slate-200"],
  ["высокая влажность", "CircleDot", "bg-cyan-100 text-cyan-800 border-cyan-200"],
  ["влажное хранение", "CircleDot", "bg-cyan-100 text-cyan-800 border-cyan-200"],
  ["микробная порча", "CircleDot", "bg-red-100 text-red-800 border-red-200"],
  ["плохая вентиляция", "CircleDot", "bg-slate-100 text-slate-800 border-slate-200"],
];

export const processLegend = Object.fromEntries(
  processLegendEntries.map(([label, icon, tone]) => [label, { icon, tone }])
);
