import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchProducts, fetchCategories } from "../store/actions";

const useProductFilter = () => {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();

  useEffect(() => {
    const params = new URLSearchParams();

    // Pagination
    const currentPage = Number(searchParams.get("page") || 1);

    params.set("pageNumber", currentPage);
    params.set("pageSize", 5);

    // Sorting
    const sortOrder = searchParams.get("sortOrder") || "asc";

    params.set("sortBy", "productId");
    params.set("sortOrder", sortOrder);

    // Category
    const category = searchParams.get("category");

    if (category) {
      params.set("category", category);
    }

    // Search keyword
    const keyword = searchParams.get("keyword");

    if (keyword) {
      params.set("keyword", keyword);
    }

    const queryString = params.toString();

    console.log("Product API Query:", queryString);

    dispatch(fetchProducts(queryString));
  }, [dispatch, searchParams]);
};

export default useProductFilter;
