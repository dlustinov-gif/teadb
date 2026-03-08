# Oolong Flavor Wheel — Domain Knowledge

Hierarchy: **raw_material → harvest_season → processing_stage → chemical_reaction → molecule → flavor_domain → descriptor**

---

## Raw materials (сырьё)

| id | name | description | chemistry | impact |
|----|------|-------------|----------|--------|
| gaoshan | Высокогорное сырьё | Медленный рост, высокая концентрация ароматических прекурсоров и аминокислот. | Больше гликозид-связанных терпенов и теанина. | Даёт более выраженные цветочные и медовые ноты. |
| old-trees | Старые деревья | Глубокая корневая система и более сложный метаболизм. | Больше полифенолов и фенольных производных. | Даёт более плотную текстуру, древесность и долгое послевкусие. |
| plantation | Плантационный чай | Быстрорастущий лист с более простым профилем. | Меньше ароматических прекурсоров. | Более простые травянистые и зелёные ноты. |
| bug-bitten | Лист после укусов насекомых | Защитная реакция растения запускает образование ароматических соединений. | Жасмонаты и фенилэтанол. | Даёт медовые и фруктовые ноты, как в Oriental Beauty. |

---

## Harvest seasons (сезон сбора)

| id | name | description |
|----|------|-------------|
| spring | Весенний сбор | Первый и второй сборы; нежность, цветочность, высокая концентрация аминокислот. |
| summer | Летний сбор | Более грубый лист, подходит для тёмного улуна и обжарки. |
| autumn | Осенний сбор | Баланс цветочности и тела, часто используется для Oriental Beauty. |
| winter | Зимний сбор | Редкий; плотный, сладкий профиль в тёплых регионах. |

---

## Cultivars / plant types (сорта)

| id | name | description |
|----|------|-------------|
| qingxin | Цинь Синь (Ruan Zhi) | Классический тайваньский улун, орхидея и маслянистая текстура. |
| dongding | Дун Дин | Традиционный обжаренный улун, орех и карамель. |
| tieguanyin | Те Гуань Инь | Анси/Фujian стиль, цветочный и зелёный. |
| dahongpao | Да Хун Пао | Уишань яньча, минеральность и обжарка. |

---

## Processing stages (этапы обработки)

| id | name | order |
|----|------|-------|
| raw | сырьё | 1 |
| withering | завяливание | 2 |
| yaoqing | yao qing | 3 |
| oxidation | частичное окисление | 4 |
| fixation | фиксация | 5 |
| roasting | обжарка | 6 |
| storage | хранение | 7 |

---

## Chemical reactions (химические реакции / процессы)

Reactions are linked to processing stages and produce molecules.

| id | name | stage_id | description |
|----|------|----------|-------------|
| withering | завяливание | withering | Потеря влаги, начало гидролиза. |
| yaoqing | встряхивание / yao qing | yaoqing | Повреждение краёв, жасмонатный путь. |
| part-ox | частичное окисление | oxidation | Ферментативное окисление полифенолов. |
| part-ox-full | частичное ферментативное окисление | oxidation | То же, полное название. |
| glycoside | гидролиз гликозидов | oxidation | Высвобождение терпенов из гликозидов. |
| fixation | фиксация | fixation | Термическая инактивация ферментов. |
| maillard | реакция Майяра | roasting | Сахара + аминокислоты, пирозины, карамель. |
| strecker | реакции Стреккера | roasting | Альдегиды из аминокислот. |
| caramel | карамелизация | roasting | Термическая деградация сахаров. |
| lox | LOX-путь | withering | Липоксигеназа, зелёные летучие. |
| polyphenol | полимеризация полифенолов | oxidation | Теасиненсины, древесность. |
| defect-raw | плохое сырьё | raw | Низкое качество листа. |
| defect-wither | недостаточное завяливание | withering | Травяная сырость. |
| defect-overdry | пересушка листа | withering | Пересушка. |
| defect-underox | недоокисление | oxidation | Зелёный, сырой. |
| defect-scorch | пережог при обжарке | roasting | Дым, горечь. |
| defect-storage | неправильное хранение | storage | Картон, прогорклость. |
| defect-mold | микробная порча | storage | Плесень, геосмин. |

