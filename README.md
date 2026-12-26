# จับของขวัญ (GitHub Pages + Google Sheet)

## 1. Google Sheet + Apps Script
1. สร้าง Google Sheet ใหม่
2. เมนู ส่วนขยาย > Apps Script แล้ววางโค้ดจาก `Code.gs` ทับของเดิม กดบันทึก
3. Project Settings > Script properties > เพิ่ม `PASSCODE` = รหัสที่ตั้งเอง (ควรยาวและเดายาก)
4. Deploy > New deployment > Web app
   - Execute as: **Me**
   - Who has access: **Anyone**
5. คัดลอก Web app URL (ลงท้าย `/exec`)

## 2. แก้ index.html
หา `const GAS_URL='';` แล้ววาง URL ระหว่างเครื่องหมาย ' '

## 3. GitHub Pages
1. สร้าง repository แล้วอัปโหลด `index.html`
2. Settings > Pages > Source: Deploy from a branch > `main` / `(root)` > Save
3. รอสักครู่ แล้วเปิด `https://<username>.github.io/<repo>/`

## ข้อควรรู้
- ห้ามใส่รหัสหรือรายชื่อจริงลงในไฟล์ที่อัปขึ้น GitHub
- ใครรู้รหัส จะดูและแก้ข้อมูลได้
- ให้จับทีละเครื่อง เครื่องอื่นเปิดดูได้ (สลับกลับมาที่หน้าเว็บเพื่อโหลดข้อมูลล่าสุด)
- ชีต `ผลจับของขวัญ` และ `ผู้โชคดี` ไว้อ่านอย่างเดียว การแก้ในชีตไม่ส่งกลับไปหน้าเว็บ
- แก้ `Code.gs` ภายหลัง: Deploy > Manage deployments > แก้ไข > New version (URL เดิม)
