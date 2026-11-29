import { SectionDecor } from "@/components/SectionDecor";
import { openRegistration } from "@/components/RegistrationModal";
import type { RegistrationContext } from "@/lib/registration-context";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { AnimatedSection } from "@/components/AnimatedSection";
import {
  CalendarDays, Star, Snowflake, Leaf, Sun, Flower2,
  Heart, Sparkles, Trees, Smartphone, Smile, ArrowRight,
  ChevronDown, ChevronLeft, ChevronRight, Pause, Play, Users2, Lightbulb, Compass, Handshake, Target, Loader2, CheckCircle2,
} from "lucide-react";
import { Snowfall } from "@/components/Snowfall";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { buildRegistrationSubject, currentPageMeta } from "@/lib/registration-context";
import { Star4, Dot, Squiggle, BlobShape } from "@/components/Blobs";

export const Route = createFileRoute("/camps")({
  head: () => ({
    meta: [
      { title: "Табори — UFO STEAM HUB" },
      { name: "description", content: "STEAM-табори для дітей і підлітків та сезонні програми." },
      { property: "og:title", content: "Табори — UFO STEAM HUB" },
      { property: "og:description", content: "Сезонні та підліткові табори UFO STEAM HUB." },
    ],
  }),
  component: CampsPage,
});

type UpcomingCamp = {
  emoji: string;
  date: string;
  title: string;
  desc: string;
  color: string;
  program: { day: string; text: string }[];
};


import poltavaPoster from "@/assets/camps/winter-events/poltava.webp";
import teenPartyPoster from "@/assets/camps/winter-events/teen-party.webp";
import lightCampPoster from "@/assets/camps/winter-events/light-camp.webp";

const winterEvents: {
  title: string;
  registrationType: RegistrationContext["registrationType"];
  date?: string;
  time?: string;
  age?: string;
  description: string;
  details: string[];
  price: string;
  poster: string;
}[] = [
  {
    title: "Полтавська хода звіздарів",
    registrationType: "family_trip",
    date: "27 грудня",
    description: "Сімейна подорож до традицій Різдва. Готуємо звізди та вирушаємо з Кременчука до Полтави, щоб стати частиною різдвяного дійства!",
    details: ["Їдемо орендованим автобусом."],
    price: "900 грн за дорослого\n700 грн за дитину до 12 років",
    poster: poltavaPoster,
  },
  {
    title: "Передноворічний двіж",
    registrationType: "winter_event",
    date: "28–29 грудня",
    time: "14:00–17:00",
    age: "Для підлітків 11+ років",
    description: "Дві передноворічні зустрічі для підлітків у святковій атмосфері.",
    details: [],
    price: "1 000 грн",
    poster: teenPartyPoster,
  },
  {
    title: "Табір «Світло в тобі»",
    registrationType: "camp",
    date: "4–8 січня",
    description: "Зимовий табір для дітей з творчістю, іграми та святковими пригодами.",
    age: "Для дітей 7–12 років",
    details: ["Театр Комедії МО", "Харчування оплачується окремо. Доставка з «Роккави»."],
    price: "3 000 грн (раннє бронювання 28 грудня — 2 800 грн)",
    poster: lightCampPoster,
  },
];

const campRules = [
  {
    title: "Повага",
    subtitle: "Слухаємо одне одного, підтримуємо команду й дбайливо ставимося до кожної дитини.",
    icon: Heart, bg: "bg-ufo-pink/10", color: "text-ufo-pink", accent: "border-ufo-pink",
  },
  {
    title: "Самозарадність",
    subtitle: "Вчимося пробувати, питати, приймати рішення й поступово ставати впевненішими.",
    icon: Sparkles, bg: "bg-ufo-blue/10", color: "text-primary", accent: "border-ufo-blue",
  },
  {
    title: "Гуляємо щодня",
    subtitle: "Щодня маємо час для руху, свіжого повітря, ігор і перезавантаження.",
    icon: Trees, bg: "bg-ufo-green/10", color: "text-ufo-green", accent: "border-ufo-green",
  },
  {
    title: "Без гаджетів",
    subtitle: "Замість екранів — живе спілкування, творчість, дослідження, командна робота й активності.",
    icon: Smartphone, bg: "bg-ufo-yellow/30", color: "text-primary", accent: "border-ufo-yellow",
  },
  {
    title: "Бу-бу-бу",
    subtitle: "Бурчати можна — ми всі іноді втомлюємося чи не в настрої. Але робимо це без образ, з повагою до інших і з готовністю повернутися до пригод.",
    icon: Smile, bg: "bg-ufo-pink/10", color: "text-ufo-pink", accent: "border-ufo-pink",
  },
];

