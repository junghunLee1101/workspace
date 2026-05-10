// controllers/userController.js
import pool from "../config/db.js";

export const getAllUsers = async (req, res) => {
  try {
    // 📍 수정 포인트: u.dept_code, u.position_code, u.phone_number, u.is_active를 반드시 포함해야 합니다!
    const query = `
      SELECT 
        u.user_id, 
        u.full_name, 
        u.email, 
        u.phone_number,      -- 연락처 추가
        u.dept_code,         -- 수정 모달의 부서 선택창을 위해 필수
        u.position_code,     -- 수정 모달의 직위 선택창을 위해 필수
        u.duty_code,         -- 직책 코드 추가
        u.is_admin,
        u.is_active,         -- 계정 활성화 여부 추가
        u.permission_level,
        u.last_login_date,
        d.code_name AS dept_name,     
        p.code_name AS position_name,
        t.code_name AS duty_name    -- 직책명 추가
      FROM users u
      LEFT JOIN common_codes d ON u.dept_code = d.code_id AND d.group_code = 'DEPT'
      LEFT JOIN common_codes p ON u.position_code = p.code_id AND p.group_code = 'POS'
      LEFT JOIN common_codes t ON u.duty_code = t.code_id AND t.group_code = 'DUTY'
      ORDER BY u.created_at DESC
    `;

    const [rows] = await pool.query(query);

    // 응답 앞에 return을 붙여 안전하게 종료합니다.
    return res.status(200).json({
      success: true,
      users: rows,
    });
  } catch (error) {
    console.error("🔥 회원 목록 조회 중 에러 발생:", error.message);
    return res.status(500).json({
      success: false,
      message: "서버 내부 오류가 발생했습니다.",
    });
  }
};

export const updateUser = async (req, res) => {
  const { id } = req.params;
  const {
    full_name,
    email,
    phone_number,
    dept_code,
    position_code,
    duty_code, // 직책 코드 추가
    permission_level,
    is_admin,
    is_active,
  } = req.body;

  try {
    const query = `
      UPDATE users 
      SET full_name = ?, email = ?, phone_number = ?, 
          dept_code = ?, position_code = ?, duty_code = ?, 
          permission_level = ?, is_admin = ?, is_active = ?
      WHERE user_id = ?
    `;

    await pool.query(query, [
      full_name,
      email,
      phone_number,
      dept_code,
      position_code,
      duty_code,
      permission_level,
      is_admin,
      is_active,
      id,
    ]);

    return res.status(200).json({ success: true, message: "수정되었습니다." });
  } catch (error) {
    console.error("🔥 수정 에러:", error.message);
    return res.status(500).json({ success: false, message: "서버 오류" });
  }
};

// controllers/userController.js 에 추가
export const deleteUser = async (req, res) => {
  const { id } = req.params; // 📍 userRoutes에서 "/:id"로 설정했는지 확인!

  try {
    // 📍 DB의 컬럼명이 'user_id'가 맞는지 꼭 확인하세요.
    //DELETE FROM `groupware_db`.`users` WHERE (`user_id` = 'akuram');
    const query = "DELETE FROM `groupware_db`.`users` WHERE user_id = ?";
    const [result] = await pool.query(query, [id]);

    // 📍 만약 영향받은 행(affectedRows)이 0이라면, 전달된 id가 DB에 없다는 뜻입니다.
    if (result.affectedRows === 0) {
      console.log(`❌ 삭제 실패: 사번 [${id}]를 찾을 수 없음`);
      return res
        .status(404)
        .json({ success: false, message: "사용자를 찾을 수 없습니다." });
    }

    console.log(`✅ 삭제 성공: 사번 [${id}] 비활성화 완료`);
    return res.status(200).json({ success: true, message: "삭제 완료" });
  } catch (error) {
    console.error("🔥 삭제 API 에러:", error.message);
    return res.status(500).json({ success: false, message: "서버 오류" });
  }
};
// controllers/userController.js 하단에 추가

export const createUser = async (req, res) => {
  const {
    user_id,
    full_name,
    password, // 초기 비밀번호
    email,
    phone_number,
    dept_code,
    position_code,
    duty_code,
    permission_level,
    is_admin,
  } = req.body;

  try {
    // 1. 중복 체크
    const [existing] = await pool.query(
      "SELECT user_id FROM users WHERE user_id = ?",
      [user_id],
    );
    if (existing.length > 0) {
      return res
        .status(400)
        .json({ success: false, message: "이미 사용 중인 사번입니다." });
    }

    // 2. 데이터 정규화 (캡슐화 및 무결성 확보)
    // 직책(duty_code)이 비어있으면 문자열 "" 대신 NULL로 처리해야 외래키 에러가 안 납니다.
    const finalDutyCode = duty_code && duty_code !== "" ? duty_code : null;

    // 숫자로 변환 (보통 폼 데이터는 문자열로 올 수 있음)
    const finalLevel = parseInt(permission_level) || 1;
    const finalIsAdmin = is_admin === 1 || is_admin === true ? 1 : 0;

    const query = `
      INSERT INTO users (
        user_id, full_name, password, email, phone_number, 
        dept_code, position_code, duty_code, 
        permission_level, is_admin, is_active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `;

    await pool.query(query, [
      user_id,
      full_name,
      password || "1234",
      email || null,
      phone_number || null,
      dept_code || null,
      position_code || null,
      finalDutyCode, // 처리된 NULL 값 적용
      finalLevel,
      finalIsAdmin,
    ]);

    return res
      .status(201)
      .json({ success: true, message: "신규 회원이 등록되었습니다." });
  } catch (error) {
    console.error("🔥 신규 등록 에러:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "서버 오류가 발생했습니다." });
  }
};
