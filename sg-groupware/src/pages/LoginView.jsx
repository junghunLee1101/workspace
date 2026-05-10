import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";

const LoginView = () => {
  // 1. 데이터 캡슐화: 입력값을 관리하는 상태(State)
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");

  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  // 2. 비동기 로직 최적화: 서버와 통신하여 인증 수행
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // 입력받은 id와 password를 JSON 형태로 캡슐화하여 전송
        body: JSON.stringify({ empId: id, password: password }),
      });

      const data = await response.json();

      // 3. 응답 검증: 서버의 success 결과에 따른 분기 처리
      if (data.success === true) {
        login(data.user); // 전역 상태 업데이트
        navigate("/home"); // 홈 화면 이동
      } else {
        alert(data.message || "로그인 정보가 올바르지 않습니다.");
      }
    } catch (error) {
      console.error("연결 에러:", error);
      alert("서버와 통신할 수 없습니다. 백엔드 서버 상태를 확인하세요.");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="w-80 rounded-lg bg-white p-8 shadow-lg"
      >
        <h2 className="mb-6 text-2xl font-bold text-center text-gray-800">
          SG 그룹웨어
        </h2>

        {/* 사번 입력창: 제어 컴포넌트 설계 */}
        <input
          type="text"
          placeholder="사번"
          value={id} // 리액트 상태와 연결
          className="mb-4 w-full rounded border p-2 outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setId(e.target.value)} // 변경 시 상태 업데이트
        />

        {/* 비밀번호 입력창: 제어 컴포넌트 설계 (수정 완료) */}
        <input
          type="password"
          placeholder="비밀번호"
          value={password} // 리액트 상태와 연결
          className="mb-6 w-full rounded border p-2 outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setPassword(e.target.value)} // 변경 시 상태 업데이트
        />

        <button
          type="submit"
          className="w-full rounded bg-blue-600 py-2 text-white font-semibold hover:bg-blue-700 transition-colors shadow-md"
        >
          접속하기
        </button>
      </form>
    </div>
  );
};

export default LoginView;