import winter1 from "@/assets/camps/winter1.webp";
import winter2 from "@/assets/camps/winter2.webp";
import winter3 from "@/assets/camps/winter3.webp";
import winter4 from "@/assets/camps/winter4.webp";
import autumn1 from "@/assets/camps/autumn1.webp";
import autumn2 from "@/assets/camps/autumn2.webp";
import autumn3 from "@/assets/camps/autumn3.webp";
import autumn4 from "@/assets/camps/autumn4.webp";
import summer1 from "@/assets/camps/summer1.webp";
import summer2 from "@/assets/camps/summer2.webp";
import summer3 from "@/assets/camps/summer3.webp";
import summer4 from "@/assets/camps/summer4.webp";
import spring1 from "@/assets/camps/spring1.webp";
import spring2 from "@/assets/camps/spring2.webp";
import spring3 from "@/assets/camps/spring3.webp";
import spring4 from "@/assets/camps/spring4.webp";

const seasons = [
  {
    key: "winter",
    name: "Зимовий",
    desc: "присвячуємо магії свят і пошуку світла в собі",
    icon: Snowflake,
    bg: "bg-ufo-blue",
    features: [
      "Новорічні майстерні та творчі проєкти",
      "Пошук світла та тепла у собі",
      "Історії, ігри та затишні активності",
      "Прогулянки та зимові пригоди",
    ],
    gallery: [
      winter1,
      winter2,
      winter3,
      winter4,
    ],
  },
  {
    key: "autumn",
    name: "Осінній",
    desc: "енергія міста, табір для підлітків щоб полюбити себе і знайти себе у цьому місті",
    icon: Leaf,
    bg: "bg-ufo-pink",
    features: [
      "Формат для підлітків",
      "Дослідження міста та себе у ньому",
      "Творчі проєкти та самопізнання",
      "Спілкування з однолітками",
    ],
    gallery: [
      autumn1,
      autumn2,
      autumn3,
      autumn4,
    ],
  },
  {
    key: "summer",
    name: "Літній",
    desc: "у ритмі з природою а також тематичні табори",
    icon: Sun,
    bg: "bg-ufo-yellow",
    features: [
      "Тематичні тижні протягом літа",
      "У ритмі з природою",
      "STEAM-експерименти на свіжому повітрі",
      "Прогулянки, ігри та відкриття щодня",
    ],
    gallery: [
      summer1,
      summer2,
      summer3,
      summer4,
    ],
  },
  {
    key: "spring",
    name: "Весняний",
    desc: "детективні пригоди",
    icon: Flower2,
    bg: "bg-ufo-green",
    features: [
      "Детективні квести та розслідування",
      "Логіка, спостережливість, команда",
      "Пригоди у місті та на природі",
      "Творчі та наукові виклики",
    ],
    gallery: [
      spring1,
      spring2,
      spring3,
      spring4,
    ],
  },
];

const teenCampFeatures = [
  { title: "Проєктна робота", icon: Target, bg: "bg-ufo-blue/10", color: "text-primary" },
  { title: "Командні челенджі", icon: Users2, bg: "bg-ufo-green/10", color: "text-ufo-green" },
  { title: "Технології та творчість", icon: Lightbulb, bg: "bg-ufo-yellow/30", color: "text-primary" },
  { title: "Самостійність і відповідальність", icon: Compass, bg: "bg-ufo-pink/10", color: "text-ufo-pink" },
  { title: "Спілкування з однолітками", icon: Handshake, bg: "bg-ufo-blue/10", color: "text-primary" },
  { title: "Практичний результат", icon: Star, bg: "bg-ufo-green/10", color: "text-ufo-green" },
];

