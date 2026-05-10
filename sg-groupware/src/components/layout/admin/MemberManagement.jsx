import { useState, useEffect } from "react";
import { Search, Plus, Edit3, Trash2, Phone } from "lucide-react";
// 1. 모달 컴포넌트 임포트 (경로 확인 필수!)
import MemberEditModal from "./MemberEditModal";
import MemberCreateModal from "./MemberCreateModal";

const MemberManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  // 2. 모달 관련 상태 추가
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/users");
      const data = await response.json();
      if (data.success) setUsers(data.users);
    } catch (error) {
      console.error("데이터 로드 실패:", error);
    } finally {
      setLoading(false);
    }
  };

  // 3. 수정 버튼 클릭 핸들러
  const handleEditClick = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  // 4. 서버에 수정 데이터 저장 요청
  const handleSave = async (updatedData) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/users/${updatedData.user_id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedData),
        },
      );
      const data = await response.json();

      if (data.success) {
        alert("성공적으로 수정되었습니다.");
        setIsModalOpen(false); // 모달 닫기
        fetchUsers(); // 리스트 새로고침
      }
    } catch (error) {
      console.error("수정 실패:", error);
      alert("수정 과정에서 오류가 발생했습니다.");
    }
  };

  // 신규 등록 저장 핸들러
  const handleCreateSave = async (newData) => {
    try {
      const response = await fetch("http://localhost:8080/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newData),
      });
      const data = await response.json();

      if (data.success) {
        alert("신규 사원이 등록되었습니다.");
        setIsCreateModalOpen(false);
        fetchUsers(); // 목록 새로고침
      } else {
        alert(data.message); // 중복 사번 등 에러 메시지 출력
      }
    } catch (error) {
      alert("등록 중 오류가 발생했습니다.");
    }
  };

  const handleDeleteClick = async (user) => {
    // 1. 사용자 확인 절차 (UX Safety)
    const confirmDelete = window.confirm(
      `[${user.full_name}] 사원을 삭제하시겠습니까?\n삭제 후에는 목록에 나타나지 않습니다.`,
    );

    if (!confirmDelete) return;

    try {
      // 2. 서버에 삭제 요청
      const response = await fetch(
        `http://localhost:8080/api/users/${user.user_id}`,
        {
          method: "DELETE",
        },
      );
      const data = await response.json();

      if (data.success) {
        alert("성공적으로 삭제되었습니다.1");
        fetchUsers(); // 3. 목록 새로고침 (Data Sync)
      } else {
        alert(data.message || "삭제에 실패했습니다.");
      }
    } catch (error) {
      console.error("삭제 실패:", error);
      alert("서버 통신 중 오류가 발생했습니다.");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* --- 테이블 상단 헤더 --- */}
      <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/50 backdrop-blur-md">
        <div>
          <h2 className="text-xl font-bold text-gray-900">회원 정보 관리</h2>
          <p className="text-sm text-gray-500 mt-1">
            총 {users.length}명의 사원이 등록되어 있습니다.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search
              className="absolute left-3 top-2.5 text-gray-400 group-focus-within:text-blue-500 transition-colors"
              size={18}
            />
            <input
              type="text"
              placeholder="사원 검색..."
              className="pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none w-64 transition-all"
            />
          </div>
          {/* 상단 '신규 등록' 버튼 수정 */}
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 ..."
          >
            <Plus size={18} /> 신규 등록
          </button>
        </div>
      </div>

      {/* --- 테이블 영역 --- */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 text-gray-400 text-[13px] uppercase tracking-wider">
              <th className="px-6 py-4 font-bold">이름 / 사번</th>
              <th className="px-6 py-4 font-bold">소속</th>
              <th className="px-6 py-4 font-bold">이메일 / 연락처</th>
              <th className="px-6 py-4 font-bold">마지막 접속</th>
              <th className="px-6 py-4 font-bold text-center">권한</th>
              <th className="px-6 py-4 font-bold text-right">관리</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td colSpan="6" className="p-10 text-center text-gray-400">
                  데이터를 불러오는 중...
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr
                  key={u.user_id}
                  className="group hover:bg-blue-50/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-900">{u.full_name}</div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {u.user_id}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-gray-700">
                        {u.dept_name}
                      </span>
                      <span className="text-xs text-blue-500 font-medium">
                        {u.position_name} {u.duty_name && `/ ${u.duty_name}`}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-600">{u.email}</div>
                    <div className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                      <Phone size={12} /> {u.phone_number || "-"}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 font-mono">
                    {u.last_login_date
                      ? new Date(u.last_login_date).toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase ${
                        u.is_admin
                          ? "bg-purple-100 text-purple-600"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {u.is_admin ? "MASTER" : `LV.${u.permission_level}`}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {/* 5. 수정 버튼 onClick 연결 */}
                      <button
                        onClick={() => handleEditClick(u)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                      >
                        <Edit3 size={18} />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(u)} // 여기서 u는 현재 행의 유저 데이터
                        className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors"
                        title="삭제"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 등록 모달 추가 */}
      {isCreateModalOpen && (
        <MemberCreateModal
          onClose={() => setIsCreateModalOpen(false)}
          onSave={handleCreateSave}
        />
      )}

      {/* MemberManagement 하단 모달 호출 부분 */}
      {isModalOpen && (
        <MemberEditModal
          key={selectedUser?.user_id} // 👈 이 'key'가 핵심입니다!
          user={selectedUser}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default MemberManagement;
