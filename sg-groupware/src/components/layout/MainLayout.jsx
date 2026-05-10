import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  LayoutDashboard,
  Factory, // 압출부용
  Component, // 사출부용 (부품/컴포넌트 느낌)
  Code, // 개발부용
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  UserCircle,
} from "lucide-react";
import useAuthStore from "../../store/useAuthStore";

const MainLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // 메뉴 데이터 배열 (모듈성 확보)
  const menuItems = [
    { name: "메인홈화면", icon: <Home size={20} />, path: "/home" },
    { name: "게시판", icon: <LayoutDashboard size={20} />, path: "/board" },
    { name: "압출부", icon: <Factory size={20} />, path: "/extrusion" },
    { name: "사출부", icon: <Component size={20} />, path: "/injection" }, // Plastic 대신 Component 사용
    { name: "개발부", icon: <Code size={20} />, path: "/dev" },
    {
      name: "관리페이지",
      icon: <Settings size={20} />,
      path: "/admin",
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* --- 사이드바 (Sidebar) --- */}
      <aside
        className={`bg-slate-900 text-white transition-all duration-300 flex flex-col shadow-xl
        ${isCollapsed ? "w-20" : "w-64"}`}
      >
        {/* 사이드바 상단 로고 및 토글 버튼 */}
        <div className="p-4 flex items-center justify-between border-b border-slate-700">
          {!isCollapsed && (
            <span className="font-bold text-lg tracking-wider text-blue-400">
              SG GROUP
            </span>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 hover:bg-slate-700 rounded-md transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight size={24} />
            ) : (
              <ChevronLeft size={24} />
            )}
          </button>
        </div>

        {/* 네비게이션 메뉴 (중간 영역) */}
        <nav className="flex-1 mt-4 px-3 space-y-2">
          {menuItems.map((item) => {
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
                  flex items-center gap-4 p-3 rounded-lg transition-all
                  ${isActive ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"}
                `}
              >
                <div className="min-w-[24px]">{item.icon}</div>
                {!isCollapsed && (
                  <span className="whitespace-nowrap">{item.name}</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* 사용자 정보 및 로그아웃 (하단 영역) */}
        <div className="border-t border-slate-700 p-4">
          <div
            className={`flex items-center gap-3 ${isCollapsed ? "justify-center" : ""}`}
          >
            <UserCircle
              size={isCollapsed ? 32 : 40}
              className="text-blue-400"
            />
            {!isCollapsed && (
              <div className="flex-1 overflow-hidden">
                {/* full_name을 매핑한 name 출력 */}
                <p className="text-sm font-bold truncate text-white">
                  {user?.name || user.full_name}
                </p>
                {/* dept_code를 매핑한 dept와 관리자 여부 표시 */}
                <p className="text-xs text-slate-400 truncate">
                  {user?.dept} {user?.isAdmin ? "(관리자)" : ""}
                </p>
              </div>
            )}
          </div>
          <button
            onClick={handleLogout}
            className={`mt-4 flex items-center gap-4 w-full p-2 text-red-400 hover:bg-red-900/20 rounded-lg transition-colors
            ${isCollapsed ? "justify-center" : ""}`}
          >
            <LogOut size={20} />
            {!isCollapsed && <span>로그아웃</span>}
          </button>
        </div>
      </aside>

      {/* --- 본문 콘텐츠 영역 (Main Content) --- */}
      <main className="flex-1 overflow-y-auto">
        <Outlet /> {/* 라우터에서 매칭된 페이지가 렌더링되는 공간 */}
      </main>
    </div>
  );
};

export default MainLayout;
