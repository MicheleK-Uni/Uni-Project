package com.example.data.local

import com.example.model.GuideCategory
import com.example.model.JourneyChecklistPreviewItem
import com.example.model.LocalizedText
import com.example.model.PersonaId
import com.example.model.PersonaProfile
import com.example.model.StarterProduct

object WelcomeMateCatalog {

    val personas: List<PersonaProfile> = listOf(
        PersonaProfile(
            id = PersonaId.STUDENTS,
            title = LocalizedText(
                en = "International students",
                de = "Internationale Studierende"
            ),
            subtitle = LocalizedText(
                en = "Campus arrival in Worms, dorm essentials & semester setup",
                de = "Ankunft am Campus Worms, Wohnheim-Basics & Semesterstart"
            ),
            focusTag = LocalizedText(en = "Study & Dorms", de = "Studium & Wohnheim")
        ),
        PersonaProfile(
            id = PersonaId.PROFESSIONALS,
            title = LocalizedText(
                en = "International professionals",
                de = "Internationale Fachkräfte"
            ),
            subtitle = LocalizedText(
                en = "Registration, banking basics, commuter rail & home setup",
                de = "Anmeldung, Banking-Grundlagen, Pendlerbahn & Wohnung"
            ),
            focusTag = LocalizedText(en = "Work & Relocation", de = "Beruf & Umzug")
        ),
        PersonaProfile(
            id = PersonaId.FAMILIES,
            title = LocalizedText(
                en = "Relocating families",
                de = "Zuziehende Familien"
            ),
            subtitle = LocalizedText(
                en = "Family healthcare, housing orientation & household planning",
                de = "Familienversicherung, Wohnorientierung & Haushalt"
            ),
            focusTag = LocalizedText(en = "Family Life", de = "Familienleben")
        ),
        PersonaProfile(
            id = PersonaId.RECENT_RESIDENTS,
            title = LocalizedText(
                en = "Recently arrived residents",
                de = "Neu angekommene Einwohner"
            ),
            subtitle = LocalizedText(
                en = "First-month paperwork, utilities & everyday orientation",
                de = "Erste Behördenschritte, Verträge & Alltagsorientierung"
            ),
            focusTag = LocalizedText(en = "First 30 Days", de = "Erste 30 Tage")
        )
    )

