# 🛠️ خطة إعادة الهيكلة — IEEE BNS Website

> ده الـ checklist التفصيلي للنقل من الهيكلة الحالية للهيكلة الجديدة اللي في [`project-structure.md`](./project-structure.md).
> كل الأرقام هنا **اتقاست فعلاً** من الكود يوم 2026-12-04 (import graph + `npm run build` + تجربة تحويل الصور).
> بعد ما الـ refactor يخلص، الملف ده ممكن يتمسح أو يتأرشف، أما `project-structure.md` فهو اللي يفضل.
>
> **تحديث 2026-12-07: المرحلة 1 خلصت.** أرقام الجزء 0 هي الوضع *قبل* أي شغل. أرقام *بعد* المرحلة 1 في الجزء 8، واللي اتعمل متعلّم عليه ✅.

**المحتوى**

0. الوضع الحالي بالأرقام
1. ملفات تتمسح
2. ملفات لازم تتقسم (ملف ملف)
3. تكرار لازم يتدمج
4. ملفات كويسة بس مكانها أو اسمها غلط
5. أخطاء التسمية
6. طبقة الداتا: من `api.ts` و `useApi.ts` لـ `features/`
7. الصور: القديم والجديد
8. الأداء: المشاكل اللي اتقاست وحلها
9. الخطة على مراحل
10. قرارات محتاجة رأيكم

---

## 0. الوضع الحالي بالأرقام

| المقياس | القيمة |
|---|---|
| ملفات TS/TSX في `app/` | 255 ملف، 37,404 سطر |
| ملفات في `components/` | 207 ملف، منهم 18 سايبين في الجذر |
| ملفات فوق 200 سطر | 60 |
| ملفات فوق 350 سطر | 19 |
| ملفات ميتة (محدش بيستوردها) | 29 ملف، 2,486 سطر |
| ملفات متوقفة (Tasks و Settings متعلقين في `routes.ts`) | 13 ملف، 1,782 سطر |
| الصور (raster) | 67 صورة، 93 MB |
| الصور اللي الـ home بيعرضها | 58 صورة، حوالي 85 MB |
| JS صفحة الـ home | 870 KB (286 KB gzip) |
| JS صفحة الـ login | 898 KB (278 KB gzip) |
| CSS | 169 KB (25 KB gzip) |
| ألوان hex مكتوبة يدوي `[#…]` | 1,654 مرة، 178 لون مختلف |
| كلاسات `dark:` (والـ dark mode متقفل) | 593 |
| `: any` | 146 |
| inputs مكتوبة يدوي | 118 `<input>` و 63 `<select>` و 16 `<textarea>`، قصاد 32 استخدام للـ `components/form` |

---

## 1. ملفات تتمسح

### 1.أ زبالة في الـ repo (من غير أي تأثير على الموقع) ✅ اتمسحت في المرحلة 0

| الملف | السبب |
|---|---|
| `react-router-0.cpuprofile` | ملف profiling حجمه 8 MB اتعمله commit بالغلط |
| `ts_error.txt` و `ts_errors.txt` | output قديم، والـ typecheck دلوقتي نضيف |
| `tailwind.config.ts` | Tailwind v4 مش بيقراه (مفيش `@config`، وكمان الـ `content` بيشاور على `./src` اللي مش موجود) |
| `yarn.lock` و `.yarnrc.yml` و `.yarn/` | الـ Dockerfile بيستخدم `npm ci`، فنثبت على npm |
| `hooks/useApi.ts` و `services/api.ts` و `pages/Dashboard/dashboard.tsx` (في جذر الـ repo) | legacy shims محدش بيستخدمها |

وضيفوا للـ `.gitignore`: `*.cpuprofile` و `ts_error*.txt`.

### 1.ب كود ميت: 28 ملف (2,634 سطر)

> اتحدّث بعد المرحلة 1: الـ 2 skeletons بتوع MUI اتمسحوا، و `home/About.tsx` انضاف للقايمة (الـ home كان بيعمله import من غير ما يعرضه، والـ import ده اتشال).
>
> ✅ **المرحلة 0 مسحت 13 ملف** من دول: `ArticleModal` و `UserModal` و `CommitteeModal` و `AuthIllustration` والـ 4 كروت بتوع `Dashboard/` والـ 2 كروت بتوع `categories/` و `data/index.ts` والـ 2 barrel files.
> **فاضل** (مستني قرار أو ليه استخدام قدام): `OurImpact/*` و `home/About.tsx` (قرار)، و `ThemeToggle` و `types/store.d.ts` (قرار الـ dark mode)، و `UpdateDatesModal` و `UpdateKeywordsModal` و `RenameEventModal` (`EditEventModal` بيعدل الاسم بس، فدول features لسه متوصلتش)، و `ProgressSteps` (هيتنقل لـ `ui/StepProgress`).

| الملف | سطور | ملاحظة |
|---|---|---|
| `components/ArticleModal.tsx` | 297 | نسخة قديمة من `Dashboard/Modals/ArticleModal` |
| `components/UserModal.tsx` | 297 | نسخة قديمة من `UsersModal` |
| `components/CommitteeModal.tsx` | 213 | — |
| `components/OurImpact/*` (7 ملفات) | 448 | section كامل مش متعرض. **قرار** (شوف الجزء 10) |
| `events/UpdateDatesModal.tsx` و `UpdateKeywordsModal.tsx` و `RenameEventModal.tsx` | 333 | الـ API بتاعهم موجود، بس الـ UI مش متوصل. لو `EditEventModal` بيعمل نفس الشغل امسحوهم |
| `Dashboard/NextMeetingCard.tsx` و `DashboardCalendar.tsx` و `DashboardAlerts.tsx` و `DashboardActionButtons.tsx` | 397 | — |
| `data/index.ts` | 120 | داتا لجان وهمية، وفيها paths غلط (`/public/SocialMedia.png`) |
| `categories/MostUsedCategoriesCard.tsx` و `NewestCategoryCard.tsx` | 120 | النسخ اللي من غير `Card` هي اللي مستخدمة |
| `ProgressSteps.tsx` | 64 | ⚠️ **متمسحوش**: انقلوه لـ `components/ui/StepProgress.tsx` واستخدموه في wizard الـ events |
| `Tasks/TasksPerCommitteeCard.tsx` | 58 | — |
| `ThemeToggle.tsx` | 45 | الـ theme متقفل |
| `types/store.d.ts` | 28 | types مكررة للـ theme |
| `home/About.tsx` | 185 | section مش متعرض (`IEEEAboutSection`). لو اتمسح امسحوا معاه صورته `images/home/about-ieee-bg.webp`. **قرار** (شوف الجزء 10) |
| `AuthIllustration.tsx` | 20 | — |
| `OurCommunity/index.ts` و `WhoWeAre/index.ts` | 9 | barrel files محدش بيستخدمها |

> `global.d.ts` مش ميت حتى لو محدش بيستورده، لأن TypeScript بيقراه لوحده. ده يتنقل لـ `types/global.d.ts`.

### 1.ج متوقف: 13 ملف (1,782 سطر)، **قرار**

`routes/protected/dashboard.tasks.tsx` و `dashboard.settings.tsx` و `components/Tasks/*` (11 ملف). الـ routes بتاعتهم متعلقة في `routes.ts` والـ sidebar.
**الاقتراح:** اعملوا لهم git tag (`parked/tasks-settings`) وامسحوهم من `master`، وارجعولهم لما الـ backend يبقى جاهز.

### 1.د صور مش مستخدمة: 8 ملفات (7.1 MB) ✅ اتمسحت في المرحلة 0

`heroBg2.png` (2.8 MB) و `heroBg3.png` (3.4 MB) و `heroImage2.png` و `heroImage3.png` و `heroImage4.png` و `FHeroImage_trimmed.png` و `public/Creativa.jpg` و `public/custom_auth_illustration.svg`.

