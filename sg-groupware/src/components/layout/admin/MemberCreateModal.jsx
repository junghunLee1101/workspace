import { useState, useEffect } from "react";
import { X, UserPlus } from "lucide-react";

const MemberCreateModal = ({ onClose, onSave }) => {
  // 초기 상태 설정
  const [formData, setFormData] = useState({
    user_id: "",
    full_name: "",
    password: "1234",
    email: "",
    phone_number: "",
    dept_code: "D01",
    position_code: "P01",
    duty_code: "",
    permission_level: 1,
    is_admin: 0,
  });

  const [codes, setCodes] = useState({ DEPT: [], POS: [], DUTY: [] });

  // 공통 코드 로드
  useEffect(() => {
    const fetchAllCodes = async () => {
      const groups = ["DEPT", "POS", "DUTY"];
      const newCodes = {};

      for (const group of groups) {
        try {
          const res = await fetch(`http://localhost:8080/api/common/${group}`);
          const data = await res.json();
          if (data.success) newCodes[group] = data.codes;
        } catch (err) {
          console.error(`${group} 코드 로드 실패:`, err);
        }
      }
      setCodes(newCodes);
    };
    fetchAllCodes();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.user_id || !formData.full_name) {
      alert("사번과 이름은 필수 항목입니다.");
      return;
    }
    onSave(formData);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (checked ? 1 : 0) : value,
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 md:p-10">
      {/* 📍 핵심 수정 포인트: 
        1. max-h-full: 화면 높이를 넘지 않음 
        2. flex flex-col: 헤더와 바디 분리 
      */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-full flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* 고정 헤더: shrink-0으로 찌그러짐 방지 */}
        <div className="bg-blue-600 p-6 flex items-center justify-between text-white shrink-0">
          <div className="flex items-center gap-3">
            <UserPlus size={24} />
            <h3 className="text-xl font-bold">신규 사원 등록</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-blue-500 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* 📍 스크롤 영역: flex-1과 overflow-y-auto 적용 
          내부 패딩을 주어 입력창이 벽에 붙지 않게 조절
        */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  사번 (아이디)
                </label>
                <input
                  name="user_id"
                  type="text"
                  placeholder="예: 2026001"
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  성함
                </label>
                <input
                  name="full_name"
                  type="text"
                  placeholder="홍길동"
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  초기 비밀번호
                </label>
                <input
                  name="password"
                  type="text"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  연락처
                </label>
                <input
                  name="phone_number"
                  type="text"
                  placeholder="010-0000-0000"
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                이메일
              </label>
              <input
                name="email"
                type="email"
                placeholder="example@company.com"
                onChange={handleChange}
                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  부서
                </label>
                <select
                  name="dept_code"
                  value={formData.dept_code}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                >
                  {codes.DEPT.map((d) => (
                    <option key={d.code_id} value={d.code_id}>
                      {d.code_name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  직위
                </label>
                <select
                  name="position_code"
                  value={formData.position_code}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                >
                  {codes.POS.map((p) => (
                    <option key={p.code_id} value={p.code_id}>
                      {p.code_name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  직책
                </label>
                <select
                  name="duty_code"
                  value={formData.duty_code}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                >
                  <option value="">없음</option>
                  {codes.DUTY.map((t) => (
                    <option key={t.code_id} value={t.code_id}>
                      {t.code_name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-6 p-4 bg-gray-50 rounded-2xl">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  name="is_admin"
                  type="checkbox"
                  onChange={handleChange}
                  className="w-5 h-5 accent-blue-600"
                />
                <span className="text-sm font-bold text-gray-700">
                  관리자(Master) 권한 부여
                </span>
              </label>
              <div className="flex items-center gap-2 flex-1">
                <span className="text-sm font-bold text-gray-700">LV:</span>
                <input
                  name="permission_level"
                  type="number"
                  min="1"
                  max="99"
                  value={formData.permission_level}
                  onChange={handleChange}
                  className="w-16 p-1 border rounded-lg text-center"
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-4 text-gray-500 font-bold bg-gray-100 rounded-xl hover:bg-gray-200 transition-all"
              >
                취소
              </button>
              <button
                type="submit"
                className="flex-1 py-4 text-white font-bold bg-blue-600 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95"
              >
                사원 등록하기
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MemberCreateModal;
