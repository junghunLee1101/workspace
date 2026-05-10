import pool from "../config/db.js";

export const getCodesByGroup = async (req, res) => {
  const { groupCode } = req.params;
  try {
    const [rows] = await pool.query(
      "SELECT code_id, code_name FROM common_codes WHERE group_code = ? AND is_used = 1 ORDER BY sort_order",
      [groupCode],
    );
    res.status(200).json({ success: true, codes: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
