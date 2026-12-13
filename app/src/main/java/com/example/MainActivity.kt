package com.example

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.Composable
import androidx.compose.ui.tooling.preview.Preview
import com.example.ui.WelcomeMateUiState
import com.example.ui.WelcomeMateApp
import com.example.ui.screens.HomeScreen
import com.example.ui.theme.WelcomeMateTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            WelcomeMateTheme {
                WelcomeMateApp()
            }
        }
    }
}

@Preview(showBackground = true)
@Composable
fun WelcomeMateHomePreview() {
    WelcomeMateTheme {
        HomeScreen(
            uiState = WelcomeMateUiState(),
            onSelectPersona = {},
            onOpenGuides = {},
            onOpenGuideCategory = {},
            onOpenWorms = {},
            onOpenShop = {},
            onOpenProduct = {},
            onAddToBasket = {},
            onToggleFavorite = {},
            onOpenJourney = {},
            onOpenAbout = {},
            onOpenBasket = {}
        )
    }
}
