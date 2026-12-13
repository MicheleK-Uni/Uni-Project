import { ExternalLink, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ResilientImage } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { AppLanguage, getLocalizedText } from '../types/models';

const WORMS_ESSENTIAL_PORTALS = [
  {
    name: {
      en: 'City of Worms Official Portal',
      de: 'Offizielles Stadtportal Worms',
    },
    description: {
      en: 'Municipal citizen services, city news and public administration.',
      de: 'Bürgerservice, Stadtinformationen und öffentliche Verwaltung.',
    },
    url: 'https://www.worms.de/',
  },
  {
    name: {
      en: 'Address Registration (Anmeldung) in Worms',
      de: 'Wohnsitzanmeldung beim Bürgerbüro Worms',
    },
    description: {
      en: 'Official Bürgerbüro registration details, required documents and Wohnungsgeberbestätigung info.',
      de: 'Offizielle Infos zu Terminen, Dokumenten und Wohnungsgeberbestätigung.',
    },
    url: 'https://www.worms.de/neu-de/buergerservice/dienstleistung.php?id=261',
  },
  {
    name: {
      en: 'Hochschule Worms Housing Portal',
      de: 'Hochschule Worms Wohnportal',
    },
    description: {
      en: 'Accommodation support and student housing orientation for Worms.',
      de: 'Unterstützung bei der Wohnungssuche für Studierende in Worms.',
    },
    url: 'https://housing.hs-worms.de/',
  },
  {
    name: {
      en: 'VRN Public Transport (Worms Network)',
      de: 'VRN Nahverkehr (Verbund für Worms)',
    },
    description: {
      en: 'Timetables, bus lines and regional rail fares across Worms and Rhein-Neckar.',
      de: 'Fahrpläne, Buslinien und Verbundtarife für Worms und die Region.',
    },
    url: 'https://www.vrn.de/',
  },
];

export function ExploreWormsPage() {
  const { uiState } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="overflow-hidden rounded-3xl border border-[#D0DDD9] bg-white">
        <div className="h-52 w-full sm:h-64">
          <ResilientImage
            src={`${import.meta.env.BASE_URL}images/img_worms_city.jpg`}
            alt="Worms along the Rhine in Germany"
            className="h-full w-full object-cover"
            fallbackTitle="Worms, Germany"
            loading="eager"
          />
        </div>
        <div className="p-6">
          <p className="text-xs font-semibold text-[#39847B]">
            {getLocalizedText(UiCopy.citySubtitle, lang)}
          </p>
          <h1 className="mt-2 font-display text-2xl font-semibold text-[#172B29] sm:text-3xl">
            {getLocalizedText(UiCopy.sectionWormsSpotlightTitle, lang)}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#475E5B] sm:text-base">
            {getLocalizedText(UiCopy.sectionWormsSpotlightBody, lang)}
          </p>
        </div>
      </section>

      <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-4">
        <div className="flex items-center gap-2 text-[#124C48]">
          <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold sm:text-xl">
            {lang === AppLanguage.EN ? 'Local Orientation in Worms' : 'Lokale Orientierung in Worms'}
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-[#475E5B]">
          {lang === AppLanguage.EN
            ? 'Worms sits between Mannheim, Ludwigshafen and Mainz along the Rhine. Most daily errands around Obermarkt, Worms Hauptbahnhof and the Hochschule Worms campus can be reached on foot, by bike or via local VRN bus and rail lines.'
            : 'Worms liegt zwischen Mannheim, Ludwigshafen und Mainz am Rhein. Viele Wege rund um Obermarkt, Hauptbahnhof und den Campus der Hochschule Worms lassen sich gut zu Fuß, mit dem Fahrrad oder mit VRN-Bussen und Bahnen erledigen.'}
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {WORMS_ESSENTIAL_PORTALS.map((portal) => (
            <div
              key={portal.url}
              className="flex flex-col justify-between rounded-2xl border border-[#D0DDD9] bg-[#F7F8F4] p-4"
            >
              <div>
                <h3 className="text-sm font-semibold text-[#172B29]">
                  {getLocalizedText(portal.name, lang)}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#475E5B]">
                  {getLocalizedText(portal.description, lang)}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-[#D0DDD9]/60">
                <a
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#124C48] hover:underline"
                >
                  <span>{lang === AppLanguage.EN ? 'Visit official website' : 'Offizielle Website öffnen'}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <button
        type="button"
        onClick={() => navigate('/guides')}
        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#124C48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap"
      >
        {getLocalizedText(UiCopy.viewAllGuides, lang)}
      </button>
    </div>
  );
}