✅ `public/SocialMedia.png` (5 MB) اتمسحت في المرحلة 1: كانت نسخة طبق الأصل من صورة لجنة الـ Social Media، فالـ fallback بتاع كارت الـ sponsor بقى `images/committees/social-media.webp` (حوالي 30 KB).

### 1.هـ Dependencies تتشال بعد الـ refactor

| Package | السبب |
|---|---|
| ~~`@mui/material` و `@emotion/react` و `@emotion/styled`~~ | ✅ اتشالوا في المرحلة 1 |
| `react-markdown` و `remark-gfm` | مش مستخدمين خالص (الكود اللي كان بيستخدمهم في الشات بوت كان ميت واتمسح). **قرار** (الجزء 10). لو اتشالوا، شيلوهم كمان من `optimizeDeps.include` في `vite.config.ts` |
| `@reduxjs/toolkit` و `react-redux` | مستخدمين للـ theme المتقفل بس (**قرار**) |
| `@tanstack/react-query-devtools` | متعمله import في `root.tsx` ومش متعرض |

---

## 2. ملفات لازم تتقسم (ملف ملف)

> "عدد الملفات" هنا يعني الملفات الجديدة اللي هتطلع من الملف القديم، من غير الـ shared components (اللي بتتعمل مرة واحدة في الجزء 3).

### 2.أ الصفحات العامة

| الملف الحالي | سطور | المشكلة | الجديد | ملفات |
|---|---|---|---|---|
| `routes/home.tsx` | 171 | حوالي 25 import مش مستخدم (منهم `import { property } from "zod"`)، وstate لـ pagination مش متعرضة، و `useAllArticles()` بيعمل request ومحدش بيعرض النتيجة، وبيستورد routes تانية | `pages/home/HomePage.tsx`: meta + 11 section | 1 |
| `routes/about.tsx` | 505 | component واحد فيه حوالي 7 sections، والمحتوى كله hardcoded | `pages/about/`: `AboutPage`، و `sections/hero/AboutHeroSection`، و `sections/branch-timeline/{BranchTimelineSection, TimelineItem}`، و `sections/why-join/{WhyJoinSection, FeatureCard}`، و `sections/sac/SacSection`، و `sections/ieee-egypt/{IeeeEgyptSection, AffinityGroupCard}`، و `sections/region-8/{Region8Section, Region8Stats, FocusAreaCard}`، و `sections/join-cta/JoinCtaSection`، و `data/about.ts` | 14 |
| `routes/Login.tsx` | 364 | البانر الشمال وأيقونات Google و Microsoft متكررين حرف بحرف في Register | `pages/auth/login/{LoginPage, LoginForm, DemoCredentials}` | 3 |
| `routes/Register.tsx` | 686 | نفس البانر، وفورم فيه 9 مجموعات حقول و6 `useState` | `pages/auth/register/{RegisterPage, RegisterForm, RegisterStats}`، و `fields/{PersonalInfoFields, AcademicInfoFields, ContactInfoFields, CommitteeField, PasswordFields, TermsField}` | 9 |
| ↳ المشترك بين Login و Register | — | — | `layouts/auth/{AuthLayout, AuthBanner, FeaturePills}`، و `components/icons/{GoogleIcon, MicrosoftIcon}`، و `features/auth/components/SocialAuthButtons` | 6 |
| `routes/commitees.tsx` | 59 | اسم غلط، وهو صفحة و section في نفس الوقت، و `StarSparkle` متكرر | `pages/committees/CommitteesPage` (بيستخدم `CommitteesShowcase`)، و `components/icons/StarSparkle` | 2 |
| `routes/sponsors.tsx` | 46 | مش متسجل كـ route أصلاً، واسمه `Sponsers`، و `StarSparkle` متكرر | `pages/home/sections/sponsors/SponsorsSection` | 1 |
| `routes/events.tsx` | 217 | فيه component اتنين، وlayout للموبايل وواحد للديسكتوب متكررين | `pages/events/{EventsPage, EventsTimeline, TimelineItem}` + `ui/{LoadingState, ErrorState, EmptyState}` | 3 |
| `routes/Articles.tsx` | 178 | الـ component اسمه `Artical`، والـ pagination مكتوبة يدوي (ونسخة منها في `home.tsx`) | `pages/articles/{ArticlesPage, ArticlesGrid}` + `ui/Pagination` + `hooks/usePagination` | 2 |
| `routes/article.$id.tsx` | 187 | الـ header والـ body والـ keywords في ملف واحد | `pages/article-details/{ArticleDetailsPage, ArticleHeader, ArticleKeywords}` | 3 |

### 2.ب sections الصفحة الرئيسية

كلهم رايحين `pages/home/sections/<name>/`.

| الملف الحالي | سطور | المشكلة | الجديد | ملفات |
|---|---|---|---|---|
| `Ambassadors/AmbassadorsSection.tsx` (+ `AmbassadorCard` 82) | 411 | 5 `useState` و2 `useEffect`: الـ header وأنيميشن القوس والـ carousel والـ pagination والـ lightbox، كله في ملف واحد | `ambassadors/{AmbassadorsSection, ConnectionBanner, AmbassadorsCarousel, AmbassadorCard, AmbassadorLightbox, useAmbassadorsCarousel}` | 6 |
| `home/Events.tsx` | 314 | داتا hardcoded، والكارت والـ dots جوا الـ section | `events-highlights/{EventsHighlightsSection, EventHighlightCard}` + `ui/SliderDots` + `data/events-highlights.ts` | 3 |
| `OurJourney/OurJourneySection.tsx` | 219 | `seasonsData` والـ tabs والـ stepper وكارت التفاصيل كلهم في ملف | `our-journey/{OurJourneySection, SeasonTabs, SeasonStepper, SeasonDetailsCard}` + `data/journey.ts` | 5 |
| `home/About.tsx` | 185 | **طلع ميت** (شوف 1.ب). لو رجع: اسم الملف `About` والـ component اسمه `IEEEAboutSection`، وملوش علاقة بصفحة `/about` | لو رجع: `about-ieee/{AboutIeeeSection, AboutFeatureCard}` | 0 أو 2 |
| `WebsiteTeam/WebsiteTeamSection.tsx` (+ Card 73) | 153 | داتا الفريق و7 imports لصور جوا الـ section | `website-team/{WebsiteTeamSection, WebsiteTeamCard}` + `data/website-team.ts` | 3 |
| `Achievements/AchievementsSection.tsx` | 151 | الكارت والداتا جوا الـ section | `achievements/{AchievementsSection, AchievementCard}` + `data/achievements.ts` | 3 |
| `home/HighBoardSection.tsx` | 144 | 3 components في ملف (أيقونتين SVG + الـ section)، والأيقونتين موجودين في lucide | `high-board/{HighBoardSection, BoardMemberCard}` + `data/high-board.ts` | 3 |
| `Committees/CommitteeSection.tsx` (185) و `CommitteeCard.tsx` (93) و `CommitteeSwipper.tsx` (93) و `CommitteeToggleButton.tsx` (66) | 437 | نفس الـ 12 صورة متعملهم import في ملفين (والـ toggle بقى Tailwind من غير MUI في المرحلة 1 ✅) | `features/committees/components/{CommitteesShowcase, CommitteeTypeToggle, CommitteesCarousel, CommitteeCard}` + `data/committees.ts` + `committees/CommitteesSection` | 6 |
| `home/HeroSection.tsx` (86) و `HeroMainText.tsx` (79) | 165 | النص مستخبي 3 ثواني ومش موجود في الـ SSR (الجزء 8) | `hero/{HeroSection, HeroText, HeroActions, HeroVisual}` | 4 |
| `WhoWeAre/*` (6 ملفات) | 409 | ✅ متقسم كويس. بس `WhoWeAreTitle` شبه `OurCommunityTitle` بنسبة 75% | `who-we-are/{WhoWeAreSection, WhoWeAreContent, WhoWeAreStats}`. الـ Title يتشال لصالح `ui/SectionHeader`، و `StatCard` لصالح `ui/StatCard` | 3 |
| `OurCommunity/*` (5 ملفات) | 389 | ✅ متقسم كويس. نفس ملاحظة الـ Title، والداتا جوا `OurCommunityGrid` | `our-community/{OurCommunitySection, CommunityCard}` + `data/chapters.ts` | 3 |
| `Sponsors/SponserSection.tsx` (48) و `SponsorCard.tsx` (87) | 135 | اسم غلط وداتا ثابتة جوا الـ component | `sponsors/SponsorsSection` + `features/sponsors/components/SponsorCard` + `data/sponsors.ts` | 3 |

