import express from "express";
import cors from "cors";
import dotenv from "dotenv"; // 1. dotenv 임포트 추가
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import commonRoutes from "./routes/commonRoutes.js";

// 환경변수 로드 (.env 파일 읽기)
dotenv.config();

const app = express();

// --- [미들웨어 설정: 모든 요청이 거쳐가는 첫 번째 관문] ---

app.use(
  cors({
    origin: "http://localhost:5173", // 리액트 앱 주소
    credentials: true,
  }),
);

// 전송받은 JSON 데이터를 해석해서 req.body에 넣어줍니다.
app.use(express.json());

// --- [라우트 연결: 실제 업무 로직으로 보내주는 길안내] ---

// 인증 관련 (로그인 등) -> /api/auth/...
app.use("/api/auth", authRoutes);

// 유저 관리 관련 (리스트 불러오기 등) -> /api/users/...
app.use("/api/users", userRoutes);
app.use("/api/common", commonRoutes);

// --- [서버 실행] ---

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`🚀 Backend Server is running on http://localhost:${PORT}`);
});