    val guideCategories: List<GuideCategory> = listOf(
        GuideCategory(
            id = "housing",
            title = LocalizedText(
                en = "Housing and accommodation",
                de = "Wohnen und Unterkunft"
            ),
            shortSummary = LocalizedText(
                en = "Rental terms, WG search basics, deposits and moving-in orientation.",
                de = "Mietbegriffe, WG-Suche, Kaution und Orientierung beim Einzug."
            ),
            topicCountLabel = LocalizedText(
                en = "Prototype Module • Planned",
                de = "Prototyp-Modul • Geplant"
            )
        ),
        GuideCategory(
            id = "documents",
            title = LocalizedText(
                en = "Documents and administration",
                de = "Dokumente und Behörden"
            ),
            shortSummary = LocalizedText(
                en = "Overview of Anmeldung, residence permits and municipal paperwork concepts.",
                de = "Überblick zu Anmeldung, Aufenthaltstitel und wichtigen Unterlagen."
            ),
            topicCountLabel = LocalizedText(
                en = "Prototype Module • Planned",
                de = "Prototyp-Modul • Geplant"
            )
        ),
        GuideCategory(
            id = "transport",
            title = LocalizedText(
                en = "Transport and Deutsche Bahn",
                de = "Mobilität und Deutsche Bahn"
            ),
            shortSummary = LocalizedText(
                en = "Regional rail connections, transit passes and everyday mobility in Germany.",
                de = "Regionalverbindungen, Nahverkehrstickets und Mobilität im Alltag."
            ),
            topicCountLabel = LocalizedText(
                en = "Prototype Module • Planned",
                de = "Prototyp-Modul • Geplant"
            )
        ),
        GuideCategory(
            id = "banking",
            title = LocalizedText(
                en = "Banking and payments",
                de = "Banking und Bezahlen"
            ),
            shortSummary = LocalizedText(
                en = "IBAN accounts, SEPA transfers, blocked account basics and card types.",
                de = "Girokonto, SEPA-Überweisung, Sperrkonto-Grundlagen und Zahlarten."
            ),
            topicCountLabel = LocalizedText(
                en = "Prototype Module • Planned",
                de = "Prototyp-Modul • Geplant"
            )
        ),
        GuideCategory(
            id = "health",
            title = LocalizedText(
                en = "Health insurance and healthcare",
                de = "Krankenversicherung und Gesundheit"
            ),
            shortSummary = LocalizedText(
                en = "Public vs. private coverage concepts and finding general care info.",
                de = "Gesetzliche vs. private Versicherung und Orientierung im Gesundheitssystem."
            ),
            topicCountLabel = LocalizedText(
                en = "Prototype Module • Planned",
                de = "Prototyp-Modul • Geplant"
            )
        ),
        GuideCategory(
            id = "utilities",
            title = LocalizedText(
                en = "Mobile, internet and utilities",
                de = "Mobilfunk, Internet und Energie"
            ),
            shortSummary = LocalizedText(
                en = "SIM options, home broadband contracts, electricity and waste sorting.",
                de = "SIM-Tarife, Internetverträge, Stromanmeldung und Mülltrennung."
            ),
            topicCountLabel = LocalizedText(
                en = "Prototype Module • Planned",
                de = "Prototyp-Modul • Geplant"
            )
        ),
        GuideCategory(
            id = "everyday",
            title = LocalizedText(
                en = "Everyday life in Germany",
                de = "Alltag in Deutschland"
            ),
            shortSummary = LocalizedText(
                en = "Grocery routines, Pfand bottle return, Sunday quiet hours and local norms.",
                de = "Einkaufen, Pfandsystem, Ruhezeiten am Sonntag und Alltagsregeln."
            ),
            topicCountLabel = LocalizedText(
                en = "Prototype Module • Planned",
                de = "Prototyp-Modul • Geplant"
            )
        ),
        GuideCategory(
            id = "jobs-study",
            title = LocalizedText(
                en = "Jobs, study and integration",
                de = "Job, Studium und Integration"
            ),
            shortSummary = LocalizedText(
                en = "Part-time work basics, language courses and campus/community integration.",
                de = "Nebenjobs, Sprachkurse und Ankommen in Studium und Gesellschaft."
            ),
            topicCountLabel = LocalizedText(
                en = "Prototype Module • Planned",
                de = "Prototyp-Modul • Geplant"
            )
        )
    )

