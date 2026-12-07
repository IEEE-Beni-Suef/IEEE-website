# 🗂️ دليل هيكلة المشروع — IEEE BNS Website

> **الدليل ده لمين؟** لأي حد في التيم، قديم أو جديد، عايز يعرف: إحنا شغالين بإيه، كل حاجة مكانها فين، ولما يعمل ملف جديد يحطه فين ويسميه إزاي.
>
> **الخطة التفصيلية للنقل (ملف ملف + كل الأرقام المقاسة):** [`refactor-plan.md`](./refactor-plan.md)

**المحتوى**

1. الـ Tech Stack
2. الصورة الكبيرة: الموقع متقسم لإيه
3. الهيكلة الحالية ومشاكلها
4. الهيكلة الجديدة
5. القاعدة الذهبية: الملف ده يروح فين؟
6. شكل الصفحة: Page ← Sections ← Components
7. صفحات الداشبورد
8. طبقة الداتا: `features/`
9. الصور والملفات الـ static
10. قواعد التسمية
11. قواعد كتابة الكود
12. مقارنة: القديم والجديد
13. الأداء: قواعد ثابتة
14. أدوات تريحنا كـ developers

---

## 1. الـ Tech Stack

| الطبقة | الأداة | الإصدار | بنستخدمها في إيه |
|---|---|---|---|
| UI | React | 19 | الواجهة |
| Framework + Routing | React Router v7 (framework mode) | 7.7 | الراوتنج و SSR، وشغال فوق Vite |
| Build | Vite | 6 | الـ dev server والـ build |
| Language | TypeScript | 5.8 | `strict: true` |
| Styling | Tailwind CSS v4 | 4.1 | الإعدادات CSS-first جوا `app/app.css` |
| Server state | TanStack Query | 5 | جلب الداتا من الـ API والكاش |
| HTTP | Axios | 1.11 | `apiClient` ومعاه interceptor للـ refresh token |
| Forms | react-hook-form + Zod | 7 / 4 | الفورمز والـ validation |
| Animation | framer-motion | 12 | الحركات |
| Carousel | Swiper | 12 | سلايدر اللجان |
| Icons | lucide-react | 0.5 | الأيقونات |
| Toasts | react-hot-toast | 2 | رسائل النجاح والخطأ |
| Markdown | react-markdown + remark-gfm | 10 / 4 | ردود الشات بوت |
| AI Chatbot | @gradio/client | 1.17 | بيكلم Space على Hugging Face |
| Global state | Redux Toolkit | 2 | ⚠️ مستخدم بس للـ theme، والـ theme نفسه متقفل (مرشح للحذف) |
| UI kit | MUI + Emotion | 9 / 11 | ⚠️ مستخدم في زرار toggle واحد بس (مرشح للحذف) |
| Backend | .NET API منفصل | — | `https://ieee.runasp.net/api` |
| Deploy | Docker | — | `npm ci` ثم `react-router-serve` |

```bash
npm run dev        # تشغيل الـ dev server
npm run build      # build للـ production
npm run start      # تشغيل الـ build
npm run typecheck  # الفحص الوحيد حالياً (مفيش tests ولا linter)
```

---

## 2. الصورة الكبيرة: الموقع متقسم لإيه

الموقع عبارة عن **3 أجزاء**، وكل جزء له شكل ثابت بيلف صفحاته:

| الجزء | الصفحات | الشكل الثابت (Layout) |
|---|---|---|
| 🌍 الموقع العام | `/` و `/about` و `/events` و `/articles` و `/article/:id` و `/committees` | Navbar + Footer + Chatbot |
| 🔐 الدخول | `/login` و `/register` | بانر على الشمال وفورم على اليمين |
| 📊 الداشبورد | `/dashboard/*` | Sidebar + Topbar، والمحتوى بيتغير حسب الـ role |

والداتا بتيجي من الـ backend كده:

```
الصفحة ─► Hook (React Query) ─► API function ─► apiClient (Axios) ─► .NET Backend
              ▲                                                        │
              └──────────────── cache لمدة 5 دقايق ◄────────────────────┘
```

الهيكلة الجديدة مبنية على الـ 3 أجزاء دول، وعلى إن الداتا بتاعة كل كيان (events, committees, …) في مكان واحد.

---

## 3. الهيكلة الحالية ومشاكلها

```
IEEE-website/
├── app/
│   ├── root.tsx              # providers + إخفاء الـ Navbar بـ if على الـ pathname
│   ├── routes.ts             # خريطة الـ URLs
│   ├── routes/               # 8 صفحات عامة + protected/ فيها صفحات الداشبورد
│   │   ├── home.tsx          # ⚠️ بيستورد routes تانية كأنها sections
│   │   ├── commitees.tsx     # ⚠️ اسم غلط، وهو صفحة و section في نفس الوقت
│   │   ├── sponsors.tsx      # ⚠️ مش route أصلاً (مش متسجل)، ده section
│   │   └── protected/        # ⚠️ صفحات من 450 لـ 750 سطر
│   ├── components/           # ⚠️ 207 ملف: landing وداشبورد ومشترك، كله مخلوط
│   │   ├── home/             # ⚠️ نص sections الـ home هنا والنص التاني برا
│   │   ├── WhoWeAre/ OurJourney/ Ambassadors/ …   # sections الـ home كفولدرات في الجذر
│   │   ├── Dashboard/ Committees/ events/ categories/ Email/ Meetings/ Tasks/ Users/ …
│   │   ├── ChatBot/ + Chatbot.tsx   # ⚠️ نفس الاسم بحروف كابيتال مختلفة
│   │   └── 18 ملف سايبين في الجذر (Navbar, Modal, UsersModal, ApproveModal, …)
│   ├── hooks/useApi.ts       # ⚠️ 661 سطر: كل الـ hooks لكل الكيانات
│   ├── lib/api.ts            # ⚠️ 1184 سطر: كل الـ endpoints
│   ├── utils/                # lists.ts, schemas.ts, utile.ts, navigation.ts
│   ├── types/                # ⚠️ index.d.ts (ملف .d.ts مش بيتعمله type-check)
│   ├── store/                # Redux للـ theme بس (والـ theme متقفل)
│   ├── context/ config/ data/
│   └── assets/               # ⚠️ 90 MB صور PNG
├── public/                   # ⚠️ أسماء فيها مسافات + نسخة 5 MB مكررة
├── hooks/ services/ pages/   # ⚠️ legacy shims محدش بيستخدمها
├── react-router-0.cpuprofile # ⚠️ ملف 8 MB اتعمله commit بالغلط
├── tailwind.config.ts        # ⚠️ Tailwind v4 مش بيقراه أصلاً
└── package-lock.json + yarn.lock   # ⚠️ package managers اتنين
```

