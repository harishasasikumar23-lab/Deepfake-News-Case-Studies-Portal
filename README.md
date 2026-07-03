# Deepfake Threat & Incident Intelligence Portal

A modern, full-stack cybersecurity-themed platform dedicated to tracking synthetic media campaigns, analyzing threat exposure, and educating the public. Designed with high-contrast slate and violet accents, glassmorphism containers, and interactive telemetry counters.

## 🚀 Key Features

### 1. Unified Threat Intelligence Dashboard (Home)
*   **Animated Matrix Background**: Full-screen cyber security immersive canvas.
*   **Live Telemetry Cards**: Tracks metrics like total cases, celebrity exposure, and fake voice clones.
*   **Featured Weekly Forensic Case**: Direct spotlight on high-impact AI disinformation campaigns.

### 2. Forensic Cases Library
*   **Vertical Event Timelines**: Dot-indicators mapping the progression and discovery of historic deepfakes.
*   **Threat Vectors**: Specific technology models identified during the attack (e.g., ElevenLabs, GAN autoencoders).
*   **Defense Lessons**: Practical instructions on mitigating synthetic wire-fraud and biometric spoofs.

### 3. Threat Intelligence Analytics (Impact)
*   **Distribution Pie Chart**: Real-time sector exposure values (Politics, Finance, Social Media) built using Recharts.
*   **Escalation Bar Chart**: Escalation trends graphing voice cloning vs. video face-swaps across recent years.
*   **Media Anomaly Inspector**: Interactive verification calculator to help users identify synthetic characteristics (e.g., metallic voice, abnormal blinking).

### 4. Live News Bureau (News)
*   **Forensic Bulletins**: Multi-category news items featuring paginated searches and full detailed forensic articles.
*   **Analyst Feedback**: Peer likes count.

### 5. Community Forum (Forum)
*   **Discussions**: Create topics, write replies, like threads, and flag abusive or misleading posts.
*   **Abuse Safeguards**: Users can submit abuse reports detailing synthetic misinformation or offensive language.

### 6. Admin Control Center (Admin)
*   **System Telemetry Stream**: View a live timeline of security events and portal activities.
*   **Database Management**: Directly add, modify, or delete news articles and case studies using integrated forms.
*   **Security Desk**: Delete malicious users and moderate reported posts or comments.

---

## 🔒 Default Sandbox Credentials

For ease of testing in this sandbox environment, the following credentials have been pre-seeded into the secure JSON database:

### 🛡️ Administrator Account
*   **Email**: `admin@deepfakedetect.org`
*   **Password**: `adminpassword`
*   *Provides full access to the Admin Dashboard (add/edit news/cases, delete users, moderate abuse).*

### 🔬 Standard Security Analyst Account
*   **Email**: `analyst@deepfakedetect.org`
*   **Password**: `userpassword`
*   *Provides access to post topics, write replies, and like content on the Forum.*

---

## 🛠️ Technology Stack

*   **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide icons, Motion, Recharts.
*   **Backend REST API**: Node.js, Express.js.
*   **Security & Encryption**: JSON Web Tokens (JWT), bcrypt.
*   **Data Storage**: Persistent local database system in `data/db.json` with auto-seeding.

---

## ⚙️ Development Instructions

### To Run Locally
1.  **Install dependencies**:
    ```bash
    npm install
    ```
2.  **Launch Dev Server**:
    ```bash
    npm run dev
    ```
    *The site will load automatically at `http://localhost:3000` with the Express API and Vite Hot Reloading.*

3.  **Production Build**:
    ```bash
    npm run build
    npm run start
    ```
