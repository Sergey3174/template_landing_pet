const navItems = [
  "Возможности",
  "Устройства",
  "Как это работает",
  "Преимущества",
  "Контакты",
];

const navTargets = [
  "features",
  "devices",
  "how-it-works",
  "benefits",
  "contacts",
];

const flowItems = [
  "Ошейник",
  "Ретранслятор",
  "Ретранслятор",
  "Шлюз",
  "Traccar",
];

const howItWorks = [
  {
    step: "1",
    title: "Ошейник определяет координаты",
    text: "GPS/ BLE-модуль фиксирует местоположение питомца и готовит пакет данных.",
  },
  {
    step: "2",
    title: "Данные передаются по LoRa",
    text: "Сигнал идет через автономную mesh-сеть без зависимости от операторов.",
  },
  {
    step: "3",
    title: "Ретрансляторы расширяют покрытие",
    text: "Каждый узел усиливает сеть и увеличивает дальность поиска на местности.",
  },
  {
    step: "4",
    title: "Шлюз собирает пакет",
    text: "Веб-интерфейс получает телеметрию и отправляет ее в систему мониторинга.",
  },
  {
    step: "5",
    title: "История доступна в Traccar",
    text: "Маршрут, последняя точка и сценарий поиска сохраняются в интерфейсе.",
  },
];

const devices = [
  {
    title: "Ошейник",
    text: "GPS, BLE, акселерометр, LoRa-модуль и автономное питание.",
    tags: ["GPS", "BLE", "LoRa"],
    accent: "collar",
  },
  {
    title: "Ретрик",
    text: "24/7 узел, который пересылает телеметрию и формирует mesh-маршрут.",
    tags: ["24/7", "Solar", "Mesh"],
    accent: "relay",
  },
  {
    title: "Шлюз",
    text: "Веб-интерфейс, карта сети, журнал событий и экспорт данных в Traccar.",
    tags: ["Web", "API", "Cloud"],
    accent: "collar",
  },
  {
    title: "Поисковик",
    text: "Полевой RSSI-поиск и навигация по последнему известному сигналу.",
    tags: ["RSSI", "BLE", "Field"],
    accent: "gateway",
  },
];