**أهم المشاكل بالأرقام** (التفاصيل كلها في `refactor-plan.md`):

1. **مفيش قاعدة لـ "الملف ده يروح فين"**: الـ 12 حتة اللي بتكوّن الـ home متوزعين على 9 فولدرات جوا `components/`، غير `routes/` و `data/`.
2. **ملفات ضخمة مش متقسمة**: 60 ملف فوق 200 سطر، و19 ملف فوق 350 سطر. أكبرهم `dashboard.events.tsx` بـ 753 سطر.
3. **كود مكرر**: 9 نسخ من `getInitials`، و9 كروت إحصائيات، و7 success modals، و6 confirm modals، وأكتر من 10 section headers شبه بعض. وكمان 51 ملف كاتبين الـ overlay بتاعهم بنفسهم (`fixed inset-0`)، مع إن فيه `Modal.tsx` مشترك.
4. **كود ميت**: 29 ملف (2,486 سطر) محدش بيستخدمهم، وفوقهم 13 ملف متوقفين (Tasks/Settings).
5. **routes بتستورد routes**: `home.tsx` بيستورد `commitees.tsx` و `sponsors.tsx`.
6. **تسمية مش موحدة**: فولدرات PascalCase وفولدرات lowercase جنب بعض، وأخطاء إملائية (`commitees` و `Sponser` و `Swipper` و `Ambassdors` و `utile` و `backgroud`)، ومسافات جوا أسماء الصور (`IEEE BNS DARK .png`).
7. **طبقة الداتا في ملفين عملاقين**، وفيهم 7 endpoints متكتبين مرتين بأسماء مختلفة.
8. **الصور**: 93 MB، والصفحة الرئيسية لوحدها بتشاور على 59 صورة مجموعها 87 MB.
9. **ألوان مكتوبة يدوي**: `[#xxxxxx]` اتكررت 1,654 مرة (178 لون مختلف)، مع إن الـ design tokens موجودة.
10. **الـ layouts متعملة بـ if**: الـ Footer موجود في الـ home بس، و3 صفحات داشبورد (`_index` و `meetings` و `profile`) مش ملفوفة بـ `ProtectedRoute`.

---

## 4. الهيكلة الجديدة

القاعدة كلها في جملة واحدة:

> **حط الحاجة جنب المكان اللي بيستخدمها، وطلّعها لفوق بس لما أكتر من مكان يحتاجها.** (Colocation)

```
app/
├── root.tsx                 # <html> + <AppProviders> وبس
├── routes.ts                # فهرس الموقع: كل URL قدامه ملف الصفحة بتاعه
│
├── layouts/                 # 🧱 الشكل الثابت اللي بيلف الصفحات (فيه <Outlet/>)
│   ├── public/              #    Navbar + Footer + Chatbot
│   ├── auth/                #    بانر الدخول + الفورم
│   └── dashboard/           #    Sidebar + Topbar + حماية الـ auth مرة واحدة
│
├── pages/                   # 📄 كل صفحة فولدر: Page ← sections ← components
│   ├── home/
│   ├── about/
│   ├── committees/
│   ├── events/
│   ├── articles/
│   ├── article-details/
│   ├── auth/                #    login/ و register/
│   └── dashboard/           #    overview/ users/ committees/ articles/ events/
│                            #    event-categories/ meetings/ emails/ sponsors/ profile/
│
├── features/                # 🧠 الداتا والمنطق لكل كيان: API + hooks + types + schemas
│   ├── auth/  users/  committees/  articles/  article-categories/
│   ├── events/  event-categories/  meetings/  sponsors/  emails/
│   └── dashboard-stats/  chatbot/
│
├── components/              # 🧩 مكونات عامة مش تبع صفحة ولا كيان
│   ├── ui/                  #    Button, Modal, StatCard, Pagination, SectionHeader, …
│   ├── form/                #    FormInput, FormSelect, TagInput, …
│   └── icons/               #    أيقونات مش موجودة في lucide (Google, Microsoft, Sparkle)
│
├── data/                    # 📝 محتوى ثابت بيتغير كل سيزون (البورد، السفراء، فريق الموقع، …)
├── constants/               # 🔢 ثوابت: roles, form options
├── hooks/                   # 🪝 hooks عامة: useDisclosure, usePagination, useDebounce, useHashScroll
├── providers/               # 🔌 AppProviders (React Query + Toaster + Intro)
├── lib/                     # ⚙️ إعداد المكتبات: api-client, query-client, navigation
├── utils/                   # 🛠️ دوال صغيرة pure: format-date, get-initials, seo
├── types/                   # 🏷️ types عامة + global.d.ts
├── styles/                  # 🎨 app.css (Tailwind + @theme) + animations.css
└── assets/                  # 🖼️ brand/ + illustrations/ + images/ (WebP)

public/                      # الحاجات اللي لازم يبقى ليها URL ثابت بس: favicon, og-image, robots.txt
```

