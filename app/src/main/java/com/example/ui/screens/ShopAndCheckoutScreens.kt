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
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.FavoriteBorder
import androidx.compose.material.icons.rounded.Add
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Favorite
import androidx.compose.material.icons.rounded.Remove
import androidx.compose.material.icons.rounded.ShoppingCartCheckout
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.minimumInteractiveComponentSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.R
import com.example.data.local.UiCopy
import com.example.data.local.WelcomeMateCatalog
import com.example.model.AppLanguage
import com.example.ui.WelcomeMateUiState
import com.example.ui.components.AcademicBadgePill
import com.example.ui.components.AcademicNoticeBanner
import com.example.ui.components.TemporaryMilestoneCard
import com.example.ui.components.productIcon
import java.util.Locale

@Composable
fun ShopOverviewScreen(
    uiState: WelcomeMateUiState,
    onOpenProduct: (String) -> Unit,
    onAddToBasket: (String) -> Unit,
    onToggleFavorite: (String) -> Unit,
    onOpenBasket: () -> Unit,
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
                verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                Card(
                    shape = MaterialTheme.shapes.large,
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
                ) {
                    Image(
                        painter = painterResource(id = R.drawable.img_starter_pack),
                        contentDescription = "Illustrative German starter kit",
                        contentScale = ContentScale.Crop,
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(170.dp)
                    )
                }

                TemporaryMilestoneCard(
                    language = lang,
                    title = if (lang == AppLanguage.EN) {
                        "Starter Shop Overview (Temporary Prototype)"
                    } else {
                        "Starter-Shop Übersicht (Vorläufiger Prototyp)"
                    },
                    plannedDescription = if (lang == AppLanguage.EN) {
                        "Browse illustrative arrival starter items below. Full category filters, bundles, and detailed specifications will be expanded in later milestones."
                    } else {
                        "Entdecke hier illustrative Starter-Artikel für die Ankunft. Filter, Pakete und Detailangaben werden in späteren Meilensteinen ergänzt."
                    },
                    extraNotice = UiCopy.illustrativeProductNotice.get(lang)
                )
            }
        }

        items(WelcomeMateCatalog.starterProducts, key = { it.id }) { product ->
            val isFav = uiState.favoriteProductIds.contains(product.id)
            val qty = uiState.basketQuantities[product.id] ?: 0
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .widthIn(max = 900.dp)
                    .clip(MaterialTheme.shapes.large)
                    .clickable { onOpenProduct(product.id) }
                    .testTag("shop_product_${product.id}"),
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
                        shape = RoundedCornerShape(14.dp),
                        color = MaterialTheme.colorScheme.surfaceVariant,
                        modifier = Modifier.size(56.dp)
                    ) {
                        Icon(
                            imageVector = productIcon(product.id),
                            contentDescription = null,
                            tint = MaterialTheme.colorScheme.primary,
                            modifier = Modifier.padding(14.dp)
                        )
                    }
                    Column(
                        modifier = Modifier.weight(1f),
                        verticalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        AcademicBadgePill(text = product.badge.get(lang), isLimeHighlight = false)
                        Text(
                            text = product.title.get(lang),
                            style = MaterialTheme.typography.titleMedium
                        )
                        Text(
                            text = product.illustrativeSeller.get(lang),
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        Text(
                            text = String.format(Locale.GERMANY, "€%.2f", product.priceEur),
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.Bold,
                            color = MaterialTheme.colorScheme.primary
                        )
                    }
                    Column(horizontalAlignment = Alignment.End) {
                        IconButton(onClick = { onToggleFavorite(product.id) }) {
                            Icon(
                                imageVector = if (isFav) Icons.Rounded.Favorite else Icons.Outlined.FavoriteBorder,
                                contentDescription = "Favorite",
                                tint = MaterialTheme.colorScheme.primary
                            )
                        }
                        Button(
                            onClick = { onAddToBasket(product.id) },
                            modifier = Modifier.minimumInteractiveComponentSize()
                        ) {
                            Text(
                                text = if (qty > 0) "+1 ($qty)" else UiCopy.addToBasketCta.get(lang),
                                style = MaterialTheme.typography.labelMedium
                            )
                        }
                    }
                }
            }
        }

        if (uiState.totalBasketItems > 0) {
            item {
                Button(
                    onClick = onOpenBasket,
                    modifier = Modifier
                        .fillMaxWidth()
                        .widthIn(max = 900.dp)
                        .minimumInteractiveComponentSize()
                        .testTag("shop_view_basket_button")
                ) {
                    Text(text = "${UiCopy.openBasketCta.get(lang)} (${uiState.totalBasketItems})")
                }
            }
        }
    }
}

