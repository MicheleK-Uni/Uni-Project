package com.example.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val WelcomeMateLightColorScheme = lightColorScheme(
    primary = PrimaryDarkTeal,
    onPrimary = Color.White,
    primaryContainer = LightLimeAccent,
    onPrimaryContainer = DarkText,
    secondary = SecondaryTeal,
    onSecondary = Color.White,
    secondaryContainer = SurfaceCardAlt,
    onSecondaryContainer = DarkText,
    tertiary = SecondaryTeal,
    onTertiary = Color.White,
    tertiaryContainer = SurfaceSoftLime,
    onTertiaryContainer = DarkText,
    background = WarmOffWhite,
    onBackground = DarkText,
    surface = SurfaceWhite,
    onSurface = DarkText,
    surfaceVariant = SurfaceSoftMint,
    onSurfaceVariant = MutedTealText,
    surfaceContainerLow = WarmOffWhite,
    surfaceContainer = SurfaceWhite,
    surfaceContainerHigh = SurfaceSoftMint,
    outline = SubtleBorderTeal,
    outlineVariant = SurfaceCardAlt,
    error = ErrorCrimson,
    onError = Color.White,
    errorContainer = ErrorSoftContainer,
    onErrorContainer = ErrorCrimson
)

private val WelcomeMateDarkColorScheme = darkColorScheme(
    primary = DarkPrimaryTeal,
    onPrimary = DarkText,
    primaryContainer = PrimaryDarkTeal,
    onPrimaryContainer = Color.White,
    secondary = DarkSecondaryLime,
    onSecondary = DarkText,
    secondaryContainer = DarkSurfaceVariant,
    onSecondaryContainer = Color.White,
    tertiary = DarkSecondaryLime,
    onTertiary = DarkText,
    background = DarkBackground,
    onBackground = WarmOffWhite,
    surface = DarkSurface,
    onSurface = WarmOffWhite,
    surfaceVariant = DarkSurfaceVariant,
    onSurfaceVariant = DarkOnSurfaceMuted,
    outline = Color(0xFF335652)
)

@Composable
fun WelcomeMateTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    val colorScheme = if (darkTheme) {
        WelcomeMateDarkColorScheme
    } else {
        WelcomeMateLightColorScheme
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = WelcomeMateTypography,
        shapes = WelcomeMateShapes,
        content = content
    )
}