### كل فولدر بيتحط فيه إيه

| الفولدر | بيتحط فيه | ممنوع يتحط فيه | مثال |
|---|---|---|---|
| `routes.ts` | ربط كل URL بملف الصفحة | أي UI | `route("about", "pages/about/AboutPage.tsx")` |
| `layouts/` | اللي بيلف أكتر من صفحة | محتوى صفحة معينة | `layouts/public/PublicLayout.tsx` |
| `pages/<page>/` | كل اللي الصفحة دي بس بتستخدمه | حاجة بتستخدمها صفحة تانية | `pages/home/sections/hero/` |
| `features/<entity>/` | API + hooks + types + schemas للكيان، ومعاها components بتستخدمها أكتر من صفحة | UI خاص بصفحة واحدة | `features/events/events.queries.ts` |
| `components/ui/` | مكونات عامة ملهاش علاقة بأي كيان | أي API call أو منطق خاص بكيان | `components/ui/Pagination.tsx` |
| `data/` | نصوص وصور ثابتة (مش جاية من الـ API) | داتا جاية من الـ backend | `data/high-board.ts` |
| `constants/` | قيم ثابتة بيستخدمها الكود | محتوى بيتعرض للزوار | `constants/roles.ts` |
| `hooks/` | hooks عامة بتشتغل في أي مكان | hooks بتجيب داتا كيان (مكانها `features/`) | `hooks/usePagination.ts` |
| `lib/` | إعداد مكتبات خارجية | منطق الصفحات | `lib/api-client.ts` |
| `utils/` | دوال pure صغيرة | أي حاجة فيها JSX أو API | `utils/format-date.ts` |

---

## 5. القاعدة الذهبية: الملف ده يروح فين؟

```
الملف الجديد ده…
│
├─ بيلف أكتر من صفحة (Navbar, Sidebar, Footer)؟ ───────────────► layouts/
│
├─ بتستخدمه صفحة واحدة بس؟ ─────────────────────────────────────► pages/<الصفحة>/
│     ├─ بلوك كبير من الصفحة؟                ► sections/
│     ├─ مودال؟                              ► modals/
│     ├─ قطعة صغيرة بتتكرر جوا الصفحة دي؟    ► components/
│     └─ state أو منطق؟                       ► hooks/
│
├─ بتستخدمه أكتر من صفحة، وليه علاقة بكيان (event, committee, …)؟ ► features/<الكيان>/components/
│
├─ بتستخدمه أكتر من صفحة، وملوش علاقة بأي كيان (زرار، مودال، pagination)؟ ► components/ui/
│
├─ API call أو useQuery أو zod schema أو type لكيان؟ ──────────► features/<الكيان>/
│
└─ نص أو صورة ثابتة بتتغير كل سيزون؟ ─────────────────────────► data/ + assets/images/
```

**قواعد الـ imports** (دي اللي بتحمي الهيكلة إنها متبوظش تاني):

1. ✅ الـ `pages` تقدر تستورد من: `features` و `components` و `hooks` و `utils` و `data` و `constants`.
2. ❌ صفحة متستوردش من فولدر صفحة تانية. لو محتاج حاجة من صفحة تانية، انقلها لفوق (`features` أو `components`).
3. ❌ `components/ui` متستوردش من `features` ولا من `pages`، عشان تفضل عامة.
4. ❌ محدش يستورد ملف الصفحة (`XxxPage.tsx`) غير `routes.ts`.

```
routes.ts ──► layouts / pages ──► features ──► lib
                    │                 │
                    └──► components/ui ◄┘     (كله يقدر يستخدم ui، وui متستخدمش حد)
```

---

## 6. شكل الصفحة: Page ← Sections ← Components

### رأيي في فكرتك

فكرتك كانت: `components/landing/<section>/<components>`، وفولدر `sections/` تجمع فيه الـ sections، والصفحة تبقى مجموعة sections.

**الفكرة الأساسية صح**، وهي أهم تعديل محتاجينه: الصفحة تتكون من sections، والـ section يتكون من components صغيرة، وكل حاجة تتجمع حسب الصفحة. محتاجة بس 4 تعديلات:

| فكرتك | التعديل | ليه |
|---|---|---|
| `sections/` فولدر لوحده و `components/landing/<section>/` فولدر تاني | الـ section وقطعه يبقوا **في فولدر واحد**: `pages/home/sections/hero/` | عشان متضطرش تفتح فولدرين علشان تشتغل على section واحد |
| `components/` فيها فولدرات بأسماء الصفحات | `components/` يبقى فيها **المشترك بس**، واللي تبع صفحة يتحط جوا `pages/<page>/` | عشان `components/` متتحولش تاني لمكان بنرمي فيه كل حاجة |
| — | طبقة `features/` للـ API والـ hooks والـ types | نفس الداتا (events, committees, sponsors) بيستخدمها الموقع العام والداشبورد |
| `landing` | `home` | يبقى نفس اسم الـ URL ونفس اسم الصفحة |

### مثال كامل: الصفحة الرئيسية

