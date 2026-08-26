import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import { useLoading } from "../contexts/LoadingContext";
import "./Products.css";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { getProductsApi } from "../api/productApi";
import { useToast } from "../contexts/ToastContext";
import { TOAST_TYPES } from "../constants/toastTypes";

const Products = () => {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState([]);
  const { category, subCategory1 } = useParams();
  const { loading, setLoading } = useLoading();
  const dispatch = useDispatch();
  const { showToast, hideToast } = useToast();
  const addProduct = (product) => {
    dispatch(addCart(product));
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
        setData(response);
      } catch (error) {
        showToast(TOAST_TYPES.ERROR, "Unable to load products: " + error);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, [setLoading]);

  /*
  =========================================================
  FILTER WHEN CATEGORY CHANGES
  =========================================================
  */

  useEffect(() => {
    let updatedList = data;

    // Level 1
    if (category) {
      updatedList = updatedList.filter(
        (item) =>
          item.productCategory?.toLowerCase() === category.toLowerCase(),
      );
    }

    // Level 2
    if (subCategory1) {
      updatedList = updatedList.filter(
        (item) =>
          item.productSubCategory1?.toLowerCase().replace(/\s/g, "") ===
          subCategory1.toLowerCase(),
      );
    }

    // // Level 3
    // if (subCategory2) {
    //   updatedList = updatedList.filter(
    //     (item) =>
    //       item.productSubCategory2?.toLowerCase() ===
    //       subCategory2.toLowerCase()
    //   );
    // }

    setFilter(updatedList);
  }, [data, category, subCategory1]);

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
          <div key={item} className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
            <Skeleton height={592} />
          </div>
        ))}
      </>
    );
  };

  /*
  =========================================================
  PRODUCTS
  =========================================================
  */

  const ShowProducts = () => {
    return (
      <>
        {/*
        =====================================================
        CATEGORY BUTTONS
        =====================================================
        */}

        <div className="buttons text-center py-5">
          <Link to="/product/guns" className="btn btn-outline-dark btn-sm m-2">
            All
          </Link>

          <Link
            to="/product/guns/handgun"
            className="btn btn-outline-dark btn-sm m-2"
          >
            Hand Guns
          </Link>

          <Link
            to="/product/guns/longgun"
            className="btn btn-outline-dark btn-sm m-2"
          >
            Long Guns
          </Link>

          <Link
            to="/product/guns/rapidfire"
            className="btn btn-outline-dark btn-sm m-2"
          >
            Rapid Fire
          </Link>
          <Link
            to="/product/guns/heavyweapons"
            className="btn btn-outline-dark btn-sm m-2"
          >
            Heavy Weapons
          </Link>
        </div>

        {/*
        =====================================================
        NO PRODUCTS
        =====================================================
        */}

        {filter.length === 0 && (
          <div className="col-12 text-center py-5">
            <h4>No products found</h4>
          </div>
        )}

        {/*
        =====================================================
        PRODUCT CARDS
        =====================================================
        */}

        {filter.map((product) => {
          return (
            <div
              id={product.id}
              key={product.id}
              className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4"
            >
              <div className="card text-center h-100">
                <img
                  className="card-img-top p-3"
                  src={product.image}
                  alt={product.title}
                  height={300}
                />

                <div className="card-body">
                  <h5 className="card-title">
                    {product.title.length > 12
                      ? product.title.substring(0, 12) + "..."
                      : product.title}
                  </h5>

                  <p className="card-text">
                    {product.description.length > 90
                      ? product.description.substring(0, 90) + "..."
                      : product.description}
                  </p>
                </div>

                <ul className="list-group list-group-flush">
                  <li className="list-group-item lead">$ {product.price}</li>
                </ul>

                <div className="card-body">
                  <Link
                    to={`/product/${product.id}`}
                    className="btn btn-dark m-1"
                  >
                    Buy Now
                  </Link>

                  <button
                    className="btn btn-dark m-1"
                    onClick={() => {
                      toast.success("Added to cart");
                      addProduct(product);
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </>
    );
  };

  /*
  =========================================================
  RETURN
  =========================================================
  */

  return (
    <>
      <div className="container my-3 py-3">
        <div className="row">
          <div className="col-12">
            <h2 className="display-5 text-center">
              {category
                ? category.charAt(0).toUpperCase() + category.slice(1)
                : "Latest Products"}
            </h2>

            <hr />
          </div>
        </div>

        <div className="row justify-content-center">
          {loading ? <Loading /> : <ShowProducts />}
        </div>
      </div>
    </>
  );
};

export default Products;