    val starterProducts: List<StarterProduct> = listOf(
        StarterProduct(
            id = "bedding-starter",
            title = LocalizedText(
                en = "Dorm & Apartment Bedding Starter Set",
                de = "Wohnheim- & Erstausstattung Bettwäsche-Set"
            ),
            categoryLabel = LocalizedText(en = "Home Basics", de = "Wohnen-Basics"),
            priceEur = 49.00,
            illustrativeSeller = LocalizedText(
                en = "Illustrative Academic Partner Store",
                de = "Illustrativer akademischer Beispiel-Händler"
            ),
            summary = LocalizedText(
                en = "Illustrative starter bundle featuring fitted sheet, duvet cover and pillowcase for single beds.",
                de = "Illustrative Erstausstattung mit Spannbettlaken, Bettbezug und Kissenbezug für Einzelbetten."
            ),
            relatedGuideId = "housing",
            badge = LocalizedText(en = "Illustrative Price", de = "Beispielpreis")
        ),
        StarterProduct(
            id = "power-adapter-kit",
            title = LocalizedText(
                en = "Type F Power Strip & Multi-Adapter Kit",
                de = "Schuko-Steckdosenleiste & Reiseadapter-Set"
            ),
            categoryLabel = LocalizedText(en = "Tech & Power", de = "Technik & Strom"),
            priceEur = 19.50,
            illustrativeSeller = LocalizedText(
                en = "Illustrative Academic Electronics Demo",
                de = "Illustrativer Beispiel-Elektronikhändler"
            ),
            summary = LocalizedText(
                en = "Illustrative German socket starter kit to connect international laptops and chargers safely.",
                de = "Illustratives Adapter- und Leisten-Set für internationale Laptops und Ladegeräte."
            ),
            relatedGuideId = "utilities",
            badge = LocalizedText(en = "Arrival Essential", de = "Ankunfts-Basis")
        ),
        StarterProduct(
            id = "admin-organizer",
            title = LocalizedText(
                en = "A4 Documents & Anmeldung Filing Folder",
                de = "A4-Dokumentenmappe für Behörden & Anmeldung"
            ),
            categoryLabel = LocalizedText(en = "Paperwork", de = "Dokumente"),
            priceEur = 12.90,
            illustrativeSeller = LocalizedText(
                en = "Illustrative Campus Stationery Demo",
                de = "Illustrativer Beispiel-Schreibwarenladen"
            ),
            summary = LocalizedText(
                en = "Illustrative tabbed folder designed to keep lease contracts, passport copies and registration letters neat.",
                de = "Illustrative Ordnungsmappe für Mietvertrag, Passkopien und Meldebescheinigung."
            ),
            relatedGuideId = "documents",
            badge = LocalizedText(en = "Illustrative Price", de = "Beispielpreis")
        ),
        StarterProduct(
            id = "worms-rain-kit",
            title = LocalizedText(
                en = "Rhine Commuter Rain Jacket & Bike Lock Pack",
                de = "Rhein-Pendler Regenjacke & Fahrradschloss-Set"
            ),
            categoryLabel = LocalizedText(en = "Mobility", de = "Mobilität"),
            priceEur = 58.00,
            illustrativeSeller = LocalizedText(
                en = "Illustrative Mobility Demo Store",
                de = "Illustrativer Beispiel-Mobilitätsshop"
            ),
            summary = LocalizedText(
                en = "Illustrative everyday commuting starter bundle for walking and cycling around Worms.",
                de = "Illustratives Pendler-Starterpaket für Wege zu Fuß und mit dem Rad in Worms."
            ),
            relatedGuideId = "transport",
            badge = LocalizedText(en = "Pilot City Pick", de = "Pilotstadt-Tipp")
        )
    )

    val journeyPreviewTasks: List<JourneyChecklistPreviewItem> = listOf(
        JourneyChecklistPreviewItem(
            id = "step_housing_prep",
            title = LocalizedText(
                en = "Review housing terms & temporary stay checklist",
                de = "Wohnbegriffe & Checkliste für den Einzug prüfen"
            ),
            phaseLabel = LocalizedText(en = "Before Arrival", de = "Vor der Ankunft"),
            linkedGuideId = "housing"
        ),
        JourneyChecklistPreviewItem(
            id = "step_anmeldung_docs",
            title = LocalizedText(
                en = "Organize passport, lease & registration documents",
                de = "Reisepass, Mietvertrag & Meldeunterlagen sortieren"
            ),
            phaseLabel = LocalizedText(en = "Week 1", de = "Woche 1"),
            linkedGuideId = "documents"
        ),
        JourneyChecklistPreviewItem(
            id = "step_health_banking",
            title = LocalizedText(
                en = "Compare basic banking & health insurance concepts",
                de = "Konto- & Krankenversicherungs-Grundlagen vergleichen"
            ),
            phaseLabel = LocalizedText(en = "Week 1–2", de = "Woche 1–2"),
            linkedGuideId = "banking"
        ),
        JourneyChecklistPreviewItem(
            id = "step_explore_worms",
            title = LocalizedText(
                en = "Orient around Worms transit & everyday essentials",
                de = "Nahverkehr in Worms & Alltags-Basics kennenlernen"
            ),
            phaseLabel = LocalizedText(en = "First Month", de = "Erster Monat"),
            linkedGuideId = "everyday"
        )
    )
}