### 2.ج الـ Layouts

| الملف الحالي | سطور | المشكلة | الجديد | ملفات |
|---|---|---|---|---|
| `components/Navbar.tsx` | 315 | اللينكات والـ desktop والـ mobile drawer وأزرار الـ auth كلهم في ملف | `layouts/public/navbar/{Navbar, DesktopNav, MobileMenu, NavbarActions, nav-links.ts}` | 5 |
| `components/home/Footer.tsx` | 189 | موجود في الـ home بس، وحاطينه في فولدر `home` | `layouts/public/footer/{Footer, FooterLinksColumn, FooterContact, footer-links.ts}` | 4 |
| (جديد) | — | — | `layouts/public/PublicLayout.tsx` | 1 |
| `root.tsx` | 164 | فيه providers، وإخفاء الـ Navbar بـ `if`، والـ scroll بالـ hash | `root.tsx` (حوالي 50 سطر) + `providers/AppProviders.tsx` + `hooks/useHashScroll.ts` | 3 |
| `Dashboard/DashboardNavbar.tsx` | 236 | فيه نسخة من لينكات الـ Navbar العام، وصورة unsplash hardcoded، وزراير متقفلة | `layouts/dashboard/topbar/{DashboardTopbar, UserMenu, NotificationsButton}` | 3 |
| `NotificationModal.tsx` | 224 | مودال في جذر `components` وهو تبع الـ topbar | `layouts/dashboard/topbar/NotificationsPanel` | 1 |
| `layouts/*` (4 ملفات) + `ui/SidebarLogo.tsx` | 296 | `RoleBasedDashboardLayout` و `DashboardLayout` طبقتين لنفس الحاجة، و `Sidebars.tsx` اسمه جمع وفيه sidebar واحد | `layouts/dashboard/DashboardLayout` + `sidebar/{Sidebar, SidebarItem, sidebar-config.ts}` | 4 |
| `Chatbot.tsx` (276) + `ChatBot/*` (351) | 627 | نفس الاسم بحروف كابيتال مختلفة (هيبوظ على Linux)، ومتحمل في كل صفحة ومعاه react-markdown | `features/chatbot/`: `chatbot.api.ts` و `chatbot.queries.ts` و `components/{ChatbotLauncher, ChatWindow, ChatMessage, MarkdownMessage, WelcomeBubble, ChatInput}` | 8 |

### 2.د صفحات الداشبورد

كلهم رايحين `pages/dashboard/<page>/`.

| الملف الحالي | سطور | المشكلة | الجديد | ملفات |
|---|---|---|---|---|
| `dashboard.events.tsx` | 753 | 12 `useState`، و3 طرق عرض (list و kanban و calendar) جوا الملف، والـ tabs متكررة مع categories، والـ pagination مكتوبة يدوي | `events/`: `DashboardEventsPage`، و `sections/{EventsHeader, EventsStats, EventsToolbar, EventsSidebar}`، و `sections/views/{EventsListView, EventsKanbanView, EventsCalendarView}`، و `components/EventRow`، و `hooks/{useEventsFilters, useEventsModals}` | 11 |
| `dashboard.users.tsx` | 713 | 11 `useState`، و6 SVG inline (كلهم موجودين في lucide)، وجدول وفلاتر وpagination، و `import … from "../../../public/UsersNotFound.png"` | `users/`: `DashboardUsersPage`، و `sections/{UsersStats, UsersToolbar, UsersTable}`، و `components/UserRow`، و `modals/{UserDetailsModal, ApproveMembersModal}`، و `hooks/useUsersFilters` | 8 |
| `dashboard.meetings.tsx` | 659 | 9 `useState`، وفلاتر (بحث و3 select و reset) وكروت وpagination و4 مودالز | `meetings/`: `DashboardMeetingsPage`، و `sections/{MeetingsSummary, MeetingsToolbar, MeetingsList}`، و `components/{MeetingListCard, AttendanceProgress}`، و `hooks/{useMeetingsFilters, useMeetingsModals}` | 8 |
| `dashboard.articles.tsx` (469) + `Dashboard/Articles/ArticlesList.tsx` (397) | 866 | 13 `useState`، و3 طرق عرض (grid و list و table) في ملف واحد | `articles/`: `DashboardArticlesPage`، و `sections/{ArticlesHeader, ArticlesSidebar}`، و `sections/views/{ArticlesGridView, ArticlesListView, ArticlesTableView}`، و `hooks/useArticlesPageState` | 7 |
| `dashboard.committees.tsx` | 455 | 13 `useState`، و8 مودالز متوصلين يدوي | `committees/`: `DashboardCommitteesPage`، و `sections/{CommitteesGrid, CommitteesSidebar}`، و `CommitteesModals`، و `hooks/useCommitteesModals` | 5 |
| `Committees/DashboardCommitteeCard.tsx` | 401 | ثيمات الألوان والمنيو والـ head والـ vice والـ metrics والـ health score والأزرار كلهم في ملف | `committees/components/committee-card/{CommitteeAdminCard, CardMenu, LeaderBox, CommitteeMetrics, HealthScore, card-themes.ts}` | 6 |
| `dashboard.categories.tsx` | 379 | component اتنين في ملف، والـ tabs متكررة مع events | `event-categories/`: `DashboardEventCategoriesPage`، و `sections/{CategoriesHeader, CategoriesGrid, CategoriesSidebar}`، و `hooks/useCategoriesModals` | 5 |
| `dashboard.profile.tsx` | 325 | الفورم والبيانات الـ read-only والـ header في ملف | `profile/{DashboardProfilePage, ProfileHeader, ProfileForm, ProfileReadOnlyInfo}` | 4 |
| `dashboard.emails.tsx` | 265 | 13 `useState` و5 مودالز (الـ components نفسها ✅ متقسمة) | `emails/{DashboardEmailsPage, hooks/useEmailComposer}` | 2 |
| `Dashboard/HighBoardDashboard.tsx` | 498 | 13 `useState` منهم 10 للمودالز، و11 مودال | `overview/high-board/`: `HighBoardOverview`، و `sections/{OverviewHeader, OverviewStats, OverviewAlerts, OverviewMainGrid}`، و `HighBoardModals`، و `hooks/useOverviewModals` | 7 |
| `Dashboard/HrComponents/PendingEvaluationsCard.tsx` | 403 | جدول وفلاتر وpagination و mock data | `overview/hr/cards/{PendingEvaluationsCard, EvaluationsTable, EvaluationRow}` + `overview/hr/mocks/evaluations.ts` | 4 |

> `dashboard.sponsors.tsx` (136 سطر) حجمه كويس، هيتنقل بس.
> `dashboard._index.tsx` بيبقى `overview/DashboardOverviewPage.tsx` (الـ switch على الـ role)، وكل dashboard بتاع role يتنقل لـ `overview/<role>/`.

**أحسن حل لتكرار الـ tabs:** اعملوا Events و Categories nested route ليها layout بيعرض الـ tabs:

