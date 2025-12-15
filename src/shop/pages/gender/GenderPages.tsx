import { CustomPagination } from "@/components/custom/CustomPagination";
import CustomJumbotron from "@/shop/components/CustomJumbotron";
import ProductGrips from "@/shop/components/ProductGrips";
import useProducts from "@/shop/hooks/useProducts";
import { useParams } from "react-router";

const GenderPages = () => {
  const { gender } = useParams();
  const {data} = useProducts()

  const genderLabel =
    gender === "men" ? "Hombres" : gender === "women" ? "Mujeres" : "Niños";

  return (
    <>
      <CustomJumbotron title={`Productos para ${genderLabel}`} />

      <ProductGrips products={data?.products || [] } />

      <CustomPagination totalPages={data?.pages || 1 } />
    </>
  );
};

export default GenderPages;
