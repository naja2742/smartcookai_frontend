import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Landing from "./screens/Landing";
import Store from "./screens/Store";
import Cart from "./screens/Cart";
import Chat from "./screens/Chat";
import Community from "./screens/Community";
import Dashboard from "./screens/Dashboard";
import RecipeDetail from "./screens/RecipeDetail";
import CookingMode from "./screens/CookingMode";
import Auth from "./screens/Auth";
import Orders from "./screens/Orders";
import Profile from "./screens/Profile";
import Payment from "./screens/Payment";

import { RECIPES } from "./cons";
import { productService, cartService, orderService, mediaUrl } from "./api/services";
import { useAuth } from "./context/AuthContext";

const mapCartItem = (item) => ({
  id: item.id,
  productId: item.product,
  name: item.name || item.product_name,
  price: Number(item.price || item.product_price),
  quantity: item.quantity,
  image: mediaUrl(item.product_image || item.image || ""),
});

export default function App() {
  const { isAuthenticated } = useAuth();
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [cartLoading, setCartLoading] = useState(false);
  const [screen, setScreen] = useState("landing");
  const [selectedRecipe, setSelectedRecipe] = useState(RECIPES[0]);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setProductsLoading(true);
        const res = await productService.getAll();
        setProducts(res.data);
      } catch (err) {
        console.error("Failed to load products:", err);
      } finally {
        setProductsLoading(false);
      }
    };

    loadProducts();
  }, []);

  const loadCart = async () => {
    if (!isAuthenticated) {
      return;
    }

    try {
      setCartLoading(true);
      const res = await cartService.get();
      setCart(res.data.map(mapCartItem));
    } catch (err) {
      console.error("Failed to load cart:", err);
    } finally {
      setCartLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, [isAuthenticated]);

  const handleAddRecipeToCart = (recipe) => {
    const items = recipe.ingredients.map((item) => ({
      ...item,
      quantity: 1,
    }));

    setCart((prev) => [...prev, ...items]);
    setScreen("cart");
  };

  const handleAddIngredient = async (product) => {
    if (isAuthenticated) {
      try {
        await cartService.add(product.id, 1);
        await loadCart();
        return;
      } catch (err) {
        console.error("Failed to add to cart:", err);
      }
    }

    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      setCart((prev) =>
        prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart((prev) => [
        ...prev,
        {
          id: product.id,
          productId: product.id,
          name: product.name,
          price: Number(product.price),
          quantity: 1,
          image: mediaUrl(product.image),
        },
      ]);
    }
  };

  const handleRemoveItem = async (id) => {
    if (isAuthenticated) {
      try {
        await cartService.remove(id);
        await loadCart();
        return;
      } catch (err) {
        console.error("Failed to remove cart item:", err);
      }
    }

    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = async (id, nextQuantity) => {
    if (isAuthenticated) {
      try {
        await cartService.update(id, nextQuantity);
        await loadCart();
        return;
      } catch (err) {
        console.error("Failed to update cart item:", err);
      }
    }

    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: nextQuantity } : item
      )
    );
  };

  const increaseQty = (id) => {
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;
    updateQuantity(id, item.quantity + 1);
  };

  const decreaseQty = (id) => {
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;
    if (item.quantity <= 1) {
      handleRemoveItem(id);
      return;
    }
    updateQuantity(id, item.quantity - 1);
  };

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      setScreen("auth");
      return;
    }

    try {
      setCheckoutLoading(true);
      await orderService.place();
      await loadCart();
      setScreen("orders");
    } catch (err) {
      alert(err.response?.data?.error || "Checkout failed");
    } finally {
      setCheckoutLoading(false);
    }
  };

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const requireAuth = (targetScreen) => {
    if (!isAuthenticated) {
      setScreen("auth");
      return;
    }
    setScreen(targetScreen);
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      {screen !== "cooking" && (
        <Navbar
          currentScreen={screen}
          setScreen={setScreen}
          cartCount={cartCount}
          requireAuth={requireAuth}
        />
      )}

      <div className="flex-1">
        {screen === "landing" && (
          <Landing
            recipes={RECIPES}
            setScreen={setScreen}
            setSelectedRecipe={setSelectedRecipe}
            onAddToCart={handleAddRecipeToCart}
          />
        )}

        {screen === "auth" && <Auth setScreen={setScreen} />}

        {screen === "profile" && <Profile setScreen={setScreen} />}

        {screen === "store" && (
          <Store
            products={products}
            loading={productsLoading}
            onAddIngredient={handleAddIngredient}
          />
        )}

        {screen === "cart" && (
          <Cart
            cart={cart}
            totalPrice={totalPrice}
            loading={cartLoading}
            checkoutLoading={checkoutLoading}
            onRemove={handleRemoveItem}
            onIncrease={increaseQty}
            onDecrease={decreaseQty}
            onCheckout={handleCheckout}
          />
        )}

        {screen === "chat" && <Chat setScreen={setScreen} />}

        {screen === "community" && <Community />}

        {screen === "dashboard" && <Dashboard />}

        {screen === "recipe" && (
          <RecipeDetail
            recipe={selectedRecipe}
            setScreen={setScreen}
            onAddToCart={handleAddRecipeToCart}
          />
        )}

        {screen === "cooking" && (
          <CookingMode recipe={selectedRecipe} setScreen={setScreen} />
        )}

        {screen === "orders" && <Orders setScreen={setScreen} />}

        {screen === "payment" && (
          <Payment
            cart={cart}
            totalPrice={totalPrice}
            setScreen={setScreen}
            onPlaceOrder={handleCheckout}
          />
        )}
      </div>

      {screen !== "cooking" && screen !== "chat" && (
        <Footer setScreen={setScreen} />
      )}
    </div>
  );
}
