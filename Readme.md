# 🚆 IRCTC Reform System (Prototype)

A scalable, fair, and fault-tolerant ticket booking system designed to solve critical issues in the current IRCTC Tatkal booking process.


##  Problem Statement

The existing IRCTC system faces major challenges:

*  Server crashes during Tatkal booking
*  Payment successful but ticket not booked
*  Unfair advantage to bots
*  Poor user experience under high load



##  Proposed Solution

This project introduces a **queue-based booking architecture** with:

*  Virtual Queue System (per train, per quota)
*  Seat Lock Mechanism (prevents double booking)
*  Controlled Booking Window
*  Reliable Payment Flow (2-phase commit logic)
*  Fair access (anti-bot & rate limiting logic)



##  System Architecture (Current)


Client → Node.js API → In-Memory Queue → Booking Engine


>  Note: Current version uses in-memory storage (Stage 3).
> Planned upgrade includes Redis, MongoDB, and WebSockets.



##  Booking Flow

1. User joins queue → receives token
2. System activates users in controlled batches
3. Active user selects seat
4. Seat is locked temporarily
5. Booking intent created
6. Payment processed
7. Ticket confirmed or retry allowed



##  Key Features

### 🔹 Queue System

* Token-based entry
* Controlled user flow
* Prevents server overload

### 🔹 Seat Lock System

* Temporary reservation
* Prevents race conditions
* Auto-expiry

### 🔹 Payment Reliability

* No "payment success but no ticket" scenario
* Booking tied to payment intent

### 🔹 System Hardening

* Single session per user
* Single seat lock per user
* Duplicate booking prevention



##  Tech Stack

* **Backend:** Node.js, Express.js
* **Queue Logic:** In-memory (to be upgraded to Redis)
* **Database (Planned):** MongoDB
* **Real-time (Planned):** WebSockets



##  Project Structure


IRCTC/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── utils/
│   │   └── config/
│   └── server.js
│
├── frontend/   (planned)
├── docs/
└── README.md




##  How to Run

### 1. Install dependencies


npm install


### 2. Start server


node server.js

### 3. API Endpoints

| Method | Endpoint               | Description     |
| ------ | ---------------------- | --------------- |
| POST   | /queue/join            | Join queue      |
| GET    | /queue/status/:token   | Check status    |
| POST   | /queue/lock            | Lock seat       |
| POST   | /queue/book            | Create booking  |
| POST   | /queue/payment/success | Confirm booking |
| POST   | /queue/payment/fail    | Handle failure  |



##  Future Enhancements

*  Redis-based distributed queue
*  MongoDB persistence
*  Payment gateway integration
*  WebSocket real-time updates
*  Advanced anti-bot detection
*  Cloud deployment & scaling



##  Vision

To build a **national-scale, reliable, and fair ticketing infrastructure** that can handle millions of concurrent users without failure.



## 👨‍💻 Author

**Harsh Vardhan Singh**
B.Tech CSE Student



##  Note

This is a prototype built for solving real-world system design problems in high-load environments like IRCTC.


