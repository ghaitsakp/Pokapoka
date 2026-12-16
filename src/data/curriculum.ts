export type AppTab = 'kurikulum' | 'huruf' | 'baca' | 'tulis' | 'mahir';

export interface CurriculumStage {
  id: string;
  level: string;
  number: string;
  title: string;
  subtitle: string;
  targetTab: AppTab;
  targetSubTab?: string;
  topics: string[];
  estimatedMinutes: number;
}

export const CURRICULUM_STAGES: CurriculumStage[] = [
  {
    id: 'stage-1',
    level: 'Tahap 1 · Pemula A0',
    number: '01',
    title: 'Pengenalan 33 Huruf Kiril',
    subtitle: 'Membedakan huruf yang mirip Latin, jebakan "Teman Palsu" (В, Н, Р, С, У, Х), konsonan unik, serta tanda Ъ dan Ь.',
    targetTab: 'huruf',
    topics: ['Vokal keras & lunak', '6 huruf teman palsu', 'Konsonan desis Ж, Ш, Щ, Ч', 'Bentuk cetak vs kursif'],
    estimatedMinutes: 25,
  },
  {
    id: 'stage-2',
    level: 'Tahap 2 · Dasar A0+',
    number: '02',
    title: 'Cara Baca & Aturan Fonetik',
    subtitle: 'Menggabungkan suku kata keras-lunak, membaca tekanan kata (ударение), reduksi vokal akanie, dan bacaan bertingkat.',
    targetTab: 'baca',
    topics: ['Matriks suku kata keras vs lunak', 'Aturan reduksi O menjadi A', 'Pengerasan konsonan akhir', 'Teks bacaan bertingkat A1–B2'],
    estimatedMinutes: 30,
  },
  {
    id: 'stage-3',
    level: 'Tahap 3 · Fondasi A1',
    number: '03',
    title: 'Menulis Cetak, Sambung & Ketik',
    subtitle: 'Melatih urutan guratan huruf di kanvas bergaris, mengenal huruf sambung Rusia (курсив), dan mengetik dengan keyboard Kiril.',
    targetTab: 'tulis',
    topics: ['Animasi urutan guratan 33 huruf', 'Latihan kanvas cetak & kursif', 'Papan ketik Rusia ЙЦУКЕН', 'Mode ketik fonetik cepat'],
    estimatedMinutes: 35,
  },
  {
    id: 'stage-4',
    level: 'Tahap 4 · Menengah A2–B1',
    number: '04',
    title: 'Tata Bahasa Inti & 6 Kasus',
    subtitle: 'Memahami gender kata benda dan bagaimana akhiran kata berubah mengikuti 6 Kasus Bahasa Rusia dalam kalimat nyata.',
    targetTab: 'mahir',
    targetSubTab: 'kasus',
    topics: ['Nominatif, Akusatif, Genitif', 'Datif, Instrumental, Preposisional', 'Simulator perubahan 6 kata benda', 'Konjugasi kata kerja Tipe I & II'],
    estimatedMinutes: 45,
  },
  {
    id: 'stage-5',
    level: 'Tahap 5 · Mahir B2–C1',
    number: '05',
    title: 'Aspek Kata Kerja, Sastra & Ujian',
    subtitle: 'Menguasai pasangan aspek Imperfektif vs Perfektif, membaca teks budaya tanpa tanda tekanan, dan menguji kefasihan aktif.',
    targetTab: 'mahir',
    targetSubTab: 'kuis',
    topics: ['Pasangan Imperfektif vs Perfektif', 'Kartu hafalan bertingkat (SRS)', 'Bacaan tingkat lanjut B2', 'Ujian komprehensif interaktif'],
    estimatedMinutes: 40,
  },
];

// Reading Stage 1: Syllable Matrix
export interface SyllableConsonant {
  char: string;
  sound: string;
}

export const SYLLABLE_CONSONANTS: SyllableConsonant[] = [
  { char: 'М', sound: 'm' },
  { char: 'Н', sound: 'n' },
  { char: 'П', sound: 'p' },
  { char: 'Б', sound: 'b' },
  { char: 'Т', sound: 't' },
  { char: 'Д', sound: 'd' },
  { char: 'С', sound: 's' },
  { char: 'З', sound: 'z' },
  { char: 'Р', sound: 'r' },
  { char: 'Л', sound: 'l' },
  { char: 'В', sound: 'v' },
  { char: 'К', sound: 'k' },
];

export const VOWEL_PAIRS = [
  { hard: 'А', soft: 'Я', hardSound: 'a', softSound: 'ya', label: 'A / Ya' },
  { hard: 'О', soft: 'Ё', hardSound: 'o', softSound: 'yo', label: 'O / Yo' },
  { hard: 'У', soft: 'Ю', hardSound: 'u', softSound: 'yu', label: 'U / Yu' },
  { hard: 'Э', soft: 'Е', hardSound: 'e', softSound: 'ye', label: 'E / Ye' },
  { hard: 'Ы', soft: 'И', hardSound: 'y', softSound: 'i', label: 'Y / I' },
];

// Reading Stage 2: Golden Pronunciation Rules
export interface ReadingRule {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
  examples: {
    written: string;
    spoken: string;
    meaningId: string;
    note: string;
  }[];
}