```ts
route("events", "pages/dashboard/events/EventsLayout.tsx", [   // فيه الـ tabs + <Outlet/>
  index("pages/dashboard/events/DashboardEventsPage.tsx"),
  route("categories", "pages/dashboard/event-categories/DashboardEventCategoriesPage.tsx"),
]),
```

(الـ URL هيبقى `/dashboard/events/categories` بدل `/dashboard/categories`، فحدّثوا الـ sidebar.)

### 2.هـ المودالز الكبيرة

| الملف الحالي | سطور | الجديد | ملفات |
|---|---|---|---|
| `events/CreateEventModal.tsx` (+ `Dashboard/Modals/EventModal` 245، نسخة تانية) | 446 | `features/events/components/create-event/{CreateEventModal, BasicInfoStep, DetailsStep, ReviewStep}` + `ui/StepProgress` + `ui/SuccessDialog` | 4 |
| `events/ManageRegistrationsModal.tsx` | 369 | `events/modals/manage-registrations/{ManageRegistrationsModal, RegistrationsStats, RegistrationsTable}` | 3 |
| `Dashboard/Articles/ArticleFormModal.tsx` (+ `Dashboard/Modals/ArticleModal` 270، نسخة تانية) | 365 | `features/articles/components/article-form/{ArticleFormModal, CoverImageField}` + `components/form/TagInput` | 3 |
| `Dashboard/Articles/ArticleDetailsModal.tsx` | 343 | `articles/modals/article-details/{ArticleDetailsModal, ArticleBanner, SubsectionsEditor}` | 3 |
| `categories/AddCategoryModal.tsx` (+ `components/CategoryModal` 117، نسخة تانية) | 325 | `features/event-categories/components/category-form/{CategoryFormModal, IconPicker, ColorPicker, CategoryPreview}` | 4 |
| `UsersModal.tsx` (+ `Dashboard/Modals/UsersModal` 194، نسخة تانية) | 316 | `features/users/components/UserFormModal` (بيستخدم `components/form`) | 1 |
| `Meetings/NewMeetingModal.tsx` (+ `Dashboard/Modals/MeetingModal` 247، نسخة تانية) | 308 | `features/meetings/components/MeetingFormModal` | 1 |
| `Committees/Modals/EditCommitteeModal.tsx` (298) + `NewCommitteeModal.tsx` (214) | 512 | `committees/modals/CommitteeFormModal` واحد بـ mode للإضافة والتعديل | 1 |
| `ApproveModal.tsx` | 286 | `users/modals/ApproveMembersModal` (بيستخدم `ui/Modal` و `ui/SearchInput`) | 1 |

### 2.و ملفات متوسطة (200 لـ 300 سطر): قسّموها لما تشتغلوا عليها

`EditEventModal` (247) و `Dashboard/Articles/ArticleCard` (243) و `categories/CategoryCard` (219) و `Email/EmailRecipientsCard` (215) و `HrComponents/RecentEvaluationsCard` (205) و `Committees/Modals/CommitteeDetailsModal` (202) و `Dashboard/HrDashboard` (200).

---

## 3. تكرار لازم يتدمج

دي الـ shared components اللي تتعمل **الأول** (في المرحلة 2)، قبل ما أي حد يبدأ يقسم صفحته.

| المكرر | النسخ الحالية | يتدمج في |
|---|---|---|
| عنوان الـ section (eyebrow + عنوان + وصف) | `WhoWeAreTitle` و `OurCommunityTitle` و `OurImpactTitle`، ونسخ inline في Achievements و Ambassadors و OurJourney و WebsiteTeam و HighBoard و commitees و sponsors و Events، و `ui/Section.tsx` | `components/ui/SectionHeader.tsx` |
| كارت إحصائية | `DashboardStatsBox` و `EventStatsBox` و `CategoryStatsBox` و `CommitteesStatsBox` و `EmailStatsBox` و `TaskStatsBox` و `ArticleStatsBox` و `UserStatsCard` و `MeetingStatsCard` | `components/ui/StatCard.tsx` |
| مودال النجاح | `Meetings/SuccessModal` و `Dashboard/Modals/SuccessModal` و `CommitteeSuccessModal` و `Email/DraftSavedModal`، و overlays جوا `CreateEventModal` و `ManageRegistrationsModal` و `AddCategoryModal` | `components/ui/SuccessDialog.tsx` |
| مودال التأكيد | `Meetings/DeleteConfirmModal` و `DeleteCategoryModal` و `ArchiveCategoryModal` و `DuplicateCategoryModal` و `ArticleConfirmationModal` و `SendEmailConfirmModal` | `components/ui/ConfirmDialog.tsx` |
| أساس المودال | `components/Modal.tsx` موجود، بس 51 ملف كاتبين `fixed inset-0` بنفسهم | `components/ui/Modal.tsx` (ESC، click outside، قفل الـ scroll، portal) |
| Pagination | `Articles.tsx` و `home.tsx` و `dashboard.events` و `dashboard.meetings` و `dashboard.users` و `ArticlesList` و `PendingEvaluationsCard` و `TaskPagination` | `components/ui/Pagination.tsx` + `hooks/usePagination.ts` |
| تقويم | `events/CalendarModal` و `Dashboard/Modals/CalendarModal` و `Meetings/CalendarViewModal` و `Dashboard/CalendarCard` و `events/EventsCalendarCard` و `Tasks/TaskCalendarView` | `components/ui/calendar/MonthCalendar.tsx` + wrappers صغيرة |
| `getInitials` | 9 نسخ (8 local + `utils/utile.ts`) | `utils/get-initials.ts` + `components/ui/Avatar.tsx` |
| Logo | `ui/Logo.tsx` و `ui/SidebarLogo.tsx` (الاتنين بيعملوا export لـ `Logo`)، وصورتين في `public/`، و `assets/IEEE.png` | `components/ui/Logo.tsx` بـ `variant` |
| أيقونات | `GoogleIcon` و `MicrosoftIcon` (في Login و Register)، و `StarSparkle` (في commitees و sponsors)، و `LinkedInIcon` و `MailIcon` (موجودين في lucide)، و6 SVG في users (موجودين في lucide) | `components/icons/*` أو lucide |
| لينكات الـ Navbar | `Navbar.tsx` و `DashboardNavbar.tsx` (نفس الـ arrays) | `layouts/public/navbar/nav-links.ts` |
| Recent activity | `Dashboard/RecentActivity` و `Dashboard/RecentActivityCard` و `categories/CategoryRecentActivity` | `features/dashboard-stats/components/RecentActivityCard.tsx` |
| Skeletons | ✅ `CommitteeCardSkeleton` و `SponsorSkeleton` (MUI) اتمسحوا في المرحلة 1 لأنهم كانوا ميتين | `components/ui/Skeleton.tsx` لما تحتاجوا skeleton |
| Search + filters bar | inline في users و meetings و events و articles و categories | `components/ui/SearchInput.tsx` + `components/form/FormSelect.tsx` |

---

## 4. ملفات كويسة بس مكانها أو اسمها غلط (نقل بس)

