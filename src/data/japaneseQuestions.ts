export interface Question {
  id: number;
  questionJp: string;
  questionRomaji: string;
  questionVi: string;
  answerJp: string;
  answerRomaji: string;
  answerVi: string;
}

export interface QuestionGroup {
  id: string;
  title: string;
  titleJp: string;
  description: string;
  form: string;
  questions: Question[];
}

export interface Lesson {
  id: string;
  title: string;
  titleJp: string;
  groups: QuestionGroup[];
}

import { lesson5Groups } from "./lesson5Questions";
import { lesson6Groups } from "./lesson6Questions";
import { lesson7Groups } from "./lesson7Questions";

const lesson4Groups: QuestionGroup[] = [
  {
    id: "distance-time",
    title: "Khoảng cách & Thời gian",
    titleJp: "きょり・じかん",
    description: "Hỏi về khoảng cách, thời gian di chuyển và phương tiện",
    form: "～から～まで（～で）どのくらいですか",
    questions: [
      { id: 1, questionJp: "うちから　えきまで　どのくらいですか。", questionRomaji: "Uchi kara eki made dono kurai desu ka?", questionVi: "Từ nhà đến nhà ga mất bao lâu?", answerJp: "うちから　えきまで　１５ふんくらいです。", answerRomaji: "Uchi kara eki made jugofun kurai desu.", answerVi: "Từ nhà đến nhà ga mất khoảng 15 phút." },
      { id: 2, questionJp: "とうきょうから　はこねまで　どのくらいですか。", questionRomaji: "Tokyo kara Hakone made dono kurai desu ka?", questionVi: "Từ Tokyo đến Hakone mất bao lâu?", answerJp: "とうきょうから　はこねまで　１じかんはんくらいです。", answerRomaji: "Tokyo kara Hakone made ichijikan han kurai desu.", answerVi: "Từ Tokyo đến Hakone mất khoảng 1 tiếng rưỡi." },
      { id: 3, questionJp: "おおさかから　きょうとまで　でんしゃで　どのくらいですか。", questionRomaji: "Osaka kara Kyoto made densha de dono kurai desu ka?", questionVi: "Từ Osaka đến Kyoto bằng tàu điện mất bao lâu?", answerJp: "おおさかから　きょうとまで　でんしゃで　３０ぷんくらいです。", answerRomaji: "Osaka kara Kyoto made densha de sanjuppun kurai desu.", answerVi: "Từ Osaka đến Kyoto bằng tàu điện mất khoảng 30 phút." },
      { id: 4, questionJp: "うちから　がっこうまで　あるいて　どのくらいですか?", questionRomaji: "Uchi kara gakkou made aruite dono kurai desu ka?", questionVi: "Từ nhà đến trường đi bộ mất bao lâu?", answerJp: "うちから　がっこうまで　あるいて　２０ぷんです。", answerRomaji: "Uchi kara gakkou made aruite nijuppun desu.", answerVi: "Từ nhà đến trường đi bộ mất 20 phút." },
      { id: 5, questionJp: "ベトナムから　にほんまで　ひこうきで　どのくらいですか。", questionRomaji: "Betonamu kara Nihon made hikouki de dono kurai desu ka?", questionVi: "Từ Việt Nam đến Nhật Bản bằng máy bay mất bao lâu?", answerJp: "ベトナムから　にほんまで　ひこうきで　６じかんくらいです。", answerRomaji: "Betonamu kara Nihon made hikouki de rokujikan kurai desu.", answerVi: "Từ Việt Nam đến Nhật Bản bằng máy bay mất khoảng 6 tiếng." },
      { id: 6, questionJp: "ここから　びるまで　どのくらいですか。", questionRomaji: "Koko kara biru made dono kurai desu ka?", questionVi: "Từ đây đến tòa nhà đó mất bao lâu?", answerJp: "ここから　びるまで　１０ぷんくらいです。", answerRomaji: "Koko kara biru made juppun kurai desu.", answerVi: "Từ đây đến tòa nhà đó mất khoảng 10 phút." },
      { id: 7, questionJp: "うちから　じんじゃまで　くるまで　どのくらいですか。", questionRomaji: "Uchi kara jinja made kuruma de dono kurai desu ka?", questionVi: "Từ nhà đến đền thần bằng ô tô mất bao lâu?", answerJp: "うちから　じんじゃまで　くるまで　１５ふんです。", answerRomaji: "Uchi kara jinja made kuruma de jugofun desu.", answerVi: "Từ nhà đến đền bằng ô tô mất 15 phút." },
      { id: 8, questionJp: "とうきょうから　おおさかまで　しんかんせんで　どのくらいですか。", questionRomaji: "Tokyo kara Osaka made shinkansen de dono kurai desu ka?", questionVi: "Từ Tokyo đến Osaka bằng tàu cao tốc mất bao lâu?", answerJp: "とうきょうから　おおさかまで　しんかんせんで　２じかんはんくらいです。", answerRomaji: "Tokyo kara Osaka made shinkansen de nijikan han kurai desu.", answerVi: "Từ Tokyo đến Osaka bằng tàu cao tốc mất khoảng 2 tiếng rưỡi." },
      { id: 9, questionJp: "えきから　おてらまで　あるいて　どのくらいですか。", questionRomaji: "Eki kara otera made aruite dono kurai desu ka?", questionVi: "Từ nhà ga đến chùa đi bộ mất bao lâu?", answerJp: "えきから　おてらまで　あるいて　すこし　かかります、１５ふんです。", answerRomaji: "Eki kara otera made aruite sukoshi kakarimasu, jugofun desu.", answerVi: "Từ nhà ga đến chùa đi bộ mất một chút, 15 phút." },
      { id: 10, questionJp: "びるから　きょうかいまで　どのくらいですか。", questionRomaji: "Biru kara kyoukai made dono kurai desu ka?", questionVi: "Từ tòa nhà đến nhà thờ mất bao lâu?", answerJp: "びるから　きょうかいまで　５ふんくらいです。", answerRomaji: "Biru kara kyoukai made gofun kurai desu.", answerVi: "Từ tòa nhà đến nhà thờ mất khoảng 5 phút." },
    ],
  },
  {
    id: "description",
    title: "Tính chất nơi chốn & Con người",
    titleJp: "どんな～",
    description: "Hỏi về tính chất của nơi chốn, con người, sự vật",
    form: "～はどんな～ですか",
    questions: [
      { id: 11, questionJp: "あなたの　まちは　どんな　ところですか。", questionRomaji: "Anata no machi wa donna tokoro desu ka?", questionVi: "Thành phố của bạn là nơi như thế nào?", answerJp: "わたしの　まちは　しずかで　きれいな　ところです。", answerRomaji: "Watashi no machi wa shizuka de kireina tokoro desu.", answerVi: "Thành phố của tôi là một nơi yên tĩnh và đẹp." },
      { id: 12, questionJp: "Ｔｕａｎさんは　どんな　ひとですか。", questionRomaji: "Tuan-san wa donna hito desu ka?", questionVi: "Anh Tuấn là người như thế nào?", answerJp: "Ｔｕａｎさんは　とても　いい　ひとです。", answerRomaji: "Tuan-san wa totemo ii hito desu.", answerVi: "Anh Tuấn là một người rất tốt." },
      { id: 13, questionJp: "ベトナムは　どんな　くにですか。", questionRomaji: "Betonamu wa donna kuni desu ka?", questionVi: "Việt Nam là đất nước như thế nào?", answerJp: "ベトナムは　あたたかくて　みどりが　おおい　くにです。", answerRomaji: "Betonamu wa atatakakute midori ga ooi kuni desu.", answerVi: "Việt Nam là đất nước ấm áp và nhiều cây xanh." },
      { id: 14, questionJp: "あなたの　だいがくは　どんな　だいがくですか。", questionRomaji: "Anata no daigaku wa donna daigaku desu ka?", questionVi: "Trường đại học của bạn là trường như thế nào?", answerJp: "わたしの　だいがくは　あたらしくて　ゆうめいな　だいがくです。", answerRomaji: "Watashi no daigaku wa atarashikute yuumeina daigaku desu.", answerVi: "Trường đại học của tôi là một trường mới và nổi tiếng." },
      { id: 15, questionJp: "はこねは　どんな　ところですか。", questionRomaji: "Hakone wa donna tokoro desu ka?", questionVi: "Hakone là nơi như thế nào?", answerJp: "はこねは　おんせんが　ある　きれいな　ところです。", answerRomaji: "Hakone wa onsen ga aru kireina tokoro desu.", answerVi: "Hakone là một nơi đẹp có suối nước nóng." },
      { id: 16, questionJp: "にほんは　どんな　くにですか。", questionRomaji: "Nihon wa donna kuni desu ka?", questionVi: "Nhật Bản là đất nước như thế nào?", answerJp: "にほんは　ふるくて　おもしろい　くにです。", answerRomaji: "Nihon wa furukute omoshiroi kuni desu.", answerVi: "Nhật Bản là đất nước cổ kính và thú vị." },
      { id: 17, questionJp: "あなたの　ともだちは　どんな　ひとですか。", questionRomaji: "Anata no tomodachi wa donna hito desu ka?", questionVi: "Bạn của bạn là người như thế nào?", answerJp: "わたしの　ともだちは　しずかな　ひとです。", answerRomaji: "Watashi no tomodachi wa shizukana hito desu.", answerVi: "Bạn của tôi là người yên tĩnh." },
      { id: 18, questionJp: "この　まちは　どんな　まちですか。", questionRomaji: "Kono machi wa donna machi desu ka?", questionVi: "Thành phố này là thành phố như thế nào?", answerJp: "この　まちは　にぎやかで　たかい　びるが　おおい　まちです。", answerRomaji: "Kono machi wa nigiyaka de takai biru ga ooi machi desu.", answerVi: "Thành phố này náo nhiệt và có nhiều tòa nhà cao tầng." },
      { id: 19, questionJp: "ふじさんは　どんな　やまですか。", questionRomaji: "Fujisan wa donna yama desu ka?", questionVi: "Núi Phú Sỹ là ngọn núi như thế nào?", answerJp: "ふじさんは　とても　たかくて　ゆうめいな　やまです。", answerRomaji: "Fujisan wa totemo takakute yuumeina yama desu.", answerVi: "Núi Phú Sỹ là ngọn núi rất cao và nổi tiếng." },
      { id: 20, questionJp: "あの　おてらは　どんな　ところですか。", questionRomaji: "Ano otera wa donna tokoro desu ka?", questionVi: "Ngôi chùa kia là nơi như thế nào?", answerJp: "あの　おてらは　ふるくて　しずかな　ところです。", answerRomaji: "Ano otera wa furukute shizukana tokoro desu.", answerVi: "Ngôi chùa kia là một nơi cổ kính và yên tĩnh." },
    ],
  },
  {
    id: "impression",
    title: "Cảm tưởng tổng quát",
    titleJp: "どうですか",
    description: "Hỏi cảm nhận, đánh giá về sự vật, sự việc",
    form: "～はどうですか",
    questions: [
      { id: 21, questionJp: "にほんの　りょうりは　どうですか。", questionRomaji: "Nihon no ryouri wa dou desu ka?", questionVi: "Món ăn Nhật Bản thì thế nào?", answerJp: "にほんの　りょうりは　おいしいですが、たかいです。", answerRomaji: "Nihon no ryouri wa oishii desu ga, takai desu.", answerVi: "Món ăn Nhật ngon nhưng đắt." },
      { id: 22, questionJp: "あなたの　まちは　どうですか。", questionRomaji: "Anata no machi wa dou desu ka?", questionVi: "Thành phố của bạn thì thế nào?", answerJp: "わたしの　まちは　にぎやかですが、あまり　きれいじゃありません。", answerRomaji: "Watashi no machi wa nigiyaka desu ga, amari kirei ja arimasen.", answerVi: "Thành phố của tôi náo nhiệt nhưng không đẹp lắm." },
      { id: 23, questionJp: "だいがくの　べんきょうは　どうですか。", questionRomaji: "Daigaku no benkyou wa dou desu ka?", questionVi: "Việc học đại học thế nào?", answerJp: "だいがくの　べんきょうは　おもしろいですが、とても　いそがしいです。", answerRomaji: "Daigaku no benkyou wa omoshiroi desu ga, totemo isogashii desu.", answerVi: "Việc học đại học thú vị nhưng rất bận rộn." },
      { id: 24, questionJp: "メロンは　どうですか。", questionRomaji: "Meron wa dou desu ka?", questionVi: "Quả dưa lưới thì thế nào?", answerJp: "メロンは　あまくて　おいしいです。", answerRomaji: "Meron wa amakute oishii desu.", answerVi: "Dưa lưới ngọt và ngon." },
      { id: 25, questionJp: "ロシアは　どうですか。", questionRomaji: "Roshia wa dou desu ka?", questionVi: "Nước Nga thì thế nào?", answerJp: "ロシアは　とても　さむいです。", answerRomaji: "Roshia wa totemo samui desu.", answerVi: "Nước Nga rất lạnh." },
      { id: 26, questionJp: "Ｔｕａｎさんの　くるまは　どうですか。", questionRomaji: "Tuan-san no kuruma wa dou desu ka?", questionVi: "Ô tô của anh Tuấn thế nào?", answerJp: "Ｔｕａｎさんの　くるまは　あたらしくて　いいです。", answerRomaji: "Tuan-san no kuruma wa atarashikute ii desu.", answerVi: "Ô tô của anh Tuấn mới và tốt." },
      { id: 27, questionJp: "この　おんせんは　どうですか。", questionRomaji: "Kono onsen wa dou desu ka?", questionVi: "Suối nước nóng này thế nào?", answerJp: "この　おんせんは　とても　きれいです。", answerRomaji: "Kono onsen wa totemo kirei desu.", answerVi: "Suối nước nóng này rất đẹp." },
      { id: 28, questionJp: "てんきは　どうですか。", questionRomaji: "Tenki wa dou desu ka?", questionVi: "Thời tiết thế nào?", answerJp: "てんきは　あまり　よくないです。", answerRomaji: "Tenki wa amari yokunai desu.", answerVi: "Thời tiết không tốt lắm." },
      { id: 29, questionJp: "日本の　しんかんせんは　どうですか。", questionRomaji: "Nihon no shinkansen wa dou desu ka?", questionVi: "Tàu cao tốc của Nhật thế nào?", answerJp: "にほんの　しんかんせんは　とても　はやくて　たかいです。", answerRomaji: "Nihon no shinkansen wa totemo hayakute takai desu.", answerVi: "Tàu cao tốc Nhật Bản rất nhanh và đắt." },
      { id: 30, questionJp: "べとなむの　なつは　どうですか。", questionRomaji: "Betonamu no natsu wa dou desu ka?", questionVi: "Mùa hè ở Việt Nam thế nào?", answerJp: "べとなむの　なつは　とても　あついです。", answerRomaji: "Betonamu no natsu wa totemo atsui desu.", answerVi: "Mùa hè Việt Nam rất nóng." },
    ],
  },
  {
    id: "yes-no",
    title: "Hỏi xác nhận Có/Không",
    titleJp: "〜ですか",
    description: "Hỏi xác nhận về tính chất của sự vật, sự việc",
    form: "～は～ですか → はい/いいえ",
    questions: [
      { id: 31, questionJp: "あなたの　まちは　にぎやかですか。", questionRomaji: "Anata no machi wa nigiyaka desu ka?", questionVi: "Thành phố của bạn có náo nhiệt không?", answerJp: "はい、とても　にぎやかです。", answerRomaji: "Hai, totemo nigiyaka desu.", answerVi: "Vâng, rất náo nhiệt." },
      { id: 32, questionJp: "この　りょうりは　からいですか。", questionRomaji: "Kono ryouri wa karai desu ka?", questionVi: "Món ăn này có cay không?", answerJp: "いいえ、あまり　からくないです。", answerRomaji: "Iie, amari karakunai desu.", answerVi: "Không, không cay lắm." },
      { id: 33, questionJp: "あの　おしろは　おおきいですか。", questionRomaji: "Ano oshiro wa ookii desu ka?", questionVi: "Tòa lâu đài kia có lớn không?", answerJp: "はい、とても　おおきい　おしろです。", answerRomaji: "Hai, totemo ookii oshiro desu.", answerVi: "Vâng, đó là tòa lâu đài rất lớn." },
      { id: 34, questionJp: "あなたの　だいがくは　ゆうめいですか。", questionRomaji: "Anata no daigaku wa yuumei desu ka?", questionVi: "Trường đại học của bạn có nổi tiếng không?", answerJp: "はい、わたしの　だいがくは　とても　ゆうめいです。", answerRomaji: "Hai, watashi no daigaku wa totemo yuumei desu.", answerVi: "Vâng, trường đại học của tôi rất nổi tiếng." },
      { id: 35, questionJp: "きょうの　てんきは　いいですか。", questionRomaji: "Kyou no tenki wa ii desu ka?", questionVi: "Thời tiết hôm nay có tốt không?", answerJp: "いいえ、あまり　よくないです。", answerRomaji: "Iie, amari yokunai desu.", answerVi: "Không, không tốt lắm." },
      { id: 36, questionJp: "あの　やまは　たかいですか。", questionRomaji: "Ano yama wa takai desu ka?", questionVi: "Ngọn núi kia có cao không?", answerJp: "はい、とても　たかいです。", answerRomaji: "Hai, totemo takai desu.", answerVi: "Vâng, rất cao." },
      { id: 37, questionJp: "この　おちゃは　あついですか。", questionRomaji: "Kono ocha wa atsui desu ka?", questionVi: "Trà này có nóng không?", answerJp: "いいえ、つめたいです。", answerRomaji: "Iie, tsumetai desu.", answerVi: "Không, nó lạnh." },
      { id: 38, questionJp: "この　びるは　あたらしいですか。", questionRomaji: "Kono biru wa atarashii desu ka?", questionVi: "Tòa nhà này có mới không?", answerJp: "はい、とても　あたらしいです。", answerRomaji: "Hai, totemo atarashii desu.", answerVi: "Vâng, rất mới." },
      { id: 39, questionJp: "あなたの　うちは　しずかですか。", questionRomaji: "Anata no uchi wa shizuka desu ka?", questionVi: "Nhà bạn có yên tĩnh không?", answerJp: "はい、しずかですが、すこし　ふるいです。", answerRomaji: "Hai, shizuka desu ga, sukoshi furui desu.", answerVi: "Vâng, yên tĩnh nhưng hơi cũ." },
      { id: 40, questionJp: "その　メロンは　おいしいですか。", questionRomaji: "Sono meron wa oishii desu ka?", questionVi: "Quả dưa lưới đó có ngon không?", answerJp: "はい、とても　あまくて　おいしいです。", answerRomaji: "Hai, totemo amakute oishii desu.", answerVi: "Vâng, rất ngọt và ngon." },
    ],
  },
  {
    id: "existence",
    title: "Sự tồn tại",
    titleJp: "〜がありますか",
    description: "Hỏi về sự tồn tại của sự vật tại một nơi",
    form: "～に～がありますか",
    questions: [
      { id: 46, questionJp: "あなたの　まちに　なにが　ありますか。", questionRomaji: "Anata no machi ni nani ga arimasu ka?", questionVi: "Ở thành phố của bạn có cái gì?", answerJp: "わたしの　まちに　ふるい　おてらが　あります。", answerRomaji: "Watashi no machi ni furui otera ga arimasu.", answerVi: "Ở thành phố của tôi có một ngôi chùa cổ." },
      { id: 47, questionJp: "あなたの　まちに　きれいな　かわが　ありますか。", questionRomaji: "Anata no machi ni kireina kawa ga arimasu ka?", questionVi: "Ở thành phố của bạn có con sông đẹp không?", answerJp: "はい、きれいで　ながい　かわが　あります。", answerRomaji: "Hai, kirei de nagai kawa ga arimasu.", answerVi: "Có, có một con sông vừa đẹp vừa dài." },
      { id: 48, questionJp: "あなたの　まちに　おんせんが　ありますか。", questionRomaji: "Anata no machi ni onsen ga arimasu ka?", questionVi: "Ở thành phố của bạn có suối nước nóng không?", answerJp: "いいえ、おんせんは　ありません。", answerRomaji: "Iie, onsen wa arimasen.", answerVi: "Không, không có suối nước nóng." },
      { id: 49, questionJp: "あなたの　まちに　ゆうめいな　じんじゃが　ありますか。", questionRomaji: "Anata no machi ni yuumeina jinja ga arimasu ka?", questionVi: "Ở thành phố của bạn có đền thần nổi tiếng không?", answerJp: "はい、ゆうめいな　じんじゃが　あります。", answerRomaji: "Hai, yuumeina jinja ga arimasu.", answerVi: "Có, có ngôi đền thần nổi tiếng." },
      { id: 50, questionJp: "あなたの　まちに　たかい　やまが　ありますか。", questionRomaji: "Anata no machi ni takai yama ga arimasu ka?", questionVi: "Ở thành phố của bạn có núi cao không?", answerJp: "いいえ、たかい　やまは　ありませんが、すこし　ひくい　やまが　あります。", answerRomaji: "Iie, takai yama wa arimasen ga, sukoshi hikui yama ga arimasu.", answerVi: "Không, không có núi cao nhưng có núi hơi thấp." },
      { id: 51, questionJp: "あなたの　まちに　おおきい　びるが　ありますか。", questionRomaji: "Anata no machi ni ookii biru ga arimasu ka?", questionVi: "Ở thành phố của bạn có tòa nhà lớn không?", answerJp: "はい、にぎやかな　ところに　おおきい　びるが　あります。", answerRomaji: "Hai, nigiyakana tokoro ni ookii biru ga arimasu.", answerVi: "Có, ở nơi náo nhiệt có tòa nhà lớn." },
      { id: 52, questionJp: "あなたの　まちに　きょうかいが　ありますか。", questionRomaji: "Anata no machi ni kyoukai ga arimasu ka?", questionVi: "Ở thành phố của bạn có nhà thờ không?", answerJp: "はい、きれいな　きょうかいが　あります。", answerRomaji: "Hai, kireina kyoukai ga arimasu.", answerVi: "Có, có một nhà thờ đẹp." },
      { id: 53, questionJp: "あなたの　まちに　おしろが　ありますか。", questionRomaji: "Anata no machi ni oshiro ga arimasu ka?", questionVi: "Ở thành phố của bạn có lâu đài không?", answerJp: "いいえ、わたしの　まちに　おしろは　ありません。", answerRomaji: "Iie, watashi no machi ni oshiro wa arimasen.", answerVi: "Không, ở thành phố của tôi không có lâu đài." },
      { id: 54, questionJp: "あなたの　まちに　みどりが　ありますか。", questionRomaji: "Anata no machi ni midori ga arimasu ka?", questionVi: "Ở thành phố của bạn có cây xanh không?", answerJp: "はい、みどりが　たくさん　あります。", answerRomaji: "Hai, midori ga takusan arimasu.", answerVi: "Có, có rất nhiều cây xanh." },
      { id: 55, questionJp: "あなたの　まちに　えきが　ありますか。", questionRomaji: "Anata no machi ni eki ga arimasu ka?", questionVi: "Ở thành phố của bạn có nhà ga không?", answerJp: "はい、おおきい　えきが　あります。", answerRomaji: "Hai, ookii eki ga arimasu.", answerVi: "Có, có một nhà ga lớn." },
    ],
  },
  {
    id: "weather",
    title: "Thời tiết theo mùa",
    titleJp: "てんき・きせつ",
    description: "Hỏi về thời tiết theo tháng hoặc mùa",
    form: "～は～がつ/はる、どうですか",
    questions: [
      { id: 56, questionJp: "あなたの　くには　６がつ、あついですか。", questionRomaji: "Anata no kuni wa rokugatsu, atsui desu ka?", questionVi: "Đất nước bạn vào tháng 6 có nóng không?", answerJp: "はい、とても　あついです。", answerRomaji: "Hai, totemo atsui desu.", answerVi: "Vâng, rất nóng." },
      { id: 57, questionJp: "日本は　１がつ、さむいですか。", questionRomaji: "Nihon wa ichigatsu, samui desu ka?", questionVi: "Nhật Bản tháng 1 có lạnh không?", answerJp: "はい、１がつは　とても　さむいです。", answerRomaji: "Hai, ichigatsu wa totemo samui desu.", answerVi: "Vâng, tháng 1 rất lạnh." },
      { id: 58, questionJp: "あなたの　まちは　はる、どうですか。", questionRomaji: "Anata no machi wa haru, dou desu ka?", questionVi: "Thành phố của bạn vào mùa xuân thế nào?", answerJp: "はるは　あたたかくて　いいです。", answerRomaji: "Haru wa atatakakute ii desu.", answerVi: "Mùa xuân thì ấm áp và tốt." },
      { id: 59, questionJp: "ベトナムは　１２がつ、どうですか。", questionRomaji: "Betonamu wa juunigatsu, dou desu ka?", questionVi: "Việt Nam vào tháng 12 thế nào?", answerJp: "１２がつは　あまり　あつくないです。すずしいです。", answerRomaji: "Juunigatsu wa amari atsukunai desu. Suzushii desu.", answerVi: "Tháng 12 không nóng lắm. Mát mẻ." },
      { id: 60, questionJp: "あなたの　まちは　あき、すずしいですか。", questionRomaji: "Anata no machi wa aki, suzushii desu ka?", questionVi: "Thành phố của bạn mùa thu có mát không?", answerJp: "はい、あきは　とても　すずしくて　てんきが　いいです。", answerRomaji: "Hai, aki wa totemo suzushikute tenki ga ii desu.", answerVi: "Vâng, mùa thu rất mát và thời tiết đẹp." },
      { id: 61, questionJp: "ロシアは　ふゆ、どうですか。", questionRomaji: "Roshia wa fuyu, dou desu ka?", questionVi: "Nước Nga mùa đông thế nào?", answerJp: "ロシアは　ふゆ、とても　さむいです。そして、ゆきが　おおいです。", answerRomaji: "Roshia wa fuyu, totemo samui desu. Soshite, yuki ga ooi desu.", answerVi: "Nga mùa đông rất lạnh. Và tuyết rất nhiều." },
      { id: 62, questionJp: "あなたの　まちは　なつ、あついですか。", questionRomaji: "Anata no machi wa natsu, atsui desu ka?", questionVi: "Thành phố bạn mùa hè có nóng không?", answerJp: "はい、なつは　とても　あついです。", answerRomaji: "Hai, natsu wa totemo atsui desu.", answerVi: "Vâng, mùa hè rất nóng." },
      { id: 63, questionJp: "日本は　４がつ、どうですか。", questionRomaji: "Nihon wa shigatsu, dou desu ka?", questionVi: "Nhật Bản tháng 4 thế nào?", answerJp: "４がつは　てんきが　よくて、あたたかいです。", answerRomaji: "Shigatsu wa tenki ga yokute, atatakai desu.", answerVi: "Tháng 4 thời tiết tốt và ấm áp." },
      { id: 64, questionJp: "ベトナムは　あき、あついですか。", questionRomaji: "Betonamu wa aki, atsui desu ka?", questionVi: "Việt Nam mùa thu có nóng không?", answerJp: "いいえ、あまり　あつくないです。すこし　すずしいです。", answerRomaji: "Iie, amari atsukunai desu. Sukoshi suzushii desu.", answerVi: "Không, không nóng lắm. Hơi mát." },
      { id: 65, questionJp: "あなたの　くには　いちねんじゅう、あついですか。", questionRomaji: "Anata no kuni wa ichinenjuu, atsui desu ka?", questionVi: "Đất nước bạn nóng suốt cả năm phải không?", answerJp: "はい、わたしの　くには　いちねんじゅう、あついです。", answerRomaji: "Hai, watashi no kuni wa ichinenjuu, atsui desu.", answerVi: "Vâng, đất nước tôi nóng quanh năm." },
    ],
  },
];

// Keep backward compat
export const questionGroups: QuestionGroup[] = lesson4Groups;

export const lessons: Lesson[] = [
  { id: "lesson4", title: "Bài 4", titleJp: "だい４か", groups: lesson4Groups },
  { id: "lesson5", title: "Bài 5", titleJp: "だい５か", groups: lesson5Groups },
  { id: "lesson6", title: "Bài 6", titleJp: "だい６か", groups: lesson6Groups },
  { id: "lesson7", title: "Bài 7", titleJp: "だい７か", groups: lesson7Groups },
];
