import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "../components/ui/card";
import { getOrders, updateOrderStatus } from "../lib/orderStorage";
import { OrderStatus, SparePartOrder } from "../types/orders";
import { addCustomProduct, getAllProducts } from "../lib/productStorage";
import { Product } from "../types";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { logoutAdmin } from "../lib/adminAuth";
import { SEOHead } from "../components/SEOHead";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const statusOptions: OrderStatus[] = ["new", "processing", "completed"];

export function AdminPage() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<SparePartOrder[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [productName, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [machineType, setMachineType] = useState("");
  const [sku, setSku] = useState("");
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    setOrders(getOrders());
    setProducts(getAllProducts());
  }, []);

  const onStatusChange = (orderId: string, status: OrderStatus) => {
    setOrders(updateOrderStatus(orderId, status));
  };

  const handleAddProduct = (event: React.FormEvent) => {
    event.preventDefault();
    const product: Product = {
      id: `custom-${Date.now()}`,
      name: productName,
      description,
      price: price ? Number(price) : null,
      category,
      machineType,
      image: "custom",
      inStock: true,
      sku: sku || `SKU-${Date.now()}`,
    };

    addCustomProduct(product);
    setProducts(getAllProducts());
    setProductName("");
    setDescription("");
    setPrice("");
    setCategory("");
    setMachineType("");
    setSku("");
    setSavedMessage("Spare part added successfully.");
  };

  const handleLogout = () => {
    logoutAdmin();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="pt-24 pb-16">
      <SEOHead
        page={{
          title: "Admin Dashboard | R&R Automation",
          description: "Admin dashboard",
          keywords: "",
          path: "/admin",
        }}
        noindex
      />
      <section className="bg-slate-900 text-white py-14 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-amber-400 font-semibold uppercase tracking-wide text-sm">
            Admin
          </p>
          <h1 className="text-4xl font-bold mt-2 mb-4">Orders dashboard</h1>
          <p className="text-slate-300 max-w-2xl">
            View all spare-parts orders and update order status.
          </p>
          <div className="mt-6">
            <Button variant="outline" className="bg-transparent border-white text-white" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Add spare part</h2>
            <form onSubmit={handleAddProduct} className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="productName">Product name</Label>
                <Input
                  id="productName"
                  required
                  value={productName}
                  onChange={(event) => setProductName(event.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="price">Price (leave empty for quote)</Label>
                <Input
                  id="price"
                  type="number"
                  min="0"
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  required
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="machineType">Machine type</Label>
                <Input
                  id="machineType"
                  required
                  value={machineType}
                  onChange={(event) => setMachineType(event.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="sku">SKU</Label>
                <Input
                  id="sku"
                  value={sku}
                  onChange={(event) => setSku(event.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  rows={3}
                  required
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <Button type="submit">Add spare part</Button>
              </div>
            </form>
            {savedMessage && (
              <p className="mt-3 text-sm text-green-700 bg-green-50 border border-green-200 rounded p-2">
                {savedMessage}
              </p>
            )}
            <p className="mt-4 text-sm text-slate-500">
              Total products currently available: {products.length}
            </p>
          </CardContent>
        </Card>

        {orders.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-slate-600">
              No orders yet. New orders from the Spare Parts page will appear here.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <Card key={order.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                    <div>
                      <h2 className="font-bold text-lg text-slate-900">{order.id}</h2>
                      <p className="text-sm text-slate-500">
                        {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-sm text-slate-600" htmlFor={order.id}>
                        Status:
                      </label>
                      <select
                        id={order.id}
                        className="h-9 rounded-md border border-slate-300 px-2 text-sm"
                        value={order.status}
                        onChange={(event) =>
                          onStatusChange(order.id, event.target.value as OrderStatus)
                        }
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h3 className="font-semibold mb-2">Customer</h3>
                      <p className="text-sm">{order.customer.name}</p>
                      <p className="text-sm">{order.customer.phone}</p>
                      <p className="text-sm">{order.customer.email}</p>
                      <p className="text-sm text-slate-600">{order.customer.address}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Items</h3>
                      <ul className="space-y-1 text-sm">
                        {order.items.map((item) => (
                          <li key={`${order.id}-${item.productId}`}>
                            {item.name} x {item.quantity}{" "}
                            <span className="text-slate-500">
                              ({item.unitPrice ? currency.format(item.unitPrice) : "Quote"})
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center md:justify-between pt-3 border-t gap-2">
                    <p className="text-sm text-slate-600">
                      Notes: {order.notes || "No extra notes"}
                    </p>
                    <p className="font-semibold">
                      Estimated total: {currency.format(order.totalAmount)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
