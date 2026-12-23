import { useState, useEffect, useMemo } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import { useLoading } from "../contexts/LoadingContext";
import "./Products.css";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { getProductsApi } from "../api/productApi";
import { useToast } from "../contexts/ToastContext";
import { TOAST_TYPES } from "../constants/toastTypes";

const PRODUCTS_PER_PAGE = 6;

const Products = () => {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState([]);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  // Selected type / subCategory2
  const [selectedSubCategory2, setSelectedSubCategory2] = useState("");

  const { category, subCategory1 } = useParams();

  const navigate = useNavigate();

  const { loading, setLoading } = useLoading();

  const dispatch = useDispatch();

  const { showToast } = useToast();

  /*
  =========================================================
  ADD PRODUCT TO CART
  =========================================================
  */

  const addProduct = (product) => {
    dispatch(addCart(product));
  };

  /*
  =========================================================
  SLUGIFY
  =========================================================
  */

  const slugify = (value) => {
    if (!value) {
      return "";
    }

    return value.toLowerCase().trim().replace(/\s+/g, "-");
  };

  /*
  =========================================================
  FORMAT LABEL
  =========================================================
  */

  const formatLabel = (value) => {
    if (!value) {
      return "";
    }

    return value.replace(/-/g, " ").replace(/\s+/g, " ").trim();
  };

  /*
  =========================================================
  GET PRODUCTS
  =========================================================
  */

  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);

        const response = await getProductsApi();

        /*
         * The API response is the effective product list.
         */

        setData(Array.isArray(response) ? response : []);
      } catch (error) {
        console.error(error);

        showToast(TOAST_TYPES.ERROR, "Unable to load products: " + error);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, [setLoading, showToast]);

  /*
  =========================================================
  CREATE CATEGORY / TYPE STRUCTURE
  =========================================================

  Example:

  Handgun
    - Revolver
    - Semi Automatic

  Long Gun
    - Rifle
    - Shotgun

  =========================================================
  */

  const categoryGroups = useMemo(() => {
    let products = [...data];

    /*
    Only products belonging to current main category.
    */

    if (category) {
      products = products.filter(
        (item) =>
          item.productCategory?.toLowerCase() === category.toLowerCase(),
      );
    }

    const groups = {};

    products.forEach((product) => {
      const sub1 = product.productSubCategory1;

      if (!sub1) {
        return;
      }

      if (!groups[sub1]) {
        groups[sub1] = {
          name: sub1,
          types: new Set(),
        };
      }

      if (product.productSubCategory2) {
        groups[sub1].types.add(product.productSubCategory2);
      }
    });

    return Object.values(groups)
      .map((group) => ({
        name: group.name,
        types: Array.from(group.types).sort((a, b) => a.localeCompare(b)),
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [data, category]);

  /*
  =========================================================
  FIND PARENT CATEGORY OF TYPE
  =========================================================
  */

  const findParentCategory = (type) => {
    if (!type) {
      return null;
    }

    for (const group of categoryGroups) {
      const found = group.types.some(
        (item) => item.toLowerCase() === type.toLowerCase(),
      );

      if (found) {
        return group.name;
      }
    }

    return null;
  };

  /*
  =========================================================
  FILTER PRODUCTS
  =========================================================
  */

  useEffect(() => {
    let updatedList = [...data];

    /*
    ---------------------------------------------------------
    LEVEL 1
    productCategory
    ---------------------------------------------------------
    */

    if (category) {
      updatedList = updatedList.filter(
        (item) =>
          item.productCategory?.toLowerCase() === category.toLowerCase(),
      );
    }

    /*
    ---------------------------------------------------------
    LEVEL 2
    productSubCategory1
    ---------------------------------------------------------
    */

    if (subCategory1) {
      updatedList = updatedList.filter(
        (item) =>
          slugify(item.productSubCategory1) === subCategory1.toLowerCase(),
      );
    }

    /*
    ---------------------------------------------------------
    LEVEL 3
    productSubCategory2
    ---------------------------------------------------------
    */

    if (selectedSubCategory2) {
      updatedList = updatedList.filter(
        (item) =>
          item.productSubCategory2?.toLowerCase() ===
          selectedSubCategory2.toLowerCase(),
      );
    }

    setFilter(updatedList);

    /*
    Reset pagination whenever filters change.
    */

    setCurrentPage(1);
  }, [data, category, subCategory1, selectedSubCategory2]);

  /*
  =========================================================
  VALIDATE SELECTED TYPE WHEN CATEGORY CHANGES
  =========================================================
  */

  useEffect(() => {
    /*
    No category = no selected type.
    */

    if (!subCategory1) {
      setSelectedSubCategory2("");
      return;
    }

    /*
    If selected type doesn't belong to the
    current category, clear it.
    */

    if (selectedSubCategory2) {
      const parent = findParentCategory(selectedSubCategory2);

      if (!parent || slugify(parent) !== subCategory1.toLowerCase()) {
        setSelectedSubCategory2("");
      }
    }
  }, [subCategory1, category, categoryGroups, selectedSubCategory2]);

  /*
  =========================================================
  PAGINATION
  =========================================================
  */

  const totalPages = Math.ceil(filter.length / PRODUCTS_PER_PAGE);

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const endIndex = startIndex + PRODUCTS_PER_PAGE;

  /*
  Only 6 products are displayed.
  */

  const currentProducts = filter.slice(startIndex, endIndex);

  /*
  =========================================================
  PAGE CHANGE
  =========================================================
  */

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) {
      return;
    }

    setCurrentPage(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /*
  =========================================================
  CATEGORY CLICK
  =========================================================
  */

  const handleCategoryClick = () => {
    /*
    Selecting another category removes
    the previously selected type.
    */

    setSelectedSubCategory2("");

    setCurrentPage(1);
  };

  /*
  =========================================================
  TYPE CLICK
  =========================================================
  */

  const handleTypeClick = (type, parentCategory) => {
    if (!type || !parentCategory) {
      return;
    }

    /*
    Save selected type.
    */

    setSelectedSubCategory2(type);

    /*
    Reset pagination.
    */

    setCurrentPage(1);

    /*
    Navigate to the parent category.

    Example:

    Revolver
    ↓
    /product/guns/handgun
    */

    navigate(`/product/${category}/${slugify(parentCategory)}`);
  };

  /*
  =========================================================
  CLEAR TYPE
  =========================================================
  */

  const handleClearType = () => {
    setSelectedSubCategory2("");

    setCurrentPage(1);
  };

  /*
  =========================================================
  LOADING
  =========================================================
  */

  const Loading = () => {
    return (
      <>
        <div className="col-12 py-5 text-center">
          <Skeleton height={40} width={560} />
        </div>

        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="col-md-4 col-sm-6 col-12 mb-4">
            <Skeleton height={592} />
          </div>
        ))}
      </>
    );
  };

  /*
  =========================================================
  FILTER SIDEBAR
  =========================================================
  */

  const Filters = () => {
    return (
      <div className="product-filters">
        {/* FILTER HEADER */}

        <div className="filter-header">
          <span className="filter-header-line"></span>

          <div>
            <h4>FILTERS</h4>

            <span>SELECT YOUR WEAPON</span>
          </div>
        </div>

        {/* ALL PRODUCTS */}

        <Link
          to={`/product/${category || "guns"}`}
          className={`filter-all ${
            !subCategory1 && !selectedSubCategory2 ? "active" : ""
          }`}
          onClick={handleClearType}
        >
          <span>ALL PRODUCTS</span>

          <span className="filter-arrow">→</span>
        </Link>

        {/* CATEGORIES */}

        <div className="filter-categories">
          {categoryGroups.map((group) => {
            const categorySlug = slugify(group.name);

            /*
            Is this category selected?
            */

            const isCurrentCategory =
              subCategory1?.toLowerCase() === categorySlug.toLowerCase();

            return (
              <div
                className={`filter-category ${
                  isCurrentCategory ? "category-active" : ""
                }`}
                key={group.name}
              >
                {/* CATEGORY */}

                <Link
                  to={`/product/${category}/${categorySlug}`}
                  className="filter-category-title"
                  onClick={handleCategoryClick}
                >
                  <span className="category-marker">
                    {isCurrentCategory ? (
                      <i class="bi bi-crosshair2 fs-6"></i>
                    ) : (
                      <i class="fs-6 bi bi-crosshair"></i>
                    )}
                  </span>

                  <span>{formatLabel(group.name)}</span>
                </Link>

                {/* TYPES */}

                {group.types.length > 0 && (
                  <div className="filter-types">
                    {/* ALL TYPES */}

                    {isCurrentCategory && (
                      <button
                        type="button"
                        className={`filter-type ${
                          !selectedSubCategory2 ? "type-active" : ""
                        }`}
                        onClick={handleClearType}
                      >
                        <span className="type-line"></span>
                        All Types
                      </button>
                    )}

                    {/* TYPE LIST */}

                    {group.types.map((type) => {
                      const isActive =
                        isCurrentCategory &&
                        selectedSubCategory2?.toLowerCase() ===
                          type.toLowerCase();

                      return (
                        <button
                          type="button"
                          key={type}
                          className={`filter-type ${
                            isActive ? "type-active" : ""
                          }`}
                          onClick={() => handleTypeClick(type, group.name)}
                        >
                          <span className="type-line"></span>

                          {formatLabel(type)}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  /*
  =========================================================
  PRODUCT SECTION
  =========================================================
  */

  const ShowProducts = () => {
    return (
      <div className="products-layout">
        {/* =================================================
            LEFT FILTER
        ================================================= */}

        <aside className="products-sidebar">
          <Filters />
        </aside>

        {/* =================================================
            RIGHT PRODUCTS
        ================================================= */}

        <section className="products-content">
          {/* TOP BAR */}

          <div className="products-topbar">
            <div>
              <span className="products-label">PRODUCTS</span>

              <span className="products-count">{filter.length} RESULTS</span>
            </div>

            <div className="products-page-number">
              {totalPages > 0
                ? `PAGE ${currentPage} / ${totalPages}`
                : "PAGE 0 / 0"}
            </div>
          </div>

          {/* NO PRODUCTS */}

          {filter.length === 0 ? (
            <div className="no-products">
              <div className="no-products-icon">×</div>

              <h4>No products found</h4>

              <p>Try another category or type.</p>
            </div>
          ) : (
            <>
              {/* =================================================
                  PRODUCT GRID
              ================================================= */}

              <div className="row">
                {currentProducts.map((product) => (
                  <div
                    id={product.id}
                    key={product.id}
                    className="col-xl-4 col-lg-6 col-md-6 col-sm-6 col-12 mb-4 c-card"
                  >
                    {/* PRODUCT CARD */}

                    <div
                      className={
                        product.price > 1000
                          ? "card text-center h-100 product-card product-card-red"
                          : "card text-center h-100 product-card"
                      }
                    >
                      {/* =================================================
                            IMAGE + HOVER AREA
                        ================================================= */}

                      <div className="product-image-wrapper">
                        <img
                          className="card-img-top p-3"
                          src={product.image}
                          alt={product.title || "Product"}
                        />

                        {/* =================================================
                              HOVER OVERLAY
                          ================================================= */}

                        <div className="product-hover-overlay">
                          <div>
                            <i class="bi bi-eye-fill"></i>
                            <div className="product-hover-actions">
                              {/* BUY NOW */}

                              <Link
                                to={`/product/${product.id}`}
                                className="product-action-btn buy-btn"
                              >
                                Buy Now
                              </Link>

                              {/* ADD TO CART */}

                              <button
                                type="button"
                                className="product-action-btn cart-btn"
                                onClick={() => {
                                  showToast(TOAST_TYPES.GREEN, "Added to cart");
                                  addProduct(product);
                                }}
                              >
                                Add to Cart
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* =================================================
                            PRODUCT INFO
                        ================================================= */}

                      <div className="card-body">
                        <h5 className="card-title">
                          {product.title?.length > 12
                            ? product.title.substring(0, 12) + "..."
                            : product.title}
                        </h5>

                        <p className="card-text">
                          {product.description?.length > 90
                            ? product.description.substring(0, 90) + "..."
                            : product.description}
                        </p>
                      </div>

                      {/* =================================================
                            PRICE
                        ================================================= */}

                      <ul className="list-group list-group-flush">
                        {product.price > 1000 ? (
                          <li className="list-group-item lead lead-red">
                            $ {product.price}
                          </li>
                        ) : (
                          <li className="list-group-item lead">
                            $ {product.price}
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {/* =================================================
                  PAGINATION
              ================================================= */}

              {totalPages > 1 && (
                <div className="products-pagination">
                  {/* PREVIOUS */}

                  <button
                    type="button"
                    className="pagination-btn"
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                  >
                    ←
                  </button>

                  {/* PAGE NUMBERS */}

                  {Array.from(
                    {
                      length: totalPages,
                    },
                    (_, index) => index + 1,
                  ).map((page) => (
                    <button
                      type="button"
                      key={page}
                      className={`pagination-btn ${
                        currentPage === page ? "active" : ""
                      }`}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  ))}

                  {/* NEXT */}

                  <button
                    type="button"
                    className="pagination-btn"
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                  >
                    →
                  </button>
                </div>
              )}

              {/* RESULT INFO */}

              <p className="pagination-info">
                Showing {startIndex + 1}-{Math.min(endIndex, filter.length)} of{" "}
                {filter.length} results
              </p>
            </>
          )}
        </section>
      </div>
    );
  };

  /*
  =========================================================
  PAGE TITLE
  =========================================================
  */

  const pageTitle = subCategory1
    ? formatLabel(subCategory1).toUpperCase()
    : category
      ? formatLabel(category).toUpperCase()
      : "LATEST PRODUCTS";

  /*
  =========================================================
  RETURN
  =========================================================
  */

  return (
    <div className="products-page">
      <div className="container my-3 py-3">
        {/* PAGE HEADER */}

        <div className="row">
          <div className="col-12">
            <h2 className="display-5 text-center c-h2">{pageTitle}</h2>

            <hr />

            <p className="text-center c-text">
              Our online shop fonctionne 24/24. Please take your time to check
              the filters for any specific target.
            </p>

            <hr />
          </div>
        </div>

        {/* PRODUCTS */}

        {loading ? (
          <div className="row justify-content-center">
            <Loading />
          </div>
        ) : (
          <ShowProducts />
        )}
      </div>
    </div>
  );
};

export default Products;
