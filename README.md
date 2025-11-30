
---

# 🧾 Freelancer Invoice Generator

A **single-purpose micro-tool** that allows freelancers to quickly generate professional invoices, preview them in real-time, and download as PDF — all in one page.

---

## 🚀 Features

* Left-panel input form to enter invoice data
* Real-time live preview of invoice layout
* Auto invoice number support
* Download invoice as PDF
* Clean and minimal UI — fast & distraction-free
* Runs locally with one command

---

## 📦 Tech Stack

| Layer            | Technology              |
| ---------------- | ----------------------- |
| Frontend         | React + Vite            |
| Styling          | Tailwind CSS            |
| PDF Generator    | html2pdf.js / react-pdf |
| Deployment Ready | Vercel / Netlify        |

---

## 📂 Project Structure

```
/src
 ├─ components/
 │   ├─ InputForm.jsx
 │   ├─ InvoicePreview.jsx
 │   └─ DownloadButton.jsx
 ├─ utils/
 │   └─ generateInvoice.js
 ├─ App.jsx
 ├─ main.jsx
/public
/.kiro
README.md
```

---

## 🖥 How to Run Locally

```bash
npm install
npm run dev
```

Runs at:

👉 `http://localhost:5173` (Vite default)
→ or whichever port terminal shows

---

## Interface
![output](https://github.com/user-attachments/assets/73fbd1b5-4272-492c-88a2-6cdea3d3c7d5)



---
## 📝 Usage Flow

1. Enter client & service details in the form
2. Preview invoice updates live on the right panel
3. Click **Download PDF**
4. Invoice generated instantly!

---