| من | إلى |
|---|---|
| `components/Email/*` | `pages/dashboard/emails/components/` (امسحوا `index.ts`) |
| `components/Dashboard/HrComponents/*` | `pages/dashboard/overview/hr/cards/` |
| `components/Dashboard/{HighBoard,Hr,Head,Vice,Member}Dashboard.tsx` | `pages/dashboard/overview/{high-board,hr,head,vice,member}/` |
| `components/Dashboard/{DashboardAlertCard, MeetingCard, CalendarCard}` | `pages/dashboard/overview/high-board/components/` |
| `components/Dashboard/Modals/*` | `pages/dashboard/overview/high-board/modals/`، واللي بيستخدمه أكتر من صفحة يروح `features/*/components/` |
| `components/Dashboard/Articles/*` | `pages/dashboard/articles/{sections, modals}/` |
| `components/Committees/Modals/*` | `pages/dashboard/committees/modals/` |
| `components/Committees/{CommitteesFilterBar, MembersDistributionWidget, TopCommitteesTasksWidget, UpcomingMeetingsWidget}` | `pages/dashboard/committees/sections/` |
| `components/categories/*` | `pages/dashboard/event-categories/{sections, modals}/` |
| `components/events/*` | `pages/dashboard/events/{sections, modals}/` |
| `components/Meetings/*` | `pages/dashboard/meetings/{components, modals}/` |
| `components/Users/*` | `pages/dashboard/users/components/` |
| `components/Sponsors/SponsorFormModal.tsx` | `pages/dashboard/sponsors/modals/` |
| `components/ArticleDisplay.tsx` | `features/articles/components/ArticleCard.tsx` |
| `components/ProtectedRoute.tsx` | `features/auth/components/RequireAuth.tsx` |
| `components/InactiveBanner.tsx` | `features/auth/components/InactiveBanner.tsx` |
| `components/Modal.tsx` | `components/ui/Modal.tsx` |
| `components/form/*` | `components/form/` (زي ما هي، وامسحوا `index.ts`) |
| `components/ui/{Button, Card}` | `components/ui/` (زي ما هي) |
| `components/DashboardIllustration.tsx` و `RegisterMainPhoto.tsx` (SVG جوا JSX، 317 سطر) | `assets/illustrations/*.svg` وتتعرض بـ `<img>`، لو مفيهاش props ديناميكية |
| `config/apiClient.ts` | `lib/api-client.ts` |
| `config/queryClient.ts` | `lib/query-client.ts` |
| `utils/navigation.ts` + `hooks/useNavigationInit.ts` | `lib/navigation.ts` |
| `context/IntroContext.tsx` | `providers/IntroProvider.tsx` |
| `utils/lists.ts` | `constants/form-options.ts` (years و genders و faculties و governorates)، و `constants/roles.ts` (`roleOptions`)، و `layouts/dashboard/sidebar/sidebar-config.ts` (`sidebarConfigs`). و `sponsers` يتمسح (ميت، وفيه روابط فيسبوك انتهت صلاحيتها في مارس 2026) |
| `utils/utile.ts` | `utils/get-initials.ts`، و `utils/text.ts` (`txtSlicer` يبقى `truncate`)، و `constants/roles.ts` (`getRoleName`) |
| `hooks/useAuth.ts` | `features/auth/useAuth.ts` |
| `hooks/useArticleManagement.ts` و `useSubsectionManagement.ts` و `useCategoryManagement.ts` | `pages/dashboard/articles/hooks/` (مستخدمين في صفحة واحدة) |
| `hooks/useEventsAndCategories.ts` | يتقسم على `features/events/` و `features/event-categories/` |
| `hooks/useTheme.ts` و `store/*` | يتمسحوا (**قرار** الـ dark mode) |
| `data/ambassadors.ts` | `data/ambassadors.ts` (زي ما هو) |
| `app.css` و `index.css` و `ChatBot/ChatMessage.css` | `styles/app.css` و `styles/animations.css`. `index.css` يتمسح بعد ما الفونت يبقى self-hosted |
| `global.d.ts` | `types/global.d.ts` |
| `API_MAP.md` و `ARCHITECTURE.md` و `DATAFLOW.md` و `GRAPH.md` (في الجذر) | `docs/`، وتتحدث بعد الـ refactor (وفيها role IDs غلط) |

---

## 5. أخطاء التسمية

| الحالي | الصح |
|---|---|
| `routes/commitees.tsx` و `Commitees` | `committees` |
| `Sponsers` و `SponserSection` و `SponsersSkeleton` و `sponsers` | `Sponsors` |
| `CommitteeSwipper.tsx` | `CommitteesCarousel.tsx` |
| `commmitteList` (بـ 3 m) في `CommitteeToggleButton` | `committeeType` |
| `Artical` (الـ component في `Articles.tsx`) | `ArticlesPage` |
| `utils/utile.ts` | يتقسم (الجزء 4) |
| `assets/images/Ambassdors/` | `ambassadors/` |
| `WIE backgroud.jpeg` | `wie-bg.webp` |
| `EnterpreneurshipWeekImage.png` | `entrepreneurship-week.webp` |
| `treasure.png` (صورة أمين الصندوق) | `treasurer.webp` |
| `IEEE BNS DARK .png` (فيه مسافة قبل `.png`) | `ieee-bns-logo-dark.png` |
| `ChatBot/` و `Chatbot.tsx` | `features/chatbot/` |
| `HrComponents/` | `hr/cards/` |
| `Sidebars.tsx` (بيعمل export لـ `DynamicSidebar`) | `Sidebar.tsx` |
| 3 حاجات اسمها "events": `home/Events.tsx` (section) و `routes/events.tsx` (صفحة) و `components/events/` (داشبورد) | `events-highlights/` و `pages/events/` و `pages/dashboard/events/` |
| `getAllCategoryApi` و `categoriesApi` | `articleCategoriesApi` و `eventCategoriesApi` |
| `useAllEvents` و `useApiEvents` و `useUpcomingEvents` (3 hooks بيجيبوا نفس الحاجة) | `useEvents` |
| اسم الـ package `"ieeemangment"` | `"ieee-bns-website"` |
| `https://ieee-mangment.vercel.app/og-image.jpg` في الـ meta | `SITE_URL` في `constants/site.ts` |
| فولدرات PascalCase (`Achievements/` و `Ambassadors/` …) جنب فولدرات lowercase (`categories/` و `events/` …) | كله kebab-case |

---

## 6. طبقة الداتا: من `api.ts` و `useApi.ts` لـ `features/`

| Feature | من `lib/api.ts` | من `hooks/useApi.ts` وغيره |
|---|---|---|
| `auth` | `registerApi` و `loginApi` و `refreshTokenApi` | `hooks/useAuth.ts` و `ProtectedRoute` و `loginSchema` و `registerSchema` |
| `users` | `createUser` و `getUser` و `getAllUsersApi` و `deleteUserByIdApi` و `activateUserByIdApi` و `setUserActivationApi` و `updateUserById` و `getMembers` و `addUser` و `updateMember` و `approveMember` و `rejectMember` | `useAllUsers` و `useDeleteUser` و `useActiveUser` و `useSetUserActivation` و `useCreateUser` و `useUpdateUser` و `useMembers` و `useAddUserMutation` و `useUpdateMemberMutation` و `useApproveMemberMutation` و `useRejectMemberMutation` |
| `committees` | `getCommitteesApi` و `createCommitteeApi` و `deleteCommitteeApi` و `updateCommitteeApi` و `getCommitteeByIdApi` | `useCommittees` و `useCreateCommittee` و `useDeleteCommittee` و `useUpdateCommittee` و `useGetCommittee` |
| `articles` | `getAllArticlesApi` و `getArticleByIdApi` و `createArticle` و `deleteArticleApi` و `updateArticleApi` و `getArticleSubsectionByIdApi`، والـ subsections | `useAllArticles` و `useGetArticle` و `useCreateArticle` و `useUpdateArticle` و `useDeleteArticle` و `useGetArticleSubsection`، والـ subsections، و `useCreateArticleMutation` |
| `article-categories` | `getAllCategoryApi` و `createCategory` و `deleteCategoryApi` و `updateCategoryApi` (`/Category`) | `useAllCategories` و `useCreateCategory` و `useUpdateCategory` و `useDeleteCategory` |
| `events` | `eventsApi` و `createEvent` و `getUpcomingEvents` | `useAllEvents` و `useUpcomingEvents` و `useCreateEventMutation`، وجزء الـ events في `useEventsAndCategories` |
| `event-categories` | `categoriesApi` (`/categories`) | جزء الـ categories في `useEventsAndCategories` |
| `meetings` | `apiCreateMeeting` و `getAllMeetingsApi` و `getMeetingByIdApi` و `deleteMeetingApi` و `getMeetingAttendanceApi` و `apiSubmitAttendance` و `createMeeting` | `useAllMeetings` و `useGetMeeting` و `useGetMeetingAttendance` و `useCreateMeeting` و `useDeleteMeeting` و `useSubmitAttendance` و `useCreateMeetingMutation` |
| `sponsors` | `getAllSponsorsApi` و `getSponsorByIdApi` و `createSponsorApi` و `updateSponsorApi` و `deleteSponsorApi` | `useAllSponsors` و `useCreateSponsor` و `useUpdateSponsor` و `useDeleteSponsor` |
| `emails` | `sendEmailApi` | `useSendEmail` |
| `dashboard-stats` | `getDashboardStats` و `getRecentActivities` | `useDashboardStats` و `useRecentActivities` |
| `chatbot` | `sendChatMessage` و `resetChat` | `useChatbot` و `useResetChat` |
| `lib/` | `extractArrayData` | — |

