package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Checkbox
import androidx.compose.material3.FilterChip
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.material3.minimumInteractiveComponentSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.dp
import com.example.R
import com.example.data.local.UiCopy
import com.example.data.local.WelcomeMateCatalog
import com.example.model.AppLanguage
import com.example.model.PersonaId
import com.example.ui.WelcomeMateUiState
import com.example.ui.components.AcademicBadgePill
import com.example.ui.components.TemporaryMilestoneCard

@Composable
fun ExploreWormsScreen(
    language: AppLanguage,
    onOpenGuides: () -> Unit,
    modifier: Modifier = Modifier
) {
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
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
                ) {
                    Column {
                        Image(
                            painter = painterResource(id = R.drawable.img_worms_city),
                            contentDescription = "Pilot City Worms illustration",
                            contentScale = ContentScale.Crop,
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(190.dp)
                        )
                        Column(
                            modifier = Modifier.padding(18.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            AcademicBadgePill(text = UiCopy.prototypeBadge.get(language))
                            Text(
                                text = UiCopy.sectionWormsSpotlightTitle.get(language),
                                style = MaterialTheme.typography.headlineMedium
                            )
                            Text(
                                text = UiCopy.sectionWormsSpotlightBody.get(language),
                                style = MaterialTheme.typography.bodyMedium,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }
                }

                TemporaryMilestoneCard(
                    language = language,
                    title = if (language == AppLanguage.EN) {
                        "Explore Worms (Temporary Prototype Page)"
                    } else {
                        "Worms entdecken (Vorläufige Prototyp-Seite)"
                    },
                    plannedDescription = if (language == AppLanguage.EN) {
                        "Planned modules for this page include neighborhood orientation, campus context, and clearly labeled external links to official city portals. No invented business hours, partnerships, or reviews are displayed."
                    } else {
                        "Geplante Module umfassen Stadtteil-Orientierung, Campus-Kontext und klar markierte externe Links zu offiziellen Stadtportalen. Es werden keine erfundenen Öffnungszeiten, Partnerschaften oder Bewertungen angezeigt."
                    },
                    extraNotice = UiCopy.externalServiceDisclaimer.get(language)
                )

                OutlinedButton(
                    onClick = onOpenGuides,
                    modifier = Modifier
                        .fillMaxWidth()
                        .minimumInteractiveComponentSize()
                        .testTag("worms_open_guides_button")
                ) {
                    Text(text = UiCopy.viewAllGuides.get(language))
                }
            }
        }
    }
}

@Composable
fun JourneyChecklistScreen(
    uiState: WelcomeMateUiState,
    onSelectPersona: (PersonaId) -> Unit,
    onToggleTask: (String) -> Unit,
    onOpenGuide: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val lang = uiState.language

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
                    language = lang,
                    title = if (language(lang)) {
                        "My Journey & Arrival Checklist"
                    } else {
                        "Mein Weg & Ankunfts-Checkliste"
                    },
                    plannedDescription = if (lang == AppLanguage.EN) {
                        "This is a clearly labeled temporary shell for the personalized newcomer journey. Sample tasks and your selected profile below already persist locally on your device."
                    } else {
                        "Dies ist eine vorläufige Seite für deine persönliche Checkliste. Beispiel-Aufgaben und dein gewähltes Profil werden bereits lokal auf deinem Gerät gespeichert."
                    }
                )

                Text(
                    text = if (lang == AppLanguage.EN) "Active Profile" else "Aktives Profil",
                    style = MaterialTheme.typography.titleMedium
                )
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    WelcomeMateCatalog.personas.take(2).forEach { persona ->
                        FilterChip(
                            selected = uiState.selectedPersona == persona.id,
                            onClick = { onSelectPersona(persona.id) },
                            label = { Text(text = persona.focusTag.get(lang)) },
                            modifier = Modifier.weight(1f)
                        )
                    }
                }
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    WelcomeMateCatalog.personas.drop(2).forEach { persona ->
                        FilterChip(
                            selected = uiState.selectedPersona == persona.id,
                            onClick = { onSelectPersona(persona.id) },
                            label = { Text(text = persona.focusTag.get(lang)) },
                            modifier = Modifier.weight(1f)
                        )
                    }
                }
            }
        }

        items(WelcomeMateCatalog.journeyPreviewTasks, key = { it.id }) { task ->
            val checked = uiState.completedChecklistIds.contains(task.id)
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .widthIn(max = 900.dp)
                    .clip(MaterialTheme.shapes.medium)
                    .clickable { onToggleTask(task.id) }
                    .testTag("journey_task_${task.id}"),
                shape = MaterialTheme.shapes.medium,
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
            ) {
                Row(
                    modifier = Modifier.padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Checkbox(
                        checked = checked,
                        onCheckedChange = { onToggleTask(task.id) }
                    )
                    Column(
                        modifier = Modifier.weight(1f),
                        verticalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        AcademicBadgePill(
                            text = task.phaseLabel.get(lang),
                            isLimeHighlight = false
                        )
                        Text(
                            text = task.title.get(lang),
                            style = MaterialTheme.typography.titleSmall
                        )
                    }
                    OutlinedButton(
                        onClick = { onOpenGuide(task.linkedGuideId) },
                        modifier = Modifier.minimumInteractiveComponentSize()
                    ) {
                        Text(text = UiCopy.navGuides.get(lang))
                    }
                }
            }
        }

        item { Spacer(modifier = Modifier.height(12.dp)) }
    }
}

private fun language(language: AppLanguage): Boolean = language == AppLanguage.EN