const deviceAccentStyles = {
  collar: {
    card: "bg-blue-50/50",
    title: "text-[#163b7a]",
    tag: "border-blue-200 bg-blue-50 text-blue-700",
  },
  relay: {
    card: "bg-emerald-50/50",
    title: "text-emerald-700",
    tag: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
  gateway: {
    card: "bg-violet-50/50",
    title: "text-violet-700",
    tag: "border-violet-200 bg-violet-50 text-violet-700",
  },
  searcher: {
    card: "bg-amber-50/50",
    title: "text-amber-700",
    tag: "border-amber-200 bg-amber-50 text-amber-700",
  },
};

const features = [
  "Mesh без инфраструктуры",
  "GPS + Store & Forward",
  "Поиск по RSSI",
  "BLE для последних метров",
  "Энергоэффективность",
  "Безопасность передачи",
];

const scenario = [
  "В Traccar определяется последняя точка",
  "Пользователь приезжает в район поиска",
  "Включает поисковик",
  "Шлюз переводит ошейник в режим SEARCH",
  "Ошейник передает маяк каждые 2–5 сек",
  "Поисковик показывает RSSI",
  "Пользователь движется к источнику сигнала",
  "На близкой дистанции подключается BLE-поиск",
];

const benefits = [
  "Без SIM-карт",
  "Без зависимости от операторов",
  "Масштабируется добавлением ретрансляторов",
  "Подходит для дач, ферм и питомников",
  "Работает на солнечных ретриках",
  "Единая платформа LoRa + GPS + BLE",
];

function ImagePlaceholder({ label, className = "", hint }) {
  return (
    <div
      className={`overflow-hidden rounded-[28px] border border-slate-300/70 bg-[linear-gradient(135deg,#e5e7eb,#d4d4d8)] ${className}`}
    ></div>
  );
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && (
        <div className="mb-3 inline-flex rounded-full bg-emerald-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl font-semibold tracking-tight text-[#163b7a] md:text-5xl">
        {title}
      </h2>
      {text ? (
        <p className="mt-4 text-base leading-7 text-slate-600 md:text-lg">
          {text}
        </p>
      ) : null}
    </div>
  );
}

function App() {
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="min-h-screen  text-slate-900">
      <header className="sticky top-0 z-20 border-b border-white/70 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-500 font-black text-white shadow-[0_14px_30px_rgba(16,185,129,0.35)]">
              P
            </div>

            <div className="text-xl  tracking-tight font-bold text-[#163b7a]">
              Pet<span className="text-emerald-500">Mesh</span>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm text-slate-600 lg:flex">
            {navItems.map((item, index) => (
              <button
                key={item}
                type="button"
                onClick={() => scrollToSection(navTargets[index])}
                className="transition hover:text-[#163b7a]"
              >
                {item}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection("contacts")}
            className="inline-flex items-center justify-center rounded-lg bg-blue-500 px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition hover:bg-blue-400"
          >
            Оставить заявку
          </button>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-7xl  pb-10  sm:px-6 lg:px-8 ">
          <div className="relative grid gap-8 lg:grid-cols-[1.08fr_0.92fr] px-4 pb-24">
            <div className="z-1">
              <h1 className="mt-24 max-w-2xl text-4xl font-semibold leading-none tracking-tight text-[#163b7a] md:text-6xl">
                Найдите питомца <br />{" "}
                <span className="text-2xl  md:text-5xl">
                  даже там, где нет связи.
                </span>
              </h1>
              <p className="mt-8 max-w-lg text-lg leading-8 text-slate-600">
                PetMesh — автономная система поиска животных на базе ESP32 +
                LoRa. Работает без SIM-карты, без сотовой связи и без
                LoRaWAN-инфраструктуры. Устройства сами объединяются в сеть и
                передают данные друг через друга.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <button
                  type="button"
                  onClick={() => scrollToSection("how-it-works")}
                  className="inline-flex items-center justify-center rounded-lg bg-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(0,125,255,0.32)] transition hover:bg-blue-400"
                >
                  Узнать больше
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("how-it-works")}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  Посмотреть схему
                </button>
              </div>
            </div>

            <div className="relative"></div>
            <ImagePlaceholder
              // label="Hero image"
              // hint="Здесь можно поставить главное фото: собака, базовая станция, карта и мобильный интерфейс."
              className="absolute w-full h-full rounded-none"
            />
          </div>

          <div className="-mt-8 mx-auto w-full max-w-[calc(100%-24px)] rounded-xl border border-white/80 bg-white/85 p-3 shadow-[0_20px_30px_rgba(15,23,42,0.2)] z-1 relative ">
            <div className="grid w-full items-center gap-1 lg:grid-cols-[minmax(0,1.9fr)_minmax(20px,0.28fr)_minmax(0,1.9fr)_minmax(20px,0.28fr)_minmax(0,1.9fr)_minmax(20px,0.28fr)_minmax(0,1.9fr)_minmax(20px,0.28fr)_minmax(0,1.9fr)]">
              {flowItems.map((item, index) => (
                <>
                  <div
                    key={`${item}-${index}`}
                    className="mx-auto relative flex items-center lg:justify-center gap-2"
                  >
                    <ImagePlaceholder className="h-20 w-18 shrink-0" />
                    <div>
                      <div className="text-sm min-w-20 font-semibold text-slate-900">
                        {item}
                      </div>
                    </div>
                  </div>
                  {index < flowItems.length - 1 ? (
                    <>
                      <span className="hidden lg:block text-xl font-semibold text-[#163b7a]">
                        →
                      </span>
                      <span className="block text-center lg:hidden text-xl font-semibold text-[#163b7a]">
                        ↓
                      </span>
                    </>
                  ) : null}
                </>
              ))}
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 lg:py-8"
        >
          <SectionTitle title="Как это работает" />

          <div className="mt-12 grid gap-5 xl:grid-cols-5">
            {howItWorks.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-black/10 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
              >
                <div className="flex  gap-4">
                  <div className="flex shrink-0 h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-md font-semibold text-white">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-[#163b7a]">
                    {item.title}
                  </h3>
                </div>
                {/* <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.text}
                </p> */}
                <ImagePlaceholder
                  label={`Схема ${item.step}`}
                  className="mt-6 min-h-[180px] rounded-[22px]"
                />
              </div>
            ))}
          </div>

          <div className="mt-6">
            <ImagePlaceholder
              label="Mesh network scheme"
              hint="Широкая схема сети с узлами и линиями связи."
              className="min-h-[220px]"
            />
          </div>
        </section>

        <section
          id="devices"
          className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 lg:py-8"
        >
          <SectionTitle title="Устройства системы" />

          <div className="mt-12 grid gap-5 lg:grid-cols-4">
            {devices.map((device) => {
              const accent =
                deviceAccentStyles[device.accent] ?? deviceAccentStyles.collar;

              return (
                <div
                  key={device.title}
                  className={`relative flex h-80 flex-col rounded-xl border border-gray-200 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)] ${accent.card}`}
                >
                  <div className={`text-xl font-semibold ${accent.title}`}>
                    {device.title}
                  </div>
                  <p className="mt-3 min-h-20 max-w-36 text-sm leading-6 text-slate-600">
                    {device.text}
                  </p>
                  <ImagePlaceholder
                    label={device.title}
                    className="absolute  bottom-16 right-8 h-50 w-20 rounded-[24px]"
                  />
                  <div className="mt-auto flex flex-wrap gap-2">
                    {device.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] ${accent.tag}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section
          id="features"
          className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 lg:py-8"
        >
          <SectionTitle title="Ключевые возможности" />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={feature}
                className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white/85 px-2 py-3 shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
              >
                <div className="grid h-18 w-18 shrink-0 place-items-center rounded-full bg-blue-300/15 text-lg font-semibold text-white">
                  <ImagePlaceholder className="h-10 w-10 rounded-full" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#163b7a]">
                    {feature}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Короткое пояснение к блоку. Текст можно поменять на
                    технические детали после согласования контента.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="benefits"
          className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 lg:py-8"
        >
          <SectionTitle title="Сценарий поиска" />

          <div className="mx-auto mt-12 grid w-full items-center gap-1 md:grid-cols-[minmax(0,1.9fr)_minmax(20px,0.28fr)_minmax(0,1.9fr)_minmax(20px,0.28fr)_minmax(0,1.9fr)_minmax(20px,0.28fr)_minmax(0,1.9fr)_minmax(20px,0.28fr)_minmax(0,1.9fr)_minmax(20px,0.28fr)_minmax(0,1.9fr)_minmax(20px,0.28fr)_minmax(0,1.9fr)_minmax(20px,0.28fr)_minmax(0,1.9fr)]">
            {scenario.map((item, index) => (
              <>
                <div
                  key={item}
                  className="rounded-xl flex-1 h-full border border-gray-200 bg-white/85 p-2 shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
                >
                  <div className="text-md font-semibold text-emerald-600">
                    {index + 1}.
                  </div>
                  <ImagePlaceholder className="mt-2 h-30 w-full" />
                  <p className="mt-3 text-sm text-center text-slate-700">
                    {item}
                  </p>
                </div>
                {index < scenario.length - 1 ? (
                  <div className="hidden items-center justify-center md:flex">
                    →
                  </div>
                ) : null}
              </>
            ))}
          </div>

          <div className="mt-6 grid">
            <ImagePlaceholder
              label="Field search image"
              hint="Сюда потом встанет большая сценка: человек с приемником и питомец в поле."
              className="min-h-[340px] "
            />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 lg:py-8">
          <SectionTitle title="Почему PetMesh" />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-6">
            {benefits.map((item, index) => (
              <div
                key={item}
                className="rounded-lg border border-gray-200 bg-white/85 px-3 py-4 shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-gray-200 text-sm font-semibold text-emerald-700">
                    <ImagePlaceholder className="h-12 w-12 rounded-full" />
                  </div>
                  <h3 className="text-md text-center leading-6 font-semibold text-[#163b7a]">
                    {item}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 rounded-2xl border border-slate-200 bg-[linear-gradient(75deg,#0f172a,#1d4ed8_65%,#10b981)] p-6 text-white shadow-[0_30px_90px_rgba(15,23,42,0.28)] lg:grid-cols-[1.3fr_0.6fr] lg:p-10">
            <div className="flex flex-col justify-center">
              <h2 className="max-w-5xl text-2xl font-semibold tracking-tight leading-none md:text-[42px]">
                Постройте собственную автономную сеть поиска питомцев
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/78">
                PetMesh — объединяет LoRa, GPS, BLE и mesh-маршрутизацию в
                единую систему, которая поможет найти животное даже там, где
                обычная связь недоступна.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#!"
                  className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#163b7a] transition hover:bg-slate-100"
                >
                  Получить консультацию
                </a>
                <a
                  href="#!"
                  className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Обсудить проект
                </a>
              </div>
            </div>
            <ImagePlaceholder
              label="Dog product shot"
              hint="Финальная продуктовая картинка или рендер питомца с устройством."
              className="min-h-[320px] border-white/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.16),rgba(255,255,255,0.06))]"
            />
          </div>
        </section>
      </main>

      <footer id="contacts" className="bg-[#0d2b63] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 text-xs text-white/75 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-white/12 text-sm font-black text-white">
              P
            </div>

            <div className="text-sm font-semibold text-white">PetMesh</div>
          </div>
          <div className="max-w-xs text-white/70 lg:max-w-sm">
            PetMesh - автономная система поиска домашних животных
          </div>
          <div className="flex flex-wrap items-center gap-4 lg:gap-6">
            <a
              href="mailto:info@petmesh.ru"
              className="transition hover:text-white"
            >
              info@petmesh.ru
            </a>
            <a href="tel:+79991234567" className="transition hover:text-white">
              +7 (999) 123-45-67
            </a>
            <a href="#!" className="transition hover:text-white">
              petmesh.io
            </a>
            <a href="#!" className="transition hover:text-white">
              Все права защищены
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