---

## Molecules (молекулы)

| id | name |
|----|------|
| Linalool | Linalool |
| Geraniol | Geraniol |
| Nerolidol | Nerolidol |
| Phenylacetaldehyde | Phenylacetaldehyde |
| Methyl jasmonate | Methyl jasmonate |
| Hotrienol | Hotrienol |
| 2-Phenylethanol | 2-Phenylethanol |
| Benzaldehyde | Benzaldehyde |
| 2-Methylpyrazine | 2-Methylpyrazine |
| 2,5-Dimethylpyrazine | 2,5-Dimethylpyrazine |
| 2-Methylbutanal | 2-Methylbutanal |
| 3-Methylbutanal | 3-Methylbutanal |
| Furfural | Furfural |
| 5-HMF | 5-HMF |
| Maltol | Maltol |
| Furan derivatives | Furan derivatives |
| Oxidized polyphenols | Oxidized polyphenols |
| Theasinensins | Theasinensins |
| Phenolic derivatives | Phenolic derivatives |
| Hexanal | Hexanal |
| cis-3-Hexenol | cis-3-Hexenol |
| Eugenol | Eugenol |
| Nonanal | Nonanal |
| Geosmin | Geosmin |
| 2-Methylisoborneol | 2-Methylisoborneol |
| Smoke phenols | Smoke phenols |
| Lipid oxidation aldehydes | Lipid oxidation aldehydes |
| Pyrazines | Pyrazines |
| Strecker aldehydes | Strecker aldehydes |
| Phenolic residues | Phenolic residues |

---

## Flavor domains (домены вкуса / секторы колеса)

| id | name | color | short | chemistry |
|----|------|-------|-------|-----------|
| floral-fruity | Цветочно-фруктовый | hsl(330 70% 72%) | Орхидея, жасмин, персик, абрикос | Высвобождение ароматических терпенов и жасмонатных производных. |
| honey-sweet | Медово-сладкий | hsl(40 88% 70%) | Мёд, нектар, сладкие цветы | Альдегиды и ароматические спирты, нектар и мёд. |
| roasted-nutty | Орехово-жареный | hsl(22 72% 62%) | Фундук, тост, печенье, семечки | Реакция Майяра, пирозины, альдегиды Стреккера. |
| caramel-baked | Карамельно-печёный | hsl(12 78% 60%) | Карамель, сухофрукты, печёное яблоко | Фураны, Maltol, 5-HMF. |
| woody-mineral | Древесно-минеральный | hsl(200 18% 58%) | Древесина, кора, сухой камень | Окисленные и полимеризованные полифенолы. |
| spicy-green | Пряно-зелёный | hsl(105 42% 58%) | Трава, лист, специи | LOX-путь, гексаналь, эвгенол. |
| defects | Дефекты и негативные ноты | hsl(0 55% 60%) | плесень, картон, пережог | Окисление липидов, микробная порча, пережог. |

---

## Descriptors (дескрипторы вкуса)

Each descriptor belongs to one flavor_domain and references molecule ids and reaction ids.

### floral-fruity
- орхидея — Высокий цветочный профиль с прозрачной сладостью — Linalool, Nerolidol, Methyl jasmonate — завяливание, частичное окисление
- жасмин — Теплый цветочный тон с жасмонатным акцентом — Methyl jasmonate, Linalool — встряхивание, частичное окисление
- белые цветы — Лёгкая парфюмерная верхушка — Linalool, Geraniol, Hotrienol — завяливание, гидролиз гликозидов
- персик — Мягкая сочная фруктовость — Phenylacetaldehyde, Linalool, Nerolidol — частичное окисление
- абрикос — Тёплый косточковый фрукт — Geraniol, Phenylacetaldehyde — частичное окисление, завяливание
- личи — Сладкая тропическая цветочность — Linalool, Hotrienol, Geraniol — гидролиз гликозидов, встряхивание

