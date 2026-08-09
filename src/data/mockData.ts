import { Category, Lecture, NewsAlert, PhotoCard } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'iraq',
    name: 'ولاية العراق',
    iconName: 'MapPin',
    count: 142,
    description: 'إصدارات وتقارير ومواد ولاية العراق.',
    color: 'emerald',
  },
  {
    id: 'sham',
    name: 'ولاية الشام',
    iconName: 'MapPin',
    count: 210,
    description: 'إصدارات وتقارير ومواد ولاية الشام.',
    color: 'amber',
  },
  {
    id: 'misr',
    name: 'ولاية مصر',
    iconName: 'MapPin',
    count: 185,
    description: 'إصدارات وتقارير ومواد ولاية مصر.',
    color: 'teal',
  },
  {
    id: 'africa',
    name: 'ولاية افريقيا',
    iconName: 'Globe',
    count: 98,
    description: 'إصدارات وتقارير ومواد ولاية افريقيا.',
    color: 'indigo',
  },
  {
    id: 'libya',
    name: 'ولاية ليبيا',
    iconName: 'MapPin',
    count: 164,
    description: 'إصدارات وتقارير ومواد ولاية ليبيا.',
    color: 'rose',
  },
  {
    id: 'others',
    name: 'ولايات اخرى',
    iconName: 'Compass',
    count: 310,
    description: 'إصدارات وتقارير الولايات الأخرى.',
    color: 'blue',
  },
];

export const LECTURES: Lecture[] = [];

export const BREAKING_NEWS: NewsAlert[] = [
  {
    id: 'news-1',
    title: 'صحيفة النبأ - العدد الجديد: صدور التقارير العلمية الخاصة بتأصيل قضايا العقيدة والأحكام',
    summary: 'أصدرت صحيفة النبأ عددها الجديد الذي يتضمن مقالات منهجية وتحليلات شرعية موسعة لكبار العلماء مع إتاحة التحميل المباشر.',
    fullContent: 'تعلن صحيفة النبأ عن صدور عددها الجديد الشامل لمجموعة من المقالات العلمية والافتتاحيات التأصيلية في العقيدة والفقه. يشتمل العدد على تقارير تفصيلية وقراءات منهجية في كتب السلف، إضافة إلى إتاحة ملفات العدد للتنزيل والحفظ الأوفلاين.',
    timestamp: 'منذ 15 دقيقة',
    isUrgent: true,
    category: 'إصدار صحيفة النبأ',
    source: 'صحيفة النبأ الرسمية',
  },
  {
    id: 'news-2',
    title: 'صحيفة النبأ: إتاحة ملفات PDF والصوتيات المرافقة للعدد للتحميل المباشر',
    summary: 'تم توفير جميع مواد ومقالات صحيفة النبأ بصيغ صوتية عالية النقاوة ومعالجة بنظام الأوفلاين التلقائي.',
    fullContent: 'في إطار حرص صحيفة النبأ على إيصال المحتوى العلمى الأصيل للجميع، أصبحت كافة مواد الصحيفة متاحة للاستماع والتحميل المباشر ضمن تطبيق غرباء، مع حفظ كامل للبيانات وتسهيل الوصول إليها دون الحاجة لاتصال بالإنترنت.',
    timestamp: 'منذ ساعة',
    isUrgent: true,
    category: 'تقارير النبأ',
    source: 'صحيفة النبأ الرسمية',
  },
  {
    id: 'news-3',
    title: 'صحيفة النبأ - ملف خاص: قراءة منهجية في كتب الرقائق وتزكية النفوس',
    summary: 'ينشر قسم البحوث بفرع الصحيفة ملفاً شاملاً يعتني بآفات القلوب وسبل النجاة في زمن الفتن.',
    fullContent: 'يتناول هذا الملف الخاص الصادر عن صحيفة النبأ أهم القواعد الإيمانية والتربوية المستنبطة من القرآن والسنة لتزكية النفوس ومداواة القلوب، مع دراسة تطبيقية لأحوال السلف في الخلوات والعبادات.',
    timestamp: 'منذ 3 ساعات',
    isUrgent: false,
    category: 'ملف علمي',
    source: 'صحيفة النبأ الرسمية',
  },
];

