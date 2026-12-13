# Frontier Treks 简体中文（`zh` / `zh-Hans`）本地化风格指南

## 1. 语言变体与声音基调

- **书面语标准**：采用中国大陆及国际华语户外圈通用的规范简体中文（`zh-Hans`），契合专业高山向导、徒步与登山领域习惯用法。
- **品牌语气**：温暖、平实、坦诚、专业，忠实传递加德满都博达哈（Boudha-6）在地向导团队不夸大、不推销、实事求是的沟通风格。
- **人称规范**：面向客人的说明、邀请与政策条款统一使用礼貌尊称“您”；按钮、筛选标签和导航文案力求干练直白（如“规划行程”“全部行程”“清除筛选”）。

## 2. 核心术语表

| 英文原文 | 简体中文规范译法 | 备注 |
| --- | --- | --- |
| Trekking | 徒步 | 茶屋徒步：`teahouse trek` |
| Peak climbing | 雪山攀登 | NMA 徒步雪山：`NMA 徒步雪山` |
| Expedition | 高海拔探险 | 6,800–8,849 米级登山目标 |
| Helicopter tour | 直升机观光 | 区分“拼座”与“包机” |
| Base Camp | 大本营 | 珠峰大本营（EBC）、安纳普尔纳大本营（ABC） |
| Acclimatisation | 海拔适应 | 避免生硬直译为“适应气候” |
| Weather buffer days | 天气机动日 / 天气缓冲日 | 尤其针对卢克拉、乔姆索姆、朱法尔、斯卡杜航班 |
| Itemised written quote | 逐项列明的书面报价 | 强调透明列明包含项与自理项 |
| Restricted Area Permit (RAP) | 限制区许可证（RAP） | 首次出现保留缩写 `RAP` |
| Guarantee of Payment (GoP) | 付款担保函（GoP） | 医疗救援保险术语 |
| Visual flight rules (VFR) | 目视飞行规则（VFR） | 航空与直升机条款 |
| Sustainable Development Fee (SDF) | 可持续发展费（SDF） | 不丹强制费用 |
| Pending Kathmandu record | 待加德满都办公室补充记录 | 严禁译为“已通过”“审核中已生效”或暗示核验完成 |
| Boudha-6, Kathmandu | 加德满都博达哈（Boudha-6） | 正式注册及地址语境保留 `Boudha-6` |

## 3. 原文保留项与受保护事实

- **原样保留名称**：`Frontier Treks`、`Frontier Treks & Expedition Pvt. Ltd.`、`Phurpu AB`、`Jenjen Lama`、`Dawa Phinjo Bhote`、`Reaching Himalayas Center (RHC)`、`rhcnepal.org`、`frontiertreks4@gmail.com`、`+977 9851245346`。
- **理念措辞**：首次提及保留英文 `"Business As Mission"` 并附中文释义“商业即使命”，始终同时写明“无论背景与信仰如何均欢迎同行，无任何宗教期待”。
- **受保护缩写**：凡英文源文出现的 `OCR`、`IRD`、`PAN`、`VAT`、`NRB`、`DoT`、`NTB`、`TIMS`、`TAAN`、`NMA`、`KEEP`、`HRA`、`NNMGA`、`IFMGA`、`UIAGM`、`NATHM`、`CTMA`、`XMA`、`DTS`、`SDF`、`RAP`、`VFR`、`GoP`、`SWIFT`、`NPT`、`USD`、`NPR`、`RHC`、`PDF` 等缩写，在中文译文中均须原样保留（通常采用“中文全称（缩写）”格式）。
- **事实零编造红线**：
  - 严禁出现任何未经核实的承诺或比例（如“30% 收入捐赠”“100% 安全”“保证登顶”）。
  - 所有数字（海拔、天数、美元价格、百分比、年份如 `1989`、`2018`、地理坐标等）均须与英文源文 100% 一致。
  - 凡英文标注约数海拔（`about` / `~`），中文须保留“约”。
  - 须明确加德满都办公室使用英语回复邮件，切勿暗示提供 11 种语言的办公室或向导服务。

## 4. 数字、标点、排版与技术规范

- **数字与币种**：一律使用半角阿拉伯数字（`0–9`）与千位逗号（如 `6,000 米`、`USD 100,000`），避免把美元大额改写为“10 万美元”以确保自动校验与国际读图一致。
- **中文标点**：正文统一使用规范简体中文全角标点（`，。、：“”（）——`）；数字与英文缩写前后保留恰当空格以提升中英混排可读性。
- **CLDR 复数与 ICU 占位符**：`zh` 仅需 `other` 分类，例如 `"{count, plural, other {# 天}}"`、`"{count, plural, other {# 条行程}}"`；所有 `{placeholder}` 变量名及 `<em>`、`<strong>` 富文本标签必须与 `en.json` 完全一致。
- **404 标题**：`NotFound.title` 固定为 `"页面未找到"`。
- **搜索别名与一页 PDF**：`search.json` 同时覆盖中文高频搜词（如 `珠峰大本营`、`安纳普尔纳`、`马纳斯鲁`、`木斯塘`、`朗塘`、`梅拉峰`、`岛峰`、`博达哈`、`行程报价`、`高山向导`、`资质牌照`、`不丹`、`西藏`）及核心英文缩写（`EBC`、`ABC`）；`collateral.json` 中的 `planningBrief` 保持简练易扫读，确保单页 A4 排版紧凑不溢出。
