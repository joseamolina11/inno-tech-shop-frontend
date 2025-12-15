import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import AdminTiltle from "../../components/AdminTiltle";
import { Link } from "react-router";
import { CustomPagination } from "@/components/custom/CustomPagination";
import { Button } from "@/components/ui/button";
import { PencilIcon, PlusIcon } from "lucide-react";
import useProducts from "@/shop/hooks/useProducts";
import CustomFulScreenLoading from "@/components/custom/CustomFulScreenLoading";
import { currencyFormater } from "@/lib/currency-formarter";

const AdminProductsPage = () => {
  const { data, isLoading } = useProducts();

  if (isLoading) {
    return <CustomFulScreenLoading />;
  }

  return (
    <>
      <div className="flex justify-between items-center">
        <AdminTiltle
          title="Productos"
          subtitle="Aqui puedes ver todos tus productos"
        />
        <div className="flex justify-end mb-10 gap-4">
          <Link to="/admin/products/new">
            <Button>
              <PlusIcon />
              Nuevo producto
            </Button>
          </Link>
        </div>
      </div>

      <Table className="bg-white p-10 shadow-xs border-green-200 mb-10">
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Invoice</TableHead>
            <TableHead>Imagen</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Precio</TableHead>
            <TableHead>Categoria</TableHead>
            <TableHead>Inventario</TableHead>
            <TableHead>Tallas</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data?.products.map((product) => (
            <TableRow key={product.id}>
              <TableCell className="font-medium">1</TableCell>
              <TableCell>
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className=" w-20 h-20 object-cover rounded-md"
                />
              </TableCell>
              <Link to={`/admin/products/${product.id}`} className="hover:text-blue-500 underline">
                <TableCell>{product.title}</TableCell>
              </Link>
              <TableCell>{currencyFormater(product.price)}</TableCell>
              <TableCell>{product.gender}</TableCell>
              <TableCell>{product.stock}</TableCell>
              <TableCell>{product.sizes}</TableCell>
              <TableCell className="text-right">
                <Link to={`/admin/products/${product.id}`}>
                  <PencilIcon className="w-4 h-4 text-blue-500" />
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <CustomPagination totalPages={data?.pages || 0} />
    </>
  );
};

export default AdminProductsPage;
