// src/components/admin/MemberEditModal.jsx
import { useState, useEffect } from "react";
import { X } from "lucide-react";

const MemberEditModal = ({ user, onClose, onSave }) => {
  const [formData, setFormData] = useState({ ...user });
  const [depts, setDepts] = useState([]);
  const [positions, setPositions] = useState([]);

  // 부서 및 직위 코드 불러오기
  useEffect(() => {
    const fetchCodes = async (group, setter) => {
      const res = await fetch(`http://localhost:8080/api/common/${group}`);
      const data = await res.json();
      if (data.success) setter(data.codes);
    };
    fetchCodes("DEPT", setDepts);
    fetchCodes("POS", setPositions);
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-xl font-bold text-gray-900">회원 정보 수정</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">
                성함
              </label>
              <input
                type="text"
                value={formData.full_name}
                onChange={(e) =>
                  setFormData({ ...formData, full_name: e.target.value })
                }
                className="w-full p-2.5 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">
                사번(수정불가)
              </label>
              <input
                type="text"
                value={formData.user_id}
                disabled
                className="w-full p-2.5 border rounded-xl bg-gray-50 text-gray-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">
              이메일
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full p-2.5 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">
              연락처
            </label>
            <input
              type="text"
              value={formData.phone_number}
              onChange={(e) =>
                setFormData({ ...formData, phone_number: e.target.value })
              }
              className="w-full p-2.5 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">
                부서
              </label>
              <select
                value={formData.dept_code}
                onChange={(e) =>
                  setFormData({ ...formData, dept_code: e.target.value })
                }
                className="w-full p-2.5 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              >
                {depts.map((d) => (
                  <option key={d.code_id} value={d.code_id}>
                    {d.code_name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">
                직위
              </label>
              <select
                value={formData.position_code}
                onChange={(e) =>
                  setFormData({ ...formData, position_code: e.target.value })
                }
                className="w-full p-2.5 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              >
                {positions.map((p) => (
                  <option key={p.code_id} value={p.code_id}>
                    {p.code_name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <span className="text-sm font-medium text-gray-600">
              관리자 권한
            </span>
            <input
              type="checkbox"
              checked={formData.is_admin}
              onChange={(e) =>
                setFormData({ ...formData, is_admin: e.target.checked ? 1 : 0 })
              }
              className="w-5 h-5 accent-blue-600"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 text-sm font-bold text-gray-500 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="flex-1 py-3 text-sm font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all"
            >
              저장하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MemberEditModal;
