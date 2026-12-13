package com.example.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.minimumInteractiveComponentSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp
import com.example.data.local.UiCopy
import com.example.model.AppLanguage
import com.example.ui.components.AcademicNoticeBanner
import com.example.ui.components.TemporaryMilestoneCard

@Composable
fun AboutSupportScreen(
    language: AppLanguage,
    onReturnHome: () -> Unit,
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
                TemporaryMilestoneCard(
                    language = language,
                    title = if (language == AppLanguage.EN) {
                        "About WelcomeMate Germany, FAQ & Support"
                    } else {
                        "Über WelcomeMate Deutschland, FAQ & Support"
                    },
                    plannedDescription = if (language == AppLanguage.EN) {
                        "WelcomeMate Germany is an independent Master's E-Commerce academic prototype built around Worms as a pilot city. Expanded FAQ accordions and project documentation will be added in a later step."
                    } else {
                        "WelcomeMate Deutschland ist ein unabhängiger Master-E-Commerce-Prototyp mit Worms als Pilotstadt. Ausführliche FAQ-Bereiche und Projekthinweise folgen in einem späteren Schritt."
                    },
                    extraNotice = UiCopy.footerAcademicDetails.get(language)
                )

                AcademicNoticeBanner(
                    text = UiCopy.externalServiceDisclaimer.get(language)
                )

                AcademicNoticeBanner(
                    text = UiCopy.illustrativeProductNotice.get(language)
                )

                Text(
                    text = if (language == AppLanguage.EN) {
                        "No backend, no user accounts, and no sensitive personal data collection."
                    } else {
                        "Kein Backend, keine Benutzerkonten und keine Erhebung sensibler Daten."
                    },
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )

                Button(
                    onClick = onReturnHome,
                    modifier = Modifier
                        .fillMaxWidth()
                        .minimumInteractiveComponentSize()
                        .testTag("about_return_home_button")
                ) {
                    Text(text = UiCopy.navHome.get(language))
                }
            }
        }
    }
}
