/* AKTE 10 (« الأرض للطبيب ») — Histoire unique : Hausarzt & parcelle agricole de 2,3 ha (~250.000 €).
 * Termes allemands propres à l'épisode (s'ajoutent à serie/glossaire.js, qu'on ne modifie pas ici).
 * Clé = mot ou repère allemand tel qu'il apparaît dans beats.js ou à l'écran ; valeur = traduction darija/français simple.
 * Source : scenario.md v3 (10.12.2026) — uniquement BGH IV ZR 93/24 + OLG Hamm 10 U 14/24 + LG Bielefeld 19 O 124/22.
 *
 * Déjà dans serie/glossaire.js :
 *   Approbation (« رخصة الطب »), rechtskräftig (« حكم نهائي »).
 *
 * VIGILANCES serie/glossaire.js :
 *   - NE JAMAIS écrire « Pflegerin », « Pflegekraft » ou « Haushälterin » sur la défenderesse (BEK) :
 *     en tenue civile uniquement, décrite selon BGH Rn. 2 (« السيدة اللي كتهلا فيه فالدار »).
 *   - Toujours écrire « LG Bielefeld » (1re instance = المحكمة الابتدائية) ; JAMAIS « Landgericht » nu
 *     traduit en appel (surchargé ci-dessous par sécurité car serie/glossaire.js a « محكمة الاستئناف »).
 *   - Ne PAS traduire les mots français de la voix (j'aime, abonne, cabinet, faillite, créanciers,
 *     Seul le Parlement peut limiter la) ni les noms de villes isolés (Hamm).
 */
window.GLOSSARY = Object.assign(window.GLOSSARY || {}, {
  // ── mots allemands DITS dans beats.js (sous-titres karaoké)
  "Vermächtnis": "وصية بهاد الأرض، ماشي وارث",
  "BGH": "أعلى محكمة مدنية",
  "Heim": "دار العجزة",
  "Hausarzt": "طبيب عام / العائلة",
  "Erbvertrag": "عقد ميراث",
  "Vertrag": "عقد / وثيقة",
  "Patientenverfügung": "وصية طبية مكتوبة",
  "Alleinerbin": "الوارثة الوحيدة",
  "Insolvenzverwalter": "مكلف بالـfaillite",
  "LG Bielefeld": "المحكمة الابتدائية فـBielefeld",
  "OLG Hamm": "محكمة الاستئناف فـHamm",
  "BGH Karlsruhe": "أعلى محكمة مدنية فألمانيا",
  "Testierfreiheit": "حرية المريض يوصي بمالو",
  "Revision": "الطعن الأعلى",
  "NRW": "ولاية NRW",
  "Approbation": "رخصة الطب",

  // ── surcharge locale de sécurité (serie/glossaire.js a « Landgericht » → « محكمة الاستئناف », faux pour Bielefeld 1re inst.)
  "LG": "المحكمة الابتدائية",
  "OLG": "محكمة الاستئناف",
  "Landgericht": "المحكمة الابتدائية",
  "Landgericht Bielefeld": "المحكمة الابتدائية فـBielefeld",

  // ── repères courts et termes clés de l'épisode (écrits à l'écran ou utiles après enregistrement voix)
  "Pflegeheim": "دار العجزة",
  "Insolvenz": "faillite / إفلاس",
  "Insolvenzverfahren": "مسطرة الـfaillite",
  "Insolvenzmasse": "أموال ديون الطبيب",
  "Grundstück": "أرض",
  "Bauerwartungsland": "أرض فلاحية بلا مخطط بناء",
  "Notar": "النوطير",
  "Hausbesuche": "زيارات فالدار",
  "Gegenleistung": "المقابل",
  "Missverhältnis": "فرق كبير",
  "BO-Ä": "قانون هيئة الأطباء",
  "§ 32 BO-Ä": "منع الكادوات على الطبيب",
  "Ärztekammer": "هيئة الأطباء",
  "Geldbuße": "غرامة تأديبية",
  "Widerruf": "سحب الرخصة",
  "Unwürdigkeit": "عدم الأهلية للمهنة",
  "Klage abgewiesen": "الدعوى ترفضات",
  "Westfalen-Lippe": "جهة Westfalen-Lippe",
  "Nordrhein-Westfalen": "ولاية NRW",
});
