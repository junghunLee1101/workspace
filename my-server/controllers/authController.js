// controllers/authController.js
import pool from "../config/db.js";

export const handleLogin = async (req, res) => {
  const { empId, password } = req.body;
  console.log("서버가 받은 데이터:", { empId, password });

  try {
    // 1. 사용자 조회 (is_active 상태도 함께 가져옵니다)
    const query = "SELECT * FROM users WHERE user_id = ?";
    const [rows] = await pool.query(query, [empId]);

    // [체크 1] 사용자가 없는 경우
    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "등록되지 않은 사번입니다.",
      }); // 📍 return을 붙여서 여기서 함수를 끝냅니다.
    }

    const user = rows[0];

    // [체크 2] 삭제(비활성화)된 계정인지 확인
    // 아까 만든 삭제 기능을 위해 이 로직이 꼭 필요합니다!
    if (user.is_active === 0) {
      return res.status(403).json({
        success: false,
        message: "삭제되거나 비활성화된 계정입니다. 관리자에게 문의하세요.",
      });
    }

    // [체크 3] 비밀번호 확인 (실제로는 암호화 비교가 필요하지만 현재 기준)
    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: "비밀번호가 일치하지 않습니다.",
      });
    }

    // [체크 4] 모든 검증 통과 시 로그인 성공
    return res.status(200).json({
      success: true,
      user: {
        id: user.user_id,
        name: user.full_name,
        role: user.is_admin ? "admin" : "user",
        dept: user.dept_code,
      },
    });
  } catch (error) {
    console.error("🔥 로그인 에러 발생:", error.message);
    // catch 문 안에서도 응답 후에는 반드시 return!
    return res.status(500).json({
      success: false,
      message: "서버 내부 오류가 발생했습니다.",
    });
  }
};
