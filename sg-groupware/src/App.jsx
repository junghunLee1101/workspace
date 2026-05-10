// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginView from "./pages/LoginView";
import HomeView from "./pages/HomeView";
import MainLayout from "./components/layout/MainLayout";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import AdminView from "./pages/AdminView";

// 임시 페이지 컴포넌트 (나중에 실제 파일로 만드세요)
const DummyPage = ({ name }) => (
  <div className="p-8 text-2xl font-bold">{name} 페이지 준비 중</div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginView />} />

        {/* 인증된 사용자만 접근 가능한 그룹 */}
        <Route element={<ProtectedRoute />}>
          {/* MainLayout 안에서 각 페이지가 바뀝니다. */}
          <Route element={<MainLayout />}>
            <Route path="/home" element={<HomeView />} />
            <Route path="/board" element={<DummyPage name="게시판" />} />
            <Route path="/extrusion" element={<DummyPage name="압출부" />} />
            <Route path="/injection" element={<DummyPage name="사출부" />} />
            <Route path="/dev" element={<DummyPage name="개발부" />} />
            {/* 기존 DummyPage를 AdminView로 교체 */}
            <Route path="/admin" element={<AdminView />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
