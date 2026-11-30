import { MAOZ_TZUR, NUSACH_CONFIGS, NusachId, PSALM_30 } from '../data/chanukahData';
import { SiteLangId } from './translations';

type NonEnglishTranslitLang = 'fr' | 'es' | 'ru';

interface BlessingTranslitSet {
  lehadlikNer: string;
  lehadlikNerShel: string;
  sheasahBizman: string;
  sheasahBazman: string;
  shehecheyanuLizman: string;
  shehecheyanuLazman: string;
}

const BLESSING_TRANSLITERATIONS: Record<NonEnglishTranslitLang, BlessingTranslitSet> = {
  fr: {
    lehadlikNer:
      'Ba-roukh a-ta Ado-naï Élo-hé-nou mé-lekh ha-o-lam, a-cher ki-dé-cha-nou bé-mits-vo-tav vé-tsi-va-nou lé-had-lik ner Ha-nou-ka.',
    lehadlikNerShel:
      'Ba-roukh a-ta Ado-naï Élo-hé-nou mé-lekh ha-o-lam, a-cher ki-dé-cha-nou bé-mits-vo-tav vé-tsi-va-nou lé-had-lik ner chel Ha-nou-ka.',
    sheasahBizman:
      'Ba-roukh a-ta Ado-naï Élo-hé-nou mé-lekh ha-o-lam, ché-a-sa ni-sim la-a-vo-té-nou ba-ya-mim ha-hem bi-zé-man ha-zé.',
    sheasahBazman:
      'Ba-roukh a-ta Ado-naï Élo-hé-nou mé-lekh ha-o-lam, ché-a-sa ni-sim la-a-vo-té-nou ba-ya-mim ha-hem ba-zé-man ha-zé.',
    shehecheyanuLizman:
      'Ba-roukh a-ta Ado-naï Élo-hé-nou mé-lekh ha-o-lam, ché-hé-’hé-ya-nou vé-ki-yé-ma-nou vé-hi-gui-a-nou li-zé-man ha-zé.',
    shehecheyanuLazman:
      'Ba-roukh a-ta Ado-naï Élo-hé-nou mé-lekh ha-o-lam, ché-hé-’hé-ya-nou vé-ki-yé-ma-nou vé-hi-gui-a-nou la-zé-man ha-zé.',
  },
  es: {
    lehadlikNer:
      'Ba-ruj a-tá Ado-nai Elo-hei-nu mé-lej ha-o-lam, a-sher ki-de-sha-nu be-mitz-vo-tav ve-tzi-va-nu le-had-lik ner Ja-nu-ká.',
    lehadlikNerShel:
      'Ba-ruj a-tá Ado-nai Elo-hei-nu mé-lej ha-o-lam, a-sher ki-de-sha-nu be-mitz-vo-tav ve-tzi-va-nu le-had-lik ner shel Ja-nu-ká.',
    sheasahBizman:
      'Ba-ruj a-tá Ado-nai Elo-hei-nu mé-lej ha-o-lam, she-a-sá ni-sim la-a-vo-tei-nu ba-ya-mim ha-hem bi-ze-mán ha-zé.',
    sheasahBazman:
      'Ba-ruj a-tá Ado-nai Elo-hei-nu mé-lej ha-o-lam, she-a-sá ni-sim la-a-vo-tei-nu ba-ya-mim ha-hem ba-ze-mán ha-zé.',
    shehecheyanuLizman:
      'Ba-ruj a-tá Ado-nai Elo-hei-nu mé-lej ha-o-lam, she-he-je-ya-nu ve-ki-ye-ma-nu ve-hi-gui-a-nu li-ze-mán ha-zé.',
    shehecheyanuLazman:
      'Ba-ruj a-tá Ado-nai Elo-hei-nu mé-lej ha-o-lam, she-he-je-ya-nu ve-ki-ye-ma-nu ve-hi-gui-a-nu la-ze-mán ha-zé.',
  },
  ru: {
    lehadlikNer:
      'Ба-ру́х а-та́ Адо-на́й Эло-э́й-ну ме́-лех а-о-ла́м, а-ше́р кид-ша́-ну бе-миц-во-та́в ве-ци-ва́-ну ле-ад-ли́к нер Ха-ну-ка́.',
    lehadlikNerShel:
      'Ба-ру́х а-та́ Адо-на́й Эло-э́й-ну ме́-лех а-о-ла́м, а-ше́р кид-ша́-ну бе-миц-во-та́в ве-ци-ва́-ну ле-ад-ли́к нер шель Ха-ну-ка́.',
    sheasahBizman:
      'Ба-ру́х а-та́ Адо-на́й Эло-э́й-ну ме́-лех а-о-ла́м, ше-а-са́ ни-си́м ла-а-во-те́й-ну ба-я-ми́м а-э́м би-зма́н а-зе́.',
    sheasahBazman:
      'Ба-ру́х а-та́ Адо-на́й Эло-э́й-ну ме́-лех а-о-ла́м, ше-а-са́ ни-си́м ла-а-во-те́й-ну ба-я-ми́м а-э́м ба-зма́н а-зе́.',
    shehecheyanuLizman:
      'Ба-ру́х а-та́ Адо-на́й Эло-э́й-ну ме́-лех а-о-ла́м, ше-э-хе-я́-ну ве-ки-е-ма́-ну ве-и-ги-а́-ну ли-зма́н а-зе́.',
    shehecheyanuLazman:
      'Ба-ру́х а-та́ Адо-на́й Эло-э́й-ну ме́-лех а-о-ла́м, ше-э-хе-я́-ну ве-ки-е-ма́-ну ве-и-ги-а́-ну ла-зма́н а-зе́.',
  },
};

