/**
 * Tea flavor wheel data model.
 * Hierarchy: raw_material → harvest_season → processing_stage → chemical_reaction → molecule → flavor_domain → descriptor
 * Source of truth: description.md
 */

export interface RawMaterial {
  id: string;
  name: string;
  description: string;
  chemistry: string;
  impact: string;
}

export interface Season {
  id: string;
  name: string;
  description: string;
}

export interface Cultivar {
  id: string;
  name: string;
  description: string;
}

export interface ProcessingStage {
  id: string;
  name: string;
  order: number;
}

export interface ChemicalReaction {
  id: string;
  name: string;
  stageId: string;
  description: string;
}

export interface Molecule {
  id: string;
  name: string;
}

export interface FlavorDomain {
  id: string;
  name: string;
  color: string;
  short: string;
  chemistry: string;
}

export interface Descriptor {
  id: string;
  name: string;
  note: string;
  domainId: string;
  moleculeIds: string[];
  reactionIds: string[];
}

export interface TeaModel {
  rawMaterials: RawMaterial[];
  seasons: Season[];
  cultivars: Cultivar[];
  processes: ProcessingStage[];
  reactions: ChemicalReaction[];
  molecules: Molecule[];
  flavorDomains: FlavorDomain[];
  descriptors: Descriptor[];
}

