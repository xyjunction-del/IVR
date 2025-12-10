# 📞 Exotel IVR Setup Guide - CitySamadhan

## ✅ Code Setup Complete!

### 🎯 Ab Exotel Dashboard Me Configuration Karo:

---

## STEP 1: Exotel Dashboard Login
1. Login karo: https://my.exotel.com/
2. Apna credentials use karo:
   - API Key: `5963780429dd6524d72bc6778bd4a8764de162019bb844a3`
   - API Token: `29765fdcfcfa2a3590650dd94cdd1893bd85b2b809398e0e`
   - SID: `studentproject3`

---

## STEP 2: Public URL Setup (Ngrok)

### Pehle Ngrok Install Karo:
```powershell
# Download ngrok from https://ngrok.com/download
# Ya phir chocolatey se install karo:
choco install ngrok
```

### Backend Ko Public URL Do:
```powershell
# Backend running hai port 5000 pe
ngrok http 5000
```

**Output me ye milega:**
```
Forwarding    https://xxxx-xx-xx-xx-xx.ngrok-free.app -> http://localhost:5000
```

**Is URL ko copy karo!** (Example: `https://1234-56-78-90.ngrok-free.app`)

---

## STEP 3: Exotel Dashboard Configuration

### A) AppBizLogic (Passthru) Create Karo:

1. **Exotel Dashboard** → **AppBizLogic** → **Create New**

2. **Name**: `CitySamadhan IVR`

3. **Appid**: Kuch bhi unique (example: `citysamadhan_ivr_001`)

4. **URL Configuration**:

#### **Main URL (Incoming Call):**
```
https://YOUR-NGROK-URL.ngrok-free.app/api/v1/ivr/exotel/incoming-call
```

#### **Fallback URL:**
```
https://YOUR-NGROK-URL.ngrok-free.app/api/v1/ivr/exotel/incoming-call
```

#### **Status Callback URL:**
```
https://YOUR-NGROK-URL.ngrok-free.app/api/v1/ivr/exotel/status-callback
```

5. **Method**: POST (sabhi URLs ke liye)

6. **Save** kar do

---

### B) Exophone Number Configure Karo:

1. **Exotel Dashboard** → **Exophones** → **Configure**

2. **Apna number select karo**: `080-473-62643`

3. **Connect AppBizLogic**:
   - Dropdown me `CitySamadhan IVR` select karo
   - Ya jo bhi name diya tha AppBizLogic ko

4. **Save Configuration**

---

## STEP 4: Test Karo! 📱

### Call Sequence:

1. **Call karo**: `080-473-62643`

2. **Welcome Message sunai degi**:
   ```
   "सिटी समाधान में आपका स्वागत है।
   हिंदी के लिए 1 दबाएं।
   अंग्रेजी के लिए 2 दबाएं।"
   (और 8 languages...)
   ```

3. **Language select karo**: 1-9, 0 dabao

4. **Main Menu sunai degi**:
   ```
   "नई शिकायत दर्ज करने के लिए 1 दबाएं।
   शिकायत की स्थिति जानने के लिए 2 दबाएं।
   सहायता के लिए 3 दबाएं।"
   ```

5. **1 dabao** complaint file karne ke liye

6. **Bolo** apni problem

7. **Confirmation milegi** complaint register hone par

---

## 🎯 Important URLs (Replace YOUR-NGROK-URL):

```
Incoming Call:    https://YOUR-NGROK-URL/api/v1/ivr/exotel/incoming-call
Menu Selection:   https://YOUR-NGROK-URL/api/v1/ivr/exotel/menu-selection
File Complaint:   https://YOUR-NGROK-URL/api/v1/ivr/exotel/file-complaint
Process Recording: https://YOUR-NGROK-URL/api/v1/ivr/exotel/process-recording
Status Callback:  https://YOUR-NGROK-URL/api/v1/ivr/exotel/status-callback
```

---

## 🐛 Troubleshooting:

### Problem: "Number not configured"
**Solution**: Exotel dashboard me AppBizLogic properly link karo

### Problem: "Welcome message nahi sunai deti"
**Solution**: 
1. Ngrok running hai?
2. Backend running hai?
3. URL sahi dala hai Exotel me?

### Problem: "Recording save nahi ho rahi"
**Solution**: AI service start karo (optional for now, mock mode me chalega)

---

## 📝 Logs Check Karo:

```powershell
# Backend logs dekho
Get-Content "c:\Users\lenovo\OneDrive\Desktop\IVR\backend\logs\combined.log" -Tail 50
```

---

## ✅ Quick Checklist:

- [ ] Ngrok install hai?
- [ ] Ngrok running hai (port 5000)?
- [ ] Ngrok URL copy kiya?
- [ ] Exotel AppBizLogic banaya?
- [ ] URLs update kiye (ngrok URL ke saath)?
- [ ] Exophone number configure kiya?
- [ ] Backend running hai?
- [ ] Test call kiya?

---

## 🚀 Ready to Test!

Ab simply call karo: **080-473-62643**

Language option sunai dega aur phir complaint file kar sakte ho! 🎉

---

## 📞 Support:

Agar koi issue aaye, check karo:
1. Backend logs: `backend/logs/combined.log`
2. Ngrok web interface: `http://localhost:4040`
3. Exotel dashboard call logs

Happy Calling! 📱✨