```
pages/home/
├── HomePage.tsx                    # meta + ترتيب الـ sections بس (حوالي 40 سطر)
└── sections/
    ├── hero/
    │   ├── HeroSection.tsx         # التخطيط والـ state بس
    │   ├── HeroText.tsx            # العنوان والوصف
    │   ├── HeroActions.tsx         # الزرارين
    │   └── HeroVisual.tsx          # الصورة والدواير المتحركة
    ├── who-we-are/
    │   ├── WhoWeAreSection.tsx
    │   ├── WhoWeAreContent.tsx
    │   └── WhoWeAreStats.tsx
    ├── our-journey/
    │   ├── OurJourneySection.tsx
    │   ├── SeasonTabs.tsx
    │   ├── SeasonStepper.tsx
    │   └── SeasonDetailsCard.tsx
    ├── achievements/               # AchievementsSection, AchievementCard
    ├── ambassadors/                # AmbassadorsSection, ConnectionBanner, AmbassadorsCarousel,
    │                               # AmbassadorCard, AmbassadorLightbox
    ├── about-ieee/                 # AboutIeeeSection, AboutFeatureCard
    ├── events-highlights/          # EventsHighlightsSection, EventHighlightCard
    ├── our-community/              # OurCommunitySection, CommunityCard
    ├── committees/                 # CommitteesSection ← بيستخدم features/committees/components/CommitteesShowcase
    ├── website-team/               # WebsiteTeamSection, WebsiteTeamCard
    ├── high-board/                 # HighBoardSection, BoardMemberCard
    └── sponsors/                   # SponsorsSection ← بيستخدم features/sponsors/components/SponsorCard
```

ملف الصفحة بيبقى فهرس بس:

```tsx
// app/pages/home/HomePage.tsx
import type { Route } from "./+types/HomePage";
import { buildMeta } from "~/utils/seo";
import { HeroSection } from "./sections/hero/HeroSection";
import { WhoWeAreSection } from "./sections/who-we-are/WhoWeAreSection";
import { OurJourneySection } from "./sections/our-journey/OurJourneySection";
// … باقي الـ sections

export const meta: Route.MetaFunction = () =>
  buildMeta({
    title: "IEEE BNS - Beni Suef University Student Branch",
    description: "Join IEEE BNS - Connecting students with technology …",
  });

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhoWeAreSection />
      <OurJourneySection />
      <AchievementsSection />
      <AmbassadorsSection />
      <EventsHighlightsSection />
      <OurCommunitySection />
      <CommitteesSection />
      <WebsiteTeamSection />
      <HighBoardSection />
      <SponsorsSection />
    </>
  );
}
```

> الـ `Footer` مش هيبقى هنا، هيبقى في `PublicLayout` فيظهر في كل الصفحات العامة. وتاج الـ `<section id="…">` يفضل جوا الـ section نفسه عشان لينكات `/#section-id` تفضل شغالة.

والـ section بيرتب قطعه وماسك الـ state بتاعه:

```tsx
// app/pages/home/sections/our-journey/OurJourneySection.tsx
import { useState } from "react";
import { SectionHeader } from "~/components/ui/SectionHeader";
import { journeySeasons } from "~/data/journey";
import { SeasonTabs } from "./SeasonTabs";
import { SeasonStepper } from "./SeasonStepper";
import { SeasonDetailsCard } from "./SeasonDetailsCard";

export function OurJourneySection() {
  const [activeId, setActiveId] = useState(journeySeasons[0].id);
  const season = journeySeasons.find((s) => s.id === activeId) ?? journeySeasons[0];

  return (
    <section id="our-journey" className="py-24">
      <SectionHeader eyebrow="Our Journey" title="…" subtitle="…" />
      <SeasonTabs seasons={journeySeasons} activeId={activeId} onChange={setActiveId} />
      <div className="grid gap-8 md:grid-cols-12">
        <SeasonStepper season={season} className="md:col-span-4" />
        <SeasonDetailsCard season={season} className="md:col-span-8" />
      </div>
    </section>
  );
}
```

**قاعدة الـ section:** الـ section مسؤول عن التخطيط والـ state بتاعه، والقطع الصغيرة بتاخد props وتعرض وبس. والمحتوى الثابت (النصوص والصور) جاي من `data/`.

### ربط الصفحات والـ layouts في `routes.ts`

بدل ما `root.tsx` يخبي الـ Navbar بـ `if (pathname...)`، بنستخدم **layout routes** بتاعة React Router:

```ts
// app/routes.ts
import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  // 🌍 الموقع العام: Navbar + Footer + Chatbot
  layout("layouts/public/PublicLayout.tsx", [
    index("pages/home/HomePage.tsx"),
    route("about", "pages/about/AboutPage.tsx"),
    route("committees", "pages/committees/CommitteesPage.tsx"),
    route("events", "pages/events/EventsPage.tsx"),
    route("articles", "pages/articles/ArticlesPage.tsx"),
    route("article/:id", "pages/article-details/ArticleDetailsPage.tsx"),
  ]),

  // 🔐 الدخول: بانر + فورم
  layout("layouts/auth/AuthLayout.tsx", [
    route("login", "pages/auth/login/LoginPage.tsx"),
    route("register", "pages/auth/register/RegisterPage.tsx"),
  ]),

  // 📊 الداشبورد: Sidebar + Topbar + حماية الـ auth
  route("dashboard", "layouts/dashboard/DashboardLayout.tsx", [
    index("pages/dashboard/overview/DashboardOverviewPage.tsx"),
    route("users", "pages/dashboard/users/DashboardUsersPage.tsx"),
    route("profile", "pages/dashboard/profile/DashboardProfilePage.tsx"),
    route("committees", "pages/dashboard/committees/DashboardCommitteesPage.tsx"),
    route("articles", "pages/dashboard/articles/DashboardArticlesPage.tsx"),
    route("meetings", "pages/dashboard/meetings/DashboardMeetingsPage.tsx"),
    route("emails", "pages/dashboard/emails/DashboardEmailsPage.tsx"),
    route("events", "pages/dashboard/events/DashboardEventsPage.tsx"),
    route("categories", "pages/dashboard/event-categories/DashboardEventCategoriesPage.tsx"),
    route("sponsors", "pages/dashboard/sponsors/DashboardSponsorsPage.tsx"),
  ]),
] satisfies RouteConfig;
```