export const teaModel: TeaModel = {
  rawMaterials: [
    { id: "gaoshan", name: "Высокогорное сырьё", description: "Медленный рост, высокая концентрация ароматических прекурсоров и аминокислот.", chemistry: "Больше гликозид-связанных терпенов и теанина.", impact: "Даёт более выраженные цветочные и медовые ноты." },
    { id: "old-trees", name: "Старые деревья", description: "Глубокая корневая система и более сложный метаболизм.", chemistry: "Больше полифенолов и фенольных производных.", impact: "Даёт более плотную текстуру, древесность и долгое послевкусие." },
    { id: "plantation", name: "Плантационный чай", description: "Быстрорастущий лист с более простым профилем.", chemistry: "Меньше ароматических прекурсоров.", impact: "Более простые травянистые и зелёные ноты." },
    { id: "bug-bitten", name: "Лист после укусов насекомых", description: "Защитная реакция растения запускает образование ароматических соединений.", chemistry: "Жасмонаты и фенилэтанол.", impact: "Даёт медовые и фруктовые ноты, как в Oriental Beauty." },
  ],

  seasons: [
    { id: "spring", name: "Весенний сбор", description: "Первый и второй сборы; нежность, цветочность, высокая концентрация аминокислот." },
    { id: "summer", name: "Летний сбор", description: "Более грубый лист, подходит для тёмного улуна и обжарки." },
    { id: "autumn", name: "Осенний сбор", description: "Баланс цветочности и тела, часто используется для Oriental Beauty." },
    { id: "winter", name: "Зимний сбор", description: "Редкий; плотный, сладкий профиль в тёплых регионах." },
  ],

  cultivars: [
    { id: "qingxin", name: "Цинь Синь (Ruan Zhi)", description: "Классический тайваньский улун, орхидея и маслянистая текстура." },
    { id: "dongding", name: "Дун Дин", description: "Традиционный обжаренный улун, орех и карамель." },
    { id: "tieguanyin", name: "Те Гуань Инь", description: "Анси/Фujian стиль, цветочный и зелёный." },
    { id: "dahongpao", name: "Да Хун Пао", description: "Уишань яньча, минеральность и обжарка." },
  ],

  processes: [
    { id: "raw", name: "сырьё", order: 1 },
    { id: "withering", name: "завяливание", order: 2 },
    { id: "yaoqing", name: "yao qing", order: 3 },
    { id: "oxidation", name: "частичное окисление", order: 4 },
    { id: "fixation", name: "фиксация", order: 5 },
    { id: "roasting", name: "обжарка", order: 6 },
    { id: "storage", name: "хранение", order: 7 },
  ],

  reactions: [
    { id: "withering", name: "завяливание", stageId: "withering", description: "Потеря влаги, начало гидролиза." },
    { id: "yaoqing", name: "встряхивание / yao qing", stageId: "yaoqing", description: "Повреждение краёв, жасмонатный путь." },
    { id: "part-ox", name: "частичное окисление", stageId: "oxidation", description: "Ферментативное окисление полифенолов." },
    { id: "part-ox-full", name: "частичное ферментативное окисление", stageId: "oxidation", description: "" },
    { id: "glycoside", name: "гидролиз гликозидов", stageId: "oxidation", description: "Высвобождение терпенов." },
    { id: "fixation", name: "фиксация", stageId: "fixation", description: "Инактивация ферментов." },
    { id: "maillard", name: "реакция Майяра", stageId: "roasting", description: "Сахара + аминокислоты." },
    { id: "strecker", name: "реакции Стреккера", stageId: "roasting", description: "Альдегиды из аминокислот." },
    { id: "caramel", name: "карамелизация", stageId: "roasting", description: "Термическая деградация сахаров." },
    { id: "lox", name: "LOX-путь", stageId: "withering", description: "Липоксигеназа, зелёные летучие." },
    { id: "polyphenol", name: "полимеризация полифенолов", stageId: "oxidation", description: "Теасиненсины." },
    { id: "defect-raw", name: "плохое сырьё", stageId: "raw", description: "" },
    { id: "defect-wither", name: "недостаточное завяливание", stageId: "withering", description: "" },
    { id: "defect-overdry", name: "пересушка листа", stageId: "withering", description: "" },
    { id: "defect-underox", name: "недоокисление", stageId: "oxidation", description: "" },
    { id: "defect-scorch", name: "пережог при обжарке", stageId: "roasting", description: "" },
    { id: "defect-storage", name: "неправильное хранение", stageId: "storage", description: "" },
    { id: "defect-mold", name: "микробная порча", stageId: "storage", description: "" },
    { id: "roasting", name: "обжарка", stageId: "roasting", description: "Термическая обработка." },
    { id: "oxidation-r", name: "окисление", stageId: "oxidation", description: "" },
    { id: "warm-long", name: "длительный прогрев", stageId: "roasting", description: "" },
    { id: "ox-degradation", name: "окислительная деградация", stageId: "storage", description: "" },
    { id: "aging", name: "старение", stageId: "storage", description: "" },
    { id: "lipid-ox", name: "окисление липидов", stageId: "storage", description: "" },
    { id: "damp-storage", name: "влажное хранение", stageId: "storage", description: "" },
    { id: "high-humidity", name: "высокая влажность", stageId: "storage", description: "" },
    { id: "sugar-deg", name: "термическая деградация сахаров", stageId: "roasting", description: "" },
    { id: "partial-caramel", name: "частичная карамелизация", stageId: "roasting", description: "" },
    { id: "phenol-transform", name: "термическая трансформация фенолов", stageId: "roasting", description: "" },
    { id: "leaf-damage", name: "повреждение листа", stageId: "yaoqing", description: "" },
    { id: "light-warm", name: "лёгкий прогрев", stageId: "roasting", description: "" },
    { id: "early-maillard", name: "ранний Майяр", stageId: "roasting", description: "" },
    { id: "final-roast", name: "финальная обжарка", stageId: "roasting", description: "" },
  ],

  molecules: [
    { id: "Linalool", name: "Linalool" },
    { id: "Geraniol", name: "Geraniol" },
    { id: "Nerolidol", name: "Nerolidol" },
    { id: "Phenylacetaldehyde", name: "Phenylacetaldehyde" },
    { id: "Methyl jasmonate", name: "Methyl jasmonate" },
    { id: "Hotrienol", name: "Hotrienol" },
    { id: "2-Phenylethanol", name: "2-Phenylethanol" },
    { id: "Benzaldehyde", name: "Benzaldehyde" },
    { id: "2-Methylpyrazine", name: "2-Methylpyrazine" },
    { id: "2,5-Dimethylpyrazine", name: "2,5-Dimethylpyrazine" },
    { id: "2-Methylbutanal", name: "2-Methylbutanal" },
    { id: "3-Methylbutanal", name: "3-Methylbutanal" },
    { id: "Furfural", name: "Furfural" },
    { id: "5-HMF", name: "5-HMF" },
    { id: "Maltol", name: "Maltol" },
    { id: "Furan derivatives", name: "Furan derivatives" },
    { id: "Oxidized polyphenols", name: "Oxidized polyphenols" },
    { id: "Theasinensins", name: "Theasinensins" },
    { id: "Phenolic derivatives", name: "Phenolic derivatives" },
    { id: "Hexanal", name: "Hexanal" },
    { id: "cis-3-Hexenol", name: "cis-3-Hexenol" },
    { id: "Eugenol", name: "Eugenol" },
    { id: "Nonanal", name: "Nonanal" },
    { id: "Geosmin", name: "Geosmin" },
    { id: "2-Methylisoborneol", name: "2-Methylisoborneol" },
    { id: "Smoke phenols", name: "Smoke phenols" },
    { id: "Lipid oxidation aldehydes", name: "Lipid oxidation aldehydes" },
    { id: "Pyrazines", name: "Pyrazines" },
    { id: "Strecker aldehydes", name: "Strecker aldehydes" },
    { id: "Phenolic residues", name: "Phenolic residues" },
  ],

  flavorDomains: [
    { id: "floral-fruity", name: "Цветочно-фруктовый", color: "hsl(330 70% 72%)", short: "Орхидея, жасмин, персик, абрикос", chemistry: "Высвобождение ароматических терпенов и жасмонатных производных из связанных и свободных форм, усиление цветочного профиля на фоне частичного окисления." },
    { id: "honey-sweet", name: "Медово-сладкий", color: "hsl(40 88% 70%)", short: "Мёд, нектар, сладкие цветы", chemistry: "Альдегиды и ароматические спирты формируют ощущение нектара и мёда, а мягкий прогрев добавляет тёплую сладость." },
    { id: "roasted-nutty", name: "Орехово-жареный", color: "hsl(22 72% 62%)", short: "Фундук, тост, печенье, семечки", chemistry: "Аминокислоты реагируют с восстановительными сахарами, образуя пирозины, альдегиды Стреккера и тёплые жареные ноты." },
    { id: "caramel-baked", name: "Карамельно-печёный", color: "hsl(12 78% 60%)", short: "Карамель, сухофрукты, печёное яблоко", chemistry: "Тепловые превращения сахаров и азотсодержащих соединений дают фураны и сладкие печёные ноты." },
    { id: "woody-mineral", name: "Древесно-минеральный", color: "hsl(200 18% 58%)", short: "Древесина, кора, сухой камень", chemistry: "Окисленные и полимеризованные фенольные соединения дают ощущение структуры, сухости, древесности и условной минеральности." },
    { id: "spicy-green", name: "Пряно-зелёный", color: "hsl(105 42% 58%)", short: "Трава, лист, специи", chemistry: "Липоксигеназный путь даёт зелёные летучие молекулы, а мягкий прогрев и фенольная трансформация могут добавлять пряность." },
    { id: "defects", name: "Дефекты и негативные ноты", color: "hsl(0 55% 60%)", short: "плесень, картон, пережог, сырость, грязное сырьё", chemistry: "Негативные ноты возникают либо из-за ошибок обработки, либо из-за хранения. Часто связаны с окислением липидов, разрушением ароматических терпенов или ростом плесени." },
  ],

  descriptors: [
    { id: "orchid", name: "орхидея", note: "Высокий цветочный профиль с прозрачной сладостью", domainId: "floral-fruity", moleculeIds: ["Linalool", "Nerolidol", "Methyl jasmonate"], reactionIds: ["withering", "part-ox"] },
    { id: "jasmine", name: "жасмин", note: "Теплый цветочный тон с жасмонатным акцентом", domainId: "floral-fruity", moleculeIds: ["Methyl jasmonate", "Linalool"], reactionIds: ["yaoqing", "part-ox"] },
    { id: "white-flowers", name: "белые цветы", note: "Лёгкая парфюмерная верхушка", domainId: "floral-fruity", moleculeIds: ["Linalool", "Geraniol", "Hotrienol"], reactionIds: ["withering", "glycoside"] },
    { id: "peach", name: "персик", note: "Мягкая сочная фруктовость", domainId: "floral-fruity", moleculeIds: ["Phenylacetaldehyde", "Linalool", "Nerolidol"], reactionIds: ["part-ox"] },
    { id: "apricot", name: "абрикос", note: "Тёплый косточковый фрукт", domainId: "floral-fruity", moleculeIds: ["Geraniol", "Phenylacetaldehyde"], reactionIds: ["part-ox", "withering"] },
    { id: "lychee", name: "личи", note: "Сладкая тропическая цветочность", domainId: "floral-fruity", moleculeIds: ["Linalool", "Hotrienol", "Geraniol"], reactionIds: ["glycoside", "yaoqing"] },
    { id: "honey", name: "мёд", note: "Густая сладость без сахарной прямолинейности", domainId: "honey-sweet", moleculeIds: ["Phenylacetaldehyde", "2-Phenylethanol"], reactionIds: ["withering", "part-ox"] },
    { id: "nectar", name: "цветочный нектар", note: "Лёгкая сиропная сладость", domainId: "honey-sweet", moleculeIds: ["Hotrienol", "2-Phenylethanol"], reactionIds: ["withering"] },
    { id: "acacia-honey", name: "акациевый мёд", note: "Светлая тонкая сладость", domainId: "honey-sweet", moleculeIds: ["Phenylacetaldehyde", "Hotrienol"], reactionIds: ["part-ox"] },
    { id: "sweet-flowers", name: "сладкие цветы", note: "Мост между цветами и мёдом", domainId: "honey-sweet", moleculeIds: ["Geraniol", "2-Phenylethanol"], reactionIds: ["glycoside"] },
    { id: "hazelnut", name: "фундук", note: "Сухой ореховый профиль", domainId: "roasted-nutty", moleculeIds: ["2,5-Dimethylpyrazine", "2-Methylpyrazine"], reactionIds: ["maillard"] },
    { id: "roasted-nut", name: "жареный орех", note: "Более тёмная обжарка и глубина", domainId: "roasted-nutty", moleculeIds: ["2-Methylpyrazine", "3-Methylbutanal"], reactionIds: ["roasting", "strecker"] },
    { id: "toast", name: "тост", note: "Хлебная корочка и сухой жар", domainId: "roasted-nutty", moleculeIds: ["2-Methylbutanal", "3-Methylbutanal", "2-Methylpyrazine"], reactionIds: ["roasting"] },
    { id: "biscuit", name: "печенье", note: "Мягкая сухая выпечка", domainId: "roasted-nutty", moleculeIds: ["Pyrazines", "Strecker aldehydes"], reactionIds: ["maillard", "strecker"] },
    { id: "seeds", name: "семечки", note: "Жареная зерновая грань", domainId: "roasted-nutty", moleculeIds: ["Pyrazines"], reactionIds: ["roasting"] },
    { id: "caramel", name: "карамель", note: "Тёплая сладость с жжёным краем", domainId: "caramel-baked", moleculeIds: ["Maltol", "5-HMF"], reactionIds: ["caramel", "roasting"] },
    { id: "toffee", name: "ириска", note: "Плотная тягучая сладость", domainId: "caramel-baked", moleculeIds: ["Maltol", "Furfural"], reactionIds: ["maillard", "roasting"] },
    { id: "baked-apple", name: "печёное яблоко", note: "Фрукт плюс тепло", domainId: "caramel-baked", moleculeIds: ["Furfural", "5-HMF"], reactionIds: ["caramel"] },
    { id: "dried-fruit", name: "сухофрукты", note: "Концентрированная сладость и глубина", domainId: "caramel-baked", moleculeIds: ["Furan derivatives", "Benzaldehyde"], reactionIds: ["roasting", "part-ox"] },
    { id: "prune", name: "чернослив", note: "Тёмный печёный фрукт", domainId: "caramel-baked", moleculeIds: ["Furfural", "Phenylacetaldehyde"], reactionIds: ["roasting", "part-ox"] },
    { id: "dry-wood", name: "сухая древесина", note: "Сдержанный волокнистый тон", domainId: "woody-mineral", moleculeIds: ["Phenolic derivatives", "Oxidized polyphenols"], reactionIds: ["part-ox", "polyphenol"] },
    { id: "bark", name: "кора", note: "Более тёмный фенольный профиль", domainId: "woody-mineral", moleculeIds: ["Phenolic derivatives"], reactionIds: ["roasting", "polyphenol"] },
    { id: "resin", name: "смола", note: "Тёплый древесный резонанс", domainId: "woody-mineral", moleculeIds: ["Phenolic derivatives", "Nerolidol"], reactionIds: ["roasting"] },
    { id: "minerality", name: "минеральность", note: "Скорее текстурный и ассоциативный эффект, чем отдельная молекула", domainId: "woody-mineral", moleculeIds: ["Oxidized polyphenols"], reactionIds: ["polyphenol", "part-ox"] },
    { id: "dry-stone", name: "сухой камень", note: "Сухость, прохлада, фенольная структура", domainId: "woody-mineral", moleculeIds: ["Oxidized polyphenols", "Phenolic derivatives"], reactionIds: ["part-ox"] },
    { id: "fresh-grass", name: "свежая трава", note: "Зелёный верхний тон, более заметный в менее тёмных улунах", domainId: "spicy-green", moleculeIds: ["Hexanal", "cis-3-Hexenol"], reactionIds: ["lox"] },
    { id: "green-leaf", name: "зелёный лист", note: "Свежий растительный характер", domainId: "spicy-green", moleculeIds: ["Hexanal"], reactionIds: ["yaoqing", "withering"] },
    { id: "cinnamon", name: "корица", note: "Тёплая сухая пряность", domainId: "spicy-green", moleculeIds: ["Eugenol"], reactionIds: ["roasting"] },
    { id: "pepper", name: "лёгкий перец", note: "Сухой пряный акцент", domainId: "spicy-green", moleculeIds: ["Eugenol", "Phenolic derivatives"], reactionIds: ["roasting"] },
    { id: "grassy-raw", name: "травяная сырость", note: "Лист не прошёл достаточное завяливание или окисление", domainId: "defects", moleculeIds: ["Hexanal", "cis-3-Hexenol"], reactionIds: ["defect-wither", "defect-underox"] },
    { id: "scorched", name: "пережжённый", note: "Слишком высокая температура обжарки разрушила ароматические молекулы", domainId: "defects", moleculeIds: ["Smoke phenols"], reactionIds: ["defect-scorch"] },
    { id: "cardboard", name: "картон", note: "Окисление липидов при длительном контакте с воздухом", domainId: "defects", moleculeIds: ["Hexanal", "Nonanal"], reactionIds: ["defect-storage"] },
    { id: "rancid", name: "прогорклость", note: "Разложение жиров и ароматических соединений", domainId: "defects", moleculeIds: ["Lipid oxidation aldehydes"], reactionIds: ["defect-storage"] },
    { id: "mold", name: "плесень", note: "Рост грибов при высокой влажности", domainId: "defects", moleculeIds: ["Geosmin", "2-Methylisoborneol"], reactionIds: ["defect-mold"] },
    { id: "dirty-leaf", name: "грязный лист", note: "Низкое качество сырья: старые листья, пыль, повреждения", domainId: "defects", moleculeIds: ["Phenolic residues"], reactionIds: ["defect-raw"] },
    { id: "smoke", name: "дым", note: "Неправильная обжарка на угле или дым от топлива", domainId: "defects", moleculeIds: ["Smoke phenols"], reactionIds: ["roasting", "defect-scorch"] },
    { id: "damp-cellar", name: "сырой подвал", note: "Чай хранился во влажном помещении", domainId: "defects", moleculeIds: ["Geosmin"], reactionIds: ["defect-mold"] },
  ],
};

