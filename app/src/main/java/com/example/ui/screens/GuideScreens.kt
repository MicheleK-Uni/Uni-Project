package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.minimumInteractiveComponentSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp
import com.example.data.local.UiCopy
import com.example.data.local.WelcomeMateCatalog
import com.example.model.AppLanguage
import com.example.ui.components.AcademicBadgePill
import com.example.ui.components.AcademicNoticeBanner
import com.example.ui.components.TemporaryMilestoneCard
import com.example.ui.components.guideCategoryIcon

@Composable
fun GuidesOverviewScreen(
    language: AppLanguage,
    onOpenGuideCategory: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    LazyColumn(
        modifier = modifier.fillMaxWidth(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .widthIn(max = 900.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                TemporaryMilestoneCard(
                    language = language,
                    title = if (language == AppLanguage.EN) {
                        "Newcomer Guide Overview"
                    } else {
                        "Übersicht: Newcomer-Ratgeber"
                    },
                    plannedDescription = if (language == AppLanguage.EN) {
                        "This is a clearly labeled temporary overview page for Milestone 1. Select any of the 8 German newcomer categories below to preview its route and planned guide layout."
                    } else {
                        "Dies ist eine klar gekennzeichnete vorläufige Übersichtsseite für Meilenstein 1. Wähle eine der 8 Kategorien, um die zugehörige Routen-Vorschau zu öffnen."
                    },
                    extraNotice = UiCopy.externalServiceDisclaimer.get(language)
                )
            }
        }

        items(WelcomeMateCatalog.guideCategories, key = { it.id }) { category ->
            Card(
                onClick = { onOpenGuideCategory(category.id) },
                modifier = Modifier
                    .fillMaxWidth()
                    .widthIn(max = 900.dp)
                    .testTag("guides_list_card_${category.id}"),
                shape = MaterialTheme.shapes.large,
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
            ) {
                Row(
                    modifier = Modifier.padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    Surface(
                        shape = MaterialTheme.shapes.small,
                        color = MaterialTheme.colorScheme.secondaryContainer,
                        modifier = Modifier.size(48.dp)
                    ) {
                        Icon(
                            imageVector = guideCategoryIcon(category.id),
                            contentDescription = null,
                            tint = MaterialTheme.colorScheme.primary,
                            modifier = Modifier.padding(12.dp)
                        )
                    }
                    Column(
                        modifier = Modifier.weight(1f),
                        verticalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        Text(
                            text = category.title.get(language),
                            style = MaterialTheme.typography.titleMedium
                        )
                        Text(
                            text = category.shortSummary.get(language),
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        AcademicBadgePill(
                            text = category.topicCountLabel.get(language),
                            isLimeHighlight = false
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun GuideDetailScreen(
    language: AppLanguage,
    categoryId: String,
    onBackToGuides: () -> Unit,
    onOpenShop: () -> Unit,
    modifier: Modifier = Modifier
) {
    val category = WelcomeMateCatalog.guideCategories.firstOrNull { it.id == categoryId }
        ?: WelcomeMateCatalog.guideCategories.first()

    LazyColumn(
        modifier = modifier.fillMaxWidth(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .widthIn(max = 900.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp)
            ) {
                Card(
                    shape = MaterialTheme.shapes.large,
                    colors = CardDefaults.cardColors(
                        containerColor = MaterialTheme.colorScheme.primary,
                        contentColor = MaterialTheme.colorScheme.onPrimary
                    )
                ) {
                    Column(
                        modifier = Modifier.padding(20.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        AcademicBadgePill(text = category.topicCountLabel.get(language))
                        Text(
                            text = category.title.get(language),
                            style = MaterialTheme.typography.headlineMedium,
                            color = MaterialTheme.colorScheme.onPrimary
                        )
                        Text(
                            text = category.shortSummary.get(language),
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onPrimary.copy(alpha = 0.9f)
                        )
                    }
                }

                TemporaryMilestoneCard(
                    language = language,
                    title = if (language == AppLanguage.EN) {
                        "Temporary Guide Article Placeholder"
                    } else {
                        "Vorläufiger Platzhalter für diesen Ratgeber"
                    },
                    plannedDescription = if (language == AppLanguage.EN) {
                        "Full step-by-step articles, required document definitions, Worms context notes, and clearly labeled external official portal links for \"${category.title.en}\" will be added in a later implementation step."
                    } else {
                        "Ausführliche Schritt-für-Schritt-Hinweise, Begriffserklärungen, Worms-Kontext und klar markierte externe Behördenlinks für „${category.title.de}“ folgen in einem späteren Schritt."
                    },
                    extraNotice = UiCopy.externalServiceDisclaimer.get(language)
                )

                AcademicNoticeBanner(
                    text = if (language == AppLanguage.EN) {
                        "Academic prototype disclaimer: WelcomeMate Germany does not invent official legal requirements or replace official municipal guidance."
                    } else {
                        "Akademischer Hinweis: WelcomeMate Deutschland erfindet keine offiziellen Vorgaben und ersetzt keine behördliche Beratung."
                    }
                )

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    OutlinedButton(
                        onClick = onBackToGuides,
                        modifier = Modifier
                            .weight(1f)
                            .minimumInteractiveComponentSize()
                            .testTag("guide_detail_back_button")
                    ) {
                        Text(text = UiCopy.viewAllGuides.get(language))
                    }
                    Button(
                        onClick = onOpenShop,
                        modifier = Modifier
                            .weight(1f)
                            .minimumInteractiveComponentSize()
                            .testTag("guide_detail_shop_button")
                    ) {
                        Text(text = UiCopy.heroShopStarterCta.get(language))
                    }
                }
                Spacer(modifier = Modifier.height(12.dp))
            }
        }
    }
}
