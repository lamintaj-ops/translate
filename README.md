# Video Translation Web Interface

หน้าเว็บสำหรับเชื่อมต่อกับ n8n workflow สำหรับแปลเสียงจากวิดีโอ (India Configuration)

## 📋 ไฟล์ที่สร้าง

- **index.html** - หน้าเว็บหลัก (สามารถเปิดได้โดยตรงหรือผ่าน server)
- **server.js** - Node.js server สำหรับรัน (ตัวเลือก)
- **README.md** - ไฟล์นี้

## 🚀 วิธีใช้

### ตัวเลือก 1: เปิดไฟล์ HTML โดยตรง
```
1. เปิดไฟล์ index.html ด้วย browser
2. กรอกข้อมูล:
   - Video URL (เสียงหรือวิดีโอ)
   - Language Code (ภาษาที่ต้องการ)
   - Additional Parameters (ถ้าจำเป็น)
3. คลิก "Send to n8n Webhook"
```

### ตัวเลือก 2: รัน Server Node.js
```powershell
# ติดตั้ง dependencies
npm install express

# รัน server
node server.js

# เปิด browser ที่
http://localhost:3000
```

## 📝 Request Format

```json
{
  "vocals_url": "https://example.com/video.mp4",
  "api_parameters": {
    "languageCode": "hi"
  }
}
```

## 🌍 Supported Languages

- **Indian Languages**: Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi, Gujarati, Bengali, Punjabi
- **International**: English, Spanish, French, German, Italian, Portuguese, Japanese, Chinese, Thai

## 🔗 Webhook URL

```
https://saschag.app.n8n.cloud/webhook/VIDEO_TRANSLATION_CONFIG_India
```

## ✨ Features

- ✅ User-friendly interface
- ✅ Multiple language support
- ✅ Real-time response display
- ✅ Data persistence (localStorage)
- ✅ Error handling
- ✅ Responsive design
- ✅ JSON parameter support

## 📌 Notes

- หน้าเว็บบันทึกข้อมูลที่กรอกไว้ใน localStorage
- ตรวจสอบให้แน่ใจว่า video URL สามารถเข้าถึงได้จากภายนอก
- Response จาก n8n จะแสดงใน response box

## 🔐 API Keys

โปรดทราบว่า API keys สำหรับ ElevenLabs และ Google API ถูกกำหนดไว้ใน n8n workflow แล้ว

## 📞 Support

หากเกิดปัญหา โปรดตรวจสอบ:
1. Video URL ถูกต้อง
2. Network connection
3. n8n webhook status
4. Browser console for errors
