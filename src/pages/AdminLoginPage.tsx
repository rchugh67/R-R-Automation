import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { loginAdmin } from "../lib/adminAuth";
import { SEOHead } from "../components/SEOHead";

export function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();
    const ok = loginAdmin(password);
    if (!ok) {
      setError("Invalid admin password.");
      return;
    }

    const redirectPath = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || "/admin";
    navigate(redirectPath, { replace: true });
  };

  return (
    <div className="pt-24 pb-16 min-h-[70vh]">
      <SEOHead
        page={{
          title: "Admin Login | R&R Automation",
          description: "Admin login portal",
          keywords: "",
          path: "/admin/login",
        }}
        noindex
      />
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        <Card>
          <CardContent className="p-6">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Admin Login</h1>
            <p className="text-slate-600 mb-5">Only authorized admins can access the dashboard.</p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="adminPassword">Password</Label>
                <Input
                  id="adminPassword"
                  type="password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </div>
              <Button type="submit" className="w-full">
                Login as Admin
              </Button>
            </form>

            {error && (
              <p className="mt-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded p-2">
                {error}
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