export interface MediaItem {
  id: string;
  title: string;
  sectionId: 'furqan' | 'ajnad' | 'hayat' | 'shield' | 'himmah';
  sectionName: string;
  category: string;
  imageUrl: string;
  videoUrl?: string;
  sources?: { qualityLabel: string; url: string; isDefault?: boolean }[];
  mediaType: 'video' | 'audio' | 'publication' | 'infographic';
  downloadsCount: number;
  tags: string[];
  description: string;
  publishDate: string;
  fileSize: string;
  duration?: string;
}

export const MEDIA_SECTIONS = [
  {
    id: 'furqan',
    name: 'مؤسسة الفرقان للإعلام',
    subtitle: 'الكلمات الرسمية والبيانات المنهجية والمرئية',
    icon: 'Tv',
    description: 'المؤسسة الرسمية المختصة بنشر الخطابات والبيانات المرئية والصوتية لعلماء الأمة.',
  },
  {
    id: 'ajnad',
    name: 'مؤسسة أجناد للإنتاج الصوتي',
    subtitle: 'التلاوات الخاشعة والأناشيد الصوتية النقية',
    icon: 'Volume2',
    description: 'المؤسسة المتخصصة في تسجيل وتوزيع الإصدارات الصوتية، التلاوات، والمواد الإيمانية.',
  },
  {
    id: 'hayat',
    name: 'مركز الحياة الإعلامي',
    subtitle: 'التقارير الميدانية والمواد المترجمة والوثائقية',
    icon: 'Film',
    description: 'المركز المتخصص في التقارير المصورة والأفلام الوثائقية والترجمات متعددة اللغات.',
  },
  {
    id: 'shield',
    name: 'مؤسسة الدرع السني',
    subtitle: 'الأبحاث والدراسات والمواد العلمية والإنتاج المنهجي',
    icon: 'Shield',
    description: 'المؤسسة المتخصصة بنشر المواد العلمية، الإصدارات المرئية، والتأصيل المنهجي.',
  },
];

export const MEDIA_FOUNDATIONS_DATA: MediaItem[] = [];

export interface HimmahBagItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  downloadsCount: number;
  tags: string[];
  description: string;
  publishDate: string;
  filesize: string;
  fileurl: string;
}

