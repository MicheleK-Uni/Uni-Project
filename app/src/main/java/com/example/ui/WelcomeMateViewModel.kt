package com.example.ui

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.data.local.WelcomeMateCatalog
import com.example.data.preferences.UserPreferencesRepository
import com.example.data.preferences.UserPreferencesSnapshot
import com.example.model.AppLanguage
import com.example.model.PersonaId
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import kotlin.math.abs

data class WelcomeMateUiState(
    val language: AppLanguage = AppLanguage.EN,
    val selectedPersona: PersonaId? = null,
    val basketQuantities: Map<String, Int> = emptyMap(),
    val favoriteProductIds: Set<String> = emptySet(),
    val completedChecklistIds: Set<String> = emptySet(),
    val lastSimulatedOrderRef: String? = null
) {
    val totalBasketItems: Int
        get() = basketQuantities.values.sum()

    val basketSubtotalEur: Double
        get() = basketQuantities.entries.sumOf { (productId, qty) ->
            val price = WelcomeMateCatalog.starterProducts
                .firstOrNull { it.id == productId }
                ?.priceEur ?: 0.0
            price * qty
        }
}

class WelcomeMateViewModel(application: Application) : AndroidViewModel(application) {

    private val repository = UserPreferencesRepository(application.applicationContext)

    val uiState: StateFlow<WelcomeMateUiState> = repository.preferencesFlow
        .map { snapshot: UserPreferencesSnapshot ->
            WelcomeMateUiState(
                language = snapshot.language,
                selectedPersona = snapshot.selectedPersona,
                basketQuantities = snapshot.basketQuantities,
                favoriteProductIds = snapshot.favoriteProductIds,
                completedChecklistIds = snapshot.completedChecklistIds,
                lastSimulatedOrderRef = snapshot.lastSimulatedOrderRef
            )
        }
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = WelcomeMateUiState()
        )

    fun setLanguage(language: AppLanguage) {
        viewModelScope.launch {
            repository.setLanguage(language)
        }
    }

    fun selectPersona(personaId: PersonaId) {
        viewModelScope.launch {
            repository.selectPersona(personaId)
        }
    }

    fun addToBasket(productId: String) {
        viewModelScope.launch {
            repository.addToBasket(productId)
        }
    }

    fun updateBasketQuantity(productId: String, quantity: Int) {
        viewModelScope.launch {
            repository.updateBasketQuantity(productId, quantity)
        }
    }

    fun toggleFavorite(productId: String) {
        viewModelScope.launch {
            repository.toggleFavorite(productId)
        }
    }

    fun toggleChecklistTask(taskId: String) {
        viewModelScope.launch {
            repository.toggleChecklistTask(taskId)
        }
    }

    fun placeSimulatedOrder() {
        viewModelScope.launch {
            val code = abs(System.currentTimeMillis() % 90000L) + 10000L
            repository.clearBasketAndRecordSimulatedOrder("WM-SIM-$code")
        }
    }
}
