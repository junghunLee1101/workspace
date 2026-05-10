import { useState } from "react";
import {
  Users,
  Building2,
  Cpu,
  PackageOpen,
  Box,
  ClipboardCheck,
  Search,
} from "lucide-react";
// 분리한 컴포넌트 임포트
import MemberManagement from "../components/layout/admin/MemberManagement";

const AdminView = () => {
  const [activeTab, setActiveTab] = useState("member");

  // 탭 메뉴 설정 (데이터 기반 설계)
  const tabs = [
    { id: "member", name: "회원정보", icon: <Users size={18} /> },
    { id: "client", name: "거래처관리", icon: <Building2 size={18} /> },
    { id: "machine", name: "기계관리", icon: <Cpu size={18} /> },
    { id: "material", name: "원재료관리", icon: <PackageOpen size={18} /> },
    { id: "product", name: "제품관리", icon: <Box size={18} /> },
    { id: "master", name: "마스터제품", icon: <ClipboardCheck size={18} /> },
  ];

  // 3. 각 탭별 콘텐츠 (여기서 부품을 조립합니다)
  const renderContent = () => {
    switch (activeTab) {
      case "member":
        // 핵심: 이제 복잡한 테이블 코드 대신 부품 하나만 렌더링합니다.
        return <MemberManagement />;

      case "master":
        return (
          <div className="bg-white rounded-xl shadow-sm border p-10 text-center">
            <ClipboardCheck size={48} className="mx-auto mb-4 text-gray-300" />
            <h3 className="text-xl font-bold mb-2">마스터 제품 관리</h3>
            <p className="text-gray-500">
              생산 기준 정보(BOM)를 관리하는 화면 준비 중입니다.
            </p>
          </div>
        );

      default:
        return (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400 bg-white rounded-xl border">
            <Search size={48} className="mb-4 opacity-20" />
            <p className="text-xl font-medium">
              {tabs.find((t) => t.id === activeTab)?.name} 화면 준비 중입니다.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* --- 상단 고정 탭 영역 (Sticky Header) --- */}
      <div className="sticky top-0 z-20 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex space-x-1 pt-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-6 py-4 text-sm font-semibold transition-all relative
                  ${
                    activeTab === tab.id
                      ? "text-blue-600"
                      : "text-gray-500 hover:text-gray-800"
                  }
                `}
              >
                {tab.icon}
                {tab.name}
                {/* 활성화 표시 언더바 */}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 animate-pulse" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* --- 콘텐츠 영역 --- */}
      <main className="flex-1 p-8 max-w-7xl mx-auto w-full">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default AdminView;
