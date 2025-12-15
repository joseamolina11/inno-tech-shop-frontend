import { CustomPagination } from "@/components/custom/CustomPagination";

import CustomJumbotron from "@/shop/components/CustomJumbotron";
import ProductGrips from "@/shop/components/ProductGrips";
import useProducts from "@/shop/hooks/useProducts";

const HomePage = () => {
  const { data } = useProducts();

  return (
    <>
      <CustomJumbotron title="Todos los productos" />

      <ProductGrips products={data?.products || []} />

      <CustomPagination totalPages={data?.pages || 0} />
    </>
  );
};

export default HomePage;