export const HIMMAH_BAG_DATA: HimmahBagItem[] = [
  {
    id: 'himmah-1',
    title: 'كتاب التوحيد',
    category: 'العقيدة والتوحيد',
    imageUrl: 'https://images.unsplash.com/photo-1590076175571-4b5459efb08c?auto=format&fit=crop&q=80&w=800',
    downloadsCount: 11200,
    tags: ['الهمة', 'حقيبة المسلم', 'عقيدة', 'التوحيد'],
    description: 'مطوية ودليل شامل يجمع أصول العقيدة الإسلامية الصحيحة وبيان التوحيد بأسلوب ميسر للطباعة والقراءة.',
    publishDate: '2026-08-01',
    filesize: '12 ميجابايت',
    fileurl: '/shakh.pdf',
  },
  {
    id: 'himmah-2',
    title: 'إنفوجرافيك تعليمي: ملخص أحكام الطهارة والصلاة بالدليل',
    category: 'الفقه والأحكام',
    imageUrl: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&q=80&w=800',
    downloadsCount: 9400,
    tags: ['الهمة', 'حقيبة المسلم', 'إنفوجرافيك', 'الفقه', 'الصلاة'],
    description: 'لوحة إرشادية بصرية توضح شروط وواجبات الصلاة وأحكام الطهارة وفق الأدلة الشرعية الموثقة.',
    publishDate: '2026-07-25',
    filesize: '18 ميجابايت',
    fileurl: '/',
  },
  {
    id: 'himmah-3',
    title: 'تفسير وتدبر سور الجزء الأخير من القرآن الكريم',
    category: 'التفسير وعلوم القرآن',
    imageUrl: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&q=80&w=800',
    downloadsCount: 14200,
    tags: ['الهمة', 'حقيبة المسلم', 'تفسير', 'القرآن'],
    description: 'كتيب دعوي يحتوي على معاني وغريب كلمات القران ومختصر تفاسير السلف الصالح.',
    publishDate: '2026-08-03',
    filesize: '15 ميجابايت',
    fileurl: '/',
  },
  {
    id: 'himmah-4',
    title: 'خلاصة السيرة النبوية وأحداث الغزوات المباركة',
    category: 'السيرة النبوية والتاريخ',
    imageUrl: 'https://images.unsplash.com/photo-1542816417-0983cbe82752?auto=format&fit=crop&q=80&w=800',
    downloadsCount: 18500,
    tags: ['الهمة', 'سيرة', 'تاريخ', 'حقيبة المسلم'],
    description: 'مطوية وجداول معالم السيرة النبوية العطرة وحياة الصحابة الكرام رضي الله عنهم.',
    publishDate: '2026-07-18',
    filesize: '24 ميجابايت',
    fileurl: '/',
  },
  {
    id: 'himmah-5',
    title: 'رسالة تزكية النفوس ومداواة أمراض القلوب',
    category: 'الرقائق وأعمال القلوب',
    imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&q=80&w=800',
    downloadsCount: 16300,
    tags: ['الهمة', 'الرقائق', 'موعظة', 'القلوب'],
    description: 'بطاقات وكتيبات إيمانية ترقق القلوب وتحث على الاستغفار والذكر والعبادة.',
    publishDate: '2026-08-04',
    filesize: '10 ميجابايت',
    fileurl: '/',
  },
  {
    id: 'himmah-6',
    title: 'دليل الفتاوى الشرعية والمسائل المعاصرة للمسلم',
    category: 'الفتاوى والمسائل المعاصرة',
    imageUrl: 'https://images.unsplash.com/photo-1590076175571-4b5459efb08c?auto=format&fit=crop&q=80&w=800',
    downloadsCount: 12900,
    tags: ['الهمة', 'فتاوى', 'نوازل', 'حقيبة المسلم'],
    description: 'مجموعة إجابات فقهية موثقة تنظم المعاملات اليومية والنوازل الفقهية.',
    publishDate: '2026-08-05',
    filesize: '16 ميجابايت',
    fileurl: '/',
  },
];

export interface SpokespersonStatement {
  id: string;
  title: string;
  spokespersonName: string;
  category: 'كلمة صوتية' | 'بيان رسمي' | 'تصريح صحفي' | 'كلمة مرئية';
  imageUrl: string;
  audioUrl?: string;
  videoEmbedUrl?: string;
  duration?: string;
  publishDate: string;
  viewsCount: number;
  description: string;
  fullText: string;
  fileSize?: string;
}

