package com.example.ui

import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.example.data.local.UiCopy
import com.example.model.AppLanguage
import com.example.ui.components.WelcomeMateBottomBar
import com.example.ui.components.WelcomeMateNavigationRail
import com.example.ui.components.WelcomeMateTopBar
import com.example.ui.navigation.Routes
import com.example.ui.screens.AboutSupportScreen
import com.example.ui.screens.BasketScreen
import com.example.ui.screens.ExploreWormsScreen
import com.example.ui.screens.GuideDetailScreen
import com.example.ui.screens.GuidesOverviewScreen
import com.example.ui.screens.HomeScreen
import com.example.ui.screens.JourneyChecklistScreen
import com.example.ui.screens.OrderConfirmationScreen
import com.example.ui.screens.ProductDetailScreen
import com.example.ui.screens.ShopOverviewScreen
import com.example.ui.screens.SimulatedCheckoutScreen
import kotlinx.coroutines.launch

@Composable
fun WelcomeMateApp(
    viewModel: WelcomeMateViewModel = viewModel()
) {
    val uiState by viewModel.uiState.collectAsStateWithLifecycle()
    val navController = rememberNavController()
    val navBackStackEntry by navController.currentBackStackEntryAsState()
    val currentRoute = navBackStackEntry?.destination?.route
    val snackbarHostState = remember { SnackbarHostState() }
    val coroutineScope = rememberCoroutineScope()

    val topLevelRoutes = remember {
        setOf(
            Routes.ROUTE_HOME,
            Routes.ROUTE_GUIDES,
            Routes.ROUTE_WORMS,
            Routes.ROUTE_SHOP,
            Routes.ROUTE_JOURNEY
        )
    }

    val canNavigateBack = currentRoute != null && !topLevelRoutes.contains(currentRoute)

    val pageTitle: String? = when (currentRoute) {
        Routes.ROUTE_HOME -> null
        Routes.ROUTE_GUIDES -> UiCopy.navGuides.get(uiState.language)
        Routes.ROUTE_GUIDE_DETAIL -> UiCopy.navGuides.get(uiState.language)
        Routes.ROUTE_WORMS -> UiCopy.navWorms.get(uiState.language)
        Routes.ROUTE_JOURNEY -> UiCopy.navJourney.get(uiState.language)
        Routes.ROUTE_SHOP -> UiCopy.navShop.get(uiState.language)
        Routes.ROUTE_PRODUCT_DETAIL -> UiCopy.navShop.get(uiState.language)
        Routes.ROUTE_BASKET -> UiCopy.navBasket.get(uiState.language)
        Routes.ROUTE_CHECKOUT -> if (uiState.language == AppLanguage.EN) "Simulated Checkout" else "Simulierter Checkout"
        Routes.ROUTE_ORDER_CONFIRMATION -> if (uiState.language == AppLanguage.EN) "Order Confirmation" else "Bestellbestätigung"
        Routes.ROUTE_ABOUT -> UiCopy.navAbout.get(uiState.language)
        else -> null
    }

    fun navigateTopLevel(route: String) {
        navController.navigate(route) {
            popUpTo(navController.graph.findStartDestination().id) {
                saveState = true
            }
            launchSingleTop = true
            restoreState = true
        }
    }

    fun handleAddToBasket(productId: String) {
        viewModel.addToBasket(productId)
        coroutineScope.launch {
            snackbarHostState.currentSnackbarData?.dismiss()
            snackbarHostState.showSnackbar(
                message = if (uiState.language == AppLanguage.EN) {
                    "Added illustrative item to basket"
                } else {
                    "Beispiel-Artikel in den Warenkorb gelegt"
                }
            )
        }
    }

    BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
        val useNavigationRail = maxWidth >= 600.dp

        Scaffold(
            modifier = Modifier.fillMaxSize(),
            contentWindowInsets = WindowInsets.safeDrawing,
            snackbarHost = { SnackbarHost(hostState = snackbarHostState) },
            topBar = {
                WelcomeMateTopBar(
                    language = uiState.language,
                    basketCount = uiState.totalBasketItems,
                    canNavigateBack = canNavigateBack,
                    pageTitle = pageTitle,
                    onBackClick = { navController.popBackStack() },
                    onLanguageChange = viewModel::setLanguage,
                    onAboutClick = { navController.navigate(Routes.ROUTE_ABOUT) },
                    onBasketClick = { navController.navigate(Routes.ROUTE_BASKET) }
                )
            },
            bottomBar = {
                if (!useNavigationRail && !canNavigateBack) {
                    WelcomeMateBottomBar(
                        currentRoute = currentRoute,
                        language = uiState.language,
                        onNavigate = ::navigateTopLevel
                    )
                }
            }
        ) { innerPadding ->
            Row(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(innerPadding)
            ) {
                if (useNavigationRail && !canNavigateBack) {
                    WelcomeMateNavigationRail(
                        currentRoute = currentRoute,
                        language = uiState.language,
                        onNavigate = ::navigateTopLevel
                    )
                }

                NavHost(
                    navController = navController,
                    startDestination = Routes.ROUTE_HOME,
                    modifier = Modifier.weight(1f)
                ) {
                    composable(Routes.ROUTE_HOME) {
                        HomeScreen(
                            uiState = uiState,
                            onSelectPersona = viewModel::selectPersona,
                            onOpenGuides = { navigateTopLevel(Routes.ROUTE_GUIDES) },
                            onOpenGuideCategory = { id -> navController.navigate(Routes.guideDetail(id)) },
                            onOpenWorms = { navigateTopLevel(Routes.ROUTE_WORMS) },
                            onOpenShop = { navigateTopLevel(Routes.ROUTE_SHOP) },
                            onOpenProduct = { id -> navController.navigate(Routes.productDetail(id)) },
                            onAddToBasket = ::handleAddToBasket,
                            onToggleFavorite = viewModel::toggleFavorite,
                            onOpenJourney = { navigateTopLevel(Routes.ROUTE_JOURNEY) },
                            onOpenAbout = { navController.navigate(Routes.ROUTE_ABOUT) },
                            onOpenBasket = { navController.navigate(Routes.ROUTE_BASKET) }
                        )
                    }

                    composable(Routes.ROUTE_GUIDES) {
                        GuidesOverviewScreen(
                            language = uiState.language,
                            onOpenGuideCategory = { id -> navController.navigate(Routes.guideDetail(id)) }
                        )
                    }

                    composable(
                        route = Routes.ROUTE_GUIDE_DETAIL,
                        arguments = listOf(navArgument("categoryId") { type = NavType.StringType })
                    ) { backStackEntry ->
                        val categoryId = backStackEntry.arguments?.getString("categoryId") ?: "housing"
                        GuideDetailScreen(
                            language = uiState.language,
                            categoryId = categoryId,
                            onBackToGuides = { navController.popBackStack() },
                            onOpenShop = { navigateTopLevel(Routes.ROUTE_SHOP) }
                        )
                    }

                    composable(Routes.ROUTE_WORMS) {
                        ExploreWormsScreen(
                            language = uiState.language,
                            onOpenGuides = { navigateTopLevel(Routes.ROUTE_GUIDES) }
                        )
                    }

                    composable(Routes.ROUTE_JOURNEY) {
                        JourneyChecklistScreen(
                            uiState = uiState,
                            onSelectPersona = viewModel::selectPersona,
                            onToggleTask = viewModel::toggleChecklistTask,
                            onOpenGuide = { id -> navController.navigate(Routes.guideDetail(id)) }
                        )
                    }

                    composable(Routes.ROUTE_SHOP) {
                        ShopOverviewScreen(
                            uiState = uiState,
                            onOpenProduct = { id -> navController.navigate(Routes.productDetail(id)) },
                            onAddToBasket = ::handleAddToBasket,
                            onToggleFavorite = viewModel::toggleFavorite,
                            onOpenBasket = { navController.navigate(Routes.ROUTE_BASKET) }
                        )
                    }

                    composable(
                        route = Routes.ROUTE_PRODUCT_DETAIL,
                        arguments = listOf(navArgument("productId") { type = NavType.StringType })
                    ) { backStackEntry ->
                        val productId = backStackEntry.arguments?.getString("productId") ?: "bedding-starter"
                        ProductDetailScreen(
                            uiState = uiState,
                            productId = productId,
                            onAddToBasket = ::handleAddToBasket,
                            onToggleFavorite = viewModel::toggleFavorite,
                            onOpenGuide = { id -> navController.navigate(Routes.guideDetail(id)) },
                            onOpenBasket = { navController.navigate(Routes.ROUTE_BASKET) }
                        )
                    }

                    composable(Routes.ROUTE_BASKET) {
                        BasketScreen(
                            uiState = uiState,
                            onUpdateQuantity = viewModel::updateBasketQuantity,
                            onProceedToCheckout = { navController.navigate(Routes.ROUTE_CHECKOUT) },
                            onOpenShop = { navigateTopLevel(Routes.ROUTE_SHOP) }
                        )
                    }

                    composable(Routes.ROUTE_CHECKOUT) {
                        SimulatedCheckoutScreen(
                            uiState = uiState,
                            onPlaceSimulatedOrder = {
                                viewModel.placeSimulatedOrder()
                                navController.navigate(Routes.ROUTE_ORDER_CONFIRMATION) {
                                    popUpTo(Routes.ROUTE_BASKET) { inclusive = true }
                                }
                            },
                            onBackToBasket = { navController.popBackStack() }
                        )
                    }

                    composable(Routes.ROUTE_ORDER_CONFIRMATION) {
                        OrderConfirmationScreen(
                            uiState = uiState,
                            onReturnHome = {
                                navController.navigate(Routes.ROUTE_HOME) {
                                    popUpTo(navController.graph.findStartDestination().id) {
                                        inclusive = true
                                    }
                                    launchSingleTop = true
                                }
                            }
                        )
                    }

                    composable(Routes.ROUTE_ABOUT) {
                        AboutSupportScreen(
                            language = uiState.language,
                            onReturnHome = {
                                navController.navigate(Routes.ROUTE_HOME) {
                                    popUpTo(navController.graph.findStartDestination().id) {
                                        inclusive = true
                                    }
                                    launchSingleTop = true
                                }
                            }
                        )
                    }
                }
            }
        }
    }
}
