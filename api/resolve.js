// Vercel API - 视频解析代理
// 部署命令: vercel

export default async function handler(req, res) {
  // 设置 CORS 头
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 获取 URL 参数
  let videoUrl = req.query.url || (req.body && req.body.url);
  
  if (!videoUrl) {
    return res.status(400).json({
      code: 400,
      message: '请提供视频链接',
      example: '/api/resolve?url=https://v.douyin.com/xxxxx'
    });
  }

  console.log('解析链接:', videoUrl);

  try {
    // 方法1: 调用 GreenVideo API
    const greenVideoRes = await fetch('https://greenvideo.cc/api/resolve', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      body: JSON.stringify({ url: videoUrl })
    });

    if (greenVideoRes.ok) {
      const data = await greenVideoRes.json();
      return res.status(200).json({
        code: 200,
        data: data,
        source: 'GreenVideo'
      });
    }

    // 方法2: 备用API - 星之阁
    const xingzhigeUrl = `https://api.xingzhige.com/API/douyin?url=${encodeURIComponent(videoUrl)}&type=json`;
    const xingzhigeRes = await fetch(xingzhigeUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (xingzhigeRes.ok) {
      const data = await xingzhigeRes.json();
      return res.status(200).json({
        code: 200,
        data: data,
        source: '星之阁API'
      });
    }

    // 方法3: 极速API
    const jisuUrl = `https://api.yujiuqiu.cn/api/douyin?url=${encodeURIComponent(videoUrl)}`;
    const jisuRes = await fetch(jisuUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (jisuRes.ok) {
      const data = await jisuRes.json();
      return res.status(200).json({
        code: 200,
        data: data,
        source: '极速API'
      });
    }

    // 所有API都失败
    return res.status(502).json({
      code: 502,
      message: '解析服务暂时不可用',
      tips: '请稍后重试或直接访问 https://greenvideo.cc'
    });

  } catch (error) {
    console.error('解析错误:', error);
    return res.status(500).json({
      code: 500,
      message: '服务器错误: ' + error.message
    });
  }
}
