import { Link } from "react-router-dom";
import ContactPanel from "../components/contact/ContactPanel";
import SeoHead from "../components/seo/SeoHead";
import { useLanguage } from "../context/LanguageContext";
import { useSiteSettings } from "../context/SiteSettingsContext";
import { DEFAULT_SITE_SETTINGS } from "../site/siteSettings";

const pizzaPhoto = "/pizza-background-1920.webp";

export default function Privatisation() {
  const { tr } = useLanguage();
  const { settings } = useSiteSettings();
  const siteName = settings.siteName || DEFAULT_SITE_SETTINGS.siteName;
  const eventTypes = [
    {
      title: tr("Événements professionnels", "Corporate events"),
      description: tr(
        "Séminaire, repas d’équipe, inauguration ou soirée d’entreprise. Le camion vient sur le lieu de votre événement pour servir vos collègues et vos invités.",
        "Team lunches, seminars, opening events or office parties. Our truck comes to your venue to serve your colleagues and guests."
      ),
    },
    {
      title: tr("Événements privés", "Private celebrations"),
      description: tr(
        "Anniversaire, mariage, lendemain de fête ou réunion de famille. Vos invités viennent chercher leurs pizzas au camion, au fil de la cuisson.",
        "Birthdays, weddings, day-after celebrations or family gatherings. Your guests collect their pizzas from the truck as they come out of the oven."
      ),
    },
  ];
  const quoteDetails = [
    tr("Le type d’événement, la date et les horaires souhaités", "The event type, date and preferred serving times"),
    tr("La commune, l’adresse et les possibilités d’accès et de stationnement", "The town, address, and access and parking options"),
    tr("Le nombre de convives, même approximatif", "The number of guests, even if it is an estimate"),
    tr("Vos envies pour le menu et les allergies ou régimes à signaler", "Menu preferences and any allergies or dietary requirements"),
  ];

  return (
    <div className="section-shell space-y-12 pb-20 pt-10 sm:space-y-16 sm:pt-14">
      <SeoHead
        title={tr(
          `Privatisation du foodtruck pizza en Moselle | ${siteName}`,
          `Private pizza truck hire in Moselle | ${siteName}`
        )}
        description={tr(
          "Privatisez notre foodtruck de pizzas napolitaines artisanales pour un mariage, un anniversaire ou un événement d’entreprise en Moselle. Demandez votre devis.",
          "Hire our artisan Neapolitan pizza truck for a wedding, birthday or corporate event in Moselle. Request a quote."
        )}
        pathname="/privatisation"
        image={pizzaPhoto}
      />

      <header className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
            {tr("Professionnels & particuliers", "Business & private events")}
          </p>
          <h1 className="max-w-xl font-display text-4xl uppercase leading-tight tracking-wide text-white sm:text-5xl lg:text-6xl">
            {tr("Privatisation du foodtruck", "Private pizza truck hire")}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
            {tr(
              `Pour une soirée ou un événement en Moselle, ${siteName} vient chez vous, dans votre entreprise ou sur le lieu de votre réception. Nous façonnons et cuisons les pizzas napolitaines sur place, au rythme du service.`,
              `For a party or event in Moselle, ${siteName} comes to your home, workplace or venue. We shape and bake our Neapolitan pizzas on site throughout the event.`
            )}
          </p>
          <a
            href="#demande-devis"
            className="inline-flex rounded-full bg-saffron px-6 py-3 text-sm font-bold uppercase tracking-wide text-charcoal transition hover:bg-yellow-300"
          >
            {tr("Demander un devis", "Request a quote")}
          </a>
        </div>
        <img
          src={pizzaPhoto}
          alt={tr("Pizza napolitaine à la sortie du four", "Neapolitan pizza fresh from the oven")}
          width={1920}
          height={1080}
          fetchPriority="high"
          className="aspect-video w-full rounded-[1.75rem] border border-white/10 object-cover shadow-card lg:aspect-[5/4]"
        />
      </header>

      <section aria-labelledby="privatisation-events" className="space-y-4">
        <h2 id="privatisation-events" className="font-display text-3xl uppercase tracking-wide text-white">
          {tr("Pour quelles occasions ?", "What occasions can we cater for?")}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {eventTypes.map(({ title, description }) => (
            <article key={title} className="glass-panel p-6">
              <h3 className="text-xl font-semibold text-saffron">{title}</h3>
              <p className="mt-2 leading-relaxed text-stone-300">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="privatisation-service"
        className="glass-panel space-y-5 p-6 sm:p-8"
      >
        <h2 id="privatisation-service" className="font-display text-3xl uppercase tracking-wide text-white">
          {tr("Le camion et nos pizzas", "The truck and our pizzas")}
        </h2>
        <div className="grid gap-6 md:grid-cols-2 md:gap-10">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-white">
              {tr("Un vrai four napolitain, sur place", "A Neapolitan oven on site")}
            </h3>
            <p className="leading-relaxed text-stone-300">
              {tr(
                "Pâte maison façonnée à la main, ingrédients italiens soigneusement sélectionnés et cuisson à la flamme. Consultez notre carte pour découvrir les recettes et nous indiquer celles qui vous intéressent.",
                "Hand-shaped dough made in-house, carefully selected Italian ingredients and flame-fired pizzas. Browse our menu and let us know which pizzas you would like for your event."
              )}
            </p>
            <Link to="/menu" className="inline-flex font-semibold text-saffron underline underline-offset-4">
              {tr("Voir le menu", "See the menu")}
            </Link>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-white">
              {tr("Un foodtruck basé en Moselle", "A food truck based in Moselle")}
            </h3>
            <p className="leading-relaxed text-stone-300">
              {tr(
                "Nous sommes basés en Moselle et roulons autour de Thionville et des communes voisines. Donnez-nous l’adresse du lieu et les possibilités de stationnement pour que nous puissions vérifier le déplacement et l’installation du camion.",
                "We are based in Moselle and serve Thionville and nearby towns. Send us the venue address and parking details so we can check travel and setup."
              )}
            </p>
          </div>
        </div>
      </section>

      <section
        id="demande-devis"
        aria-labelledby="privatisation-quote"
        className="grid items-start gap-6 scroll-mt-36 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10"
      >
        <div className="space-y-4">
          <h2 id="privatisation-quote" className="font-display text-3xl uppercase tracking-wide text-white">
            {tr("Demander un devis", "Request a quote")}
          </h2>
          <p className="leading-relaxed text-stone-300">
            {tr(
              "Décrivez-nous votre projet pour que nous puissions vérifier nos disponibilités et vous proposer un devis. Indiquez si possible les informations suivantes.",
              "Tell us about your event so we can check availability and put together a quote. Please include these details if you have them."
            )}
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-stone-300 marker:text-saffron">
            {quoteDetails.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </div>
        <ContactPanel quoteRequest />
      </section>
    </div>
  );
}
