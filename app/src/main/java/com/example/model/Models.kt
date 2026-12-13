package com.example.model

enum class AppLanguage(val code: String, val label: String) {
    EN("en", "EN"),
    DE("de", "DE")
}

data class LocalizedText(
    val en: String,
    val de: String
) {
    fun get(language: AppLanguage): String = when (language) {
        AppLanguage.EN -> en
        AppLanguage.DE -> de
    }
}

enum class PersonaId(val key: String) {
    STUDENTS("students"),
    PROFESSIONALS("professionals"),
    FAMILIES("families"),
    RECENT_RESIDENTS("recent_residents")
}

data class PersonaProfile(
    val id: PersonaId,
    val title: LocalizedText,
    val subtitle: LocalizedText,
    val focusTag: LocalizedText
)

data class GuideCategory(
    val id: String,
    val title: LocalizedText,
    val shortSummary: LocalizedText,
    val topicCountLabel: LocalizedText
)

data class StarterProduct(
    val id: String,
    val title: LocalizedText,
    val categoryLabel: LocalizedText,
    val priceEur: Double,
    val illustrativeSeller: LocalizedText,
    val summary: LocalizedText,
    val relatedGuideId: String,
    val badge: LocalizedText
)

data class JourneyChecklistPreviewItem(
    val id: String,
    val title: LocalizedText,
    val phaseLabel: LocalizedText,
    val linkedGuideId: String
)
