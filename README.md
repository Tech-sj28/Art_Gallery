
🎨 Art Gallery & Auction Platform

A full-stack **online art marketplace and auction system** where artists can upload artwork, users can bid, and admins manage approvals and sales. After auctions, sold artworks are showcased in a public gallery with likes and details.


🌐 Overview

This platform connects:

* 👨‍🎨 **Artists** → Upload artwork for sale
* 🛡️ **Admin** → Approves, manages, and publishes artworks
* 🧑‍💻 **Users** → Bid, buy, and like artworks
* 🚚 **Delivery System** → Tracks shipping and delivery


⚙️ Tech Stack

* React.js (Frontend)
* Node.js (Backend)
* Express.js (API Layer)
* MySQL (Database)
* JWT (Authentication)
* bcrypt (Password Security)


🖼️ Core Workflow

1️⃣ Artwork Upload (Artist)

* Artist uploads artwork with:

  * Title
  * Description
  * Price
  * Image
  * Tags / Tech used
* Sent for **admin approval**


2️⃣ Admin Approval System

* Admin reviews artwork
* If approved:

  * Moves to **Auction Section**
* After sale completion:

  * Moves to **Display Gallery Section**


3️⃣ Auction & Bidding System

* Users place bids on live artworks
* Each artwork has:

  * Start time
  * End time
* After auction ends:

  * 🏆 Highest bidder wins automatically


4️⃣ Winner Selection

* Artist sees:

  * Winner name
  * Final bid price
* Artist approves winner to proceed


5️⃣ Payment & Order Flow

After approval:

* User adds delivery address
* Selects payment method
* Order is confirmed


6️⃣ Delivery System

* Artist ships artwork
* Tracking via **3rd-party delivery links**
* User can:

  * Track shipment
  * Mark as delivered


🖼️ Sold Artwork Display System

After successful sale:

* Admin publishes artwork to **Public Gallery Section**
* Displays:

  * Artwork image
  * Winner name
  * Final price
  * Artist name
  * Tech used (if added)


❤️ Like System

* Users can **like artworks**
* Like count increases in real-time
* Popular artworks appear in trending section
* Helps highlight best-performing art


👥 User Roles

👨‍🎨 Artist

* Upload artwork
* Track bids
* Approve winners
* Ship artwork

🧑‍💻 User

* Browse artworks
* Place bids
* Like artworks
* Purchase winning bids
* Track delivery

🛡️ Admin

* Approve/reject artwork
* Manage auctions
* Publish sold artworks
* Monitor platform activity


🔥 Key Features

* 🎨 Artwork marketplace system
* 🏆 Real-time bidding auction
* ❤️ Like & popularity system
* 🖼️ Sold artwork showcase gallery
* 🛡️ Admin-controlled workflow
* 💳 Payment & order flow
* 🚚 Delivery tracking integration
* 🔐 Secure authentication (JWT + bcrypt)


📊 System Flow

```text id="c1v0l3"
Artist Upload → Admin Approval → Auction → Bidding → Winner Selection →
Payment → Shipping → Delivery → Admin Publishes Sold Art →
Public Gallery + Likes System
```


🚀 Project Purpose

* Build real-world marketplace logic
* Learn full-stack architecture
* Practice auctions, payments, and roles
* Showcase portfolio-level project


👨‍💻 Author

Built as a full-stack learning and portfolio project focused on real-world system design and scalable web applications.

 
