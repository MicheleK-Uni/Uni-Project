import { Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SectionIntroCard } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { WelcomeMateCatalog } from '../data/welcomeMateCatalog';
import { AppLanguage, getLocalizedText } from '../types/models';

export function JourneyPage() {
  const { uiState, selectPersona, toggleChecklistTask } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <SectionIntroCard
        eyebrow={getLocalizedText(UiCopy.citySubtitle, lang)}
        title={
          lang === AppLanguage.EN
            ? 'My Journey and Arrival Checklist'
            : 'Mein Weg und Ankunfts-Checkliste'
        }
        description={
          lang === AppLanguage.EN
            ? 'Track your arrival milestones in Worms from finding accommodation and obtaining your Wohnungsgeberbestätigung to registering your address and setting up daily life. Your selected profile and checklist progress save automatically in your browser.'
            : 'Verfolge deine wichtigsten Ankunftsschritte in Worms von der Wohnungssuche und Wohnungsgeberbestätigung bis zur Anmeldung und Mobilität. Profil und Fortschritt werden lokal in deinem Browser gespeichert.'
        }
      />

      {/* Active Profile Selector */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold text-[#172B29]">
          {lang === AppLanguage.EN ? 'Active Profile' : 'Aktives Profil'}
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {WelcomeMateCatalog.personas.map((persona) => {
            const selected = uiState.selectedPersona === persona.id;
            return (
              <button
                key={persona.id}
                type="button"
                onClick={() => selectPersona(persona.id)}
                aria-pressed={selected}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selected
                    ? 'border-2 border-[#124C48] bg-[#D7F0AC] text-[#172B29]'
                    : 'border border-[#D0DDD9] bg-white text-[#475E5B] hover:border-[#39847B] hover:text-[#172B29]'
                }`}
              >
                {selected && <Check className="h-3.5 w-3.5 shrink-0 text-[#124C48]" aria-hidden="true" />}
                <span className="truncate">{getLocalizedText(persona.focusTag, lang)}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Checklist Items */}
      <section className="space-y-3">
        {WelcomeMateCatalog.journeyPreviewTasks.map((task) => {
          const checked = uiState.completedChecklistIds.includes(task.id);
          return (
            <div
              key={task.id}
              className="flex flex-col gap-3 rounded-2xl border border-[#D0DDD9] bg-white p-4 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={() => toggleChecklistTask(task.id)}
                role="checkbox"
                aria-checked={checked}
                className="flex flex-1 items-start gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48]"
              >
                <span
                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                    checked
                      ? 'border-[#124C48] bg-[#124C48] text-white'
                      : 'border-[#475E5B] bg-white'
                  }`}
                >
                  {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#39847B]">
                    {getLocalizedText(task.phaseLabel, lang)}
                  </p>
                  <p
                    className={`mt-0.5 text-sm font-semibold ${
                      checked ? 'text-[#475E5B] line-through' : 'text-[#172B29]'
                    }`}
                  >
                    {getLocalizedText(task.title, lang)}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => navigate(`/guide/${task.linkedGuideId}`)}
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-xl border border-[#124C48] px-4 py-1.5 text-xs font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] whitespace-nowrap"
              >
                {getLocalizedText(UiCopy.navGuides, lang)}
              </button>
            </div>
          );
        })}
      </section>
    </div>
  );
}
