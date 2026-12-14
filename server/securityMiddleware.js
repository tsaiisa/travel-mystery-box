
"use strict";

const { rateLimit } = require("express-rate-limit");


// =====================================
// AI 行程生成請求次數限制
// =====================================

const aiRateLimiter = rateLimit({

    windowMs: 60 * 1000,

    limit: 5,

    standardHeaders: "draft-7",

    legacyHeaders: false,

    handler: (req, res) => {

        return res.status(429).json({

            success: false,

            message:
                "AI 行程請求過於頻繁，請稍後再試。"

        });

    }

});


// =====================================
// 基礎 HTTP 安全標頭
// =====================================

function securityHeaders(req, res, next) {

    res.setHeader(
        "X-Content-Type-Options",
        "nosniff"
    );

    res.setHeader(
        "X-Frame-Options",
        "DENY"
    );

    res.setHeader(
        "Referrer-Policy",
        "strict-origin-when-cross-origin"
    );

    next();

}


// =====================================
// 匯出安全性中介程式
// =====================================

module.exports = {

    aiRateLimiter,

    securityHeaders

};
