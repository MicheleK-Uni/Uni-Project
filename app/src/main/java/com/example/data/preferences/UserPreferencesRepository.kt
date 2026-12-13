package com.example.data.preferences

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.core.stringSetPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import com.example.model.AppLanguage
import com.example.model.PersonaId
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.dataStore: DataStore<Preferences> by preferencesDataStore(name = "welcomemate_prefs")

data class UserPreferencesSnapshot(
    val language: AppLanguage = AppLanguage.EN,
    val selectedPersona: PersonaId? = null,
    val basketQuantities: Map<String, Int> = emptyMap(),
    val favoriteProductIds: Set<String> = emptySet(),
    val completedChecklistIds: Set<String> = emptySet(),
    val lastSimulatedOrderRef: String? = null
)

class UserPreferencesRepository(private val context: Context) {

    private object Keys {
        val LANGUAGE = stringPreferencesKey("app_language")
        val PERSONA = stringPreferencesKey("selected_persona")
        val BASKET = stringPreferencesKey("basket_quantities")
        val FAVORITES = stringSetPreferencesKey("favorite_product_ids")
        val CHECKLIST = stringSetPreferencesKey("completed_checklist_ids")
        val LAST_ORDER_REF = stringPreferencesKey("last_simulated_order_ref")
    }

    val preferencesFlow: Flow<UserPreferencesSnapshot> = context.dataStore.data.map { prefs ->
        val language = if (prefs[Keys.LANGUAGE] == AppLanguage.DE.code) {
            AppLanguage.DE
        } else {
            AppLanguage.EN
        }
        val personaKey = prefs[Keys.PERSONA]
        val persona = PersonaId.entries.firstOrNull { it.key == personaKey }
        val basket = decodeBasket(prefs[Keys.BASKET].orEmpty())
        val favorites = prefs[Keys.FAVORITES] ?: emptySet()
        val checklist = prefs[Keys.CHECKLIST] ?: emptySet()
        val lastOrder = prefs[Keys.LAST_ORDER_REF]

        UserPreferencesSnapshot(
            language = language,
            selectedPersona = persona,
            basketQuantities = basket,
            favoriteProductIds = favorites,
            completedChecklistIds = checklist,
            lastSimulatedOrderRef = lastOrder
        )
    }

    suspend fun setLanguage(language: AppLanguage) {
        context.dataStore.edit { prefs ->
            prefs[Keys.LANGUAGE] = language.code
        }
    }

    suspend fun selectPersona(personaId: PersonaId) {
        context.dataStore.edit { prefs ->
            prefs[Keys.PERSONA] = personaId.key
        }
    }

    suspend fun addToBasket(productId: String) {
        context.dataStore.edit { prefs ->
            val current = decodeBasket(prefs[Keys.BASKET].orEmpty()).toMutableMap()
            current[productId] = (current[productId] ?: 0) + 1
            prefs[Keys.BASKET] = encodeBasket(current)
        }
    }

    suspend fun updateBasketQuantity(productId: String, quantity: Int) {
        context.dataStore.edit { prefs ->
            val current = decodeBasket(prefs[Keys.BASKET].orEmpty()).toMutableMap()
            if (quantity <= 0) {
                current.remove(productId)
            } else {
                current[productId] = quantity
            }
            prefs[Keys.BASKET] = encodeBasket(current)
        }
    }

    suspend fun clearBasketAndRecordSimulatedOrder(orderRef: String) {
        context.dataStore.edit { prefs ->
            prefs[Keys.BASKET] = ""
            prefs[Keys.LAST_ORDER_REF] = orderRef
        }
    }

    suspend fun toggleFavorite(productId: String) {
        context.dataStore.edit { prefs ->
            val current = (prefs[Keys.FAVORITES] ?: emptySet()).toMutableSet()
            if (!current.add(productId)) {
                current.remove(productId)
            }
            prefs[Keys.FAVORITES] = current
        }
    }

    suspend fun toggleChecklistTask(taskId: String) {
        context.dataStore.edit { prefs ->
            val current = (prefs[Keys.CHECKLIST] ?: emptySet()).toMutableSet()
            if (!current.add(taskId)) {
                current.remove(taskId)
            }
            prefs[Keys.CHECKLIST] = current
        }
    }

    private fun encodeBasket(map: Map<String, Int>): String {
        return map.entries
            .filter { it.value > 0 }
            .joinToString(",") { "${it.key}:${it.value}" }
    }

    private fun decodeBasket(raw: String): Map<String, Int> {
        if (raw.isBlank()) return emptyMap()
        return raw.split(",")
            .mapNotNull { entry ->
                val parts = entry.split(":")
                if (parts.size == 2) {
                    val qty = parts[1].toIntOrNull()
                    if (qty != null && qty > 0) parts[0] to qty else null
                } else {
                    null
                }
            }
            .toMap()
    }
}