```tsx
// app/layouts/dashboard/DashboardLayout.tsx
export default function DashboardLayout() {
  return (
    <RequireAuth>                {/* مرة واحدة هنا، ومفيش صفحة هتتنسي */}
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <DashboardTopbar />
          <main className="flex-1 overflow-y-auto p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </RequireAuth>
  );
}
```

> صفحات الداشبورد اسمها بيبدأ بـ `Dashboard` (`DashboardEventsPage`) عشان متتلخبطش مع الصفحة العامة اللي ليها نفس الاسم (`EventsPage`) لما تفتح الملفين في الـ editor.

---

## 7. صفحات الداشبورد

صفحات الداشبورد بتمشي على نفس الفكرة، بس هي "تطبيق" أكتر من كونها landing، فبيبقى فيها مودالز و hooks:

```
pages/dashboard/<page>/
├── Dashboard<Name>Page.tsx   # بيجمع الـ sections والمودالز (أقل من 100 سطر)
├── sections/                 # البلوكات الكبيرة: Header, Stats, Toolbar, Table, Sidebar
├── components/               # قطع صغيرة بتتكرر جوا الصفحة دي (EventRow, …)
├── modals/                   # المودالز بتاعة الصفحة دي بس
└── hooks/                    # state الصفحة: الفلاتر، الـ pagination، أنهي مودال مفتوح
```

> لو الـ section ملف واحد خليه ملف (`sections/EventsHeader.tsx`). لو أكتر من ملف اعمله فولدر باسمه (`sections/views/…`).

### مثال: صفحة الـ Events في الداشبورد (حالياً ملف واحد 753 سطر)

```
pages/dashboard/events/
├── DashboardEventsPage.tsx         # حوالي 80 سطر
├── sections/
│   ├── EventsHeader.tsx            # العنوان + زرار "Create Event"
│   ├── EventsStats.tsx             # 5 × <StatCard />
│   ├── EventsToolbar.tsx           # البحث + الفلاتر + تبديل طريقة العرض
│   ├── EventsSidebar.tsx           # الويدجتس اللي على اليمين
│   └── views/
│       ├── EventsListView.tsx
│       ├── EventsKanbanView.tsx
│       └── EventsCalendarView.tsx
├── components/
│   └── EventRow.tsx
├── modals/
│   ├── EditEventModal.tsx
│   ├── EventDetailsModal.tsx
│   └── manage-registrations/       # ManageRegistrationsModal + الجدول + الإحصائيات
└── hooks/
    ├── useEventsFilters.ts         # البحث والفلاتر والـ pagination
    └── useEventsModals.ts          # أنهي مودال مفتوح
```

> فيه مودالين بيعملوا event جديد: `events/CreateEventModal` (صفحة الـ events) و `Dashboard/Modals/EventModal` (الـ overview). بعد ما يتدمجوا في مودال واحد، الصفحتين هيستخدموه، فمكانه `features/events/components/create-event/` (القاعدة الذهبية، نقطة 3).

### المودالز: state واحدة بدل 10

حالياً `HighBoardDashboard.tsx` فيه 10 `useState` للمودالز بس. الأحسن:

```ts
type OverviewModal =
  | { type: "add-user" }
  | { type: "edit-member"; member: Member }
  | { type: "meeting-details"; meeting: Meeting }
  | null;

const [modal, setModal] = useState<OverviewModal>(null);

// فتح:  setModal({ type: "edit-member", member })
// عرض: {modal?.type === "edit-member" && <EditMemberModal member={modal.member} onClose={() => setModal(null)} />}
```

مودال واحد بس يقدر يكون مفتوح، والـ TypeScript بيضمن إن كل مودال واخد الداتا بتاعته.

---

## 8. طبقة الداتا: `features/`

كل كيان ليه فولدر، وجواه 4 ملفات ثابتة:

```
features/events/
├── events.api.ts        # الـ axios calls             (كانت في lib/api.ts)
├── events.queries.ts    # useQuery و useMutation       (كانت في hooks/useApi.ts)
├── events.schemas.ts    # zod schemas                  (كانت في utils/schemas.ts)
├── events.types.ts      # الـ types                     (كانت في types/*.ts)
└── components/          # (لو فيه) components بيستخدمها أكتر من صفحة
```

```ts
// features/events/events.api.ts — نفس أسلوب eventsApi الموجود دلوقتي (أنضف أسلوب في المشروع)
import { apiClient } from "~/lib/api-client";
import { extractArrayData } from "~/lib/extract-array-data";
import type { ApiEvent, CreateEventPayload } from "./events.types";

const EVENTS = "/events";

export const eventsApi = {
  getAll: () => apiClient.get(EVENTS).then((r) => extractArrayData<ApiEvent>(r.data)),
  create: (payload: CreateEventPayload) => apiClient.post(EVENTS, payload).then((r) => r.data),
  delete: (id: string) => apiClient.delete(`${EVENTS}/${id}`),
};
```