### Endpoints متكتبة مرتين (اتأكدنا منها من الكود)

| Endpoint | النسخة 1 | النسخة 2 |
|---|---|---|
| `POST /Meetings` | `apiCreateMeeting` ← `useCreateMeeting` | `createMeeting` ← `useCreateMeetingMutation` |
| `POST /Users` | `createUser` ← `useCreateUser` | `addUser` ← `useAddUserMutation` |
| `GET /Users` | `getAllUsersApi` ← `useAllUsers` | `getMembers` ← `useMembers` |
| `PUT /Users/{id}` | `updateUserById` ← `useUpdateUser` | `updateMember` ← `useUpdateMemberMutation` |
| `PUT /Admin/ActivateUser/{id}` | `activateUserByIdApi` ← `useActiveUser` | `approveMember` ← `useApproveMemberMutation` |
| `POST /Events` | `createEvent` ← `useCreateEventMutation` | `eventsApi.create` ← `useCreateEvent` |
| `GET /events` | `eventsApi.getAll` ← `useAllEvents` و `useApiEvents` | `getUpcomingEvents` ← `useUpcomingEvents` |

**ليه ده خطر مش بس شكل؟** كل نسخة ليها query key مختلف. لما الـ mutation بتعمل invalidate لـ key واحد، الشاشة اللي بتقرا الـ key التاني بتفضل عارضة داتا قديمة.

**كمان:**

- `types/index.d.ts` يتحول لملفات `.ts` عادية. الـ `tsconfig` فيه `skipLibCheck: true`، وده معناه إن **أي ملف `.d.ts` مش بيتعمله type-check**، فالأخطاء اللي جواه مستخبية.
- الـ 54 بلوك `try/catch` المتكررين في `api.ts` يتشالوا. الـ error message تتظبط مرة واحدة في الـ response interceptor بتاع `lib/api-client.ts`.
- `getDashboardStats` فيه mock fallback. يتنقل لـ `mocks/` أو يتمسح، عشان الداشبورد متعرضش أرقام وهمية من غير ما حد ياخد باله.

---

## 7. الصور: القديم والجديد

> ✅ **اتعمل في المرحلة 1** ما عدا 3 حاجات: صور unsplash في الداشبورد، و `robots.txt`، والـ 8 صور المش مستخدمة (1.د) اللي هتتمسح في المرحلة 0.

| القديم | الجديد |
|---|---|
| `assets/IEEE.png` | `assets/brand/ieee-logo.png` (ولو فيه SVG يبقى أحسن) |
| `public/IEEE BNS LIGHT.png` و `public/IEEE BNS DARK .png` | `assets/brand/ieee-bns-logo-light.png` و `ieee-bns-logo-dark.png` |
| `public/chatbot.png` | `assets/brand/chatbot-avatar.png` |
| `FHeroImage.png` | `images/home/hero.webp` |
| `WhoWeAreImage.jpg` | `images/home/who-we-are.webp` |
| `heroBg1.png` (2.8 MB، خلفية `home/About.tsx`) | `images/home/about-ieee-bg.webp` (حوالي 136 KB). ⚠️ `About.tsx` طلع ميت، فلو اتمسح امسحوها معاه |
| `heroImage1.png` (بتستخدم كصورة افتراضية للسفراء والإيفنتس) | `images/placeholders/image.webp` |
| `Committees/AI.png` … `SocialMedia.png` (12 × 5 MB، 2048×2048) | `images/committees/ai.webp` … `social-media.webp` (800px، حوالي 35 KB لكل واحدة) |
| `Chapter/<X> Icon.svg` و `<X> Background.jpeg` | `images/chapters/<x>-icon.svg` و `<x>-bg.webp` |
| `Chapter/SIGHT Icon.svg` (615 KB، صورة PNG مدفونة جوا SVG) | `images/chapters/sight-icon.svg`: اتصغرت لـ 14 KB (نفس الـ SVG بـ PNG أصغر جواه). export كـ vector حقيقي لسه أحسن لو الديزاينر يقدر |
| `Events/TimeImage.png` و `RYMImage.png` و `EnterpreneurshipWeekImage.png` | `images/events/time.webp` و `rym.webp` و `entrepreneurship-week.webp` |
| `Ambassdors/<Name> 1.jpg` (16 صورة) | `images/ambassadors/<first-last>.webp`، ولو فيه صورة تانية لنفس الشخص `-2` (مثلاً `ali-wasel-2.webp`) |
| `highBoard/chairman.png` و `viceChairman.png` و `secretary.png` و `treasure.png` و `webmaster.png` | `images/high-board/chairman.webp` و `vice-chairman.webp` و `secretary.webp` و `treasurer.webp` و `webmaster.webp` |
| `WebsiteTeam/<Name>.png/.jpg` (6 صور) | `images/website-team/<first-last>.webp` |
| `Sponsors/Hashtag.png` و `Sarapops.png` (3.3 MB) و `Techine.png` | `images/sponsors/hashtag.webp` و `sarapops.webp` و `techine.webp` |
| `public/UsersNotFound.png` | `images/placeholders/empty-state.webp` |
| `public/SocialMedia.png` (5 MB fallback) | اتمسحت، والـ fallback بقى `images/committees/social-media.webp` (نفس الصورة بالظبط) |
| صور unsplash hotlinked في الداشبورد (avatars و covers) | `images/placeholders/avatar.webp` و `image.webp` |
| `public/favicon.ico` و `public/og-image.jpg` | يفضلوا في `public/`، وضيفوا `robots.txt` |

**مقاس فعلاً بـ ImageMagick (WebP، جودة 78):**

| الصورة | قبل | بعد |
|---|---|---|
| `Committees/AI.png` (لـ 800px) | 5,150 KB | 34 KB |
| `heroBg1.png` (1920px) | 2,780 KB | 136 KB |
| `Sponsors/Sarapops.png` (لـ 400px) | 3,322 KB | 26 KB |
| `Events/TimeImage.png` (لـ 1000px) | 2,571 KB | 69 KB |
| `highBoard/viceChairman.png` (لـ 600px) | 1,467 KB | 21 KB |
| **الـ 67 صورة كلهم** | **93 MB** | **2.1 MB** |

**النتيجة الفعلية بعد المرحلة 1:** الصور اللي الموقع بيستخدمها بقت 2.3 MB على الديسك، و 59 ملف بـ 2.1 MB في الـ build. الـ home لو المستخدم نزل لآخر الصفحة بيحمّل حوالي 1.2 MB صور بدل حوالي 85 MB، ومعظمهم `lazy` فمش بيتحمّلوا غير لما يقرب منهم. فاضل 7.4 MB هم الـ 8 صور المش مستخدمة (1.د).

---

## 8. الأداء: المشاكل اللي اتقاست وحلها (بالأولوية)

### الوضع الحالي (`npm run build`)

