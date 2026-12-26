<div align="center">

# 🌱 recreateLife

### ✨ Rewrite your path, one topic at a time. ✨

**A personalized career and learning roadmap platform.**<br>
🔵 **Learn** · 🟢 **Track** · 🟠 **Revise** · 🟣 **Grow**<br>
Know what to learn, track how far you've come, and revise on time.

![Status](https://img.shields.io/badge/status-planning-orange)
![React](https://img.shields.io/badge/React-Vite-61DAFB?logo=react&logoColor=black)
![Node](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-database-4169E1?logo=postgresql&logoColor=white)

</div>

---

## 💡 Why recreateLife?

Students often search **many websites** just to find out what their goal requires. recreateLife aims to put it in **one structured, trackable roadmap**.

**Built for:** **school students** · **JEE, NEET and UPSC aspirants** · **college and B.Tech students** · **interview prep** · **skill learners** · **career explorers**

> The **MVP** starts with a **small set of sample roadmaps** and is **designed to grow**.

## 🧭 How It Works

```mermaid
flowchart LR
    A([📝 Sign up]) --> B[👤 Onboarding]
    B --> C[🎯 Pick a goal]
    C --> D[🗺️ Follow roadmap]
    D --> E[✅ Complete topics]
    E --> F[🔁 Revise]
    F --> G([📊 Track progress])
    G -->|Next topic| D
    classDef blue fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef green fill:#DCFCE7,stroke:#16A34A,color:#14532D
    classDef orange fill:#FFEDD5,stroke:#EA580C,color:#7C2D12
    classDef purple fill:#F3E8FF,stroke:#9333EA,color:#581C87
    class A,B blue
    class C,D purple
    class E,G green
    class F orange
```

## ✨ Features

| Feature | What you get |
|---|---|
| 🔐 **Secure accounts** | Sign up, log in and manage your profile |
| 🙋 **Smart onboarding** | Questions that match your goal |
| 🗺️ **Structured roadmaps** | Subjects, chapters and topics with resources |
| 📈 **Progress tracking** | Chapter, subject and overall completion |
| 🔁 **Revision planner** | Automatic reminders, with rescheduling |
| 🔍 **Search** | Find careers, exams, subjects and topics |
| 📊 **Dashboard** | Your next action, deadlines and recent activity |
| 🔔 **Notifications** | Revision and exam alerts you control |
| 💡 **Suggestions** | Practice, related topics and resources |
| 🛠️ **Admin panel** | Create, version, publish and archive roadmaps |

## 🌳 Roadmap Structure

```mermaid
flowchart LR
    G[🎯 Goal] --> R[🗺️ Roadmap] --> S[📚 Subjects] --> C[📖 Chapters] --> T[📌 Topics]
    classDef blue fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef green fill:#DCFCE7,stroke:#16A34A,color:#14532D
    classDef orange fill:#FFEDD5,stroke:#EA580C,color:#7C2D12
    classDef purple fill:#F3E8FF,stroke:#9333EA,color:#581C87
    class G purple
    class R blue
    class S green
    class C,T orange
```

## 🚦 Topic Progress

```mermaid
stateDiagram-v2
    direction LR
    [*] --> NotStarted
    NotStarted --> InProgress: start
    InProgress --> Completed: finish
    Completed --> NeedsRevision: flag
    NeedsRevision --> Completed: revise
    classDef blue fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef green fill:#DCFCE7,stroke:#16A34A,color:#14532D
    classDef orange fill:#FFEDD5,stroke:#EA580C,color:#7C2D12
    classDef purple fill:#F3E8FF,stroke:#9333EA,color:#581C87
    class NotStarted blue
    class InProgress orange
    class Completed green
    class NeedsRevision purple
```

## 🔁 Revision Schedule

**Completing a topic** schedules revisions (intervals are **configurable**).

```mermaid
flowchart LR
    X([✅ Completed]) --> D1[Day 1] --> D3[Day 3] --> D7[Day 7] --> D14[Day 14]
    classDef blue fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef green fill:#DCFCE7,stroke:#16A34A,color:#14532D
    classDef orange fill:#FFEDD5,stroke:#EA580C,color:#7C2D12
    classDef purple fill:#F3E8FF,stroke:#9333EA,color:#581C87
    class X green
    class D1,D3 blue
    class D7 purple
    class D14 orange
```

## 🏗️ Architecture

```mermaid
flowchart TD
    U([👤 User]) --> FE["💻 Frontend<br/>React · Vite · Tailwind"]
    FE -->|REST API + JWT| RT[Routes and middleware]
    subgraph BE["⚙️ Backend: Node.js + Express"]
        RT --> CT[Controllers] --> SV[Services]
    end
    SV -->|Parameterized SQL| DB[("🐘 PostgreSQL")]
    classDef blue fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef green fill:#DCFCE7,stroke:#16A34A,color:#14532D
    classDef orange fill:#FFEDD5,stroke:#EA580C,color:#7C2D12
    classDef purple fill:#F3E8FF,stroke:#9333EA,color:#581C87
    class U purple
    class FE blue
    class RT,CT,SV green
    class DB orange
```

## 🗄️ Core Data Model (simplified, initial)

```mermaid
erDiagram
    USERS ||--o| USER_PROFILES : has
    USERS ||--o{ USER_GOALS : selects
    GOALS ||--o{ USER_GOALS : "chosen in"
    GOALS ||--o{ ROADMAPS : offers
    ROADMAPS ||--o{ ROADMAP_VERSIONS : has
    ROADMAP_VERSIONS ||--o{ SUBJECTS : contains
    SUBJECTS ||--o{ CHAPTERS : contains
    CHAPTERS ||--o{ TOPICS : contains
    USERS ||--o{ USER_PROGRESS : records
    TOPICS ||--o{ USER_PROGRESS : "tracked in"
    USER_PROGRESS ||--o{ REVISIONS : schedules
```

## 🧰 Tech Stack

| Layer | Tools |
|---|---|
| **Frontend** | React, Vite, Tailwind CSS, React Router, Axios |
| **Backend** | Node.js, Express, Zod |
| **Database** | PostgreSQL (`pg`, full-text search) |
| **Security** | JWT, bcrypt |
| **Dev tools** | VS Code, Postman, Git, GitHub |

## 🛣️ Development Plan

```mermaid
flowchart LR
    P1["📋 Plan and design<br/>Phases 1–3"] --> P2["⚙️ Core backend<br/>Phases 4–9"]
    P2 --> P3["🎨 Frontend and alerts<br/>Phases 10–11"]
    P3 --> P4["🚀 Test and deploy<br/>Phases 12–13"]
    classDef blue fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef green fill:#DCFCE7,stroke:#16A34A,color:#14532D
    classDef orange fill:#FFEDD5,stroke:#EA580C,color:#7C2D12
    classDef purple fill:#F3E8FF,stroke:#9333EA,color:#581C87
    class P1 blue
    class P2 green
    class P3 purple
    class P4 orange
```

## ✅ Trusted Content

Each published roadmap records its **source, academic year, version and last verification date**. **Official sources** are preferred, and **unverified information is clearly labelled**.

## 🔮 Future Ideas

AI-assisted roadmaps and career discovery · practice question generation · advanced analytics and search · email and push notifications

---

<div align="center">

**🌱 recreateLife** · Rewrite your path, one topic at a time. ✨

</div>