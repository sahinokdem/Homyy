# 🏠 Homyy — Student Housing, Roommates & Second-Hand Goods

**Live: [homyy.com.tr](https://homyy.com.tr)**

A listings platform for students and landlords around İzmir Institute of Technology: rental homes, rooms, roommate matching, and second-hand furniture — the three things every student needs within the same two weeks of the year.

> 🇹🇷 Türkçe için: [README.tr.md](README.tr.md)

---

## 🎯 Why This Exists

Every September the same thing happens on campus: hundreds of students look for a place, hundreds look for someone to split rent with, and hundreds try to offload a desk and a fridge before moving out. All of it happens in scattered WhatsApp groups and Facebook threads, where a post is buried within an hour and nobody can search anything.

General listing sites handle this badly, and not by accident. Their inventory is city-wide while the demand here is a handful of neighbourhoods; their listings are year-round while this market is compressed into a few weeks; and they treat "find a flat" and "find a flatmate" as unrelated problems when for a student they are the same problem.

Homyy narrows the scope to one campus and puts all three flows in one place.

---

## 🚀 Status: Live MVP

This is a **minimum viable product currently in production**, not a finished platform. That framing is deliberate, and it drove nearly every decision below.

The goal was never to build the best-engineered housing platform. It was to find out, as cheaply and quickly as possible, whether students would actually use one. A perfect system nobody signs up for teaches you nothing.

**So the priority was distribution, not architecture.** Most of the effort since launch has gone into reaching students before the housing season — campus outreach, student groups, SEO for the searches people actually type, and getting the first listings on the platform so it isn't an empty room when someone arrives. The product is the easy half; being the thing someone thinks of at the moment they need it is the hard half.

**The build itself was AI-assisted and fast.** The scaffolding — CRUD layers, forms, boilerplate — was generated and then reviewed, rather than typed out by hand. This is worth stating plainly: for an MVP whose entire purpose is to test demand, spending three weeks hand-crafting a service layer would have been the wrong call. What mattered was that the thing worked, shipped, and could be changed quickly once real users started pointing at what was wrong.

---

## 🧩 What It Does

- **Housing listings** — landlords post rooms and flats; students browse and filter by what actually matters near campus
- **Roommate matching** — students post that they're looking to share, instead of hunting through group chats
- **Second-hand goods** — furniture and appliances changing hands between the students leaving and the ones arriving
- **Two account types** — student and landlord, with different permissions and different views of the same platform

---

## 🏗️ Architecture

Chosen for speed of iteration and cheap hosting, not for scale that doesn't exist yet.

```
┌──────────────────────┐        ┌───────────────────────────┐
│  React (Vite)        │  REST  │  Spring Boot 3 / Java 17  │
│  Tailwind CSS        │ ─────► │  modular monolith         │
│  react-hot-toast     │  JWT   │  controller/service/repo  │
└──────────────────────┘        └────────────┬──────────────┘
                                             │
                                  ┌──────────┴──────────┐
                                  │   PostgreSQL 16     │
                                  └─────────────────────┘
                                             │
                                  ┌──────────┴──────────┐
                                  │  StorageService     │
                                  │  → LocalStorage     │
                                  │  → S3 (ready)       │
                                  └─────────────────────┘
```

- **Backend:** Spring Boot 3 (Java 17), modular monolith — `controller / service / repository / model`
- **Auth:** stateless JWT (HS256)
- **Frontend:** React (Vite) + Tailwind CSS
- **Database:** PostgreSQL 16
- **Storage:** a `StorageService` interface with a `LocalStorageService` adapter, so moving image uploads to S3 is a swap rather than a rewrite
- **Local dev:** single `docker compose up`

**A monolith, on purpose.** A platform serving one campus does not need services, queues, or a cache layer. Those would have been architecture as decoration — cost and complexity paid up front for load that may never arrive. The one place abstraction *was* worth it is file storage, because that is the thing that genuinely breaks when you outgrow a single box, and the interface cost almost nothing.

---

## 🛠️ Running It Locally

```bash
docker compose up --build
```

- Frontend → http://localhost:3000
- Backend API → http://localhost:8080/api
- PostgreSQL → localhost:5432

Without Docker:

```bash
cd backend  && ./mvnw spring-boot:run
cd frontend && npm install && npm run dev    # http://localhost:5173
```

Seed data includes demo student and landlord accounts for local testing.

---

## 🔭 What's Next

Driven by what users hit, not by a roadmap written in advance:

- **Image storage to S3** — the adapter is already in place; local disk is a launch shortcut, not a decision
- **Search and filtering** — currently basic; the first thing people ask for once there are enough listings to need it
- **Verification** — some signal that a listing and the person behind it are real, which is the trust problem every marketplace eventually runs into
- **Notifications** — matching moves fast in season, and being told beats refreshing

---

## 📌 Honest Summary

Homyy is a small, real product with real users, built quickly and deliberately kept simple. The engineering is unremarkable by design; the interesting part was scoping a problem tightly enough to ship in weeks, and then doing the unglamorous work of getting people to actually show up.