@Composable
fun ProductDetailScreen(
    uiState: WelcomeMateUiState,
    productId: String,
    onAddToBasket: (String) -> Unit,
    onToggleFavorite: (String) -> Unit,
    onOpenGuide: (String) -> Unit,
    onOpenBasket: () -> Unit,
    modifier: Modifier = Modifier
) {
    val lang = uiState.language
    val product = WelcomeMateCatalog.starterProducts.firstOrNull { it.id == productId }
        ?: WelcomeMateCatalog.starterProducts.first()
    val isFav = uiState.favoriteProductIds.contains(product.id)
    val qty = uiState.basketQuantities[product.id] ?: 0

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
                    Column(
                        modifier = Modifier.padding(20.dp),
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            AcademicBadgePill(text = product.badge.get(lang))
                            IconButton(onClick = { onToggleFavorite(product.id) }) {
                                Icon(
                                    imageVector = if (isFav) Icons.Rounded.Favorite else Icons.Outlined.FavoriteBorder,
                                    contentDescription = "Favorite",
                                    tint = MaterialTheme.colorScheme.primary
                                )
                            }
                        }
                        Text(
                            text = product.title.get(lang),
                            style = MaterialTheme.typography.headlineMedium
                        )
                        Text(
                            text = product.illustrativeSeller.get(lang),
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        Text(
                            text = String.format(Locale.GERMANY, "€%.2f", product.priceEur),
                            style = MaterialTheme.typography.headlineSmall,
                            fontWeight = FontWeight.Bold,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Text(
                            text = product.summary.get(lang),
                            style = MaterialTheme.typography.bodyMedium
                        )
                    }
                }

                TemporaryMilestoneCard(
                    language = lang,
                    title = if (lang == AppLanguage.EN) "Temporary Product Details Shell" else "Vorläufige Produktdetail-Seite",
                    plannedDescription = if (lang == AppLanguage.EN) {
                        "Additional bundle contents, sizing options, and related arrival tips will be completed in a later milestone."
                    } else {
                        "Weitere Paketdetails, Größenvarianten und Ankunftstipps folgen in einem späteren Meilenstein."
                    },
                    extraNotice = UiCopy.illustrativeProductNotice.get(lang)
                )

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    OutlinedButton(
                        onClick = { onOpenGuide(product.relatedGuideId) },
                        modifier = Modifier
                            .weight(1f)
                            .minimumInteractiveComponentSize()
                    ) {
                        Text(text = UiCopy.navGuides.get(lang))
                    }
                    Button(
                        onClick = { onAddToBasket(product.id) },
                        modifier = Modifier
                            .weight(1f)
                            .minimumInteractiveComponentSize()
                            .testTag("product_detail_add_button")
                    ) {
                        Text(
                            text = if (qty > 0) {
                                "${UiCopy.addedToBasketCta.get(lang)} ($qty)"
                            } else {
                                UiCopy.addToBasketCta.get(lang)
                            }
                        )
                    }
                }

                if (uiState.totalBasketItems > 0) {
                    OutlinedButton(
                        onClick = onOpenBasket,
                        modifier = Modifier
                            .fillMaxWidth()
                            .minimumInteractiveComponentSize()
                    ) {
                        Text(text = "${UiCopy.openBasketCta.get(lang)} (${uiState.totalBasketItems})")
                    }
                }
            }
        }
    }
}