| الصفحة | JS | JS (gzip) | chunks |
|---|---|---|---|
| Home `/` | 870 KB | 286 KB | 34 |
| Login `/login` | 898 KB | 278 KB | 24 |
| Dashboard `/dashboard` | 698 KB | 220 KB | 42 |
| About `/about` | 611 KB | 201 KB | 21 |
| Events `/events` | 594 KB | 197 KB | 18 |

| Chunk تقيل | الحجم | gzip | فيه إيه | بيتحمّل فين |
|---|---|---|---|---|
| `commitees-*.js` | 195 KB | 64 KB | Swiper + MUI + Emotion | الـ home و `/committees` |
| `entry.client-*.js` | 194 KB | 61 KB | React DOM (⚠️ كنا كاتبين إن react-markdown جواه، بس طلع مش داخل: الكود اللي كان بيستخدمه ميت فـ Vite شاله) | كل الصفحات |
| `schemas-*.js` | 150 KB | 32 KB | رسائل أخطاء Zod بأكتر من 40 لغة | Login و Register وفورمز الداشبورد |
| `proxy-*.js` | 128 KB | 42 KB | framer-motion | كل الصفحات (عن طريق الـ Navbar والشات بوت) |
| `themeSlice-*.js` | 19 KB | 7 KB | Redux للـ theme المتقفل | الـ root والداشبورد |

### بعد المرحلة 1 (اتقاس 2026-12-07)

| الصفحة | JS قبل | JS بعد | gzip قبل | gzip بعد |
|---|---|---|---|---|
| Home `/` | 870 KB | **747 KB** | 286 KB | **245 KB** (−14%) |
| Login `/login` | 898 KB | **712 KB** | 278 KB | **237 KB** (−15%) |
| Dashboard `/dashboard` | 698 KB | 690 KB | 220 KB | 217 KB |
| About `/about` | 611 KB | 593 KB | 201 KB | 196 KB |
| Events `/events` | 594 KB | 585 KB | 197 KB | 194 KB |

| Chunk | قبل | بعد |
|---|---|---|
| `commitees-*.js` | 195 KB (64 gzip) | **93 KB (29 gzip)**: MUI و Emotion اتشالوا |
| `schemas-*.js` | 150 KB (32 gzip) | **48 KB (13 gzip)**: Zod من غير رسائل الـ 40 لغة |
| شباك الشات بوت | جوا الـ root، بيتحمّل في كل صفحة | chunk لوحده 9 KB (3 gzip)، بيتحمّل لما الماوس يعدّي على الزرار أو المستخدم يدوس |
| `proxy-*.js` (framer-motion) | 128 KB | 125 KB، لسه (الحل 12) |
| `themeSlice-*.js` (Redux) | 19 KB | 18 KB، لسه (الحل 9) |

حاجات تانية اتغيرت:

- نص الـ hero (`<h1>`) بقى موجود في الـ HTML اللي جاي من السيرفر، وبيظهر على طول بدل ما يستنى 3 ثواني.
- الفونت بقى self-hosted: 4 ملفات `woff2` (عادي و italic، latin و latin-ext). في العادي بيتحمّل ملف واحد بس (latin عادي، 37 KB) ومعاه `preload`، ومبقاش فيه request لـ Google Fonts.
- ⚠️ **درس اتعلمناه:** لما اللوجوهات وصورة الشات بوت اتنقلت من `public/` لـ imports، Vite بقى يحطهم base64 جوا الـ JS لأنهم أقل من 4 KB. ومع الـ SSR الصورة بتتبعت مرتين (في الـ HTML وفي الـ JS) ومبتتكيشش لوحدها. اتحلت بـ `build.assetsInlineLimit: 0` في `vite.config.ts`.

### الحلول

| # | المشكلة | الدليل | الحل | الوقت | المكسب |
|---|---|---|---|---|---|
| ✅ 1 | **الصور** | 93 MB، والـ home بيعرض حوالي 85 MB، وصورة اللجنة 2048×2048 PNG | تصغير + WebP + `loading="lazy"` + `width` و `height` | 2–3 ساعات | **93 MB ← 2.1 MB** (اتقاس) |
| ✅ 2 | **نص الـ hero مستخبي 3 ثواني** | `{introReady && <HeroMainText />}` و `INTRO_DELAY_MS = 3000`، فالـ `<h1>` مش موجود في الـ HTML اللي جاي من السيرفر | اعرضوه على طول، وخلّوا الـ animation بالـ CSS (opacity و transform) | 15 دقيقة | LCP أسرع بحوالي 3 ثواني، والـ `<h1>` يبان لجوجل |
| ✅ 3 | **Zod default import** | `utils/schemas.ts` فيه `import z, { email } from "zod"`. في تجربة معزولة: default import = 212 KB (47 KB gzip)، و `import * as z` = 47 KB (12 KB gzip) | سطر واحد: `import * as z from "zod"` | دقيقة | حوالي 165 KB أقل (35 KB gzip) |
| ✅ 4 | **MUI + Emotion عشان toggle واحد** | الـ chunk بتاع `commitees` = 195 KB، وبيتحمّل في الـ home | toggle بـ Tailwind (حوالي 30 سطر)، وامسحوا الـ 3 packages | 30 دقيقة | جزء كبير من الـ 64 KB gzip |
| ✅ 5 | **الشات بوت متحمّل في كل صفحة** | `Chatbot` جوا `root.tsx`، فكود شباك الشات كله بيتحمّل في كل صفحة | زرار صغير بيتحمّل على طول، و `ChatWindow` يبقى `React.lazy` ويتحمّل أول ما المستخدم يدوس | 30 دقيقة | 9 KB بس، لأن react-markdown طلع مش داخل أصلاً |
| ✅ 6 | **الفونت بيتطلب مرتين** | `@import` في `index.css` (بيوقف الرسم) و `<link>` في `root.tsx` | `@fontsource-variable/montserrat`: ملف variable واحد self-hosted | 15 دقيقة | requests أقل ومفيش CSS بيوقف الرسم |
| ✅ 7 | **request على الفاضي** | الـ home بيعمل `useAllArticles()` ومش بيعرض حاجة | امسحوه | دقيقة | request أقل في كل زيارة |
| ✅ 8 | **SVG حجمه 615 KB** | `SIGHT Icon.svg` (أيقونة 39×32 جواها PNG) | export تاني كـ vector، أو WebP صغير | 5 دقايق | 600 KB أقل |
| 9 | **Redux للـ theme المتقفل** | `themeSlice` = 19 KB، و `useTheme` متعمله import في 45 ملف | امسحوه، أو context صغير لو هتشغلوا الـ dark mode | 30 دقيقة | حوالي 20 KB أقل + 45 import أقل |
| 10 | **illustrations جوا JSX** | `RegisterMainPhoto.tsx` (219 سطر) و `DashboardIllustration.tsx` (98 سطر) | ملفات `.svg` بتتعرض بـ `<img>` | 15 دقيقة | JS أقل، والـ SVG بيتكيش |
| ✅ 11 | **`<img>` من غير مقاسات** | 45 `<img>`، منهم 6 بس lazy، ومفيش ولا واحد فيه `width` | ضيفوا `width` و `height` و `loading` و `decoding` | 30 دقيقة | CLS أحسن وbandwidth أقل |
| 12 | **framer-motion في كل صفحة** | الـ `proxy` chunk = 128 KB (42 KB gzip) | `LazyMotion` + `m`، أو CSS للحركات البسيطة (fade و slide) | 1–2 ساعة | حوالي 25 KB gzip أقل |
| ✅ 13 | **الـ og:image على دومين قديم** | `https://ieee-mangment.vercel.app/og-image.jpg` | `SITE_URL` في `constants/site.ts` | 5 دقايق | المشاركة على السوشيال تعرض الصورة صح (⚠️ `SITE_URL` لسه بالدومين القديم لحد ما نتأكد من الحقيقي) |
| 14 | **مفيش SSR loaders** | الصفحات العامة بتجيب الداتا على الـ client بس، فالـ HTML بتاع events و articles بيوصل فاضي | `loader` للصفحات العامة (events و articles و `article/:id`) | بعد الـ refactor | SEO أحسن وأول عرض أسرع |

