# QuMail – Quantum Secure Email (POC)  

🚀 **QuMail** is a Proof of Concept (POC) email client designed to demonstrate **quad-level security** for email communication using **Quantum Key Distribution (QKD)** and post-quantum cryptography (PQC).  

This is the **first draft prototype**, built to showcase the concept and provide a functional demo.  

---

## 🔐 Security Levels  

QuMail allows users to select between four security configurations when sending emails:  

1. **Level 1 – Quantum Secure (OTP)**  
   - Uses **QKD-distributed keys** with **One-Time Pad** encryption.  
   - Provides unconditional, maximum security.  

2. **Level 2 – Quantum-Aided AES**  
   - Quantum keys used as seeds for AES.  
   - Strong hybrid approach.  

3. **Level 3 – Post-Quantum Cryptography (PQC)**  
   - Uses PQC algorithms (e.g., lattice-based).  
   - Resistant against quantum attacks.  

4. **Level 4 – Standard (No Quantum Security)**  
   - Conventional encryption, lowest security.  

---

## 🛠 Tech Stack  

- **Frontend**: React (dark futuristic theme)  
- **Backend**: Python (Flask/FastAPI placeholder for now)  
- **Database**: SQLAlchemy (SQLite) or Firebase (cloud option)  
- **Routing**: React Router (for pages)  
- **Styling**: TailwindCSS + custom dark theme  

---

## 📂 Features (First Draft)  

- ✅ **Login Page** (basic mock authentication)  
- ✅ **Inbox** (view received messages with security level tags)  
- ✅ **Sent** (list of sent messages)  
- ✅ **Compose Mail** (send new emails with security level selection + attachments)  
- ✅ **Key Manager** (view/manage quantum keys with dummy data)  
- ✅ **Settings** (profile + passphrase management)  
- ✅ **Sidebar Navigation** (Inbox, Sent, Compose, Key Manager, Settings)  
- ✅ **Security Status** (QKD network status + key availability)  
- ✅ **Hover/Scroll UI Enhancements**  

---

## ⚠️ Current Limitations  

- This is **not production-ready**.  
- Backend currently uses **mock/dummy APIs**.  
- QKD integration is simulated (per ETSI GS QKD 014 guidelines).  
- Security functions are placeholders (real encryption not wired yet).  
- Some features like chat/video call are **planned for future versions**.  

---

## 🚧 Roadmap (Next Drafts)  

- 🔜 Connect frontend to real Python backend (Flask/FastAPI).  
- 🔜 Implement actual encryption at application layer.  
- 🔜 Real QKD key fetching from Key Manager (KM).  
- 🔜 Improve login with real authentication.  
- 🔜 Add chat, voice, and video extensions for full communication suite.  

---

## 📌 Note  

This repository represents the **first draft POC**.  
The primary objective is to **demonstrate feasibility and usability**, not production security.  