/** Get descriptors for a flavor domain with reaction names and molecule names resolved. */
export function getDescriptorsForDomain(domainId: string) {
  const domain = teaModel.flavorDomains.find((d) => d.id === domainId);
  const descriptors = teaModel.descriptors.filter((d) => d.domainId === domainId);
  return descriptors.map((d) => {
    const molecules = d.moleculeIds.map((id) => teaModel.molecules.find((m) => m.id === id)?.name ?? id);
    const reactions = d.reactionIds.map((id) => teaModel.reactions.find((r) => r.id === id)?.name ?? id);
    return {
      ...d,
      domain,
      molecules,
      processes: reactions,
    };
  });
}

/** Build wheel sectors: each flavor domain with its descriptors (for display). */
export function getWheelSectors() {
  return teaModel.flavorDomains.map((domain) => {
    const descriptors = getDescriptorsForDomain(domain.id);
    const reactionIds = new Set(descriptors.flatMap((d) => d.reactionIds));
    const processes = [...reactionIds].map((id) => teaModel.reactions.find((r) => r.id === id)?.name ?? id);
    const moleculeIds = new Set(descriptors.flatMap((d) => d.moleculeIds));
    const molecules = [...moleculeIds].map((id) => teaModel.molecules.find((m) => m.id === id)?.name ?? id);
    return {
      id: domain.id,
      name: domain.name,
      color: domain.color,
      short: domain.short,
      chemistry: domain.chemistry,
      processes: [...new Set(processes)],
      molecules: [...new Set(molecules)],
      descriptors: descriptors.map((d) => ({
        id: d.id,
        name: d.name,
        note: d.note,
        molecules: d.molecules,
        processes: d.processes,
      })),
    };
  });
}