---

## 9. الخطة على مراحل

كل مرحلة PRs صغيرة، والموقع يفضل شغال بعد كل PR. **اعملوا `npm run typecheck` بعد كل خطوة.**

```
المرحلة 0 ─► المرحلة 1 ─► المرحلة 2 ─┬─► المرحلة 3 (الموقع العام)  ─┐
 (تنظيف)      (أداء سريع)   (الأساس)   ├─► المرحلة 4 (طبقة الداتا)   ─┼─► المرحلة 5 (الداشبورد) ─► المرحلة 6 (حماية)
                                      │   بالتوازي                   │
```

### المرحلة 0: تنظيف ✅ خلصت ما عدا القرارات (2026-12-07)

- [x] امسحوا الزبالة (1.أ) والكود الميت (1.ب) والصور المش مستخدمة (1.د).
  - فاضل: الملفات الميتة اللي مستنية قرار (شوف الملاحظة في 1.ب).
- [ ] قرروا في الملفات المتوقفة (1.ج).
- [x] حدّثوا الـ `.gitignore`.

### المرحلة 1: مكاسب الأداء السريعة ✅ خلصت (2026-12-07)

- [x] **1أ، الصور:** حوّلوا وغيروا الأسماء وانقلوا للشكل الجديد (الجزء 7) وحدّثوا الـ imports وضيفوا الـ attributes. واحد بس يشتغل على ده عشان ميحصلش conflicts.
  - فاضل: صور الداشبورد (unsplash) و `article.$id.tsx` لسه من غير `width` و `height`، والـ 8 صور المش مستخدمة هتتمسح في المرحلة 0.
- [x] **1ب:** Zod import، ونص الـ hero، وامسحوا `useAllArticles` من الـ home، والفونت، وأيقونة SIGHT، و `SITE_URL`.
  - فاضل: `SITE_URL` لسه بالدومين القديم لحد ما نتأكد من الدومين الحقيقي.
- [x] **1ج:** toggle بـ Tailwind بدل MUI، وشات بوت lazy، وامسحوا MUI و Emotion.
  - فاضل: `react-markdown` و `remark-gfm` متثبتين ومش مستخدمين (**قرار**، الجزء 10).
- [x] الصور الصغيرة مبقتش بتتحط base64 جوا الـ JS والـ HTML (`build.assetsInlineLimit: 0`).

### المرحلة 2: الأساس (1–2 PR، **لازم تخلص قبل أي شغل بالتوازي**)

- [ ] اعملوا الفولدرات الجديدة، وانقلوا `app.css` لـ `styles/`، والـ tokens لـ `@theme`.
- [ ] الـ layout routes: `PublicLayout` (Navbar + Footer + Chatbot)، و `AuthLayout`، و `DashboardLayout` (`RequireAuth` مرة واحدة). وصغّروا `root.tsx`.
- [ ] الـ shared UI (الجزء 3): `SectionHeader` و `StatCard` و `Modal` و `ConfirmDialog` و `SuccessDialog` و `Pagination` و `EmptyState` و `Avatar` و `Logo` و `Skeleton` و `StepProgress` والأيقونات.
- [ ] `lib/`: `api-client.ts` (ومعاه تظبيط الـ errors في الـ interceptor) و `query-client.ts` و `navigation.ts` و `extract-array-data.ts`.

### المرحلة 3: الموقع العام (بالتوازي، كل واحد section أو صفحة)

- [ ] الـ 12 section بتوع الـ home، كل section لوحده (2.ب).
- [ ] `about` و `events` و `articles` و `article-details` و `committees` و `login` و `register` (2.أ).

### المرحلة 4: طبقة الداتا (بالتوازي مع 3، كل واحد feature)

- [ ] اعملوا `features/<x>/` لكل كيان (الجزء 6)، وادمجوا الـ endpoints المكررة، واعملوا `xxxKeys`.
- [ ] في الآخر امسحوا `lib/api.ts` و `hooks/useApi.ts` و `utils/schemas.ts` و `types/index.d.ts`.

> المرحلة 3 و 4 مش هيضربوا في بعض كتير، لأن معظم sections الـ home داتا ثابتة ومش بتكلم الـ API.

### المرحلة 5: الداشبورد (بالتوازي، كل واحد صفحة)

- [ ] overview (high-board و hr …)، و users، و committees، و articles، و events + categories، و meetings، و emails، و sponsors، و profile (2.د).
- [ ] ادمجوا المودالز المكررة (2.هـ).

### المرحلة 6: حماية الهيكلة

- [ ] ESLint + Prettier + قاعدة الـ boundaries + knip + husky (الجزء 14 في `project-structure.md`).
- [ ] حدّثوا `CLAUDE.md` والـ docs القديمة.

### Definition of Done لأي صفحة

- [ ] الصفحة في `pages/<page>/`، وملف الصفحة أقل من 100 سطر.
- [ ] مفيش ملف فوق حوالي 200 سطر.
- [ ] مفيش import من فولدر صفحة تانية.
- [ ] الداتا الثابتة في `data/`، والصور WebP في الفولدر الصح وفيها `width` و `height`.
- [ ] الألوان من الـ tokens.
- [ ] `npm run typecheck` نجح، والصفحة شكلها زي ما كانت بالظبط (قارنوا screenshot قبل وبعد، موبايل وديسكتوب).

---

## 10. قرارات محتاجة رأيكم

| # | القرار | الاختيارات | الاقتراح |
|---|---|---|---|
| 1 | الـ Dark mode | (أ) نشيله خالص: Redux و 593 كلاس `dark:` و 45 import لـ `useTheme`. (ب) نشغله صح | **(أ)** دلوقتي، ولو احتجناه بعدين نرجعه بـ Tailwind `dark` variant و context صغير |
| 2 | Tasks و Settings (13 ملف) | (أ) tag + نمسحهم. (ب) نسيبهم | **(أ)** |
| 3 | section الـ OurImpact (7 ملفات) | (أ) نمسحه. (ب) نرجعه للـ home | محتاج رأيكم: هل اتشال عن قصد؟ |
| 4 | الـ Footer | (أ) في كل الصفحات العامة. (ب) في الـ home بس زي دلوقتي | **(أ)** |
| 5 | URL المقالة | (أ) `/articles/:id` مع redirect من القديم. (ب) نسيب `/article/:id` | (أ) أنضف، بس مش ضروري |
| 6 | الـ mock data (داشبورد الـ HR، و fallback الإحصائيات) | (أ) في فولدر `mocks/` ومكتوب عليها إنها mock. (ب) نمسحها | **(أ)** لحد ما الـ API يجهز |
| 7 | لغة الـ docs | (أ) عربي زي دلوقتي. (ب) إنجليزي. (ج) الاتنين | — |
| 8 | section الـ About القديم (`home/About.tsx`) | (أ) نمسحه هو وصورته. (ب) نرجعه للـ home | محتاج رأيكم، زي OurImpact |
| 9 | ردود الشات بوت | (أ) نعرضها كـ markdown (bold و lists و links) بـ `react-markdown` جوا شباك الشات (lazy، فمش هيتقّل الصفحات). (ب) نسيبها نص عادي ونشيل الـ 2 packages | لو الـ AI بيرد بـ markdown يبقى **(أ)** |
| 10 | الدومين الحقيقي للموقع | الـ og:image بيشاور على `ieee-mangment.vercel.app` | محتاجين الدومين الصح عشان `SITE_URL` في `constants/site.ts` |
