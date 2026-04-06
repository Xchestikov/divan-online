import { BlogPost, CompanyAdvantage, MainCategory, Product, Promotion, Review, SeoPage, SofaType } from "@/lib/types";

export const SITE_NAME = "divan-online";
export const SITE_URL = "https://divan-online.ru";

export const NAV_LINKS = [
  { label: "Диваны", href: "/catalog?category=Диваны" },
  { label: "Кресла", href: "/catalog?category=Кресла" },
  { label: "Пуфы", href: "/catalog?category=Пуфы" },
  { label: "Гостиные", href: "/catalog?category=Гостиные" },
  { label: "Спальни", href: "/catalog?category=Спальни" },
  { label: "Товары для дома", href: "/catalog?category=Товары%20для%20дома" },
  { label: "Акции", href: "/#sale" },
  { label: "Блог", href: "/blog" },
];

export const MAIN_CATEGORIES: MainCategory[] = [
  "Диваны",
  "Кресла",
  "Пуфы",
  "Гостиные",
  "Спальни",
  "Товары для дома",
];

export const SOFA_TYPES: SofaType[] = [
  "Прямой",
  "Угловой с оттоманкой",
  "Угловой классический",
  "П-образный",
  "Модульный",
];

export const MECHANISMS = ["Еврокнижка", "Пантограф", "Дельфин", "Аккордеон", "Без механизма"];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "milan-pryamoy",
    name: "Диван Milan прямой",
    category: "Диваны",
    sofaType: "Прямой",
    isHit: true,
    price: 58990,
    oldPrice: 66990,
    size: "220x95 см",
    colors: ["Бежевый", "Графит", "Оливковый"],
    materials: ["Велюр", "Рогожка"],
    mechanism: "Еврокнижка",
    inStock: true,
    rating: 4.8,
    reviewsCount: 126,
    shortDescription: "Комфортный прямой диван с вместительным коробом для белья.",
    description:
      "Milan создан для ежедневного отдыха и сна. Глубокая посадка, износостойкая ткань и надежный механизм раскладывания делают модель универсальным решением для квартиры.",
    specs: [
      { label: "Ширина", value: "220 см" },
      { label: "Глубина", value: "95 см" },
      { label: "Спальное место", value: "200x145 см" },
      { label: "Каркас", value: "Березовая фанера" },
    ],
    image: "/images/sofa-1.svg",
    gallery: ["/images/sofa-1.svg", "/images/sofa-2.svg", "/images/sofa-3.svg"],
  },
  {
    id: "p2",
    slug: "nord-ottomanka",
    name: "Диван Nord с оттоманкой",
    category: "Диваны",
    sofaType: "Угловой с оттоманкой",
    isHit: true,
    isSale: true,
    price: 82990,
    oldPrice: 91990,
    size: "270x170 см",
    colors: ["Серый", "Синий", "Молочный"],
    materials: ["Шенилл", "Велюр"],
    mechanism: "Дельфин",
    inStock: true,
    rating: 4.9,
    reviewsCount: 85,
    shortDescription: "Угловой диван с оттоманкой и мягкими подлокотниками.",
    description:
      "Nord отлично подходит для семейной гостиной. Удобная оттоманка и широкое спальное место обеспечивают комфорт каждый день.",
    specs: [
      { label: "Ширина", value: "270 см" },
      { label: "Глубина", value: "170 см" },
      { label: "Спальное место", value: "225x150 см" },
      { label: "Наполнение", value: "ППУ HR" },
    ],
    image: "/images/sofa-2.svg",
    gallery: ["/images/sofa-2.svg", "/images/sofa-4.svg", "/images/sofa-1.svg"],
  },
  {
    id: "p3",
    slug: "atlas-klassik",
    name: "Диван Atlas угловой",
    category: "Диваны",
    sofaType: "Угловой классический",
    price: 76990,
    oldPrice: 82990,
    size: "255x165 см",
    colors: ["Бордовый", "Серый", "Бежевый"],
    materials: ["Велюр", "Экокожа"],
    mechanism: "Пантограф",
    inStock: true,
    rating: 4.7,
    reviewsCount: 74,
    shortDescription: "Классический угловой диван с выразительным силуэтом.",
    description:
      "Atlas сочетает мягкую посадку и аккуратный дизайн. Модель впишется в современный интерьер и выдержит активную эксплуатацию.",
    specs: [
      { label: "Ширина", value: "255 см" },
      { label: "Глубина", value: "165 см" },
      { label: "Спальное место", value: "210x145 см" },
      { label: "Нагрузка", value: "до 240 кг" },
    ],
    image: "/images/sofa-3.svg",
    gallery: ["/images/sofa-3.svg", "/images/sofa-2.svg", "/images/sofa-5.svg"],
  },
  {
    id: "p4",
    slug: "orion-p-obrazny",
    name: "Диван Orion П-образный",
    category: "Диваны",
    sofaType: "П-образный",
    isSale: true,
    price: 112990,
    oldPrice: 129990,
    size: "340x185 см",
    colors: ["Светло-серый", "Терракотовый"],
    materials: ["Шенилл", "Велюр"],
    mechanism: "Без механизма",
    inStock: false,
    rating: 4.9,
    reviewsCount: 42,
    shortDescription: "Премиальный П-образный диван для большой гостиной.",
    description:
      "Orion создаёт центр притяжения в интерьере. Широкие модули и глубокая посадка рассчитаны на большую семью и гостей.",
    specs: [
      { label: "Ширина", value: "340 см" },
      { label: "Глубина", value: "185 см" },
      { label: "Посадочных мест", value: "6-7" },
      { label: "Каркас", value: "Массив + фанера" },
    ],
    image: "/images/sofa-4.svg",
    gallery: ["/images/sofa-4.svg", "/images/sofa-6.svg", "/images/sofa-2.svg"],
  },
  {
    id: "p5",
    slug: "frame-modulny",
    name: "Диван Frame модульный",
    category: "Диваны",
    sofaType: "Модульный",
    isHit: true,
    price: 94990,
    size: "310x180 см",
    colors: ["Сливочный", "Оранжевый", "Серый"],
    materials: ["Букле", "Велюр"],
    mechanism: "Без механизма",
    inStock: true,
    rating: 4.8,
    reviewsCount: 63,
    shortDescription: "Модульная система, которую можно перестраивать под интерьер.",
    description:
      "Frame позволяет менять конфигурацию: добавляйте пуфы, угловые и прямые модули. Идеально для гибких пространств.",
    specs: [
      { label: "Ширина", value: "310 см" },
      { label: "Глубина", value: "180 см" },
      { label: "Модулей", value: "4" },
      { label: "Чехлы", value: "Съемные" },
    ],
    image: "/images/sofa-5.svg",
    gallery: ["/images/sofa-5.svg", "/images/sofa-1.svg", "/images/sofa-6.svg"],
  },
  {
    id: "p6",
    slug: "luna-armchair",
    name: "Кресло Luna",
    category: "Кресла",
    price: 28990,
    size: "96x92 см",
    colors: ["Лавандовый", "Бежевый", "Синий"],
    materials: ["Велюр"],
    mechanism: "Без механизма",
    inStock: true,
    rating: 4.6,
    reviewsCount: 31,
    shortDescription: "Компактное кресло для зоны чтения.",
    description:
      "Luna дополняет диваны коллекции и добавляет уют в интерьер благодаря обволакивающей спинке.",
    specs: [
      { label: "Ширина", value: "96 см" },
      { label: "Глубина", value: "92 см" },
      { label: "Высота", value: "85 см" },
      { label: "Каркас", value: "Фанера" },
    ],
    image: "/images/armchair-1.svg",
    gallery: ["/images/armchair-1.svg", "/images/sofa-3.svg"],
  },
  {
    id: "p7",
    slug: "puff-sphere",
    name: "Пуф Sphere",
    category: "Пуфы",
    price: 9990,
    size: "55x55 см",
    colors: ["Оранжевый", "Песочный", "Серый"],
    materials: ["Рогожка", "Букле"],
    mechanism: "Без механизма",
    inStock: true,
    rating: 4.7,
    reviewsCount: 18,
    shortDescription: "Легкий пуф для гостиной и спальни.",
    description:
      "Sphere используется как подставка для ног, дополнительное сиденье и стильный акцент.",
    specs: [
      { label: "Диаметр", value: "55 см" },
      { label: "Высота", value: "42 см" },
      { label: "Вес", value: "4.5 кг" },
      { label: "Наполнение", value: "ППУ" },
    ],
    image: "/images/puff-1.svg",
    gallery: ["/images/puff-1.svg", "/images/armchair-1.svg"],
  },
  {
    id: "p8",
    slug: "living-room-set-neo",
    name: "Гостиная Neo",
    category: "Гостиные",
    price: 124990,
    oldPrice: 139990,
    size: "Комплект 5 модулей",
    colors: ["Дуб белый", "Графит"],
    materials: ["ЛДСП", "МДФ"],
    mechanism: "Без механизма",
    inStock: true,
    rating: 4.5,
    reviewsCount: 12,
    shortDescription: "Комплект мебели для гостиной в сканди-стиле.",
    description:
      "Neo включает тумбу под ТВ, стеллаж, витрину и полки. Отлично сочетается с мягкой мебелью коллекции.",
    specs: [
      { label: "Комплектация", value: "Тумба, стеллаж, витрина, 2 полки" },
      { label: "Материал фасада", value: "МДФ" },
      { label: "Фурнитура", value: "С доводчиками" },
      { label: "Гарантия", value: "24 месяца" },
    ],
    image: "/images/living-1.svg",
    gallery: ["/images/living-1.svg", "/images/sofa-2.svg"],
  },
  {
    id: "p9",
    slug: "bedroom-set-aurora",
    name: "Спальня Aurora",
    category: "Спальни",
    price: 139990,
    size: "Кровать 160x200 + шкаф + тумбы",
    colors: ["Белый", "Орех"],
    materials: ["МДФ", "ЛДСП", "Ткань"],
    mechanism: "Без механизма",
    inStock: false,
    rating: 4.8,
    reviewsCount: 14,
    shortDescription: "Готовое решение для современной спальни.",
    description:
      "Aurora сочетает мягкое изголовье, вместительный шкаф и прикроватные тумбы в едином стиле.",
    specs: [
      { label: "Размер кровати", value: "160x200 см" },
      { label: "Шкаф", value: "220x240 см" },
      { label: "Тумбы", value: "2 шт" },
      { label: "Гарантия", value: "24 месяца" },
    ],
    image: "/images/bedroom-1.svg",
    gallery: ["/images/bedroom-1.svg", "/images/living-1.svg"],
  },
  {
    id: "p10",
    slug: "home-decor-lamp",
    name: "Торшер Loft",
    category: "Товары для дома",
    price: 11990,
    size: "Высота 165 см",
    colors: ["Черный", "Белый"],
    materials: ["Металл", "Текстиль"],
    mechanism: "Без механизма",
    inStock: true,
    rating: 4.4,
    reviewsCount: 21,
    shortDescription: "Акцентный торшер для уютного вечернего света.",
    description:
      "Loft хорошо смотрится рядом с диваном и креслом, создавая мягкий локальный свет для чтения.",
    specs: [
      { label: "Высота", value: "165 см" },
      { label: "Мощность", value: "до 60 Вт" },
      { label: "Цоколь", value: "E27" },
      { label: "Материал", value: "Металл" },
    ],
    image: "/images/home-1.svg",
    gallery: ["/images/home-1.svg", "/images/sofa-5.svg"],
  },
];