const reviews = [
  { name: "Олена Б.", text: "Дівчатка, дякую вам за організацію як сьогоднішнього дня, так і взагалі можливості дітям бути в вашому таборі!!! Моя дитина дуже задоволена😍" },
  { name: "Олена Ш.", text: "Щиро дякую за щасливу і задоволену дитину👍враження від табору дуже позитивні😁Чекаємо нових цікавих ідей 👍👍👍!" },
  { name: "Владислава К.", text: "Доєднуюсь! ! Безмежно вдячна вам! Я кожен день бачила свого сина дуже задоволеного і щасливого - це так цінно! ❤️❤️❤️❤️" },
];

const FORM_ENDPOINT = "https://formsubmit.co/ajax/ufosteamhub@gmail.com";

function CampDetailsDialog({ camp, open, onOpenChange }: {
  camp: UpcomingCamp | null;
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const [childName, setChildName] = useState("");
  const [childAge, setChildAge] = useState("");
  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("");
  const [categoryOther, setCategoryOther] = useState("");
  const [health, setHealth] = useState("");
  const [allergies, setAllergies] = useState("");
  const [consentData, setConsentData] = useState(false);
  const [consentPhoto, setConsentPhoto] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  function reset() {
    setChildName(""); setChildAge(""); setParentName(""); setPhone("");
    setCategory(""); setCategoryOther(""); setHealth(""); setAllergies("");
    setConsentData(false); setConsentPhoto(false); setSuccess(false);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!camp) return;
    if (!childName.trim() || !childAge.trim() || !parentName.trim() || !phone.trim() || !category) {
      toast.error("Будь ласка, заповніть усі обов'язкові поля.");
      return;
    }
    if (category === "Інше" && !categoryOther.trim()) {
      toast.error("Будь ласка, вкажіть категорію.");
      return;
    }
    if (!consentData || !consentPhoto) {
      toast.error("Підтвердьте згоду на обробку персональних даних та фото-/відеозйомку.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: buildRegistrationSubject({
            registrationType: "camp",
            sourcePage: "Сторінка Табори",
            program: camp.title,
            date: camp.date,
          }),
          _template: "table",
          "Тип заявки": "Табір",
          "Сторінка сайту": "Сторінка Табори",
          "Табір": camp.title,
          "Дати": camp.date,
          "Ім'я учасника/учасниці": childName,
          "Повних років": childAge,
          "Ім'я та прізвище одного з батьків або опікунів": parentName,
          "Контактний номер телефону": phone,
          "Категорія": category === "Інше" ? `Інше: ${categoryOther}` : category,
          "Особливості здоров'я": health || "—",
          "Алергічні реакції": allergies || "—",
          "Згода на обробку персональних даних": "Так",
          "Згода на фото-/відеозйомку": "Так",
          "Джерело": "UFO STEAM HUB — сторінка Табори",
          ...(() => {
            const m = currentPageMeta();
            return {
              ...(m.url ? { "URL сторінки": m.url } : {}),
              ...(m.pathname ? { "Шлях сторінки": m.pathname } : {}),
              ...(m.submittedAt ? { "Дата та час відправлення": m.submittedAt } : {}),
            };
          })(),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSuccess(true);
      toast.success("Заявку надіслано!");
    } catch (err) {
      console.error("Camp registration failed", err);
      toast.error("Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o);
        if (!o) setTimeout(reset, 200);
      }}
    >
      <DialogContent className="rounded-3xl sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        {!camp ? null : success ? (
          <div className="py-6 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-ufo-green/15 flex items-center justify-center mb-4">
              <CheckCircle2 className="h-9 w-9 text-ufo-green" />
            </div>
            <DialogTitle className="text-2xl font-semibold text-primary">Дякуємо!</DialogTitle>
            <p className="mt-3 text-sm text-muted-foreground">
              Ми отримали вашу заявку та зв'яжемося з вами найближчим часом.
            </p>
            <Button
              type="button"
              onClick={() => onOpenChange(false)}
              className="mt-6 w-full rounded-lg bg-ufo-yellow hover:bg-ufo-yellow/90 text-primary font-semibold"
            >
              Закрити
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <div className="text-3xl" aria-hidden>{camp.emoji}</div>
              <DialogTitle className="text-2xl font-semibold text-primary">{camp.title}</DialogTitle>
              <DialogDescription className="flex items-center gap-2 text-sm">
                <CalendarDays className="h-4 w-4 text-ufo-pink" />
                <span className="font-semibold text-foreground">{camp.date}</span>
              </DialogDescription>
              <p className="text-sm text-muted-foreground pt-1">{camp.desc}</p>
            </DialogHeader>

            {/* Програма */}
            <div className="mt-4">
              <h3 className="text-lg font-semibold text-foreground mb-3">Програма по днях</h3>
              <ol className="space-y-3">
                {camp.program.map((p) => (
                  <li key={p.day} className="rounded-2xl border-2 border-border bg-card p-4">
                    <p className="text-sm font-semibold text-primary">{p.day}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Форма */}
            <div className="mt-6 border-t pt-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Записатися на табір</h3>
              <form onSubmit={onSubmit} className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Ім'я учасника/учасниці табору <span className="text-ufo-pink">*</span></Label>
                  <Input value={childName} onChange={(e) => setChildName(e.target.value)} required className="mt-1 rounded-xl" />
                </div>
                <div>
                  <Label className="text-sm font-medium">Повних років <span className="text-ufo-pink">*</span></Label>
                  <Input type="number" min={3} max={18} value={childAge} onChange={(e) => setChildAge(e.target.value)} required className="mt-1 rounded-xl" />
                </div>
                <div>
                  <Label className="text-sm font-medium">Ім'я та прізвище одного з батьків або опікунів <span className="text-ufo-pink">*</span></Label>
                  <Input value={parentName} onChange={(e) => setParentName(e.target.value)} required className="mt-1 rounded-xl" />
                </div>
                <div>
                  <Label className="text-sm font-medium">Контактний номер телефону <span className="text-ufo-pink">*</span></Label>
                  <Input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+380..." required className="mt-1 rounded-xl" />
                </div>
                <div>
                  <Label className="text-sm font-medium">Чи належите до наступних категорій? <span className="text-ufo-pink">*</span></Label>
                  <RadioGroup value={category} onValueChange={setCategory} className="mt-2 space-y-2">
                    {["Новомістяни", "Родини військових", "Ні", "Інше"].map((opt) => (
                      <div key={opt} className="flex items-center gap-2">
                        <RadioGroupItem value={opt} id={`cat-${opt}`} />
                        <Label htmlFor={`cat-${opt}`} className="text-sm font-normal cursor-pointer">{opt}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                  {category === "Інше" && (
                    <Input
                      value={categoryOther}
                      onChange={(e) => setCategoryOther(e.target.value)}
                      placeholder="Вкажіть категорію"
                      className="mt-2 rounded-xl"
                    />
                  )}
                </div>
                <div>
                  <Label className="text-sm font-medium">Чи має ваша дитина особливості здоровʼя, на які необхідно звернути увагу?</Label>
                  <Textarea
                    value={health}
                    onChange={(e) => setHealth(e.target.value)}
                    placeholder="Наприклад: режим, обмеження активності, особливі потреби, важлива інформація для команди."
                    className="mt-1 rounded-xl"
                    rows={3}
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium">Чи має ваша дитина алергічні реакції?</Label>
                  <Textarea
                    value={allergies}
                    onChange={(e) => setAllergies(e.target.value)}
                    placeholder="Наприклад: продукти, напої, медикаменти або інші алергени."
                    className="mt-1 rounded-xl"
                    rows={3}
                  />
                </div>

                {/* Consents */}
                <div className="space-y-3 pt-2">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <Checkbox
                      checked={consentData}
                      onCheckedChange={(v) => setConsentData(v === true)}
                      className="mt-0.5"
                    />
                    <span className="text-sm text-foreground">
                      Я даю згоду на обробку персональних даних відповідно до чинного законодавства України.
                    </span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <Checkbox
                      checked={consentPhoto}
                      onCheckedChange={(v) => setConsentPhoto(v === true)}
                      className="mt-0.5"
                    />
                    <span className="text-sm text-foreground">
                      Я даю згоду на фото- та відеозйомку дитини під час табірної зміни.
                    </span>
                  </label>
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-ufo-yellow hover:bg-ufo-yellow/90 text-primary py-3 font-semibold text-base shadow-md"
                >
                  {submitting ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" /> Надсилаємо...
                    </span>
                  ) : (
                    "Надіслати заявку"
                  )}
                </Button>
              </form>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function CampsPage() {
  const [selectedCamp, setSelectedCamp] = useState<UpcomingCamp | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const [story, setStory] = useState<{ season: (typeof seasons)[number]; index: number } | null>(null);
  const storyTrigger = useRef<HTMLButtonElement | null>(null);
  const [storyPaused, setStoryPaused] = useState(false);
  const [storyHeld, setStoryHeld] = useState(false);
  const storyPress = useRef<{ x: number; time: number } | null>(null);

  function releaseStory() {
    storyPress.current = null;
    setStoryHeld(false);
  }

  function openCamp(camp: UpcomingCamp) {
    setSelectedCamp(camp);
    setDetailsOpen(true);
  }

  function moveStory(direction: number) {
    setStory((current) => {
      if (!current) return current;
      const index = Math.max(0, current.index + direction);
      return index >= current.season.gallery.length ? null : { ...current, index };
    });
  }

  return (
    <>
      <div className="home-snow-content">
        <Snowfall light />
        {/* Hero */}
        <section className="page-intro py-12 md:py-28 bg-ufo-cream text-center relative overflow-hidden">
          <Star4 className="absolute top-10 left-10" color="#f7df5d" size={50} />
          <Dot className="absolute top-20 right-20" color="var(--ufo-pink)" size={20} />
          <Squiggle className="absolute bottom-10 right-10 opacity-70" color="#17c590" size={130} />
          <BlobShape className="absolute -bottom-12 -left-12 opacity-25" color="#3056dd" size={200} />

          <AnimatedSection className="relative mx-auto max-w-3xl px-4">
            <h1 className="text-3xl md:text-5xl font-semibold text-foreground">
              Наші <span className="text-ufo-pink">табори</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Канікули з користю — STEAM-табори UFO STEAM HUB, де діти відкривають нове, знаходять друзів та отримують незабутні враження.
            </p>
          </AnimatedSection>
        </section>


        <section className="section-art bg-background pt-12 pb-4! md:pt-20 md:pb-6!" aria-labelledby="camp-atmosphere">
          <SectionDecor tone="rose" side="right" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="text-center mb-8">
              <h2 id="camp-atmosphere" className="text-3xl md:text-4xl font-semibold text-foreground">
                Атмосфера наших <span className="text-ufo-green">таборів</span>
              </h2>
            </AnimatedSection>

            <div className="mx-auto grid max-w-lg grid-cols-4 gap-2 sm:gap-5">
              {seasons.map((season) => (
                <button
                  key={season.key}
                  type="button"
                  aria-haspopup="dialog"
                  className="camp-story-trigger flex min-w-0 flex-col items-center gap-2 rounded-xl text-xs font-semibold text-foreground outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary sm:text-sm"
                  onClick={(event) => {
                    storyTrigger.current = event.currentTarget;
                    setStoryPaused(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
                    releaseStory();
                    setStory({ season, index: 0 });
                  }}
                >
                  <span className={`relative block aspect-square w-full overflow-hidden rounded-full ${season.bg}`}>
                    <span className="absolute inset-[3px] overflow-hidden rounded-full border-2 border-background">
                      <ResponsiveImage
                        src={season.gallery[0]}
                        sizes="(min-width: 640px) 108px, 22vw"
                        alt=""
                        className="block size-full object-cover"
                      />
                    </span>
                  </span>
                  {season.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section-art bg-background pt-4! pb-12 md:pt-6! md:pb-20" aria-labelledby="camp-winter-events">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 id="camp-winter-events" className="mb-6 text-center text-3xl font-semibold md:mb-10 md:text-4xl">
              Зимові <span className="text-primary">події</span>
            </h2>
            <div className="mx-auto grid max-w-xl gap-4 md:max-w-none md:grid-cols-2 xl:grid-cols-3">
              {winterEvents.map(({ title, registrationType, date, time, age, description, details, price, poster }) => (
                <article key={title} className="flex min-w-0 flex-col items-center gap-3">
                  <h3 className="sr-only">{title}</h3>
                  <img
                    src={poster}
                    alt=""
                    width={800}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full rounded-3xl"
                  />
                  <details className="group w-full">
                    <summary
                      className="parent-button winter-workshops__button mx-auto flex w-full max-w-64 cursor-pointer list-none px-6 [&::-webkit-details-marker]:hidden"
                      aria-label={`Детальніше: ${title}`}
                    >
                      Детальніше <ChevronDown className="size-4 group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <div className="mt-3 space-y-3 rounded-2xl border border-primary/15 bg-primary/5 p-4 text-sm leading-relaxed">
                      <p>{description}</p>
                      <div>
                        <h4 className="font-bold text-primary">Умови участі</h4>
                        <ul className="mt-1 space-y-1">
                          {[date, time, age, ...details].filter(Boolean).map((condition) => (
                            <li key={condition}>{condition}</li>
                          ))}
                        </ul>
                      </div>
                      <p className="whitespace-pre-line"><strong className="text-primary">Вартість:</strong> {price}</p>
                      <button
                        type="button"
                        className="parent-button winter-workshops__button w-full px-6"
                        aria-label={`Зареєструватися: ${title}`}
                        onClick={() => openRegistration({
                          registrationType,
                          sourcePage: "Табори — зимові події",
                          eventName: title,
                          date,
                          time,
                          age,
                          additionalInfo: [price, ...details].join("\n"),
                        })}
                      >
                        Зареєструватися
                      </button>
                    </div>
                  </details>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Правила нашого табору */}
        <section className="section-art py-12 md:py-20 bg-background">
          <SectionDecor tone="sun" side="left" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="text-center mb-12 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
                Правила <span className="text-primary">нашого табору</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Кілька простих орієнтирів, які роблять кожен день у таборі теплим і цікавим.
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-2 gap-3 max-md:-mx-4 max-md:snap-x max-md:snap-mandatory max-md:auto-cols-[min(80%,20rem)] max-md:grid-flow-col max-md:grid-cols-none max-md:overflow-x-auto max-md:scroll-px-4 max-md:px-4 max-md:pb-3 md:gap-4 lg:grid-cols-5">
              {campRules.map((r, i) => (
                <AnimatedSection key={r.title} delay={i * 0.05} className="max-md:snap-start">
                  <div className={`rounded-2xl md:rounded-3xl bg-card border-2 ${r.accent} p-3 md:p-5 text-center shadow-sm hover:shadow-md md:hover:-translate-y-1 transition-all h-full`}>
                    <div className={`${r.bg} rounded-xl md:rounded-2xl w-10 h-10 md:w-14 md:h-14 mx-auto flex items-center justify-center mb-2 md:mb-3`}>
                      <r.icon className={`h-5 w-5 md:h-7 md:w-7 ${r.color}`} strokeWidth={1.75} />
                    </div>
                    <p className="text-xs md:text-sm font-semibold text-foreground">
                      {r.title}
                    </p>
                    <p className="mt-1.5 md:mt-2 text-[11px] md:text-xs text-muted-foreground leading-relaxed">
                      {r.subtitle}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="section-art py-14 md:py-12 md:py-20 bg-ufo-cream">
          <SectionDecor tone="blue" side="left" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="text-center mb-10 md:mb-14">
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
                Відгуки <span className="text-ufo-pink">батьків</span>
              </h2>
            </AnimatedSection>

            {/* Mobile: horizontal swipe carousel with CTA at end */}
            <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {reviews.map((r) => (
                <div key={r.name} className="snap-center shrink-0 w-[85%]">
                  <div className="rounded-3xl bg-card border-2 border-border p-5 shadow-md h-full">
                    <div className="flex gap-1 mb-3">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="h-4 w-4 fill-ufo-yellow text-ufo-yellow" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground italic">"{r.text}"</p>
                    <p className="mt-4 text-sm font-semibold text-foreground">— {r.name}</p>
                  </div>
                </div>
              ))}
              {/* Final CTA card */}
              <div className="snap-center shrink-0 w-[85%]">
                {/* TODO: swap Link `to` to a dedicated review-submission page if one is added */}
                <div className="rounded-3xl bg-ufo-yellow border-2 border-ufo-yellow p-5 shadow-md h-full flex flex-col">
                  <div className="text-3xl mb-2" aria-hidden>❤️</div>
                  <h3 className="text-lg font-semibold text-primary">Додайте свій відгук ❤️</h3>
                  <p className="mt-2 text-sm text-primary/80 flex-1">
                    Ми будемо дуже вдячні, якщо ви поділитеся своїми враженнями про UFO STEAM HUB.
                  </p>
                  <Link
                    to="/contacts"
                    className="button-volume mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-md"
                    aria-label="Залишити відгук — перейти до контактів"
                  >
                    Залишити відгук <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
            <p className="md:hidden -mt-2 text-center text-xs text-muted-foreground">Гортайте вбік →</p>

            {/* Desktop grid unchanged */}
            <div className="hidden md:grid grid-cols-3 gap-6">
              {reviews.map((r, i) => (
                <AnimatedSection key={r.name} delay={i * 0.1}>
                  <div className="rounded-3xl bg-card border-2 border-border p-6 shadow-md hover:shadow-lg transition-shadow h-full">
                    <div className="flex gap-1 mb-3">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="h-4 w-4 fill-ufo-yellow text-ufo-yellow" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground italic">"{r.text}"</p>
                    <p className="mt-4 text-sm font-semibold text-foreground">— {r.name}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

      </div>

      <Dialog open={!!story} onOpenChange={(open) => !open && setStory(null)}>
        <DialogContent
          className="max-w-md gap-2 overflow-y-auto rounded-3xl border-white/15 bg-slate-950 p-3 text-white max-h-[94svh] sm:rounded-3xl sm:p-4"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            storyTrigger.current?.focus();
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              moveStory(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}
        >
          {story && (
            <>
              <div className="flex gap-1.5 pr-12" aria-hidden="true">
                {story.season.gallery.map((slide, index) => (
                  <span key={slide} className="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
                    {index < story.index && <span className="block size-full bg-white" />}
                    {index === story.index && (
                      <span
                        className="camp-story-progress block size-full bg-white"
                        style={{ animationPlayState: storyPaused || storyHeld ? "paused" : "running" }}
                        onAnimationEnd={() => moveStory(1)}
                      />
                    )}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between gap-2 pr-12">
                <DialogTitle className="flex min-h-9 items-center gap-2 text-base text-white">
                  <story.season.icon className="size-5 shrink-0" aria-hidden="true" />
                  {story.season.name} табір
                </DialogTitle>
                <button
                  type="button"
                  className="grid size-9 shrink-0 place-items-center rounded-full text-white hover:bg-white/15 focus-visible:outline-2"
                  aria-label={storyPaused ? "Відновити історію" : "Призупинити історію"}
                  onClick={() => setStoryPaused((paused) => !paused)}
                >
                  {storyPaused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
                </button>
              </div>
              <DialogDescription className="sr-only">
                Фото змінюються автоматично. Торкніться краю фото або гортайте вбік. Затисніть фото для паузи.
              </DialogDescription>

              <div className="relative overflow-hidden rounded-2xl bg-slate-900">
                <div
                  className="h-[min(60svh,30rem)] touch-pan-y select-none"
                  onPointerDown={(event) => {
                    if (!event.isPrimary || event.button !== 0) return;
                    event.currentTarget.setPointerCapture(event.pointerId);
                    storyPress.current = { x: event.clientX, time: event.timeStamp };
                    setStoryHeld(true);
                  }}
                  onPointerCancel={releaseStory}
                  onLostPointerCapture={releaseStory}
                  onPointerUp={(event) => {
                    if (!event.isPrimary || !storyPress.current) return;
                    const { x, time } = storyPress.current;
                    const distance = event.clientX - x;
                    const bounds = event.currentTarget.getBoundingClientRect();
                    releaseStory();
                    if (Math.abs(distance) > 40) moveStory(distance < 0 ? 1 : -1);
                    else if (Math.abs(distance) < 12 && event.timeStamp - time < 350) {
                      moveStory(x < bounds.left + bounds.width / 2 ? -1 : 1);
                    }
                  }}
                >
                  <ResponsiveImage
                    src={story.season.gallery[story.index]}
                    alt={`Фото ${story.index + 1} з табору`}
                    sizes="(min-width: 480px) 416px, 90vw"
                    className="size-full object-contain"
                    loading="eager"
                    draggable={false}
                  />
                </div>
                <button
                  type="button"
                  className="absolute left-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-white hover:bg-black focus-visible:outline-2"
                  onClick={() => moveStory(-1)}
                  aria-label="Попередній слайд"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="absolute right-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-white hover:bg-black focus-visible:outline-2"
                  onClick={() => moveStory(1)}
                  aria-label="Наступний слайд"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </div>
              <div className="rounded-xl bg-white/10 px-3 py-2.5 text-sm text-white" role="status">
                <span className="sr-only">Фото {story.index + 1} з {story.season.gallery.length}. </span>
                <p>{story.season.features[story.index]}</p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
