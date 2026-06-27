import { useEffect, useMemo, useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { saveOrder } from "../lib/orderStorage";
import { SparePartOrder } from "../types/orders";
import { Product } from "../types";
import { getAllProducts } from "../lib/productStorage";
import { SEOHead } from "../components/SEOHead";
import { PAGE_SEO } from "../lib/seo";

interface CartLine {
  productId: string;
  quantity: number;
}

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function SparePartsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setProducts(getAllProducts());
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((product) => product.category)));
    return ["All", ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") {
      return products;
    }
    return products.filter((product) => product.category === selectedCategory);
  }, [selectedCategory]);

  const cartItems = useMemo(() => {
    return cart
      .map((line) => {
        const product = products.find((item) => item.id === line.productId);
        if (!product) return null;
        return { product, quantity: line.quantity };
      })
      .filter(Boolean) as { product: (typeof products)[number]; quantity: number }[];
  }, [cart]);

  const totalAmount = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      if (!item.product.price) return sum;
      return sum + item.product.price * item.quantity;
    }, 0);
  }, [cartItems]);

  const addToCart = (productId: string) => {
    setCart((previous) => {
      const existing = previous.find((line) => line.productId === productId);
      if (existing) {
        return previous.map((line) =>
          line.productId === productId
            ? { ...line, quantity: line.quantity + 1 }
            : line
        );
      }
      return [...previous, { productId, quantity: 1 }];
    });
  };

  const changeQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((previous) => previous.filter((line) => line.productId !== productId));
      return;
    }
    setCart((previous) =>
      previous.map((line) =>
        line.productId === productId ? { ...line, quantity } : line
      )
    );
  };

  const placeOrder = (event: React.FormEvent) => {
    event.preventDefault();
    if (cartItems.length === 0) {
      setMessage("Add at least one product to cart before placing an order.");
      return;
    }

    const order: SparePartOrder = {
      id: `ORD-${Date.now()}`,
      items: cartItems.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        unitPrice: item.product.price,
        quantity: item.quantity,
      })),
      customer: {
        name: customerName,
        phone,
        email,
        address,
      },
      notes,
      totalAmount,
      status: "new",
      createdAt: new Date().toISOString(),
    };

    saveOrder(order);
    setCart([]);
    setCustomerName("");
    setPhone("");
    setEmail("");
    setAddress("");
    setNotes("");
    setMessage(`Order placed successfully. Your order ID is ${order.id}.`);
  };

  return (
    <div className="pt-24 pb-16">
      <SEOHead page={PAGE_SEO.spareParts} />
      <section className="bg-slate-900 text-white py-14 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-amber-400 font-semibold uppercase tracking-wide text-sm">
            Printing Machine Spare Parts India
          </p>
          <h1 className="text-4xl font-bold mt-2 mb-4">
            Buy Heidelberg, Komori & Roland Spare Parts Online
          </h1>
          <p className="text-slate-300 max-w-2xl">
            Genuine offset press spare parts — rollers, gears, electronics, blankets,
            and consumables. Browse by category, add to cart, and order with fast
            delivery across India.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((category) => (
              <Button
                key={category}
                size="sm"
                variant={selectedCategory === category ? "primary" : "outline"}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="border-slate-200">
                <CardContent className="p-5">
                  <p className="text-xs text-slate-500 mb-2">{product.category}</p>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{product.name}</h3>
                  <p className="text-sm text-slate-600 mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-amber-700">
                      {product.price ? currency.format(product.price) : "Price on request"}
                    </p>
                    <Button
                      disabled={!product.inStock}
                      onClick={() => addToCart(product.id)}
                      size="sm"
                    >
                      {product.inStock ? "Add to cart" : "Out of stock"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-5">
              <h2 className="font-bold text-xl mb-4">Cart</h2>
              {cartItems.length === 0 ? (
                <p className="text-sm text-slate-500">No items in cart yet.</p>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="border-b pb-3 last:border-b-0">
                      <p className="font-medium text-sm">{item.product.name}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              changeQuantity(item.product.id, item.quantity - 1)
                            }
                          >
                            -
                          </Button>
                          <span className="text-sm">{item.quantity}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              changeQuantity(item.product.id, item.quantity + 1)
                            }
                          >
                            +
                          </Button>
                        </div>
                        <span className="text-sm font-semibold">
                          {item.product.price
                            ? currency.format(item.product.price * item.quantity)
                            : "Quote"}
                        </span>
                      </div>
                    </div>
                  ))}
                  <div className="pt-3 border-t flex justify-between font-semibold">
                    <span>Estimated Total</span>
                    <span>{currency.format(totalAmount)}</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <h2 className="font-bold text-xl mb-4">Place order</h2>
              <form onSubmit={placeOrder} className="space-y-3">
                <div>
                  <Label htmlFor="customerName">Name</Label>
                  <Input
                    id="customerName"
                    required
                    value={customerName}
                    onChange={(event) => setCustomerName(event.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="address">Delivery address</Label>
                  <Textarea
                    id="address"
                    required
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="notes">Order notes</Label>
                  <Textarea
                    id="notes"
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    rows={2}
                  />
                </div>
                <Button type="submit" className="w-full">
                  Confirm order
                </Button>
              </form>
              {message && (
                <p className="mt-3 text-sm text-green-700 bg-green-50 border border-green-200 rounded p-2">
                  {message}
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
