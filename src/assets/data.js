import BlogImg1 from '../assets/blog-section-1.png'
import BlogImg2 from '../assets/blog-section-2.png'
import BlogImg3 from '../assets/blog-section-3.png'

export const menu = [
  { path: "/", name: "Ana səhifə" },
  { path: "/about", name: "Haqqımızda" },
  { path: "/services", name: "Xidmətlər" },
  { path: "/psychologists", name: "Mütəxəssislər" },
  { path: "/tests", name: "Testlər" },
  { path: "/blog", name: "Blog" },
  { path: "/contact", name: "Əlaqə" }
];

export const services = [
  {
    id: 1,
    title: "Fərdi Psixologiya",
    description: "Şəxsi problemləriniz üçün",
  },
  {
    id: 2,
    title: "Ailə Terapiyası",
    description: "Ailə münasibətlərini gücləndirin",
  },
  {
    id: 3,
    title: "Uşaq Psixologiyası",
    description: "Uşaqlarınızın inkişafı üçün",
  },
  {
    id: 4,
    title: "Loqopediya",
    description: "Nitq problemlərinin həlli",
  },
  {
    id: 5,
    title: "Duyğu Bütünləşməsi",
    description: "Duyğu sisteminin inkişafı",
  },
  {
    id: 6,
    title: "Refleksologiya",
    description: "Fiziki və emosional balans",
  },
];


export const therapists = [
  {
    name: "Dr. Leyla Əliyeva",
    specialty: "Klinik Psixoloq",
    rating: 4.9,
    experience: 12,
    isCertified: true
  },
  {
    name: "Dr. Leyla Əliyeva",
    specialty: "Klinik Psixoloq",
    rating: 4.9,
    experience: 12,
    isCertified: true
  },
  {
    name: "Dr. Leyla Əliyeva",
    specialty: "Klinik Psixoloq",
    rating: 4.9,
    experience: 12,
    isCertified: true
  },
  {
    name: "Dr. Leyla Əliyeva",
    specialty: "Klinik Psixoloq",
    rating: 4.9,
    experience: 12,
    isCertified: true
  },
  {
    name: "Dr. Leyla Əliyeva",
    specialty: "Klinik Psixoloq",
    rating: 4.9,
    experience: 12,
    isCertified: true
  },
  {
    name: "Dr. Leyla Əliyeva",
    specialty: "Klinik Psixoloq",
    rating: 4.9,
    experience: 12,
    isCertified: true
  },
  {
    name: "Dr. Leyla Əliyeva",
    specialty: "Klinik Psixoloq",
    rating: 4.9,
    experience: 12,
    isCertified: true
  },
  {
    name: "Dr. Leyla Əliyeva",
    specialty: "Klinik Psixoloq",
    rating: 4.9,
    experience: 12,
    isCertified: true
  }
];

export const tests = [
  {
    title: "Stress Səviyyəsi Testi",
    description: "Stress səviyyənizi qiymətləndirin və idarəetmə yollarını öyrənin",
    duration: "5 dəqiqə",
    questions: 15,
    isFree: true
  },
  {
    title: "Depressiya Testi",
    description: "Emosional vəziyyətinizi yoxlayın və dəstək ehtiyacınızı müəyyənləşdirin",
    duration: "5 dəqiqə",
    questions: 15,
    isFree: true
  },
  {
    title: "Narahatlıq Testi",
    description: "Narahatlıq səviyyənizi ölçün və sakitləşmə üsullarını kəşf edin",
    duration: "5 dəqiqə",
    questions: 15,
    isFree: true
  }
];

export const blogs = [
  {
    id: 1,
    image: BlogImg1,
    category: "Psixoloji Sağlamlıq",
    date: "15 Aprel 2026",
    title: "Uşaqlarla Effektiv Ünsiyyət",
    description:
      "Valideynlər üçün uşaqlarla sağlam əlaqə qurmaq və onları başa düşmək yolları",
    link: "#",
  },
  {
    id: 2,
    image: BlogImg2,
    category: "Psixoloji Sağlamlıq",
    date: "15 Aprel 2026",
    title: "Streslə Necə Mübarizə Aparmaq Olar?",
    description:
      "Gündelik həyatda stresslə başa çıxmaq üçün effektiv metodlar və praktiki məsləhətlər",
    link: "#",
  },
  {
    id: 3,
    image: BlogImg3,
    category: "Psixoloji Sağlamlıq",
    date: "15 Aprel 2026",
    title: "Özünə İnam və Özünü Qəbul",
    description:
      "Özünəinamı artırmaq və özünü olduğu kimi qəbul etməyin əhəmiyyəti",
    link: "#",
  },
];

export const terapefts = [
  'Hamısı',
  'Psixoloq',
  'Psixopedaqoq',
  'Loqoped',
  'Duyu bütünləmə',
  'Refleksoloq'
]

export const psychologyTests = [
  {
    id: 1,
    title: "Stress Testi",
    description: "Stress səviyyənizi ölçün və tövsiyələr alın",
    duration: "5 dəqiqə",
    questions: "15 sual",
    free: true,
    path: "/tests/stress-test",
  },
  {
    id: 2,
    title: "Depressiya Testi",
    description: "Depressiya əlamətlərini müəyyən edin",
    duration: "5 dəqiqə",
    questions: "15 sual",
    free: true,
    path: "/tests/depressiya-testi",
  },
  {
    id: 3,
    title: "Təşviş Testi",
    description: "Təşviş pozğunluğu riskini qiymətləndirin",
    duration: "5 dəqiqə",
    questions: "15 sual",
    free: true,
    path: "/tests/tesvis-testi",
  },
  {
    id: 4,
    title: "Emosional Zəka Testi",
    description: "Emosional zəka səviyyənizi ölçün",
    duration: "5 dəqiqə",
    questions: "15 sual",
    free: true,
    path: "/tests/emosional-zeka-testi",
  },
  {
    id: 5,
    title: "Depressiya Testi",
    description: "Depressiya əlamətlərini müəyyən edin",
    duration: "5 dəqiqə",
    questions: "15 sual",
    free: true,
    path: "/tests/depressiya-testi-2",
  },
  {
    id: 6,
    title: "Təşviş Testi",
    description: "Təşviş pozğunluğu riskini qiymətləndirin",
    duration: "5 dəqiqə",
    questions: "15 sual",
    free: true,
    path: "/tests/tesvis-testi-2",
  },
];