# 植物辨識卡 (Plant ID Cards)

以自然植物圖鑑風格打造的響應式植物查詢與測驗網站（React + Vite + Tailwind CSS），內建本機測試模式並完整預留 Firebase（Authentication / Firestore / Storage）雲端整合架構。

## 快速開始

```bash
npm install
npm run dev
```

- **訪客瀏覽模式**：預設可直接搜尋、篩選植物大目錄、檢視詳情與進行四選一測驗。
- **管理登入（本機測試模式）**：點擊右上角「管理登入」，輸入預設測試密碼 `123456`，即可新增／編輯／刪除植物及管理動態分類（所有變更自動儲存於 `localStorage`）。

## 切換至 Firebase 雲端模式

1. 在 [Firebase Console](https://console.firebase.google.com/) 建立專案，並啟用：
   - **Authentication**（啟用 Email/Password 登入方式，建立單一共用管理帳號 `editor@plantcards.app` 並設定管理密碼）
   - **Cloud Firestore**（集合名稱：`plants`、`categories`）
   - **Firebase Storage**（圖片存放路徑：`plants/`）
2. 打開 `src/firebase.js`：
   - 填入您的 `firebaseConfig`
   - 將 `export const USE_FIREBASE = false;` 改為 `true`
3. 執行 `npm run build` 即可部署上線。

### 建議 Firestore 安全規則範本

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /plants/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /categories/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### 建議 Storage 安全規則範本

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /plants/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null
                   && request.resource.size < 5 * 1024 * 1024
                   && request.resource.contentType.matches('image/.*');
    }
  }
}
```