export function getLocalizedBlessingTransliteration(
  nusachId: NusachId,
  blessingId: string,
  lang: SiteLangId,
  fallbackEnglish: string
): string {
  if (lang === 'en' || lang === 'he') return fallbackEnglish;
  const set = BLESSING_TRANSLITERATIONS[lang];
  if (!set) return fallbackEnglish;

  const usesShel = nusachId === 'ashkenaz' || nusachId === 'yemenite';
  const usesChabadVocalization = nusachId === 'chabad';

  if (blessingId === 'lehadlik') {
    return usesShel ? set.lehadlikNerShel : set.lehadlikNer;
  }
  if (blessingId === 'sheasah') {
    return usesChabadVocalization ? set.sheasahBizman : set.sheasahBazman;
  }
  return usesChabadVocalization ? set.shehecheyanuLizman : set.shehecheyanuLazman;
}

const HANEIROT_TRANSLITERATIONS: Record<NonEnglishTranslitLang, Record<NusachId, string>> = {
  fr: {
    chabad:
      'Ha-né-rot ha-la-lou a-nou mad-li-kin al ha-ni-sim vé-al ha-pour-kan vé-al ha-gué-vou-rot vé-al ha-té-chou-ot vé-al ha-nif-la-ot vé-al ha-né-’ha-mot, ché-a-si-ta la-a-vo-té-nou ba-ya-mim ha-hem bi-zé-man ha-zé, al yé-dé ko-ha-né-kha ha-ké-do-chim. Vé-khol ché-mo-nat yé-mé Ha-nou-ka ha-né-rot ha-la-lou ko-dech hem, vé-én la-nou ré-chout lé-hich-ta-mech ba-hem é-la li-ré-o-tam bil-vad, ké-dé lé-ho-dot li-ché-mé-kha al ni-sé-kha vé-al nif-lé-o-té-kha vé-al yé-chou-a-té-kha.',
    ashkenaz:
      'Ha-né-rot ha-la-lou a-nakh-nou mad-li-kin al ha-ni-sim vé-al ha-nif-la-ot vé-al ha-té-chou-ot vé-al ha-mil-’ha-mot ché-a-si-ta la-a-vo-té-nou ba-ya-mim ha-hem ba-zé-man ha-zé, al yé-dé ko-ha-né-kha ha-ké-do-chim. Vé-khol ché-mo-nat yé-mé Ha-nou-ka ha-né-rot ha-la-lou ko-dech hem, vé-én la-nou ré-chout lé-hich-ta-mech ba-hem é-la li-ré-o-tam bil-vad, ké-dé lé-ho-dot ou-lé-ha-lel lé-chim-kha ha-ga-dol al ni-sé-kha vé-al nif-lé-o-té-kha vé-al yé-chou-a-té-kha.',
    sephardi:
      'Ha-né-rot ha-la-lou a-nou mad-li-kin al ha-ni-sim vé-al ha-pour-kan vé-al ha-gué-vou-rot vé-al ha-té-chou-ot vé-al ha-nif-la-ot vé-al ha-né-’ha-mot, ché-a-si-ta la-a-vo-té-nou ba-ya-mim ha-hem ba-zé-man ha-zé, al yé-dé ko-ha-né-kha ha-ké-do-chim. Vé-khol ché-mo-nat yé-mé Ha-nou-ka ha-né-rot ha-la-lou ko-dech hen, vé-én la-nou ré-chout lé-hich-ta-mech ba-hen é-la li-ré-o-tan bil-vad, ké-dé lé-ho-dot li-ché-mé-kha al ni-sé-kha vé-al yé-chou-a-té-kha vé-al nif-lé-o-té-kha.',
    yemenite:
      'Ha-né-rot ha-la-lou a-nou mad-li-kin al ha-té-chou-ot vé-al ha-ni-sim vé-al ha-nif-la-ot vé-al ha-mil-’ha-mot, ché-a-si-ta la-a-vo-té-nou ba-ya-mim ha-hem ba-zé-man ha-zé, al yé-dé ko-ha-né-kha ha-ké-do-chim. Vé-khol ché-mo-nat yé-mé ha-Ha-nou-ka ha-né-rot ha-la-lou ko-dech hem, vé-én la-nou ré-chout lé-hich-ta-mech ba-hem é-la li-ré-o-tan bil-vad, ké-dé lé-ho-dot ou-lé-ha-lel lé-chim-kha ha-ga-dol al ni-sé-kha vé-al nif-lé-o-té-kha vé-al yé-chou-o-té-kha.',
  },
  es: {
    chabad:
      'Ha-ne-rot ha-la-lu a-nu mad-li-kin al ha-ni-sim ve-al ha-pur-kán ve-al ha-gue-vu-rot ve-al ha-te-shu-ot ve-al ha-nif-la-ot ve-al ha-ne-ja-mot, she-a-si-ta la-a-vo-tei-nu ba-ya-mim ha-hem bi-ze-mán ha-zé, al ye-dei ko-ha-nei-ja ha-ke-do-shim. Ve-jol she-mo-nat ye-mei Ja-nu-ká ha-ne-rot ha-la-lu kó-desh hem, ve-ein la-nu re-shut le-hish-ta-mesh ba-hem e-la li-re-o-tam bil-vad, ke-dei le-ho-dot li-she-me-ja al ni-sei-ja ve-al nif-le-o-tei-ja ve-al ye-shu-a-te-ja.',
    ashkenaz:
      'Ha-ne-rot ha-la-lu a-naj-nu mad-li-kin al ha-ni-sim ve-al ha-nif-la-ot ve-al ha-te-shu-ot ve-al ha-mil-ja-mot she-a-si-ta la-a-vo-tei-nu ba-ya-mim ha-hem ba-ze-mán ha-zé, al ye-dei ko-ha-nei-ja ha-ke-do-shim. Ve-jol she-mo-nat ye-mei Ja-nu-ká ha-ne-rot ha-la-lu kó-desh hem, ve-ein la-nu re-shut le-hish-ta-mesh ba-hem e-la li-re-o-tam bil-vad, ke-dei le-ho-dot u-le-ha-lel le-shim-ja ha-ga-dol al ni-sei-ja ve-al nif-le-o-tei-ja ve-al ye-shu-a-te-ja.',
    sephardi:
      'Ha-ne-rot ha-la-lu a-nu mad-li-kin al ha-ni-sim ve-al ha-pur-kán ve-al ha-gue-vu-rot ve-al ha-te-shu-ot ve-al ha-nif-la-ot ve-al ha-ne-ja-mot, she-a-si-ta la-a-vo-tei-nu ba-ya-mim ha-hem ba-ze-mán ha-zé, al ye-dei ko-ha-nei-ja ha-ke-do-shim. Ve-jol she-mo-nat ye-mei Ja-nu-ká ha-ne-rot ha-la-lu kó-desh hen, ve-ein la-nu re-shut le-hish-ta-mesh ba-hen e-la li-re-o-tan bil-vad, ke-dei le-ho-dot li-she-me-ja al ni-sei-ja ve-al ye-shu-a-te-ja ve-al nif-le-o-tei-ja.',
    yemenite:
      'Ha-ne-rot ha-la-lu a-nu mad-li-kin al ha-te-shu-ot ve-al ha-ni-sim ve-al ha-nif-la-ot ve-al ha-mil-ja-mot, she-a-si-ta la-a-vo-tei-nu ba-ya-mim ha-hem ba-ze-mán ha-zé, al ye-dei ko-ha-nei-ja ha-ke-do-shim. Ve-jol she-mo-nat ye-mei ha-Ja-nu-ká ha-ne-rot ha-la-lu kó-desh hem, ve-ein la-nu re-shut le-hish-ta-mesh ba-hem e-la li-re-o-tan bil-vad, ke-dei le-ho-dot u-le-ha-lel le-shim-ja ha-ga-dol al ni-sei-ja ve-al nif-le-o-tei-ja ve-al ye-shu-o-tei-ja.',
  },
  ru: {
    chabad:
      'А-не-ро́т а-ла́-лу а́-ну мад-ли-ки́н аль а-ни-си́м ве-а́ль а-пур-ка́н ве-а́ль а-гву-ро́т ве-а́ль а-тшу-о́т ве-а́ль а-ниф-ла-о́т ве-а́ль а-не-ха-мо́т, ше-а-си́-та ла-а-во-те́й-ну ба-я-ми́м а-э́м би-зма́н а-зе́, аль е-де́й ко-а-не́й-ха а-кдо-ши́м. Ве-хо́ль шмо-на́т е-ме́й Ха-ну-ка́ а-не-ро́т а-ла́-лу ко́-деш эм, ве-э́йн ла́-ну ре-шу́т ле-иш-та-ме́ш ба-э́м э́-ла лир-о-та́м биль-ва́д, ке-де́й ле-о-до́т ли-шме́-ха аль ни-се́й-ха ве-а́ль ниф-ле-о-те́й-ха ве-а́ль е-шу-а-те́-ха.',
    ashkenaz:
      'А-не-ро́т а-ла́-лу а-на́х-ну мад-ли-ки́н аль а-ни-си́м ве-а́ль а-ниф-ла-о́т ве-а́ль а-тшу-о́т ве-а́ль а-миль-ха-мо́т ше-а-си́-та ла-а-во-те́й-ну ба-я-ми́м а-э́м ба-зма́н а-зе́, аль е-де́й ко-а-не́й-ха а-кдо-ши́м. Ве-хо́ль шмо-на́т е-ме́й Ха-ну-ка́ а-не-ро́т а-ла́-лу ко́-деш эм, ве-э́йн ла́-ну ре-шу́т ле-иш-та-ме́ш ба-э́м э́-ла лир-о-та́м биль-ва́д, ке-де́й ле-о-до́т у-ле-а-ле́ль ле-шим-ха́ а-га-до́ль аль ни-се́й-ха ве-а́ль ниф-ле-о-те́й-ха ве-а́ль е-шу-а-те́-ха.',
    sephardi:
      'А-не-ро́т а-ла́-лу а́-ну мад-ли-ки́н аль а-ни-си́м ве-а́ль а-пур-ка́н ве-а́ль а-гву-ро́т ве-а́ль а-тшу-о́т ве-а́ль а-ниф-ла-о́т ве-а́ль а-не-ха-мо́т, ше-а-си́-та ла-а-во-те́й-ну ба-я-ми́м а-э́м ба-зма́н а-зе́, аль е-де́й ко-а-не́й-ха а-кдо-ши́м. Ве-хо́ль шмо-на́т е-ме́й Ха-ну-ка́ а-не-ро́т а-ла́-лу ко́-деш эн, ве-э́йн ла́-ну ре-шу́т ле-иш-та-ме́ш ба-э́н э́-ла лир-о-та́н биль-ва́д, ке-де́й ле-о-до́т ли-шме́-ха аль ни-се́й-ха ве-а́ль е-шу-а-те́-ха ве-а́ль ниф-ле-о-те́й-ха.',
    yemenite:
      'А-не-ро́т а-ла́-лу а́-ну мад-ли-ки́н аль а-тшу-о́т ве-а́ль а-ни-си́м ве-а́ль а-ниф-ла-о́т ве-а́ль а-миль-ха-мо́т, ше-а-си́-та ла-а-во-те́й-ну ба-я-ми́м а-э́м ба-зма́н а-зе́, аль е-де́й ко-а-не́й-ха а-кдо-ши́м. Ве-хо́ль шмо-на́т е-ме́й а-Ха-ну-ка́ а-не-ро́т а-ла́-лу ко́-деш эм, ве-э́йн ла́-ну ре-шу́т ле-иш-та-ме́ш ба-э́м э́-ла лир-о-та́н биль-ва́д, ке-де́й ле-о-до́т у-ле-а-ле́ль ле-шим-ха́ а-га-до́ль аль ни-се́й-ха ве-а́ль ниф-ле-о-те́й-ха ве-а́ль е-шу-о-те́й-ха.',
  },
};

