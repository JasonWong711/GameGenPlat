import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { AuthProvider } from "./contexts/AuthContext";
import { DataProvider } from "./contexts/DataContext";
import Home from "./pages/Home";
import Leaderboard from "./pages/Leaderboard";
import ModelDetails from "./pages/ModelDetails";
import Datasets from "./pages/Datasets";
import DatasetDetails from "./pages/DatasetDetails";
import Compare from "./pages/Compare";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import { isSupabaseConfigured } from "./lib/supabase";
import { AlertTriangle } from "lucide-react";

const ConfigWarning = () => {
  if (isSupabaseConfigured()) return null;
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-red-600 text-white px-4 py-3 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          <p className="font-medium">
            Supabase 未配置！请在项目根目录创建 <code className="bg-red-700 px-1 rounded">.env</code> 文件并填入 VITE_SUPABASE_URL 和 VITE_SUPABASE_ANON_KEY。
          </p>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <DataProvider>
      <ConfigWarning />
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="leaderboard" element={<Leaderboard />} />
              <Route path="model/:id" element={<ModelDetails />} />
              <Route path="datasets" element={<Datasets />} />
              <Route path="dataset/:id" element={<DatasetDetails />} />
              <Route path="compare" element={<Compare />} />
              <Route path="about" element={<About />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="profile" element={<Profile />} />
              <Route path="admin" element={<Admin />} />
            </Route>
          </Routes>
        </Router>
      </AuthProvider>
    </DataProvider>
  );
}
