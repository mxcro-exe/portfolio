<div align="center">

<img src="assets/banner.svg" alt="Naveen R — Cybersecurity Portfolio Banner" width="100%">

<br>

**Cybersecurity Researcher & Ethical Hacker Portfolio — pairing a live Three.js 3D wireframe icosahedron backdrop with an interactive project dossier, verified credential lightbox, and direct multi-app contact dispatch.**

[![React 18](https://img.shields.io/badge/React-18.2-0B132B?style=flat-square&logo=react&logoColor=61DAFB)](package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-0B132B?style=flat-square&logo=typescript&logoColor=3178C6)](tsconfig.json)
[![Three.js](https://img.shields.io/badge/Three.js-0.162_WebGL-0B132B?style=flat-square&logo=threedotjs&logoColor=22D3EE)](src/components/CyberBackground3D.tsx)
[![Vite 5](https://img.shields.io/badge/Vite-5.1_%28%3A6006%29-0B132B?style=flat-square&logo=vite&logoColor=A78BFA)](vite.config.ts)
[![Lucide](https://img.shields.io/badge/Lucide_Icons-0.344-0B132B?style=flat-square)](package.json)

</div>

---

## Candidate Snapshot (`src/data/portfolioData.ts`)

| Identity | Focus Areas | Academic & Recognition | Contact Channels |
| --- | --- | --- | --- |
| **Naveen R** (`mxcro-exe`) | Kali Linux, RAT Payload Analysis, Network Recon | **B.E. Cybersecurity** · Paavai Eng. College (2023–2027) | WhatsApp · Telegram · Discord |
| Salem, Tamil Nadu (`EN` / `தமிழ்`) | Applied AES-GCM, PBKDF2, PQC, FastAPI & React | **CGPA `7.83`** · Project Expo Runner-Up (2nd Place) | `naveencys@gmail.com` · `resume.pdf` |

---

## Interactive Experience Architecture

```mermaid
flowchart LR
    WEBGL["WebGL Canvas<br/>CyberBackground3D.tsx"] --> HERO["Hero + Rotating Roles<br/>& ScrollReveal Sections"]
    HERO --> FILTER["Category Filters<br/>Skills & 4 Security Projects"]
    FILTER --> LIGHTBOX["Certificate Lightbox<br/>9 Verified Credentials + IDs"]
    LIGHTBOX --> DISPATCH["Contact Hub<br/>WhatsApp / Email / Telegram"]

    style WEBGL fill:#0b132b,stroke:#22d3ee,color:#e0f2fe
    style HERO fill:#1e1b4b,stroke:#818cf8,color:#eef2ff
    style FILTER fill:#0f172a,stroke:#60a5fa,color:#dbeafe
    style LIGHTBOX fill:#134e4a,stroke:#2dd4bf,color:#ccfbf1
    style DISPATCH fill:#3b0764,stroke:#c084fc,color:#f3e8ff
```

---

## Featured Security Systems Showcased

<table>
<tr>
<td width="50%" valign="top">

### 1. Personal AI Cyber Digital Twin
- **Stack:** `Python 3.11+` · `FastAPI` · `D3.js` · `ONNX` · `YARA` · `SQLite`
- Real-time endpoint behavioral twin, process/socket tracking, and MITRE ATT&CK correlation.
- Repo: [`PERSONAL-AI-CYBER-DIGITAL-TWIN`](https://github.com/mxcro-exe/PERSONAL-AI-CYBER-DIGITAL-TWIN)

</td>
<td width="50%" valign="top">

### 2. SecurePass Pro (`password-vault`)
- **Stack:** `React 18` · `TypeScript` · `FastAPI` · `SQLite` · `Vite`
- Zero-knowledge client-side `AES-GCM` + `PBKDF2-HMAC-SHA256` cryptographic vault with NIST SP 800-63B checks.
- Repo: [`password-vault`](https://github.com/mxcro-exe/password-vault)

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 3. SentinelVault (`file-secure-check`)
- **Stack:** `HTML5` · `JavaScript` · `SHA-256` · `IndexedDB` · `Web Crypto API`
- Client-side file integrity verifier with SHA-256 checksums, MIME inspection, and dangerous-extension blocking.
- Repo: [`file-secure-check`](https://github.com/mxcro-exe/file-secure-check)

</td>
<td width="50%" valign="top">

### 4. Post-Quantum Secure Communication
- **Stack:** `HTML` · `JavaScript` · `Quantum Cryptography`
- Research prototype exploring lattice-based post-quantum key encapsulation and forward-secure channels.
- Repo: [`post-quantum-secure-communication`](https://github.com/mxcro-exe/post-quantum-secure-communication)

</td>
</tr>
</table>

---

## Experience, Internships & Verified Credentials

<details>
<summary><b>Internships (2 Completed) & 9 Verified Certificates (`public/certificates/`)</b></summary>

<br>

- **Cybersecurity Intern** — *Eduphoenix Solutions Pvt. Ltd.* (Jan 2026 – Feb 2026, Remote): Threat modeling, Kali Linux exploit labs, and vulnerability scanning (`Credential ID: 622123111063`).
- **Cyber Security & Linux Trainee** — *NUX Software Solutions, Coimbatore* (Feb 2025): Linux hardening, TCP/IP auditing, and network toolchains (`Credential ID: NSS 09/RLSA/2061`).
- **GUVI | HCL Certifications (5):** *Building a Chatbot Using Python*, *Python Zero to Hero Bootcamp*, *SQL & NoSQL Databases with Python*, *Scikit-Learn for Machine Learning Part-1*, *Introduction to Machine Learning*, plus *AI Fundamentals* (all with verifiable `guvi.in` links in [`src/data/portfolioData.ts`](src/data/portfolioData.ts)).
- **HACKNEXT'25 (SNS College of Technology):** National Level 30-Hour Hackathon Certificate of Appreciation (`HACKNEXT25-PAAVAI`).

</details>

---

## Run Locally (`vite.config.ts` binds port `6006`)

```bash
git clone https://github.com/mxcro-exe/portfolio.git
cd portfolio
npm install
npm run dev      # serves at http://localhost:6006 (host: true)
npm run build    # tsc && vite build -> dist/
```

<details>
<summary><b>Repository Layout</b></summary>

```text
portfolio/
├── assets/banner.svg              # 3D wireframe hero banner
├── index.html & vite.config.ts    # Vite 5 entry & port 6006 host config
├── package.json                   # React 18, TypeScript 5.2, Three.js 0.162, Lucide 0.344
├── public/
│   ├── certificates/              # Verified certificate images opened in CertificateModal
│   ├── images/                    # Profile photography
│   └── resume.pdf                 # Downloadable resume
└── src/
    ├── App.tsx & main.tsx         # Section composition & optional click shockwave toggle
    ├── data/portfolioData.ts      # Central data store (bio, projects, 9 certs, skills, internships)
    ├── components/                # CyberBackground3D, Navbar, Hero, About, Skills, Projects,
    │                              # Certifications, CertificateModal, EducationAchievements,
    │                              # Experience, Contact, Footer, ScrollReveal, ClickEffect
    └── styles/                    # global.css (design tokens) & components.css
```

</details>