export function getLocalizedHaneirotTransliteration(
  nusachId: NusachId,
  lang: SiteLangId
): string {
  const fallback = NUSACH_CONFIGS[nusachId].haneirotHalalu.transliteration;
  if (lang === 'en' || lang === 'he') return fallback;
  return HANEIROT_TRANSLITERATIONS[lang]?.[nusachId] ?? fallback;
}

const PSALM_30_TRANSLITERATIONS: Record<NonEnglishTranslitLang, string> = {
  fr: 'Miz-mor chir ha-nou-kat ha-ba-yit lé-Da-vid. A-ro-mim-kha Ado-naï ki di-li-ta-ni vé-lo si-makh-ta o-yé-vaï li. Ado-naï Élo-haï chi-va-ti é-lé-kha va-tir-pa-é-ni... Ha-fakh-ta mis-pé-di lé-ma-’hol li, pi-takh-ta sa-ki va-té-a-zé-ré-ni sim-’ha. Lé-ma-an yé-za-mer-kha kha-vod vé-lo yi-dom, Ado-naï Élo-haï lé-o-lam o-dé-ka.',
  es: 'Miz-mor shir ja-nu-kat ha-ba-yit le-Da-vid. A-ro-mim-ja Ado-nai ki di-li-ta-ni ve-lo si-maj-ta o-ye-vai li. Ado-nai Elo-hai shi-va-ti ei-le-ja va-tir-pa-ei-ni... Ha-faj-ta mis-pe-di le-ma-jol li, pi-taj-ta sa-ki va-te-a-ze-rei-ni sim-já. Le-ma-an ye-za-mer-ja ja-vod ve-lo yi-dom, Ado-nai Elo-hai le-o-lam o-de-ka.',
  ru: 'Миз-мо́р шир ха-ну-ка́т а-ба́-ит ле-Да-ви́д. А-ро-мим-ха́ Адо-на́й ки ди-ли-та́-ни ве-ло́ си-ма́х-та о-е-ва́й ли. Адо-на́й Эло-а́й ши-ва́-ти э-ле́й-ха ва-тир-па-э́-ни... А-фа́х-та мис-пе-ди́ ле-ма-хо́ль ли, пи-та́х-та са-ки́ ва-те-аз-ре́-ни сим-ха́. Ле-ма́-ан е-за-мер-ха́ ха-во́д ве-ло́ и-до́м, Адо-на́й Эло-а́й ле-о-ла́м о-де́-ка.',
};

