import { Routes, Route } from "react-router-dom";
import { Home, CreatePage, PageNotFound } from "../pages";
import { ProtectedRoute } from "./ProtectedRoute";

export const AllRoutes = () => {
  return (
    <main>
      <Routes>
        <Route path="/" element={ <Home />} />
        <Route path="create" element={<ProtectedRoute><CreatePage /></ProtectedRoute>} />
        <Route path="*" element={ <PageNotFound /> } />
      </Routes>
    </main>
  )
}