export const READING_RULES: ReadingRule[] = [
  {
    id: 'akanie',
    number: '01',
    title: 'Tekanan Kata (Ударение) & Aturan Akanie',
    summary: 'Huruf О yang TIDAK mendapat tekanan kata dibaca seperti huruf "a" ringan.',
    detail:
      'Dalam bahasa Rusia, hanya satu suku kata per kata yang diucapkan panjang dan jelas. Huruf О di luar suku kata bertekanan berubah bunyi menjadi "a" (disebut akanie). Demikian pula Е/Я tanpa tekanan melemah ke arah "i".',
    examples: [
      {
        written: 'молоко́',
        spoken: 'ma-la-KÓ',
        meaningId: 'susu',
        note: 'Dua huruf "о" pertama tak ditekan → dibaca "a"; hanya "о́" terakhir dibaca "o".',
      },
      {
        written: 'хорошо́',
        spoken: 'kha-ra-SHÓ',
        meaningId: 'baik / bagus',
        note: 'Hanya suku kata terakhir yang bertekanan.',
      },
      {
        written: 'спаси́бо',
        spoken: 'spa-SÍ-ba',
        meaningId: 'terima kasih',
        note: 'Huruf "о" di akhir tidak ditekan → terdengar lembut seperti "a".',
      },
    ],
  },
  {
    id: 'palatalization',
    number: '02',
    title: 'Konsonan Keras vs Lunak (Палатализация)',
    summary: 'Vokal Е, Ё, И, Ю, Я dan tanda Ь melunakkan konsonan di depannya.',
    detail:
      'Konsonan lunak diucapkan sambil mengangkat bagian tengah lidah ke langit-langit mulut (seolah menambahkan bunyi "y" halus tepat di dalam konsonan). Perbedaan keras dan lunak dapat mengubah arti kata sepenuhnya.',
    examples: [
      {
        written: 'брат / брать',
        spoken: 'brat / bratʲ',
        meaningId: 'saudara / mengambil',
        note: 'Tanda lunak "ь" di akhir melunakkan huruf "т".',
      },
      {
        written: 'мат / мать',
        spoken: 'mat / matʲ',
        meaningId: 'skakmat / ibu',
        note: 'Satu tanda lunak mengubah kata benda secara total.',
      },
      {
        written: 'лук / люк',
        spoken: 'luk / lʲuk',
        meaningId: 'bawang / palka',
        note: 'Vokal "у" mempertahankan "л" keras; "ю" melunakkan "л".',
      },
    ],
  },
  {
    id: 'devoicing',
    number: '03',
    title: 'Pengerasan Konsonan Akhir (Оглушение)',
    summary: 'Konsonan bersuara di akhir kata kehilangan getarannya.',
    detail:
      'Jika kata berakhir dengan Б, В, Г, Д, Ж, atau З, pita suara berhenti bergetar sehingga berbunyi seperti pasangannya yang tak bersuara: П (p), Ф (f), К (k), Т (t), Ш (sh), С (s).',
    examples: [
      {
        written: 'хлеб',
        spoken: 'khlep',
        meaningId: 'roti',
        note: 'Б di akhir kata dibaca seperti П [p].',
      },
      {
        written: 'друг',
        spoken: 'druk',
        meaningId: 'teman',
        note: 'Г di akhir kata dibaca seperti К [k].',
      },
      {
        written: 'го́род',
        spoken: 'gó-rat',
        meaningId: 'kota',
        note: 'Д di akhir kata dibaca Т [t], dan "о" kedua kena aturan akanie → a.',
      },
    ],
  },
  {
    id: 'exceptions',
    number: '04',
    title: 'Pengecualian Ejaan Klasik (-ого, что, жи/ши)',
    summary: 'Beberapa kombinasi huruf memiliki bunyi historis tetap dalam bahasa Rusia modern.',
    detail:
      'Meskipun bahasa Rusia sangat konsisten secara fonetik, ada 3 aturan penting: (1) Akhiran kata sifat/ganti "-ого / -его" berbunyi "-ovo / -yevo", (2) kata "что" dibaca "shto", dan (3) Ж & Ш selalu keras sehingga ЖИ/ШИ berbunyi "zhy/shy".',
    examples: [
      {
        written: 'его́',
        spoken: 'ye-VÓ',
        meaningId: 'miliknya (laki-laki)',
        note: 'Huruf "г" di sini diucapkan sebagai "v".',
      },
      {
        written: 'что э́то?',
        spoken: 'shto é-to?',
        meaningId: 'apa ini?',
        note: 'Kombinasi "чт" pada kata "что" selalu dibaca "sht".',
      },
      {
        written: 'маши́на',
        spoken: 'ma-SHÝ-na',
        meaningId: 'mobil',
        note: 'Setelah Ш, huruf И tetap terdengar keras seperti Ы.',
      },
    ],
  },
];

// Reading Stage 3: Graded Passages
export interface PassageSentence {
  ruStressed: string;
  ruPlain: string;
  translit: string;
  idText: string;
}