/** Map reaction id/name to processing stage name for inner ring. */
export const reactionToStageName: Record<string, string> = {
  "плохое сырьё": "сырьё", "грязный лист": "сырьё", "недостаточное завяливание": "завяливание", "травяная сырость": "завяливание", "окисление": "частичное окисление",
  "yao qing": "yao qing", "встряхивание / yao qing": "yao qing", "встряхивание": "yao qing", "повреждение листа": "yao qing",
  "недоокисление": "частичное окисление", "частичное окисление": "частичное окисление", "частичное ферментативное окисление": "частичное окисление", "гидролиз гликозидов": "частичное окисление",
  "фиксация": "фиксация",
  "обжарка": "обжарка", "лёгкий прогрев": "обжарка", "ранний Майяр": "обжарка", "финальная обжарка": "обжарка", "реакция Майяра": "обжарка", "Майяр": "обжарка", "реакции Стреккера": "обжарка", "Стреккер": "обжарка", "пережог при обжарке": "обжарка", "термическая деградация сахаров": "обжарка", "частичная карамелизация": "обжарка", "карамелизация": "обжарка",
  "неправильное хранение": "хранение", "хранение": "хранение", "старение": "хранение", "высокая влажность": "хранение", "влажное хранение": "хранение", "микробная порча": "хранение", "окислительная деградация": "хранение", "окисление липидов": "хранение",
};