```ts
// features/events/events.queries.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { eventsApi } from "./events.api";

export const eventsKeys = {
  all: ["events"] as const,
  detail: (id: string) => ["events", id] as const,
};

export function useEvents() {
  return useQuery({ queryKey: eventsKeys.all, queryFn: eventsApi.getAll });
}

export function useCreateEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: eventsApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: eventsKeys.all }),
  });
}
```

**3 قواعد للداتا:**

1. **دالة واحدة لكل endpoint.** حالياً فيه 7 endpoints متكتبين مرتين (`createMeeting` و `apiCreateMeeting`، و `addUser` و `createUser`، …). ولما يبقى فيه نسختين بـ query keys مختلفة، الـ mutation بتحدّث key واحد والشاشة التانية بتفضل عارضة داتا قديمة.
2. **الـ query keys جوا `xxxKeys` في نفس الفولدر**، مفيش strings متكررة في المشروع.
3. **الـ errors تتعالج مرة واحدة** في الـ response interceptor بتاع `lib/api-client.ts`، بدل الـ `try/catch` اللي متكرر 54 مرة في `lib/api.ts`.

| Feature | محتواه |
|---|---|
| `auth/` | login, register, refresh، و `useAuth` (cookies)، و `RequireAuth` (بدل `ProtectedRoute`)، و `RequireRole` |
| `users/` | CRUD للأعضاء + approve/activate |
| `committees/` | CRUD للجان + `CommitteesShowcase` (بيستخدمه الـ home وصفحة `/committees`) |
| `articles/` | المقالات + الـ subsections + `ArticleCard` (العام) + `ArticleFormModal` |
| `article-categories/` | تصنيفات المقالات (`/Category` القديم) |
| `events/` | الإيفنتس + `create-event/` wizard |
| `event-categories/` | تصنيفات الإيفنتس (`/categories` الـ GUID-based) |
| `meetings/` | الاجتماعات والحضور + `MeetingFormModal` |
| `sponsors/` | الرعاة + `SponsorCard` (بيستخدمه الـ home والداشبورد) |
| `emails/` | إرسال الإيميلات |
| `dashboard-stats/` | `/Dashboard/stats` و `/Dashboard/activities` |
| `chatbot/` | الـ Gradio client + `ChatbotLauncher` + `ChatWindow` |

> ⚠️ فيه نوعين **مختلفين** من الـ "categories" في المشروع: تصنيفات المقالات وتصنيفات الإيفنتس. لازم أسماءهم توضح ده (`article-categories` و `event-categories`).

---

## 9. الصور والملفات الـ static

### القواعد

1. **كل الصور جوا `app/assets/` وبتتعمل import.** كده Vite بيدي كل صورة اسم فيه hash فتتكيش في المتصفح للأبد، ولو path غلط الـ build هو اللي بيفشل، مش الصورة اللي تختفي من الموقع وهو live.
2. **`public/` للحاجات اللي محتاجة URL ثابت بس:** `favicon.ico` و `og-image.jpg` (لمشاركة السوشيال) و `robots.txt`.
3. **الصيغة WebP بجودة حوالي 78**، والمقاس الأقصى ضعف المقاس اللي بيتعرض بيه. اللوجوهات والأيقونات SVG، بشرط تكون vector حقيقي مش PNG مدفون جوا SVG.
4. **حدود الحجم:** الصورة الشخصية أقل من 150 KB، والخلفية أقل من 300 KB، والأيقونة أقل من 30 KB.
5. **كل ملف في `data/` ليه فولدر صور بنفس الاسم:** `data/ambassadors.ts` ↔ `assets/images/ambassadors/`.
6. **التسمية:** إنجليزي، حروف صغيرة، kebab-case، من غير مسافات: `vice-chairman.webp`.
7. **أي `<img>`** لازم يبقى فيه `alt` و `width` و `height` و `loading="lazy"` و `decoding="async"`. صورة الـ hero بس تاخد `fetchPriority="high"` بدل `lazy`.

### الشكل الجديد

```
app/assets/
├── brand/               # ieee-logo.svg, ieee-bns-logo-light.svg, ieee-bns-logo-dark.svg
├── illustrations/       # auth-illustration.svg, register-illustration.svg, dashboard-illustration.svg
└── images/
    ├── home/            # hero.webp, who-we-are.webp, about-ieee-bg.webp
    ├── committees/      # ai.webp, astronomy.webp, backend.webp, cyber-security.webp, …
    ├── chapters/        # cs-icon.svg, cs-bg.webp, aess-icon.svg, …, wie-bg.webp
    ├── events/          # time.webp, rym.webp, entrepreneurship-week.webp
    ├── ambassadors/     # abdelrhman-hafez.webp, ali-wasel.webp, ali-wasel-2.webp, …
    ├── high-board/      # chairman.webp, vice-chairman.webp, secretary.webp, treasurer.webp, webmaster.webp
    ├── website-team/    # youssef-alaa.webp, ahmed-el-banna.webp, …
    ├── sponsors/        # hashtag.webp, sarapops.webp, techine.webp
    └── placeholders/    # avatar.webp, image.webp, empty-state.webp
public/
├── favicon.ico
├── og-image.jpg
└── robots.txt
```

### إزاي تحول صورة

```bash
# ImageMagick (شغال على Windows و Linux و Mac): يصغرها لحد 800px ويحولها WebP
magick "Committees/AI.png" -resize "800x800>" -quality 78 committees/ai.webp
```

