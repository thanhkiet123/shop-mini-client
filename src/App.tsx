
import { useState } from "react";

import Header from "./components/Header";
import Banner from "./components/Banner";
import CategoryList from "./components/CategoryList";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import CartPanel from "./components/CartPanel";
import Footer from "./components/Footer";

import { products } from "./data/products";
import type { Product } from "./data/products";

import {
  filterProducts,
  getCategories,
} from "./utils/product";

import type { SortOrder } from "./utils/product";

import {
  addToCart,
  countItems,
  removeFromCart,
  updateQuantity,
} from "./utils/cart";

import type { CartItem } from "./utils/cart";

import "./App.css";

function App() {
  // LAB 2 + LAB 3: Dùng chung một state danh mục
  const [selectedCategory, setSelectedCategory] =
    useState<string>("Tất cả");

  // LAB 3: Tìm kiếm và giỏ hàng
  const [cart, setCart] = useState<CartItem[]>([]);
  const [keyword, setKeyword] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [showCart, setShowCart] = useState(false);

  // Chuyển danh mục "Tất cả" thành giá trị rỗng cho bộ lọc
  const activeCategory =
    selectedCategory === "Tất cả" ? "" : selectedCategory;

  // Kiểm tra người dùng có đang sử dụng bộ lọc Lab 3 không
  const isFiltering =
    keyword.trim() !== "" ||
    activeCategory !== "" ||
    sort !== "" ||
    inStockOnly;

  // Kết quả tìm kiếm, lọc danh mục và sắp xếp
  const visibleProducts = filterProducts(products, {
    keyword,
    category: activeCategory || undefined,
    sort: sort || undefined,
    inStockOnly,
  });

  // LAB 2: Sản phẩm giá tốt
  const budgetProducts = filterProducts(products, {
    maxPrice: 3000000,
    sort: "asc",
  });

  // LAB 2: Sản phẩm sắp hết hàng
  const lowStockProducts = products.filter(
    (p) => p.stock >= 1 && p.stock <= 5
  );

  // Thêm sản phẩm vào giỏ
  const handleAdd = (product: Product) => {
    setCart((prev) => addToCart(prev, product));
    setShowCart(true);
  };

  // Thay đổi số lượng
  const handleChangeQuantity = (
    productId: number,
    quantity: number
  ) => {
    setCart((prev) =>
      updateQuantity(prev, productId, quantity)
    );
  };

  // Xóa sản phẩm khỏi giỏ
  const handleRemove = (productId: number) => {
    setCart((prev) =>
      removeFromCart(prev, productId)
    );
  };

  // Chọn danh mục từ CategoryList
  const handleSelectCategory = (value: string) => {
    setSelectedCategory(value);
  };

  // Chọn danh mục từ SearchBar
  const handleSearchCategory = (value: string) => {
    setSelectedCategory(value || "Tất cả");
  };

  return (
    <>
      <Header
        cartCount={countItems(cart)}
        onCartClick={() => setShowCart((prev) => !prev)}
      />

      <main>
        <Banner />

        {/* THANH TÌM KIẾM LAB 3 */}
        <SearchBar
          keyword={keyword}
          category={activeCategory}
          sort={sort}
          inStockOnly={inStockOnly}
          categories={getCategories(products)}
          onKeywordChange={setKeyword}
          onCategoryChange={handleSearchCategory}
          onSortChange={setSort}
          onInStockOnlyChange={setInStockOnly}
        />

        {/* DANH MỤC LAB 2 */}
        <CategoryList
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />

        {isFiltering ? (
          // Khi tìm kiếm hoặc lọc: hiển thị kết quả tại khu vực chính
          <ProductList
            title="Kết quả tìm kiếm"
            items={visibleProducts}
            onAdd={handleAdd}
          />
        ) : (
          // Khi không lọc: giữ nguyên các khu vực Lab 2
          <>
            <ProductList
              title="Sản phẩm nổi bật"
              items={filterProducts(products, {
                category:
                  selectedCategory === "Tất cả"
                    ? undefined
                    : selectedCategory,
              })}
              onAdd={handleAdd}
            />

            <ProductList
              title="Sản phẩm giá tốt (Dưới 3 triệu)"
              items={budgetProducts}
              onAdd={handleAdd}
            />

            <ProductList
              title="Sản phẩm sắp hết hàng"
              items={lowStockProducts}
              onAdd={handleAdd}
            />
          </>
        )}
      </main>

      {/* GIỎ HÀNG */}
      {showCart && (
        <CartPanel
          items={cart}
          onChangeQuantity={handleChangeQuantity}
          onRemove={handleRemove}
          onClear={() => setCart([])}
          onClose={() => setShowCart(false)}
        />
      )}

      <Footer />
    </>
  );
}

export default App;