export const PROMOTIONS: Promotion[] = [
  {
    id: "sale-spring",
    title: "Весенняя распродажа до -30%",
    text: "Скидка на диваны и кресла до конца месяца. Бесплатная доставка по Москве.",
    expiresAt: "2026-05-01T21:00:00+03:00",
  },
  {
    id: "installment",
    title: "Рассрочка 0%",
    text: "Оформите покупку в рассрочку до 12 месяцев без переплат.",
    expiresAt: "2026-06-15T21:00:00+03:00",
  },
];

export const ADVANTAGES: CompanyAdvantage[] = [
  {
    title: "Собственное производство",
    description: "Контролируем качество на каждом этапе и гибко настраиваем конфигурации.",
  },
  {
    title: "Доставка и подъем",
    description: "Привезем мебель в удобный день и поднимем в квартиру.",
  },
  {
    title: "Гарантия 24 месяца",
    description: "Официальная гарантия на каркас, механизм и основные материалы.",
  },
  {
    title: "Подбор под интерьер",
    description: "Поможем выбрать ткань, цвет и размер через квиз или консультацию.",
  },
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Мария",
    city: "Москва",
    rating: 5,
    text: "Диван Nord очень удобный, доставили вовремя, сборка заняла 20 минут.",
  },
  {
    id: "r2",
    name: "Илья",
    city: "Санкт-Петербург",
    rating: 5,
    text: "Понравился выбор тканей и внятная консультация. Заказ оформили быстро.",
  },
  {
    id: "r3",
    name: "Ольга",
    city: "Казань",
    rating: 4,
    text: "Брали модульный Frame. Удобно, что можно менять расположение секций.",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "b1",
    slug: "kak-vybrat-divan",
    title: "Как выбрать диван: 7 критериев без ошибок",
    excerpt: "Разбираем форму, размер, ткань, механизм и бюджет, чтобы диван радовал много лет.",
    image: "/images/blog-1.svg",
    publishedAt: "2026-03-02",
    readTime: "7 мин",
    sections: [
      {
        heading: "Определите сценарий использования",
        level: 2,
        content:
          "Если диван нужен для ежедневного сна, выбирайте модели с надежным механизмом и ровным спальным местом. Для гостиной важнее посадка и модульность.",
      },
      {
        heading: "Снимите точные замеры",
        level: 2,
        content:
          "Измерьте не только место установки, но и проходы, лифт, дверные проемы. Это избавит от проблем в день доставки.",
      },
      {
        heading: "Выберите ткань под ритм жизни",
        level: 3,
        content:
          "Семьям с детьми подойдут практичные ткани с легкой чисткой. Для акцентных интерьеров можно взять фактурное букле.",
      },
    ],
    relatedProductSlugs: ["milan-pryamoy", "nord-ottomanka", "frame-modulny"],
  },
  {
    id: "b2",
    slug: "uglovoy-ili-pryamoy",
    title: "Угловой или прямой диван: что выбрать",
    excerpt: "Сравниваем два формата по площади комнаты, комфорту и количеству посадочных мест.",
    image: "/images/blog-2.svg",
    publishedAt: "2026-03-14",
    readTime: "6 мин",
    sections: [
      {
        heading: "Когда лучше прямой диван",
        level: 2,
        content:
          "Прямые модели универсальны: их проще переставлять, они легче адаптируются к разным планировкам.",
      },
      {
        heading: "Плюсы угловых моделей",
        level: 2,
        content:
          "Угловой диван дает больше посадочных мест и визуально зонирует пространство в кухне-гостиной.",
      },
      {
        heading: "Как принять решение",
        level: 3,
        content:
          "Ориентируйтесь на привычки семьи: для частых гостей и больших комнат чаще выигрывает угловая конструкция.",
      },
    ],
    relatedProductSlugs: ["atlas-klassik", "nord-ottomanka", "milan-pryamoy"],
  },
  {
    id: "b3",
    slug: "divan-dlya-malenkoy-kvartiry",
    title: "Лучшие диваны для маленькой квартиры",
    excerpt: "Какие габариты и механизмы помогут сэкономить пространство без потери комфорта.",
    image: "/images/blog-3.svg",
    publishedAt: "2026-03-28",
    readTime: "5 мин",
    sections: [
      {
        heading: "Компактные размеры и светлые ткани",
        level: 2,
        content:
          "Для небольших комнат выбирайте диваны до 230 см шириной и нейтральные оттенки, чтобы интерьер выглядел легче.",
      },
      {
        heading: "Механизм для ежедневного сна",
        level: 2,
        content:
          "Еврокнижка и пантограф часто оказываются наиболее практичными в ограниченном пространстве.",
      },
      {
        heading: "Хранение внутри дивана",
        level: 3,
        content:
          "Короб для белья и модули хранения помогают разгрузить шкафы и сохранить порядок.",
      },
    ],
    relatedProductSlugs: ["milan-pryamoy", "luna-armchair", "puff-sphere"],
  },
];

