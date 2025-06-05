import jwt from 'jsonwebtoken';

const SECRET = process.env.FORM_TOKEN_SECRET || 'your-secret-key';

export default function handler(req, res) {
  const { token, formData } = req.body;

  if (!token) {
    return res.status(400).json({ error: 'Missing token' });
  }

  try {
    const decoded = jwt.verify(token, SECRET);

    const requestIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
    const requestUserAgent = req.headers['user-agent'] || 'unknown';

    // 검증 1: 너무 빠른 제출 차단 (3초 미만)
    if (Date.now() - decoded.createdAt < 3000) {
      return res.status(429).json({ error: 'Submitted too quickly' });
    }

    // 검증 2: IP 불일치
    if (decoded.ip !== requestIp) {
      return res.status(403).json({ error: 'IP mismatch' });
    }

    // 검증 3: User-Agent 불일치
    if (decoded.userAgent !== requestUserAgent) {
      return res.status(403).json({ error: 'User-Agent mismatch' });
    }

    // 정상 처리
    console.log('폼 제출 데이터:', formData);
    res.status(200).json({ success: true });
  } catch (err) {
    console.error('Token error:', err);
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}