ولصورة واحدة بسرعة من المتصفح: [squoosh.app](https://squoosh.app).

> **مقاس فعلاً:** صورة `Committees/AI.png` كانت 5,150 KB وبقت 34 KB. ولما حولنا الـ 67 صورة كلهم، الحجم نزل من **93 MB لـ 2.1 MB**.

### كل سيزون (تسليم التيم الجديد)

1. حدّث الملف في `data/` (مثلاً `data/high-board.ts`).
2. حط الصور الجديدة WebP في الفولدر اللي بنفس الاسم (`assets/images/high-board/`).
3. امسح صور السيزون اللي فات من الفولدر.

ومفيش داعي تفتح أي component.

---

## 10. قواعد التسمية

| النوع | الشكل | مثال |
|---|---|---|
| فولدر | kebab-case | `our-journey/` و `event-categories/` |
| Component | PascalCase، واسم الملف هو اسم الكومبوننت | `SeasonTabs.tsx` ← `export function SeasonTabs` |
| صفحة | `<Name>Page.tsx` | `AboutPage.tsx` |
| صفحة داشبورد | `Dashboard<Name>Page.tsx` | `DashboardEventsPage.tsx` |
| Section | `<Name>Section.tsx` | `HeroSection.tsx` |
| Modal | `<Action><Entity>Modal.tsx` | `CreateEventModal.tsx` |
| Hook | `use<Name>.ts` | `useEventsFilters.ts` |
| ملفات الـ feature | `<feature>.<role>.ts` | `events.api.ts` و `events.queries.ts` و `events.schemas.ts` و `events.types.ts` |
| lib و utils | kebab-case | `api-client.ts` و `format-date.ts` |
| data | kebab-case بصيغة الجمع | `high-board.ts` ← `export const highBoard` |
| صور | kebab-case بحروف صغيرة | `vice-chairman.webp` |
| ثوابت | UPPER_SNAKE_CASE | `ROLES` و `INTRO_DELAY_MS` |

**ليه kebab-case للفولدرات؟** Windows و Mac مش بيفرقوا بين الحروف الكابيتال والصغيرة، و Linux (اللي شغال عليه الـ Docker) بيفرق. يعني `ChatBot/` و `Chatbot.tsx` ممكن يشتغلوا عندك على الجهاز وبعدين يبوظوا في الـ deploy. لو كله حروف صغيرة المشكلة دي مش هتحصل.

**الـ exports:** استخدم `export function X` (named) لكل حاجة. الاستثناء الوحيد ملفات الصفحات والـ layouts، لأن React Router محتاج `export default` فيها.

**اللغة:** أسماء الملفات والمتغيرات إنجليزي بس. الكومنتات تبقى قصيرة، وتشرح "ليه" مش "إيه".

---

## 11. قواعد كتابة الكود

1. **ملف واحد لكل component.** دالة helper صغيرة private في نفس الملف مسموحة.
2. **الحجم:** لو الملف عدى حوالي 200 سطر، أو فيه أكتر من بلوك `{/* Section */}`، يبقى محتاج يتقسم.
3. **الصفحة مفيهاش JSX تفصيلي.** وظيفتها إنها ترتب الـ sections وبس.
4. **أي state كبيرة أو منطق كتير** يروح لـ custom hook جنب الصفحة (`hooks/useXxx.ts`).
5. **المودالز:** state واحدة `modal` بدل boolean لكل مودال (شوف الجزء 7).
6. **الداتا الثابتة برا الكومبوننت**، في `data/` أو const فوق الملف، مش جوا الـ render.
7. **الألوان من الـ theme:** `bg-primary-normal` مش `bg-[#5A10A5]` (اللون ده لوحده مكتوب يدوي 389 مرة). عشان ده يشتغل، الـ tokens لازم تتنقل من `:root` لـ `@theme`:

   ```css
   /* app/styles/app.css */
   @import "tailwindcss";

   @theme {
     --color-primary-normal: #5A10A5;
     --color-secondary-normal: #4460EF;
     --color-tertiary-normal: #0E2C5E;
     /* … باقي الـ tokens زي ما هي */
   }
   ```

   Tailwind v4 بيعمل utilities (`bg-primary-normal` و `text-primary-normal` و `border-…`) من الـ variables اللي جوا `@theme` بس. الـ tokens دلوقتي في `:root`، وعشان كده محدش عارف يستخدمها والكل بيكتب الـ hex بإيده.
8. **الـ imports دايماً بـ `~/`**، مش `../../../`.
9. **من غير barrel files** (`index.ts` اللي بيعمل re-export لكل حاجة). بيبطّأ Vite في الـ dev وبيعمل circular imports. اعمل import من الملف نفسه.
10. **مفيش `any` جديد** (حالياً فيه 146)، **ومفيش `console.log`** في الـ commit.
11. **أي حاجة بتلمس `window` أو `document` أو `localStorage`** لازم تبقى جوا `useEffect`، عشان الـ SSR.
12. **أي API call تمر من hook في `features/`.** مفيش axios جوا component.
13. **الفورمز تستخدم `components/form/*`.** حالياً فيه 118 `<input>` و 63 `<select>` مكتوبين يدوي، قصاد 32 استخدام بس للـ Form components.

---

## 12. مقارنة: القديم والجديد

| الموضوع | دلوقتي | بعد الهيكلة |
|---|---|---|
| section في الـ home | 9 فولدرات في `components/` + `routes/` + `data/` | `pages/home/sections/<name>/` |
| ملف الـ Home | 172 سطر، منهم حوالي 25 import مش مستخدم | `HomePage.tsx` حوالي 40 سطر |
| صفحة كبيرة زي events | 753 سطر في ملف واحد | حوالي 12 ملف، كل واحد أقل من 150 سطر |
| Navbar و Footer | `if` في `root.tsx`، والـ Footer في الـ home بس | `layouts/public/PublicLayout.tsx` |
| حماية الداشبورد | `ProtectedRoute` في 9 صفحات، و3 صفحات ناسيينه | مرة واحدة في `DashboardLayout` |
| الـ API | `lib/api.ts` (1184 سطر) | `features/<x>/<x>.api.ts` |
| الـ hooks | `hooks/useApi.ts` (661 سطر) | `features/<x>/<x>.queries.ts` |
| الـ schemas | `utils/schemas.ts` (كلها في ملف) | `features/<x>/<x>.schemas.ts` |
| الـ types | `types/index.d.ts` (مش بيتعمله type-check) | `features/<x>/<x>.types.ts` + `types/` للعام |
| المودالز | 51 ملف كاتبين الـ overlay بنفسهم | `components/ui/Modal` و `ConfirmDialog` و `SuccessDialog` |
| كروت الإحصائيات | 9 نسخ | `components/ui/StatCard` |
| عناوين الـ sections | أكتر من 10 نسخ | `components/ui/SectionHeader` |
| المحتوى الثابت | متوزع جوا الـ components | `data/*.ts` |
| الصور | 93 MB PNG وأسماء فيها مسافات | حوالي 2 MB WebP، kebab-case، فولدر لكل data file |
| الألوان | 1,654 hex مكتوب يدوي | tokens في `@theme` |
| الـ theme | Redux، و45 ملف بيستورد `useTheme` اللي متقفل | قرار: نشيله خالص أو نشغله صح |
| أكبر ملف | 1184 سطر | حوالي 200 سطر |

---

## 13. الأداء: قواعد ثابتة

دي قواعد نمشي عليها على طول. المشاكل اللي اتقاست والحل بتاعها موجودين في `refactor-plan.md`.

1. **الصور:** القواعد اللي في الجزء 9. دي أكبر مكسب في الأداء بفرق كبير.
2. **متخبيش محتوى الـ SSR ورا state على الـ client.** حالياً نص الـ hero (`<h1>` والزراير) مش بيترسم غير بعد 3 ثواني (`introReady`)، فهو مش موجود في الـ HTML اللي جاي من السيرفر، وده بيبوظ الـ LCP والـ SEO. اعرضه على طول واعمله animation بالـ CSS.
3. **اللي مش محتاجه أول ما الصفحة تفتح يتحمّل بعدين (lazy).** الشات بوت (react-markdown) بيتحمّل دلوقتي في كل صفحة. المفروض يتحمّل لما المستخدم يدوس على زرار الشات.
4. **متجيبش داتا مش هتعرضها.** الـ home بيعمل `useAllArticles()` ومش بيعرض النتيجة.
5. **Zod:** اعمله import كده `import * as z from "zod"` (أو `import { z } from "zod"`)، **مش** `import z from "zod"`. الـ default import بيدخّل رسائل الأخطاء بـ 40 لغة: 212 KB قصاد 47 KB في تجربة اتقاست.
6. **قبل ما تضيف library** شوف حجمها على [bundlephobia.com](https://bundlephobia.com)، وشوف لو الحاجة موجودة عندنا أصلاً. lucide فيها أيقونات LinkedIn و Mail، و Tailwind يقدر يعمل الـ toggle من غير MUI.
7. **الفونت:** يتحمّل من مكان واحد بس. حالياً Montserrat بيتطلب من Google Fonts مرتين: `@import` في `index.css` (وده بيوقف رسم الصفحة لحد ما يخلص) و `<link>` في `root.tsx`. الأحسن نعمله self-host كـ variable font (`@fontsource-variable/montserrat`): ملف واحد فيه كل الأوزان، ومن غير ما نروح لسيرفر تاني.
8. **قيس قبل وبعد:** `npm run build` بيطبع حجم كل chunk، و Lighthouse في Chrome DevTools بيدي LCP و CLS.

---

## 14. أدوات تريحنا كـ developers

| الأداة | بتعمل إيه | ليه محتاجينها |
|---|---|---|
| **ESLint** (`typescript-eslint` + `react-hooks`) | بتمسك الأخطاء والـ imports المش مستخدمة | `home.tsx` لوحده فيه حوالي 25 import مش مستخدم |
| **Prettier** | تنسيق موحد وقت الـ save | مفيش diffs بسبب المسافات |
| **`eslint-plugin-boundaries`** أو `import/no-restricted-paths` | بتمنع صفحة تستورد من صفحة تانية | دي اللي بتحمي الهيكلة الجديدة |
| **knip** | بيلاقي الملفات والـ exports والـ dependencies المش مستخدمة | لقينا 29 ملف ميت يدوي، و knip بيلاقيهم لوحده |
| **husky + lint-staged** | بيشغّل lint و typecheck قبل كل commit | الغلطة متوصلش لـ master |
| **package manager واحد (npm)** | — | الـ Dockerfile بيستخدم `npm ci`، فـ `yarn.lock` ملوش لازمة |

**Checklist لأي PR:**

- [ ] `npm run typecheck` نجح.
- [ ] مفيش ملف جديد فوق 200 سطر.
- [ ] مفيش import من فولدر صفحة تانية.
- [ ] الصور الجديدة WebP ومقاسها مظبوط، وفيها `width` و `height`.
- [ ] مفيش `any` ولا `console.log` ولا لون hex جديد.