export const SPOKESPERSON_DATA: SpokespersonStatement[] = [
  {
    id: 'spokes-1',
    title: 'ابشر يا تاريخ الفخر',
    spokespersonName: 'المتحدث الرسمي',
    category: 'كلمة صوتية',
    imageUrl: 'https://images.unsplash.com/photo-1542816417-0983cbe82752?auto=format&fit=crop&q=80&w=800',
    audioUrl: 'my-ah.mp3',
    duration: '38:15',
    publishDate: '2026-08-04',
    viewsCount: 42100,
    description: 'كلمة صوتية هامة تتضمن توجيهات منهجية ورسائل موجهة لأبناء الأمة الإسلامية وتأكيد الثبات واليقين.',
    fullText: 'الحمد لله رب العالمين والصلة والسلام على نبينا محمد وعلى آله وصحبه أجمعين. أما بعد، فإن هذه الكلمة الرسمية تأتي لتأكيد أصول الثبات ومتابعة السير على منهج الحق والرشاد، وحث المسلمين على التكاتف وإشاعة الخير والنور...',
    fileSize: '35 ميجابايت',
  },
  {
    id: 'spokes-2',
    title: 'بيان هام من المتحدث الرسمي حول التطورات والأحداث الأخيرة',
    spokespersonName: 'المتحدث الرسمي',
    category: 'بيان رسمي',
    imageUrl: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&q=80&w=800',
    publishDate: '2026-07-29',
    viewsCount: 28900,
    description: 'توضيح رسمي يحلل الوقائع الميدانية ويبين الموقف الشرعي والتنظيمي تجاه الأحداث الجارية.',
    fullText: 'بيان رسمي صادر عن المتحدث الرسمي: نوضح فيه كافة الحقائق المتعلقة بالمستجدات الأخيرة، مع التأكيد على الالتزام الكامل بالأحكام الشرعية والمصلحة العامة، ورد الشبهات والأقاويل العارية عن الصحة...',
    fileSize: '5 ميجابايت',
  },
  {
    id: 'spokes-3',
    title: 'كلمة مرئية: "وَعْدَ اللَّهِ لَا يُخْلِفُ اللَّهُ وَعْدَهُ" - رسالة توجيهية',
    spokespersonName: 'المتحدث الرسمي',
    category: 'كلمة مرئية',
    imageUrl: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&q=80&w=800',
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=meditative-islamic-melody-11352.mp3',
    duration: '45:20',
    publishDate: '2026-07-15',
    viewsCount: 61400,
    description: 'إصدار مرئي عالي الدقة يتناول بشائر النصر والتمكين وتذكير القلوب بعظمة الله تعالى ورعايته.',
    fullText: 'تستعرض الكلمة المرئية دلائل الحق وضرورة الالتزام بالعهد والصبر على المشاق واستثمار الأوقات في طاعة الله والإصلاح...',
    fileSize: '210 ميجابايت',
  },
  {
    id: 'spokes-4',
    title: 'تصريح صحفي رسمي ورسالة موجهة لوسائل الإعلام كافة',
    spokespersonName: 'المتحدث الرسمي',
    category: 'تصريح صحفي',
    imageUrl: 'https://images.unsplash.com/photo-1590076175571-4b5459efb08c?auto=format&fit=crop&q=80&w=800',
    publishDate: '2026-07-02',
    viewsCount: 19500,
    description: 'تصريح صحفي مقتضب ينفي فيه المتحدث الشائعات المغرضة ويدعو لتحري الدقة والأمانة في نقل الأخبار.',
    fullText: 'تصريح صحفي: ينفي المتحدث الرسمي بشكل قاطع كافة الأنباء المتداولة خارج القنوات الرسمية المعتمَدة، ويكرر الدعوة لاستسقاء المعلومات من مصادرها الأصلية الموثوقة.',
    fileSize: '3 ميجابايت',
  },
];

export const PHOTO_CARDS: PhotoCard[] = [
  {
    id: 'photo-1',
    title: 'بطاقة دعوية: العزلة في زمن الفتن - طوبى للغرباء',
    category: 'بطاقات دعوية',
    imageUrl: 'https://images.unsplash.com/photo-1542816417-0983cbe82752?auto=format&fit=crop&q=80&w=800',
    downloadsCount: 1420,
    tags: ['الغرباء', 'حديث نبوي', 'تصميم إسلامي', 'بطاقات'],
    description: 'بطاقة عالية الدقة تحتوي على الحديث الشريف: "بدأ الإسلام غريباً وسيعود كما بدأ غريباً فطوبى للغرباء" بتصميم إسلامي فاخر.',
  },
];
