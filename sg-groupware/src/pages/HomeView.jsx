import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";

const HomeView = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <div className="flex items-center justify-between border-b pb-4">
        <h1 className="text-2xl font-bold text-blue-600">그룹웨어 홈</h1>
        <div className="flex items-center gap-4">
          <span className="font-medium">{user?.name}님 환영합니다.</span>
          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="rounded border border-red-500 px-3 py-1 text-sm text-red-500 hover:bg-red-50"
          >
            로그아웃
          </button>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-3 gap-6">
        <div className="rounded-lg bg-white p-6 shadow border">업무 공지</div>
        <div className="rounded-lg bg-white p-6 shadow border">전자 결재</div>
        <div className="rounded-lg bg-white p-6 shadow border">생산 현황</div>
      </div>
    </div>
  );
};

export default HomeView;