export const SEO_PAGES: SeoPage[] = [
  {
    slug: "/",
    title: "Купить диван в интернет-магазине divan-online",
    description: "Диваны, кресла и мебель для дома с доставкой. Каталог, акции, блог и быстрый заказ.",
  },
  {
    slug: "/catalog",
    title: "Каталог диванов и мебели",
    description: "Прямые, угловые, П-образные и модульные диваны. Фильтры по цене, цвету, материалу и наличию.",
  },
  {
    slug: "/blog",
    title: "Блог о выборе мебели",
    description: "Советы по выбору дивана, подбору размеров и уходу за тканями. Экспертные статьи и подборки.",
  },
  {
    slug: "/account",
    title: "Личный кабинет",
    description: "История заказов, избранные товары и личные данные пользователя.",
  },
];

export const COMPANY_SEO_TEXT =
  "divan-online рф — интернет-магазин мебели с упором на диваны для современных квартир. У нас вы можете выбрать прямые, угловые, П-образные и модульные модели, сравнить ткани и механизмы, оформить заказ онлайн и получить консультацию по подбору под интерьер. Мы развиваем блог с полезными материалами, чтобы покупатели принимали решение быстрее и увереннее.";

export function getProductBySlug(slug: string) {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getBlogBySlug(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getProductsByIds(ids: string[]) {
  return PRODUCTS.filter((product) => ids.includes(product.slug));
}

export function getFeaturedProducts() {
  return PRODUCTS.filter((product) => product.isHit || product.category === "Диваны").slice(0, 8);
}
