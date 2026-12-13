package com.example.ui.navigation

object Routes {
    const val ROUTE_HOME = "home"
    const val ROUTE_GUIDES = "guides"
    const val ROUTE_GUIDE_DETAIL = "guide/{categoryId}"
    const val ROUTE_WORMS = "worms"
    const val ROUTE_JOURNEY = "journey"
    const val ROUTE_SHOP = "shop"
    const val ROUTE_PRODUCT_DETAIL = "product/{productId}"
    const val ROUTE_BASKET = "basket"
    const val ROUTE_CHECKOUT = "checkout"
    const val ROUTE_ORDER_CONFIRMATION = "order_confirmation"
    const val ROUTE_ABOUT = "about"

    fun guideDetail(categoryId: String): String = "guide/$categoryId"
    fun productDetail(productId: String): String = "product/$productId"
}