export function getLocalizedPsalm30Transliteration(lang: SiteLangId): string {
  if (lang === 'en' || lang === 'he') return PSALM_30.transliteration;
  return PSALM_30_TRANSLITERATIONS[lang] ?? PSALM_30.transliteration;
}

const MAOZ_TRANSLITERATIONS: Record<NonEnglishTranslitLang, string[]> = {
  fr: [
    'Ma-oz tsour yé-chou-a-ti lé-kha na-é lé-cha-bé-akh, ti-kon bét té-fi-la-ti vé-cham to-da né-za-bé-akh. Lé-ét ta-khin mat-bé-akh mi-tsar ha-mé-na-bé-akh, az eg-mor bé-chir miz-mor ha-nou-kat ha-miz-bé-akh.',
    'Ra-ot sav-a naf-chi bé-ya-gon ko-’hi ka-la, ’ha-yaï mé-ré-rou vé-ko-chi bé-chi-boud mal-khout eg-la. Ou-vé-ya-do ha-gué-do-la ho-tsi et ha-sé-gou-la, ’hél Par-o vé-khol zar-o ya-ré-dou ké-é-ven bi-mé-tsou-la.',
    'Dé-vir kod-cho hé-vi-a-ni vé-gam cham lo cha-kat-ti, ou-va no-guéss vé-hig-la-ni ki za-rim a-vad-ti. Vé-yén ra-al ma-sakh-ti ki-mé-at ché-a-var-ti, kéts Ba-vel Zé-rou-ba-vel lé-kéts chiv-im no-cha-ti.',
    'Ké-rot ko-mat bé-roch bi-kéch A-ga-gui ben Ha-mé-da-ta, vé-nih-ya-ta lo lé-fakh ou-lé-mo-kéch vé-ga-a-va-to nich-ba-ta. Roch yé-mi-ni ni-sé-ta vé-o-yév ché-mo ma-’hi-ta, rov ba-nav vé-kin-ya-nav al ha-éts ta-li-ta.',
    'Yé-va-nim nik-bé-tsou a-laï a-zaï bi-mé ’Hach-ma-nim, ou-far-tsou ’ho-mot mig-da-laï vé-tim-ou kol ha-ché-ma-nim. Ou-mi-no-tar kan-ka-nim na-a-sa nes la-cho-cha-nim, bé-né vi-na yé-mé ché-mo-na kav-ou chir ou-ré-na-nim.',
    '’Ha-sof zé-ro-a kod-ché-kha vé-ka-rév kéts ha-yé-chou-a, né-kom nik-mat dam a-va-dé-kha mé-ou-ma ha-ré-cha-a. Ki a-ré-kha la-nou ha-yé-chou-a vé-én kéts li-mé ha-ra-a, dé-’hé ad-mon bé-tsél tsal-mon ha-kém la-nou ro-im chiv-a.',
  ],
  es: [
    'Ma-oz tzur ye-shu-a-ti le-ja na-é le-sha-bei-aj, ti-kon beit te-fi-la-ti ve-sham to-dá ne-za-bei-aj. Le-eit ta-jín mat-bei-aj mi-tzar ha-me-na-bei-aj, az eg-mor be-shir miz-mor ja-nu-kat ha-miz-bei-aj.',
    'Ra-ot sav-á naf-shi be-ya-gón ko-jí ka-lá, ja-yai me-re-ru ve-ko-shi be-shi-bud mal-jut eg-lá. U-ve-ya-dó ha-gue-do-lá ho-tzí et ha-se-gu-lá, jeil Par-ó ve-jol zar-ó ya-re-du ke-e-ven bi-me-tzu-lá.',
    'De-vir kod-shó he-vi-a-ni ve-gam sham lo sha-kat-ti, u-va no-gueis ve-hig-la-ni ki za-rim a-vad-ti. Ve-yein ra-al ma-saj-ti ki-me-at she-a-var-ti, keitz Ba-vel Ze-ru-ba-vel le-keitz shiv-im no-sha-ti.',
    'Ke-rot ko-mat be-rosh bi-keish A-ga-guí ben Ha-me-da-ta, ve-nih-ya-tá lo le-faj u-le-mo-keish ve-ga-a-va-tó nish-ba-tá. Rosh ye-mi-ní ni-sei-ta ve-o-yeiv she-mó ma-ji-ta, rov ba-nav ve-kin-ya-nav al ha-eitz ta-li-ta.',
    'Ye-va-nim nik-be-tzu a-lai a-zai bi-mei Jash-ma-nim, u-far-tzu jo-mot mig-da-lai ve-tim-ú kol ha-she-ma-nim. U-mi-no-tar kan-ka-nim na-a-sá nes la-sho-sha-nim, be-nei vi-ná ye-mei she-mo-ná kav-ú shir u-re-na-nim.',
    'Ja-sof ze-ro-a kod-she-ja ve-ka-reiv keitz ha-ye-shu-á, ne-kom nik-mat dam a-va-de-ja mei-u-má ha-re-sha-á. Ki a-re-já la-nu ha-ye-shu-á ve-ein keitz li-mei ha-ra-á, de-jei ad-món be-tzeil tzal-món ha-keim la-nu ro-im shiv-á.',
  ],
  ru: [
    'Ма-о́з цур е-шу-а-ти́ ле-ха́ на-э́ ле-ша-бе́-ах, ти-ко́н бейт тфи-ла-ти́ ве-ша́м то-да́ не-за-бе́-ах. Ле-э́т та-хи́н мат-бе́-ах ми-ца́р а-ме-на-бе́-ах, аз эг-мо́р бе-ши́р миз-мо́р ха-ну-ка́т а-миз-бе́-ах.',
    'Ра-о́т сав-а́ наф-ши́ бе-я-го́н ко-хи́ ка-ла́, ха-я́й ме-ре-ру́ ве-ко́-ши бе-ши-бу́д маль-ху́т эг-ла́. У-ве-я-до́ а-гдо-ла́ о-ци́ эт а-сгу-ла́, хейль Пар-о́ ве-хо́ль зар-о́ яр-ду́ ке-э́-вен бим-цу-ла́.',
    'Двир код-шо́ э-ви-а́-ни ве-га́м шам ло ша-ка́т-ти, у-ва́ но-ге́с ве-иг-ла́-ни ки за-ри́м а-ва́д-ти. Ве-е́йн ра́-аль ма-са́х-ти ким-а́т ше-а-ва́р-ти, кейц Ба-ве́ль Зру-ба-ве́ль ле-ке́йц шив-и́м но-ша́-ти.',
    'Крот ко-ма́т брош би-ке́ш А-га-ги́ бен А-ме-да́-та, ве-ни-я-та́ ло ле-фа́х у-ле-мо-ке́ш ве-га-а-ва-то́ ниш-ба́-та. Рош е-ми-ни́ ни-се́-та ве-о-е́в шмо ма-хи́-та, ров ба-на́в ве-кин-я-на́в аль а-э́ц та-ли́-та.',
    'Е-ва-ни́м ник-бе-цу́ а-ла́й а-за́й би-ме́й Хаш-ма-ни́м, у-фар-цу́ хо-мо́т миг-да-ла́й ве-тим-у́ коль а-шма-ни́м. У-ми-но-та́р кан-ка-ни́м на-а-са́ нес ла-шо-ша-ни́м, бней ви-на́ е-ме́й шмо-на́ кав-у́ шир у-рна-ни́м.',
    'Ха-со́ф зро́-а код-ше́-ха ве-ка-ре́в кейц а-е-шу-а́, не-ко́м ник-ма́т дам а-ва-де́й-ха ме-у-ма́ а-ре-ша-а́. Ки ар-ха́ ла́-ну а-е-шу-а́ ве-э́йн кейц ли-ме́й а-ра-а́, де-хе́ ад-мо́н бе-це́ль цаль-мо́н а-ке́м ла́-ну ро-и́м шив-а́.',
  ],
};

export function getLocalizedMaozStanzaTransliteration(
  stanzaIndex: number,
  lang: SiteLangId
): string {
  const fallback = MAOZ_TZUR.stanzas[stanzaIndex]?.transliteration ?? '';
  if (lang === 'en' || lang === 'he') return fallback;
  return MAOZ_TRANSLITERATIONS[lang]?.[stanzaIndex] ?? fallback;
}