### honey-sweet
- мёд — Густая сладость без сахарной прямолинейности — Phenylacetaldehyde, 2-Phenylethanol — завяливание, частичное окисление
- цветочный нектар — Лёгкая сиропная сладость — Hotrienol, 2-Phenylethanol — завяливание
- акациевый мёд — Светлая тонкая сладость — Phenylacetaldehyde, Hotrienol — частичное окисление
- сладкие цветы — Мост между цветами и мёдом — Geraniol, 2-Phenylethanol — гидролиз гликозидов, лёгкий прогрев

### roasted-nutty
- фундук — Сухой ореховый профиль — 2,5-Dimethylpyrazine, 2-Methylpyrazine — реакция Майяра
- жареный орех — Более тёмная обжарка и глубина — 2-Methylpyrazine, 3-Methylbutanal — обжарка, Стреккер
- тост — Хлебная корочка и сухой жар — 2-Methylbutanal, 3-Methylbutanal, 2-Methylpyrazine — обжарка
- печенье — Мягкая сухая выпечка — Pyrazines, Strecker aldehydes — Майяр, Стреккер
- семечки — Жареная зерновая грань — Pyrazines — обжарка

### caramel-baked
- карамель — Тёплая сладость с жжёным краем — Maltol, 5-HMF — карамелизация, обжарка
- ириска — Плотная тягучая сладость — Maltol, Furfural — Майяр, обжарка
- печёное яблоко — Фрукт плюс тепло — Furfural, 5-HMF — термическая деградация сахаров
- сухофрукты — Концентрированная сладость и глубина — Furan derivatives, Benzaldehyde — обжарка, частичное окисление
- чернослив — Тёмный печёный фрукт — Furfural, Phenylacetaldehyde — обжарка, окисление

### woody-mineral
- сухая древесина — Сдержанный волокнистый тон — Phenolic derivatives, Oxidized polyphenols — окисление, длительный прогрев
- кора — Более тёмный фенольный профиль — Phenolic derivatives — обжарка, полимеризация
- смола — Тёплый древесный резонанс — Phenolic derivatives, Nerolidol — обжарка
- минеральность — Текстурный и ассоциативный эффект — Oxidized polyphenols — полимеризация полифенолов, частичное окисление
- сухой камень — Сухость, прохлада, фенольная структура — Oxidized polyphenols, Phenolic derivatives — окисление

### spicy-green
- свежая трава — Зелёный верхний тон — Hexanal, cis-3-Hexenol — LOX-путь
- зелёный лист — Свежий растительный характер — Hexanal — повреждение листа, завяливание
- корица — Тёплая сухая пряность — Eugenol — обжарка, термическая трансформация фенолов
- лёгкий перец — Сухой пряный акцент — Eugenol, Phenolic derivatives — обжарка

### defects
- травяная сырость — Лист не прошёл достаточное завяливание или окисление — Hexanal, cis-3-Hexenol — недостаточное завяливание, недоокисление
- пережжённый — Слишком высокая температура обжарки — Smoke phenols — пережог при обжарке
- картон — Окисление липидов при длительном контакте с воздухом — Hexanal, Nonanal — окислительная деградация, старение
- прогорклость — Разложение жиров и ароматических соединений — Lipid oxidation aldehydes — окисление липидов, неправильное хранение
- плесень — Рост грибов при высокой влажности — Geosmin, 2-Methylisoborneol — микробная порча, влажное хранение
- грязный лист — Низкое качество сырья — Phenolic residues — плохое сырьё
- дым — Неправильная обжарка на угле — Smoke phenols — обжарка, пережог при обжарке
- сырой подвал — Чай хранился во влажном помещении — Geosmin — высокая влажность, микробная порча