export interface ReadingPassage {
  id: string;
  level: string;
  titleRu: string;
  titleId: string;
  summary: string;
  sentences: PassageSentence[];
  question: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const READING_PASSAGES: ReadingPassage[] = [
  {
    id: 'a1-intro',
    level: 'A1 · Pemula',
    titleRu: 'Приве́т! Меня́ зову́т Анто́н.',
    titleId: 'Halo! Nama saya Anton.',
    summary: 'Dialog perkenalan pertama menggunakan kalimat sederhana tanpa kata kerja "to be".',
    sentences: [
      {
        ruStressed: 'Приве́т! Меня́ зову́т Анто́н.',
        ruPlain: 'Привет! Меня зовут Антон.',
        translit: 'Privét! Menyá zavút Antón.',
        idText: 'Halo! Nama saya Anton.',
      },
      {
        ruStressed: 'Я живу́ в Москве́ и изуча́ю языки́.',
        ruPlain: 'Я живу в Москве и изучаю языки.',
        translit: 'Ya zhivú v Maskvé i izucháyu yazykí.',
        idText: 'Saya tinggal di Moskow dan belajar bahasa.',
      },
      {
        ruStressed: 'Мой друг живёт в Джака́рте.',
        ruPlain: 'Мой друг живёт в Джакарте.',
        translit: 'Moy druk zhivyót v Dzhakárte.',
        idText: 'Teman saya tinggal di Jakarta.',
      },
      {
        ruStressed: 'Сего́дня у́тром мы пьём ко́фе и говори́м по-ру́сски.',
        ruPlain: 'Сегодня утром мы пьём кофе и говорим по-русски.',
        translit: 'Sevódnya útrom my pyom kófe i gavarím pa-rússki.',
        idText: 'Pagi ini kami minum kopi dan berbicara bahasa Rusia.',
      },
    ],
    question: {
      prompt: 'Di mana teman Anton tinggal menurut teks di atas?',
      options: ['Di Moskow', 'Di Jakarta', 'Di Saint Petersburg'],
      correctIndex: 1,
      explanation: 'Kalimat ketiga berbunyi "Мой друг живёт в Джакарте" (Teman saya tinggal di Jakarta).',
    },
  },
  {
    id: 'a2-cafe',
    level: 'A2 · Dasar',
    titleRu: 'У́тро в кни́жном кафе́',
    titleId: 'Pagi di Kafe Buku',
    summary: 'Memesan minuman dan membaca di sudut kota menggunakan kasus Akusatif dan Preposisional.',
    sentences: [
      {
        ruStressed: 'Зимо́й в Москве́ ра́но темне́ет, но в кафе́ всегда́ тепло́.',
        ruPlain: 'Зимой в Москве рано темнеет, но в кафе всегда тепло.',
        translit: 'Zimóy v Maskvé ráno temnéyet, no v kafé vsegdá tepló.',
        idText: 'Di musim dingin di Moskow hari cepat gelap, tetapi di kafe selalu hangat.',
      },
      {
        ruStressed: 'Я зака́зываю горя́чий чёрный чай с лимо́ном и све́жий хлеб.',
        ruPlain: 'Я заказываю горячий чёрный чай с лимоном и свежий хлеб.',
        translit: 'Ya zakázyvayu garyáchiy chórnyy chay s limónam i svézhiy khlep.',
        idText: 'Saya memesan teh hitam panas dengan lemon dan roti segar.',
      },
      {
        ruStressed: 'На столе́ лежи́т интере́сная кни́га о ру́сской исто́рии.',
        ruPlain: 'На столе лежит интересная книга о русской истории.',
        translit: 'Na stalé lezhít interésnaya kníga o rússkoy istórii.',
        idText: 'Di atas meja terletak buku menarik tentang sejarah Rusia.',
      },
      {
        ruStressed: 'Официа́нт улыба́ется и жела́ет мне хоро́шего дня.',
        ruPlain: 'Официант улыбается и желает мне хорошего дня.',
        translit: 'Ofitsiánt ulybáyetsya i zheláyet mne kharóshevo dnya.',
        idText: 'Pelayan tersenyum dan mendoakan hari yang baik untuk saya.',
      },
    ],
    question: {
      prompt: 'Mengapa huruf "г" pada "хоро́шего" dibaca seperti "v"?',
      options: ['Karena diikuti huruf О', 'Karena merupakan akhiran kasus Genitif "-его"', 'Karena berada di awal kata'],
      correctIndex: 1,
      explanation: 'Akhiran kata sifat maskulin/netral "-ого" dan "-его" secara historis selalu dilafalkan "-ovo / -yevo".',
    },
  },
  {
    id: 'b1-metro',
    level: 'B1 · Menengah',
    titleRu: 'Подзе́мные дворцы́ метро́',
    titleId: 'Istana Bawah Tanah Metro',
    summary: 'Teks deskriptif menengah dengan kata kerja gerak dan bentuk jamak.',
    sentences: [
      {
        ruStressed: 'Моско́вское метро́ — э́то не про́сто тра́нспорт, а настоя́щий музе́й под землёй.',
        ruPlain: 'Московское метро — это не просто транспорт, а настоящий музей под землёй.',
        translit: 'Maskóvskoye metró — éto ne prósto tránsport, a nastayáshchiy muzéy pod zemlyóy.',
        idText: 'Metro Moskow bukan sekadar transportasi, melainkan museum sungguhan di bawah tanah.',
      },
      {
        ruStressed: 'Ка́ждый день миллио́ны люде́й е́дут на рабо́ту и спуска́ются по дли́нным эскала́торам.',
        ruPlain: 'Каждый день миллионы людей едут на работу и спускаются по длинным эскалаторам.',
        translit: 'Kázhdyy den’ millióny lyudéy yédut na rabótu i spuskáyutsya po dlínnym eskalátoram.',
        idText: 'Setiap hari jutaan orang berangkat kerja dan turun melalui eskalator yang panjang.',
      },
      {
        ruStressed: 'На ста́рых ста́нциях мо́жно уви́деть моза́ики, мра́морные коло́нны и бронзовые лю́стры.',
        ruPlain: 'На старых станциях можно увидеть мозаики, мраморные колонны и бронзовые люстры.',
        translit: 'Na stárykh stántsiyakh mózhno uvídet’ mozáiki, mrámarnyye kolónny i brónzovyye lyústry.',
        idText: 'Di stasiun-stasiun tua kita bisa melihat mosaik, pilar marmer, dan lampu gantung perunggu.',
      },
    ],
    question: {
      prompt: 'Apa arti kata kerja "е́дут" dalam kalimat kedua?',
      options: ['Berjalan kaki', 'Pergi menggunakan kendaraan', 'Berhenti sejenak'],
      correctIndex: 1,
      explanation: '"Е́хать / е́дут" adalah kata kerja gerak khusus untuk perjalanan memakai kendaraan (berbeda dengan "идти́" untuk berjalan kaki).',
    },
  },
  {
    id: 'b2-literature',
    level: 'B2–C1 · Mahir',
    titleRu: 'Иску́сство ру́сского сло́ва',
    titleId: 'Seni Kata Bahasa Rusia',
    summary: 'Prosa tingkat lanjut mengenai fleksibilitas urutan kata dan nuansa aspek kata kerja.',
    sentences: [
      {
        ruStressed: 'Благодаря́ разви́той систе́ме падеже́й, поря́док слов в ру́сском предложе́нии остаётся ги́бким.',
        ruPlain: 'Благодаря развитой системе падежей, порядок слов в русском предложении остаётся гибким.',
        translit: 'Blagodaryá razvítay sistéme padezhéy, paryádok slov v rússkom predlazhénii astayótsya gíbkim.',
        idText: 'Berkat sistem kasus yang berkembang, urutan kata dalam kalimat bahasa Rusia tetap fleksibel.',
      },
      {
        ruStressed: 'Э́то позволя́ет а́втору вы́делить смыслово́й акце́нт, про́сто перемести́в сло́во в коне́ц фра́зы.',
        ruPlain: 'Это позволяет автору выделить смысловой акцент, просто переместив слово в конец фразы.',
        translit: 'Éto pazvalyáyet ávtoru výdelit’ smyslavóy aktsént, prósta peremestív slóvo v kanéts frázy.',
        idText: 'Hal ini memungkinkan penulis menonjolkan penekanan makna hanya dengan memindahkan kata ke akhir frasa.',
      },
      {
        ruStressed: 'Ка́ждый, кто осво́ил логи́ку ви́дов глаго́ла, начина́ет чу́вствовать ритм э́того языка́.',
        ruPlain: 'Каждый, кто освоил логику видов глагола, начинает чувствовать ритм этого языка.',
        translit: 'Kázhdyy, kto asvóil lógiku vídov glagóla, nachináyet chúvstvovat’ ritm étava yazyká.',
        idText: 'Setiap orang yang telah menguasai logika aspek kata kerja mulai merasakan ritme bahasa ini.',
      },
    ],
    question: {
      prompt: 'Mengapa urutan kata dalam bahasa Rusia bisa diubah tanpa merusak makna tata bahasa?',
      options: ['Karena tidak memakai kata kerja', 'Karena akhiran 6 kasus menandai fungsi tiap kata', 'Karena semua kata benda bersifat netral'],
      correctIndex: 1,
      explanation: 'Sistem 6 kasus (падежи́) menunjukkan siapa subjek dan siapa objek lewat akhiran kata, bukan lewat posisi baku.',
    },
  },
];

// Writing Studio: Typing drills & Virtual Keyboard
export const RUSSIAN_KEYBOARD_ROWS = [
  [
    { ru: 'й', hint: 'y' },
    { ru: 'ц', hint: 'ts' },
    { ru: 'у', hint: 'u' },
    { ru: 'к', hint: 'k' },
    { ru: 'е', hint: 'ye' },
    { ru: 'н', hint: 'n' },
    { ru: 'г', hint: 'g' },
    { ru: 'ш', hint: 'sh' },
    { ru: 'щ', hint: 'shch' },
    { ru: 'з', hint: 'z' },
    { ru: 'х', hint: 'kh' },
    { ru: 'ъ', hint: 'keras' },
  ],
  [
    { ru: 'ф', hint: 'f' },
    { ru: 'ы', hint: 'y/i' },
    { ru: 'в', hint: 'v' },
    { ru: 'а', hint: 'a' },
    { ru: 'п', hint: 'p' },
    { ru: 'р', hint: 'r' },
    { ru: 'о', hint: 'o' },
    { ru: 'л', hint: 'l' },
    { ru: 'д', hint: 'd' },
    { ru: 'ж', hint: 'zh' },
    { ru: 'э', hint: 'e' },
    { ru: 'ё', hint: 'yo' },
  ],
  [
    { ru: 'я', hint: 'ya' },
    { ru: 'ч', hint: 'ch' },
    { ru: 'с', hint: 's' },
    { ru: 'м', hint: 'm' },
    { ru: 'и', hint: 'i' },
    { ru: 'т', hint: 't' },
    { ru: 'ь', hint: 'lunak' },
    { ru: 'б', hint: 'b' },
    { ru: 'ю', hint: 'yu' },
  ],
];

export interface TypingPrompt {
  id: string;
  level: string;
  targetPlain: string;
  targetStressed: string;
  translit: string;
  meaningId: string;
}

export const TYPING_PROMPTS: TypingPrompt[] = [
  { id: 'tp-1', level: 'A0', targetPlain: 'дом', targetStressed: 'дом', translit: 'dom', meaningId: 'rumah' },
  { id: 'tp-2', level: 'A0', targetPlain: 'привет', targetStressed: 'приве́т', translit: 'privét', meaningId: 'halo' },
  { id: 'tp-3', level: 'A1', targetPlain: 'спасибо', targetStressed: 'спаси́бо', translit: 'spasíbo', meaningId: 'terima kasih' },
  { id: 'tp-4', level: 'A1', targetPlain: 'молоко', targetStressed: 'молоко́', translit: 'malakó', meaningId: 'susu' },
  { id: 'tp-5', level: 'A1', targetPlain: 'книга', targetStressed: 'кни́га', translit: 'kníga', meaningId: 'buku' },
  { id: 'tp-6', level: 'A2', targetPlain: 'хорошо', targetStressed: 'хорошо́', translit: 'kharashó', meaningId: 'baik / bagus' },
  { id: 'tp-7', level: 'A2', targetPlain: 'доброе утро', targetStressed: 'до́брое у́тро', translit: 'dóbroye útro', meaningId: 'selamat pagi' },
  { id: 'tp-8', level: 'B1', targetPlain: 'я люблю русский язык', targetStressed: 'я люблю́ ру́сский язы́к', translit: 'ya lyublyú rússkiy yazýk', meaningId: 'saya suka bahasa Rusia' },
];

// Grammar: 6 Russian Cases
export interface RussianCaseInfo {
  id: 'nom' | 'acc' | 'gen' | 'dat' | 'inst' | 'prep';
  nameId: string;
  nameRu: string;
  questions: string;
  functionId: string;
  prepositions: string;
  exampleRu: string;
  exampleId: string;
}

export const RUSSIAN_CASES: RussianCaseInfo[] = [
  {
    id: 'nom',
    nameId: '1. Nominatif (Subjek)',
    nameRu: 'Имени́тельный паде́ж',
    questions: 'Кто? Что? (Siapa? Apa?)',
    functionId: 'Bentuk dasar kamus. Menandai pelaku utama (subjek) dalam kalimat.',
    prepositions: 'Tidak memakai kata depan',
    exampleRu: 'Кни́га лежи́т на столе́.',
    exampleId: 'Buku itu terletak di atas meja.',
  },
  {
    id: 'acc',
    nameId: '2. Akusatif (Objek Langsung)',
    nameRu: 'Вини́тельный паде́ж',
    questions: 'Кого́? Что? Куда́? (Siapa? Apa? Ke mana?)',
    functionId: 'Objek langsung dari kata kerja aktif (membaca buku, melihat teman) atau arah gerakan.',
    prepositions: 'в, на (arah ke), че́рез, про',
    exampleRu: 'Я чита́ю интере́сную кни́гу.',
    exampleId: 'Saya sedang membaca buku yang menarik.',
  },
  {
    id: 'gen',
    nameId: '3. Genitif (Kepemilikan / Ketiadaan)',
    nameRu: 'Роди́тельный паде́ж',
    questions: 'Кого́? Чего́? Отку́да? (Milik siapa? Dari mana?)',
    functionId: 'Menunjukkan kepemilikan ("buku milik teman"), jumlah/kuantitas, dan ketiadaan ("нет + Genitif").',
    prepositions: 'у, без, из, от, до, по́сле, для',
    exampleRu: 'У меня́ нет э́той кни́ги.',
    exampleId: 'Saya tidak punya buku ini.',
  },
  {
    id: 'dat',
    nameId: '4. Datif (Penerima)',
    nameRu: 'Да́тельный паде́ж',
    questions: 'Кому́? Чему́? (Kepada siapa? Untuk apa?)',
    functionId: 'Penerima suatu tindakan (memberi kepada teman, menulis ke ibu) dan ekspresi usia ("Мне 20 лет").',
    prepositions: 'к (menuju ke), по (sepanjang / menurut)',
    exampleRu: 'Я дарю́ э́ту кни́гу дру́гу.',
    exampleId: 'Saya menghadiahkan buku ini kepada teman.',
  },
  {
    id: 'inst',
    nameId: '5. Instrumental (Alat / Bersama)',
    nameRu: 'Твори́тельный паде́ж',
    questions: 'Кем? Чем? (Dengan siapa? Dengan alat apa?)',
    functionId: 'Menunjukkan alat/sarana ("menulis dengan pena"), kebersamaan ("kopi dengan susu"), atau profesi setelah быть/стать.',
    prepositions: 'с (bersama/dengan), под, над, пе́ред, ме́жду',
    exampleRu: 'Я пишу́ письмо́ ру́чкой с дру́гом.',
    exampleId: 'Saya menulis surat dengan pena bersama teman.',
  },
  {
    id: 'prep',
    nameId: '6. Preposisional (Lokasi / Topik)',
    nameRu: 'Предло́жный паде́ж',
    questions: 'О ком? О чём? Где? (Tentang apa? Di mana?)',
    functionId: 'Selalu memakai kata depan! Menyatakan lokasi statis ("di Moskow") atau topik pembicaraan ("tentang Rusia").',
    prepositions: 'в, на (lokasi statis), о / об (tentang), при',
    exampleRu: 'Мы говори́м о но́вой кни́ге в Москве́.',
    exampleId: 'Kami berbicara tentang buku baru di Moskow.',
  },
];

export interface DeclensionNoun {
  id: string;
  base: string;
  meaningId: string;
  gender: 'Maskulin' | 'Feminin' | 'Netral';
  animate: boolean;
  forms: Record<RussianCaseInfo['id'], { sg: string; pl: string }>;
}

export const DECLENSION_NOUNS: DeclensionNoun[] = [
  {
    id: 'kniga',
    base: 'кни́га',
    meaningId: 'buku',
    gender: 'Feminin',
    animate: false,
    forms: {
      nom: { sg: 'кни́га', pl: 'кни́ги' },
      acc: { sg: 'кни́гу', pl: 'кни́ги' },
      gen: { sg: 'кни́ги', pl: 'книг' },
      dat: { sg: 'кни́ге', pl: 'кни́гам' },
      inst: { sg: 'кни́гой', pl: 'кни́гами' },
      prep: { sg: 'о кни́ге', pl: 'о кни́гах' },
    },
  },
  {
    id: 'drug',
    base: 'друг',
    meaningId: 'teman (laki-laki)',
    gender: 'Maskulin',
    animate: true,
    forms: {
      nom: { sg: 'друг', pl: 'друзья́' },
      acc: { sg: 'дру́га', pl: 'друзе́й' },
      gen: { sg: 'дру́га', pl: 'друзе́й' },
      dat: { sg: 'дру́гу', pl: 'друзья́м' },
      inst: { sg: 'дру́гом', pl: 'друзья́ми' },
      prep: { sg: 'о дру́ге', pl: 'о друзья́х' },
    },
  },
  {
    id: 'gorod',
    base: 'го́род',
    meaningId: 'kota',
    gender: 'Maskulin',
    animate: false,
    forms: {
      nom: { sg: 'го́род', pl: 'города́' },
      acc: { sg: 'го́род', pl: 'города́' },
      gen: { sg: 'го́рода', pl: 'городо́в' },
      dat: { sg: 'го́роду', pl: 'города́м' },
      inst: { sg: 'го́родом', pl: 'города́ми' },
      prep: { sg: 'в го́роде', pl: 'в города́х' },
    },
  },
  {
    id: 'okno',
    base: 'окно́',
    meaningId: 'jendela',
    gender: 'Netral',
    animate: false,
    forms: {
      nom: { sg: 'окно́', pl: 'о́кна' },
      acc: { sg: 'окно́', pl: 'о́кна' },
      gen: { sg: 'окна́', pl: 'о́кон' },
      dat: { sg: 'окну́', pl: 'о́кнам' },
      inst: { sg: 'окно́м', pl: 'о́кнами' },
      prep: { sg: 'на окне́', pl: 'на о́кнах' },
    },
  },
  {
    id: 'tetrad',
    base: 'тетра́дь',
    meaningId: 'buku tulis',
    gender: 'Feminin',
    animate: false,
    forms: {
      nom: { sg: 'тетра́дь', pl: 'тетра́ди' },
      acc: { sg: 'тетра́дь', pl: 'тетра́ди' },
      gen: { sg: 'тетра́ди', pl: 'тетра́дей' },
      dat: { sg: 'тетра́ди', pl: 'тетра́дям' },
      inst: { sg: 'тетра́дью', pl: 'тетра́дями' },
      prep: { sg: 'в тетра́ди', pl: 'в тетра́дях' },
    },
  },
];

// Verb Aspect Pairs (Mahir Level)
export interface VerbAspectPair {
  id: string;
  meaningId: string;
  impf: {
    inf: string;
    translit: string;
    presentYa: string;
    exampleRu: string;
    exampleId: string;
  };
  perf: {
    inf: string;
    translit: string;
    futureYa: string;
    exampleRu: string;
    exampleId: string;
  };
}

export const VERB_ASPECT_PAIRS: VerbAspectPair[] = [
  {
    id: 'read',
    meaningId: 'membaca',
    impf: {
      inf: 'чита́ть',
      translit: 'chitát’',
      presentYa: 'я чита́ю',
      exampleRu: 'Я чита́ю кни́гу ка́ждый ве́чер.',
      exampleId: 'Saya membaca buku setiap malam (proses / kebiasaan).',
    },
    perf: {
      inf: 'прочита́ть',
      translit: 'prachitát’',
      futureYa: 'я прочита́ю',
      exampleRu: 'Я уже́ прочита́л э́ту кни́гу до конца́.',
      exampleId: 'Saya sudah selesai membaca buku ini sampai habis (hasil tuntas).',
    },
  },
  {
    id: 'write',
    meaningId: 'menulis',
    impf: {
      inf: 'писа́ть',
      translit: 'pisát’',
      presentYa: 'я пишу́',
      exampleRu: 'Она́ до́лго писа́ла э́то письмо́.',
      exampleId: 'Dia menulis surat itu cukup lama (durasi proses).',
    },
    perf: {
      inf: 'написа́ть',
      translit: 'napisát’',
      futureYa: 'я напишу́',
      exampleRu: 'За́втра я обяза́тельно напишу́ отве́т.',
      exampleId: 'Besok saya pasti akan selesai menulis balasannya.',
    },
  },
  {
    id: 'do',
    meaningId: 'melakukan / membuat',
    impf: {
      inf: 'де́лать',
      translit: 'délat’',
      presentYa: 'я де́лаю',
      exampleRu: 'Что ты сейча́с де́лаешь?',
      exampleId: 'Apa yang sedang kamu lakukan sekarang?',
    },
    perf: {
      inf: 'сде́лать',
      translit: 'sdélat’',
      futureYa: 'я сде́лаю',
      exampleRu: 'Мы бы́стро сде́лали э́то зада́ние.',
      exampleId: 'Kami berhasil menyelesaikan tugas ini dengan cepat.',
    },
  },
  {
    id: 'speak',
    meaningId: 'berbicara / mengatakan',
    impf: {
      inf: 'говори́ть',
      translit: 'gavarít’',
      presentYa: 'я говорю́',
      exampleRu: 'Они́ хорошо́ говоря́т по-ру́сски.',
      exampleId: 'Mereka berbicara bahasa Rusia dengan baik (kemampuan/proses).',
    },
    perf: {
      inf: 'сказа́ть',
      translit: 'skazát’',
      futureYa: 'я скажу́',
      exampleRu: 'Он сказа́л спаси́бо и ушёл.',
      exampleId: 'Dia mengucapkan terima kasih lalu pergi (satu kali selesai).',
    },
  },
];

// Flashcards Deck
export interface FlashcardItem {
  id: string;
  level: 'A0' | 'A1' | 'A2' | 'B1' | 'B2';
  ru: string;
  translit: string;
  meaningId: string;
  category: string;
  exampleRu: string;
  exampleId: string;
}

export const FLASHCARDS: FlashcardItem[] = [
  { id: 'fc-1', level: 'A0', ru: 'Здра́вствуйте', translit: 'Zdrávstvuyte', meaningId: 'Halo / Selamat sejahtera (formal)', category: 'Sapaan', exampleRu: 'Здра́вствуйте, до́брый день!', exampleId: 'Halo, selamat siang!' },
  { id: 'fc-2', level: 'A0', ru: 'Приве́т', translit: 'Privét', meaningId: 'Halo / Hai (santai)', category: 'Sapaan', exampleRu: 'Приве́т, как дела́?', exampleId: 'Hai, apa kabar?' },
  { id: 'fc-3', level: 'A0', ru: 'Спаси́бо', translit: 'Spasíbo', meaningId: 'Terima kasih', category: 'Sopan Santun', exampleRu: 'Большо́е спаси́бо за по́мощь.', exampleId: 'Terima kasih banyak atas bantuannya.' },
  { id: 'fc-4', level: 'A0', ru: 'Пожа́луйста', translit: 'Pazhálusta', meaningId: 'Tolong / Sama-sama / Silakan', category: 'Sopan Santun', exampleRu: 'Да́йте, пожа́луйста, меню́.', exampleId: 'Tolong berikan menunya.' },
  { id: 'fc-5', level: 'A0', ru: 'Извини́те', translit: 'Izviníte', meaningId: 'Permisi / Maaf (formal)', category: 'Sopan Santun', exampleRu: 'Извини́те, где метро́?', exampleId: 'Permisi, di mana stasiun metro?' },
  { id: 'fc-6', level: 'A1', ru: 'Я не понима́ю', translit: 'Ya ne panimáyu', meaningId: 'Saya tidak mengerti', category: 'Frasa Kunci', exampleRu: 'Извини́те, я ещё пло́хо говорю́ и не понима́ю.', exampleId: 'Maaf, saya belum lancar bicara dan tidak mengerti.' },
  { id: 'fc-7', level: 'A1', ru: 'Ско́лько э́то сто́ит?', translit: 'Skól’ko éto stóit?', meaningId: 'Berapa harganya ini?', category: 'Belanja', exampleRu: 'Скажи́те, ско́лько сто́ит э́та кни́га?', exampleId: 'Beri tahu saya, berapa harga buku ini?' },
  { id: 'fc-8', level: 'A1', ru: 'Вре́мя', translit: 'Vrémya', meaningId: 'Waktu', category: 'Kata Benda', exampleRu: 'У меня́ сейча́с нет вре́мени.', exampleId: 'Saya tidak punya waktu sekarang.' },
  { id: 'fc-9', level: 'A2', ru: 'Вокза́л', translit: 'Vakzál', meaningId: 'Stasiun kereta api', category: 'Perjalanan', exampleRu: 'Наш по́езд отправля́ется с вокза́ла.', exampleId: 'Kereta kami berangkat dari stasiun.' },
  { id: 'fc-10', level: 'A2', ru: 'Обяза́тельно', translit: 'Abyazátel’no', meaningId: 'Pasti / Wajib / Tentu saja', category: 'Kata Keterangan', exampleRu: 'Я обяза́тельно приду́ за́втра.', exampleId: 'Saya pasti akan datang besok.' },
  { id: 'fc-11', level: 'B1', ru: 'Впечатле́ние', translit: 'Vpechatléniye', meaningId: 'Kesan', category: 'Abstrak', exampleRu: 'Э́тот фи́льм произвёл си́льное впечатле́ние.', exampleId: 'Film ini meninggalkan kesan yang kuat.' },
  { id: 'fc-12', level: 'B2', ru: 'Вдохнове́ние', translit: 'Vdakhnovéniye', meaningId: 'Inspirasi', category: 'Sastra', exampleRu: 'Путеше́ствия даря́т но́вое вдохнове́ние.', exampleId: 'Perjalanan menghadirkan inspirasi baru.' },
];

// Quiz Bank
export interface QuizQuestion {
  id: string;
  track: 'huruf' | 'baca' | 'tata_bahasa';
  level: string;
  prompt: string;
  audioWord?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_BANK: QuizQuestion[] = [
  {
    id: 'q1',
    track: 'huruf',
    level: 'A0',
    prompt: 'Manakah bunyi yang benar untuk huruf "Teman Palsu" Kiril Р р?',
    audioWord: 'Рука',
    options: ['Bunyi P seperti "pagi"', 'Bunyi R bergetar seperti "rumah"', 'Bunyi B seperti "buku"', 'Bunyi N seperti "nama"'],
    correctIndex: 1,
    explanation: 'Huruf Kiril "Р р" berbentuk seperti P Latin, namun berasal dari huruf Yunani Rho dan selalu berbunyi R bergetar.',
  },
  {
    id: 'q2',
    track: 'huruf',
    level: 'A0',
    prompt: 'Jika kamu melihat huruf sambung/kursif Rusia yang bentuknya mirip huruf "m" Latin, huruf cetak apakah itu sebenarnya?',
    options: ['М м', 'Ш ш', 'Т т', 'П п'],
    correctIndex: 2,
    explanation: 'Dalam kursif Rusia, huruf kecil "т" ditulis dengan tiga kaki menyerupai huruf "m" Latin, sedangkan "п" menyerupai "n" Latin!',
  },
  {
    id: 'q3',
    track: 'huruf',
    level: 'A0',
    prompt: 'Huruf apa yang selalu dibaca "kh" (seperti pada kata "khusus"), bukan "eks"?',
    audioWord: 'Хорошо',
    options: ['Х х', 'Ж ж', 'Ц ц', 'Щ щ'],
    correctIndex: 0,
    explanation: 'Huruf Kiril "Х х" (kha) berbentuk mirip X Latin, tetapi selalu berbunyi gesekan tenggorokan "kh".',
  },
  {
    id: 'q4',
    track: 'baca',
    level: 'A0+',
    prompt: 'Bagaimana cara baca alami kata "молоко́" menurut aturan tekanan kata (akanie)?',
    audioWord: 'молоко',
    options: ['mo-lo-ko', 'ma-la-KÓ', 'mó-lo-ka', 'ma-lÓ-ko'],
    correctIndex: 1,
    explanation: 'Tekanan kata berada di suku kata terakhir (-ко́). Dua huruf "о" sebelumnya tidak ditekan sehingga dibaca "a" → ma-la-KÓ.',
  },
  {
    id: 'q5',
    track: 'baca',
    level: 'A1',
    prompt: 'Mengapa kata "хлеб" (roti) terdengar seperti "khlep" saat diucapkan?',
    audioWord: 'хлеб',
    options: ['Karena huruf б salah cetak', 'Karena konsonan bersuara di akhir kata menjadi tak bersuara', 'Karena huruf е mengubah б menjadi п', 'Karena kata serapan Jerman'],
    correctIndex: 1,
    explanation: 'Aturan pengerasan konsonan akhir (оглушение): Б di akhir kata kehilangan getaran suara dan terdengar seperti П [p].',
  },
  {
    id: 'q6',
    track: 'baca',
    level: 'A1',
    prompt: 'Bagaimana pelafalan frasa tanya "Что э́то?"?',
    audioWord: 'Что это',
    options: ['chto é-to', 'shto é-ta', 'kto é-to', 'tshto yé-to'],
    correctIndex: 1,
    explanation: 'Kata "что" adalah pengecualian klasik yang dibaca "shto", dan "о" akhir pada "э́то" melemah menjadi "a".',
  },
  {
    id: 'q7',
    track: 'tata_bahasa',
    level: 'A2',
    prompt: 'Lengkapi kalimat dengan kasus Preposisional: "Я живу́ в ___." (Москва́)',
    audioWord: 'Я живу в Москве',
    options: ['Москва́', 'Москву́', 'Москве́', 'Москво́й'],
    correctIndex: 2,
    explanation: 'Untuk lokasi statis ("di Moskow"), kata benda feminin berakhiran -а berubah menjadi -е dalam kasus Preposisional: в Москве́.',
  },
  {
    id: 'q8',
    track: 'tata_bahasa',
    level: 'A2',
    prompt: 'Pilih bentuk Genitif untuk menyatakan ketiadaan: "У меня́ нет ___." (кни́га)',
    audioWord: 'У меня нет книги',
    options: ['кни́гу', 'кни́ги', 'кни́ге', 'кни́гой'],
    correctIndex: 1,
    explanation: 'Setelah kata "нет" (tidak ada), kata benda selalu memakai kasus Genitif. Кни́га → кни́ги.',
  },
  {
    id: 'q9',
    track: 'tata_bahasa',
    level: 'B1',
    prompt: 'Manakah kalimat yang memakai aspek Perfektif (menyatakan hasil tuntas)?',
    options: ['Я чита́ю кни́гу', 'Я прочита́л кни́гу', 'Я ка́ждый день чита́л', 'Мы говори́м по-ру́сски'],
    correctIndex: 1,
    explanation: '"Прочита́ть" (lampau: прочита́л) adalah bentuk Perfektif dari "чита́ть", yang menekankan bahwa buku selesai dibaca sampai tuntas.',
  },
];