@Composable
fun BasketScreen(
    uiState: WelcomeMateUiState,
    onUpdateQuantity: (String, Int) -> Unit,
    onProceedToCheckout: () -> Unit,
    onOpenShop: () -> Unit,
    modifier: Modifier = Modifier
) {
    val lang = uiState.language
    val itemsInBasket = uiState.basketQuantities.entries.mapNotNull { (id, qty) ->
        WelcomeMateCatalog.starterProducts.firstOrNull { it.id == id }?.let { it to qty }
    }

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
                AcademicNoticeBanner(text = UiCopy.illustrativeProductNotice.get(lang))
            }
        }

        if (itemsInBasket.isEmpty()) {
            item {
                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .widthIn(max = 900.dp),
                    shape = MaterialTheme.shapes.large,
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
                ) {
                    Column(
                        modifier = Modifier.padding(24.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        Text(
                            text = if (lang == AppLanguage.EN) "Your prototype basket is empty" else "Dein Warenkorb ist noch leer",
                            style = MaterialTheme.typography.titleLarge
                        )
                        Text(
                            text = if (lang == AppLanguage.EN) {
                                "Add illustrative starter items from the homepage or shop to test local basket persistence."
                            } else {
                                "Füge illustrative Starter-Artikel hinzu, um die lokale Warenkorb-Speicherung zu testen."
                            },
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        Button(
                            onClick = onOpenShop,
                            modifier = Modifier.minimumInteractiveComponentSize()
                        ) {
                            Text(text = UiCopy.viewShopCta.get(lang))
                        }
                    }
                }
            }
        } else {
            items(itemsInBasket, key = { it.first.id }) { (product, qty) ->
                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .widthIn(max = 900.dp),
                    shape = MaterialTheme.shapes.medium,
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
                ) {
                    Row(
                        modifier = Modifier.padding(14.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = product.title.get(lang),
                                style = MaterialTheme.typography.titleSmall
                            )
                            Text(
                                text = String.format(Locale.GERMANY, "€%.2f", product.priceEur),
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.primary
                            )
                        }
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            IconButton(onClick = { onUpdateQuantity(product.id, qty - 1) }) {
                                Icon(imageVector = Icons.Rounded.Remove, contentDescription = "Decrease")
                            }
                            Text(
                                text = qty.toString(),
                                style = MaterialTheme.typography.titleMedium,
                                modifier = Modifier.padding(horizontal = 6.dp)
                            )
                            IconButton(onClick = { onUpdateQuantity(product.id, qty + 1) }) {
                                Icon(imageVector = Icons.Rounded.Add, contentDescription = "Increase")
                            }
                        }
                    }
                }
            }

            item {
                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .widthIn(max = 900.dp),
                    shape = MaterialTheme.shapes.large,
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.secondaryContainer)
                ) {
                    Column(
                        modifier = Modifier.padding(18.dp),
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text(
                                text = if (lang == AppLanguage.EN) "Illustrative Subtotal" else "Illustrativer Zwischenstand",
                                style = MaterialTheme.typography.titleMedium
                            )
                            Text(
                                text = String.format(Locale.GERMANY, "€%.2f", uiState.basketSubtotalEur),
                                style = MaterialTheme.typography.titleLarge,
                                fontWeight = FontWeight.Bold,
                                color = MaterialTheme.colorScheme.primary
                            )
                        }
                        HorizontalDivider()
                        Button(
                            onClick = onProceedToCheckout,
                            modifier = Modifier
                                .fillMaxWidth()
                                .minimumInteractiveComponentSize()
                                .testTag("basket_checkout_button")
                        ) {
                            Icon(imageVector = Icons.Rounded.ShoppingCartCheckout, contentDescription = null)
                            Spacer(modifier = Modifier.width(8.dp))
                            Text(
                                text = if (lang == AppLanguage.EN) {
                                    "Proceed to Simulated Checkout"
                                } else {
                                    "Zum simulierten Checkout"
                                }
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun SimulatedCheckoutScreen(
    uiState: WelcomeMateUiState,
    onPlaceSimulatedOrder: () -> Unit,
    onBackToBasket: () -> Unit,
    modifier: Modifier = Modifier
) {
    val lang = uiState.language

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
                    language = lang,
                    title = if (lang == AppLanguage.EN) "Simulated Academic Checkout" else "Simulierter akademischer Checkout",
                    plannedDescription = if (lang == AppLanguage.EN) {
                        "This prototype step demonstrates the e-commerce flow without collecting personal addresses, payment cards, or real orders."
                    } else {
                        "Dieser Prototyp-Schritt demonstriert den Bestellablauf ohne Erfassung persönlicher Adressen, Zahlungsdaten oder echter Bestellungen."
                    },
                    extraNotice = UiCopy.illustrativeProductNotice.get(lang)
                )

                Card(
                    shape = MaterialTheme.shapes.large,
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
                ) {
                    Column(
                        modifier = Modifier.padding(18.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Text(
                            text = if (lang == AppLanguage.EN) {
                                "Items in simulated basket: ${uiState.totalBasketItems}"
                            } else {
                                "Artikel im simulierten Warenkorb: ${uiState.totalBasketItems}"
                            },
                            style = MaterialTheme.typography.titleMedium
                        )
                        Text(
                            text = String.format(
                                Locale.GERMANY,
                                "%s: €%.2f",
                                if (lang == AppLanguage.EN) "Illustrative Total" else "Illustrativer Gesamtbetrag",
                                uiState.basketSubtotalEur
                            ),
                            style = MaterialTheme.typography.titleLarge,
                            color = MaterialTheme.colorScheme.primary
                        )
                    }
                }

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    OutlinedButton(
                        onClick = onBackToBasket,
                        modifier = Modifier
                            .weight(1f)
                            .minimumInteractiveComponentSize()
                    ) {
                        Text(text = UiCopy.backLabel.get(lang))
                    }
                    Button(
                        onClick = onPlaceSimulatedOrder,
                        modifier = Modifier
                            .weight(1f)
                            .minimumInteractiveComponentSize()
                            .testTag("confirm_simulated_order_button")
                    ) {
                        Text(
                            text = if (lang == AppLanguage.EN) "Place Simulated Order" else "Demo-Bestellung abschließen"
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun OrderConfirmationScreen(
    uiState: WelcomeMateUiState,
    onReturnHome: () -> Unit,
    modifier: Modifier = Modifier
) {
    val lang = uiState.language

    LazyColumn(
        modifier = modifier.fillMaxWidth(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        item {
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .widthIn(max = 900.dp),
                shape = MaterialTheme.shapes.large,
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
            ) {
                Column(
                    modifier = Modifier.padding(24.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Icon(
                        imageVector = Icons.Rounded.CheckCircle,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.primary,
                        modifier = Modifier.size(56.dp)
                    )
                    AcademicBadgePill(
                        text = if (lang == AppLanguage.EN) "Simulated Order Recorded" else "Demo-Bestellung erfasst"
                    )
                    Text(
                        text = if (lang == AppLanguage.EN) {
                            "Thank you for testing the WelcomeMate checkout"
                        } else {
                            "Danke für das Testen des WelcomeMate-Checkouts"
                        },
                        style = MaterialTheme.typography.headlineSmall
                    )
                    Text(
                        text = "${if (lang == AppLanguage.EN) "Reference" else "Referenz"}: ${uiState.lastSimulatedOrderRef ?: "WM-SIM-DEMO"}",
                        style = MaterialTheme.typography.titleMedium,
                        color = MaterialTheme.colorScheme.primary
                    )
                    AcademicNoticeBanner(
                        text = if (lang == AppLanguage.EN) {
                            "No payment was charged and no physical shipment was triggered. This confirmation is part of an independent academic prototype."
                        } else {
                            "Es wurde keine Zahlung ausgelöst und kein Versand gestartet. Diese Bestätigung gehört zu einem unabhängigen akademischen Prototyp."
                        }
                    )
                    Button(
                        onClick = onReturnHome,
                        modifier = Modifier
                            .fillMaxWidth()
                            .minimumInteractiveComponentSize()
                            .testTag("confirmation_home_button")
                    ) {
                        Text(text = UiCopy.navHome.get(lang))
                    }
                }
            }
        }
    }
}
