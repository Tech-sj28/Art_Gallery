const express = require("express");
const app = express();
const cors = require("cors");
const nodemailer = require("nodemailer");
const multer = require("multer");
const bcrypt = require("bcrypt");
const path = require("path");
const db = require("./util/dbconfig"); 
var jwt = require("jsonwebtoken");
const { decode } = require("punycode");
const saltRounds = 10;
const secretkey = "ArtgalleryProject001";
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(cors());
app.use(express.json());


const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '_' + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg','image/jpg','image/png','image/gif','image/webp'];
    if (allowedTypes.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Invalid file type'));
  }
});



let generatetoken = (id, role) => {
  console.log("id", id, "role", role);
  return jwt.sign({ id, role }, secretkey, { expiresIn: "1h" });
};

 


// artist verify 

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ msg: "Login issue: token missing" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "Login issue: token invalid" });

  jwt.verify(token, secretkey, (err, decoded) => {
    if (err) return res.status(401).json({ msg: "Token verification failed" });
    req.artistId = decoded.id; // assuming your token payload has `id` for the artist
    next();
  });
};



let searchexistsadmin = (email, callback) => {
  let sql = "select * from admin where email=?";
  db.query(sql, [email], callback);
};

let searchExistingArtist = (email, callback) => {
  let sql = "select * from artists where email=?";
  db.query(sql, [email], callback);
};


// db connection above...

// 🔥 ADD HERE
const endAuctionAndDeclareWinner = (artworkId) => {
  const query = `
    SELECT userId, bidAmount 
    FROM bids 
    WHERE artworkId = ? 
    ORDER BY bidAmount DESC 
    LIMIT 1
  `;

  db.query(query, [artworkId], (err, rows) => {
    if (err) {
      console.error(err);
      return;
    }

    if (rows.length === 0) return;

    const winner = rows[0];

    const updateQuery = `
      UPDATE auction 
      SET winnerUserId = ?, winningBid = ?, isEnded = 1 
      WHERE artworkId = ?
    `;

    db.query(updateQuery, [winner.userId, winner.bidAmount, artworkId], (err) => {
      if (err) console.error(err);
      else console.log("🏆 Winner declared for artwork:", artworkId);
    });
  });
};

const searchexistsuser = (email, callback) => {
  const sql = "SELECT * FROM users WHERE email=?";
  db.query(sql, [email], callback);
};

// app.post('/artworks', upload.single('image'), (req, res) => {
//   const {
//     title, artist, price, category, medium,
//     dimensions, year, description, featured,
//     forSale, submittedBy
//   } = req.body;

//   const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

//   const sql = `
//     INSERT INTO artworks
//     (title, artist, price, category, medium, dimensions, year, description, featured, forSale, submittedBy, imagePath)
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(sql, [
//     title, artist, price, category, medium,
//     dimensions, year, description, featured === 'true', forSale === 'true',
//     submittedBy, imagePath
//   ], (err, result) => {
//     if (err) {
//       console.error(err);
//       return res.status(500).json({ success: false, message: 'Database error' });
//     }

//     res.json({ success: true, message: 'Artwork saved', artworkId: result.insertId });
//   });
// });

app.post('/artworks', verifyToken, upload.single('image'), (req, res) => {
  const {
    title, price, category, medium,
    dimensions, year, description, featured,
    forSale, submittedBy
  } = req.body;

  const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

  const sql = `
    INSERT INTO artworks
    (title, artistId, price, category, medium, dimensions, year, description, featured, forSale, submittedBy, imagePath, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [
    title,
    req.artistId,            // artist id from token
    price,
    category,
    medium,
    dimensions,
    year,
    description,
    featured === 'true',
    forSale === 'true',
    submittedBy,
    imagePath,
    'pending'                // default status
  ], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ success: false, message: 'Database error' });
    }

    res.json({ success: true, message: 'Artwork saved', artworkId: result.insertId });
  });
});

app.get("/artworks/my", verifyToken, (req, res) => {
  const artistId = req.artistId;

  const sql = `
    SELECT * FROM artworks
    WHERE artistId = ?
    ORDER BY createdAt DESC
  `;

  db.query(sql, [artistId], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }

    res.json(results);
  });
});

 

app.put("/artworks/:id", verifyToken, upload.single("image"), (req, res) => {
  const id = req.params.id;

  const {
    title,
    price,
    category,
    medium,
    dimensions,
    year,
    description
  } = req.body;

  const sqlCheck = `SELECT * FROM artworks WHERE id=? AND artistId=?`;

  db.query(sqlCheck, [id, req.artistId], (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });

    if (results.length === 0) {
      return res.status(404).json({ message: "Not found" });
    }

    const old = results[0];

    if (old.status !== "pending") {
      return res.status(403).json({
        message: "Only pending artworks can be edited"
      });
    }

    // 🔥 CRITICAL FIX: NEVER allow null or empty
    const finalData = {
      title: title?.trim() || old.title,
      price: price !== "" && price != null ? Number(price) : old.price,
      category: category?.trim() || old.category,
      medium: medium?.trim() || old.medium,
      dimensions: dimensions?.trim() || old.dimensions,
      year: year !== "" && year != null ? Number(year) : old.year,
      description: description?.trim() || old.description
    };

    const imagePath = req.file
      ? `/uploads/${req.file.filename}`
      : old.imagePath;

    const updateSql = `
      UPDATE artworks
      SET title=?, price=?, category=?, medium=?, dimensions=?, year=?, description=?, imagePath=?
      WHERE id=? AND artistId=?
    `;

    db.query(
      updateSql,
      [
        finalData.title,
        finalData.price,
        finalData.category,
        finalData.medium,
        finalData.dimensions,
        finalData.year,
        finalData.description,
        imagePath,
        id,
        req.artistId
      ],
      (err) => {
        if (err) {
          console.log(err);
          return res.status(500).json({ message: "Update failed" });
        }

        res.json({ success: true, message: "Updated successfully" });
      }
    );
  });
});



app.get("/cities", (req, res) => {
  db.query("select * from cities", (er, result) => {
    if (er) {
      console.log(er);
      return res.status(500).json({ msg: "database issue" });
    } else {
      return res.status(200).json(result);
    }
  });
});


app.get("/artistcategory", (req, res) => {
  db.query("select * from artisttypes", (er, result) => {
    if (er) {
      console.log(er);
      return res.status(500).json({ msg: "database issue" });
    } else {
      return res.status(200).json(result);
    } 
  });
});

app.post('/adminlogin', (req, res) => {
  console.log(req.body)
  let { email, password } = req.body;
  searchexistsadmin(email, async (err, result) => {
    if (err) {
      return res.status(500).json({ msg: "Database issue" });
    }

    if (result.length > 0) {
      let dbPassword = result[0].password;

      if (password === dbPassword) {
        console.log("welcome back", result[0].email);

        let adminid = result[0].adminid;
        let role = result[0].role;

        let token = generatetoken(adminid, role);

        res.status(200).json({
          token: token,
          adminid: adminid,
          role:role
        });
      } else {
        return res.status(401).json({ msg: "your password is wrong" });
      }
    } else {
      return res.status(404).json({ msg: "please login first" });
    }
  });
})

app.post("/userlogin", (req, res) => {
  const { email, password } = req.body;

  searchexistsuser(email, async(err, result) => {
    if (err) {
      return res.status(500).json({ msg: "Database issue" });
    }

    if (result.length > 0) {
      try {
        let pwd = await bcrypt.compare(password, result[0].password);

        if (pwd) {
          console.log("Welcome back artist", result[0].email);
          let id = result[0].id;
          let role = result[0].role;
 
          let token = generatetoken(id, role);

          res.status(200).json({ 
            token: token, 
            userid: id, 
            role: role,
          });
        } else {
          return res.status(401).json({ msg: "Your password is wrong" });
        }
      } catch (error) {
        return res.status(500).json({ msg: "Error comparing password" });
      }
    } else {
      return res.status(404).json({ msg: "Artist not found. Please register first" });
    }
  });
});


// ! user insert code 
app.post("/userregister", async (req, res) => {
  try {
    const { fullName, email, password, phone, dob, gender } = req.body;

    // Basic validation
    if (!fullName || !email || !password) {
      return res.status(400).json({ msg: "Required fields are missing" });
    }

    // Check if user already exists
    const [existing] = await db.promise().query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({ msg: "Email already registered" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user
    await db.promise().query(
      `INSERT INTO users
        (full_name, email, password, phone, dob, gender, created_at)
        VALUES (?, ?, ?, ?, ?, ?, NOW())`,
      [fullName, email, hashedPassword, phone || null, dob || null, gender || "prefer-not"]
    );

    return res.status(200).json({ msg: "User registered successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Server error" });
  }
});
 
// ! artist insert code 
app.post("/artistinsert", async (req, res) => {
  console.log(req.body)
  try {
    const {
      fullName,
      artistName,
      email,
      password,
      cityid,
      art_styleid, // may be undefined
      experience,
      artistid, // optional from frontend
    } = req.body;
  
    // Ensure art_styleid has a valid value or fallback to default (e.g., 1)
    const artStyleIdToInsert =
      art_styleid !== undefined && art_styleid !== '' ? art_styleid : 1;
  
    // Check if artist already exists
    const checkSql = "SELECT * FROM artists WHERE email = ?";
    db.query(checkSql, [email], async (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ msg: "Server error" });
      }
  
      if (result.length > 0) {
        // Artist exists
        // Optionally update artist ID if sent (not recommended for auto-increment IDs)
        if (artistid) {
          const updateSql = "UPDATE artists SET id = ? WHERE email = ?";
          db.query(updateSql, [artistid, email], (updateErr) => {
            if (updateErr) {
              console.error(updateErr);
              return res.status(500).json({ msg: "Failed to update artist ID" });
            }
            return res.status(200).json({ msg: "Artist ID updated successfully" });
          });
        } else {
          return res.status(400).json({ msg: "Artist already exists" });
        }
      } else {
        // Hash the password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
  
        // Insert new artist
        const insertSql = `
          INSERT INTO artists
          (fullname, artistName, email, password, cityid, art_styleid, experience, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
        `;
        db.query(
          insertSql,
          [
            fullName,
            artistName,
            email,
            hashedPassword,
            cityid,
            artStyleIdToInsert,
            experience,
          ],
          (insertErr) => {
            if (insertErr) {
              console.error(insertErr);
              return res.status(500).json({ msg: "Failed to register artist" });
            }
            return res.status(200).json({ msg: "Artist registered successfully" });
          }
        );
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
});


// ! artist login 
 
 
// Artist Login API
app.post("/artistlogin", (req, res) => {
  let { email, password } = req.body;
  
  searchExistingArtist(email, async (err, result) => {
    if (err) return res.status(500).json({ msg: "Database issue" });

    if (result.length > 0) {
      try {
        let pwd = await bcrypt.compare(password, result[0].password);

        if (pwd) {
          console.log("Welcome back artist", result[0].email);
          let id = result[0].id;
          let role = result[0].role;
 
          let token = generatetoken(id, role);

          res.status(200).json({ 
            token: token, 
            artistId: id, 
            role: role,
          });
        } else {
          return res.status(401).json({ msg: "Your password is wrong" });
        }
      } catch (error) {
        return res.status(500).json({ msg: "Error comparing password" });
      }
    } else {
      return res.status(404).json({ msg: "Artist not found. Please register first" });
    }
  });
});

// ? admin artist view 
const verifyAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "Unauthorized" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, secretkey); // your secretkey
    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Forbidden, not admin" });
    }
    req.user = decoded; // id and role available
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

app.get("/artworks", verifyAdmin, (req, res) => {
  const query = `
  SELECT a.id, a.title, a.artistId, art.artistName, a.price, a.category, a.medium, a.dimensions,
         a.year, a.description, a.featured, a.forSale, a.submittedBy, a.imagePath,
         a.createdAt, a.status,
         au.auctionEndTime
  FROM artworks a
  LEFT JOIN auction au ON a.id = au.artworkId
  LEFT JOIN artists art ON a.artistId = art.id
  ORDER BY a.createdAt DESC
`;
  db.query(query, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }
    res.json(results);
  });
});




// POST approve/reject artwork
app.post("/artworks/:id/status", verifyAdmin, (req, res) => {
  const artworkId = req.params.id;
  const { status } = req.body;
  if (!["approved", "rejected"].includes(status))
    return res.status(400).json({ message: "Invalid status" });

  const query = "UPDATE artworks SET status = ? WHERE id = ?";
  db.query(query, [status, artworkId], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }
    res.json({ message: "Status updated successfully" });
  });
});

// POST set auction end time
app.post("/artworks/:id/auction", verifyAdmin, (req, res) => {
  const artworkId = req.params.id;
  const { auctionEndTime } = req.body;
  if (!auctionEndTime)
    return res.status(400).json({ message: "auctionEndTime is required" });

  const query = `
    INSERT INTO auction (artworkId, auctionEndTime, isActive)
    VALUES (?, ?, TRUE)
    ON DUPLICATE KEY UPDATE auctionEndTime = ?, isActive = TRUE
  `;
  db.query(query, [artworkId, auctionEndTime, auctionEndTime], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }
    res.json({ message: "Auction end time set successfully" });
  });
});



// ? user login

 
app.post("/userlogin", (req, res) => {
  console.log(req.body);

  let { email, password } = req.body;

  searchexistsuser(email, async (err, result) => {
    if (err) {
      return res.status(500).json({ msg: "Database issue" });
    }
    else {
      if (result.length > 0) {
        let pwd = await bcrypt.compare(password, result[0].password);

        if (pwd == true) {
          console.log("welcome back ", result[0].email);
          let id = result[0].id;
          let role = result[0].role;
          let token = generatetoken(id, role);

          res.status(200).json({ token: token, id: id ,role:role});
        } else {
          return res.status(401).json({ msg: "your password is wrong" });
        }
      } else {
        return res.status(404).json({ msg: "please login first" });
      }
    }
  });
   
});


// ! user verify 

const userverifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ msg: "Token missing" });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, secretkey, (err, decoded) => {
    if (err) {
      console.log("JWT ERROR:", err);
      return res.status(401).json({ msg: "Invalid token" });
    }

    console.log("DECODED:", decoded); // 🔥 DEBUG
    req.userId = decoded.id; // ✅ will work now
    next();
  });
};
// GET all active auctions with highest bid
app.get("/auctions", (req, res) => {
  const query = `
  SELECT 
  a.id, 
  a.title, 
  a.artistId, 
  art.artistName, 
  a.price, 
  a.imagePath, 
  a.description,
  au.auctionEndTime,
  COALESCE(b.bidAmount, 0) AS highestBid,
  u.full_name AS highestBidderName

FROM artworks a

INNER JOIN auction au 
  ON a.id = au.artworkId AND au.isActive = 1

LEFT JOIN artists art 
  ON a.artistId = art.id

-- 🔥 Get highest bid row directly
LEFT JOIN bids b 
  ON b.id = (
    SELECT id 
    FROM bids 
    WHERE artworkId = a.id 
    ORDER BY bidAmount DESC 
    LIMIT 1
  )

-- 🔥 Get user name
LEFT JOIN users u 
  ON b.userId = u.id

WHERE a.status = 'approved'

ORDER BY au.auctionEndTime ASC;`;
 
  db.query(query, (err, results) => {
    if (err) {
      console.error("SQL ERROR:", err); // <-- log full error
      return res.status(500).json({ message: "Server error" });
    }
    console.log("AUCTIONS QUERY RESULTS:", results);
    res.json(results);
  });
});

// POST place a bid
app.post("/auctions/:id/bid", userverifyToken, (req, res) => {
  const artworkId = req.params.id;
  const userId = req.userId;
  const { bidAmount } = req.body;

  console.log("Incoming Bid:", { artworkId, userId, bidAmount });

  if (!bidAmount) {
    return res.status(400).json({ message: "Missing bid amount" });
  }

  const checkQuery = "SELECT MAX(bidAmount) AS highest FROM bids WHERE artworkId = ?";

  db.query(checkQuery, [artworkId], (err, rows) => {
    if (err) {
      console.error("Check Query Error:", err); // 🔥 ADD THIS
      return res.status(500).json({ message: "Server error" });
    }

    const highest = rows[0].highest || 0;

    if (bidAmount <= highest) {
      return res.status(400).json({
        message: "Bid must be higher than current highest",
      });
    }

    const insertQuery = `
      INSERT INTO bids (artworkId, userId, bidAmount, createdAt)
      VALUES (?, ?, ?, NOW())
    `;

    db.query(insertQuery, [artworkId, userId, bidAmount], (err) => {
      if (err) {
        console.error("Insert Query Error:", err); // 🔥 ADD THIS
        return res.status(500).json({ message: "Server error" });
      }

      res.json({ message: "Bid placed successfully" });
    });
  });
});

setInterval(() => {
  console.log("⏳ Checking ended auctions...");

  const query = `
    SELECT artworkId 
    FROM auction 
    WHERE auctionEndTime < NOW() AND isEnded = 0
  `;

  db.query(query, (err, rows) => {
    if (err) return console.error(err);

    rows.forEach((row) => {
      endAuctionAndDeclareWinner(row.artworkId);
    });
  });
}, 60000); // every 60 sec


app.get("/auctionwinhistory", verifyAdmin, (req, res) => {
  const query = `
    SELECT 
      a.id AS artworkId,
      a.title,
      art.artistName,
      u.full_name AS bidderName,
      b.bidAmount,
      au.winnerUserId,
      wu.full_name AS winnerName,
      au.winningBid,
      au.isEnded

    FROM artworks a

    LEFT JOIN artists art 
      ON a.artistId = art.id

    LEFT JOIN bids b 
      ON a.id = b.artworkId

    LEFT JOIN users u 
      ON b.userId = u.id

    LEFT JOIN auction au 
      ON a.id = au.artworkId

    LEFT JOIN users wu 
      ON au.winnerUserId = wu.id

    ORDER BY a.id DESC, b.bidAmount DESC
  `;

  db.query(query, (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }

    res.json(rows);
  });
});

// app.get("/artistsales", verifyToken, (req, res) => {
//   const artistId = req.artistId;

//   const query = `
//     SELECT
//       a.id AS artworkId,
//       a.title,
//       a.imagePath,
//       au.winningBid,
//       au.isApproved,
//       u.full_name AS buyerName
//     FROM artworks a
//     INNER JOIN auction au ON a.id = au.artworkId
//     LEFT JOIN users u ON au.winnerUserId = u.id
//     WHERE a.artistId = ?
//       AND au.isEnded = 1
//   `;

//   db.query(query, [artistId], (err, rows) => {
//     if (err) {
//       console.error(err);
//       return res.status(500).json({ message: "Server error" });
//     }

//     res.json(rows);
//   });
// });


app.get("/artistsales", verifyToken, (req, res) => {
  const artistId = req.artistId;
  console.log(req.body)
  const query = `
    SELECT
      a.id AS artworkId,
      a.title,
      a.imagePath,

      au.winningBid,
      au.isApproved,

      u.full_name AS buyerName,

      o.id AS orderId,
      o.status

    FROM artworks a

    INNER JOIN auction au 
      ON a.id = au.artworkId

    LEFT JOIN users u 
      ON au.winnerUserId = u.id

    LEFT JOIN orders o 
      ON a.id = o.artworkId   -- ✅ CORRECT MATCH

    WHERE a.artistId = ?
      AND au.isEnded = 1
  `;

  db.query(query, [artistId], (err, rows) => {
    if (err) {
      console.error("SQL ERROR 👉", err);
      return res.status(500).json({ message: "Server error" });
    }

    console.log("DATA 👉", rows); // debug

    res.json(rows);
  });
});

app.delete("/artworks/:id", verifyToken, (req, res) => {
  const artistId = req.artistId;
  const artworkId = req.params.id;

  const query = `
    DELETE FROM artworks
    WHERE id = ?
      AND artistId = ?
  `;

  db.query(query, [artworkId, artistId], (err, result) => {
    if (err) {
      console.error("SQL ERROR 👉", err);
      return res.status(500).json({ message: "Server error" });
    }

    // If nothing was deleted
    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Artwork not found or not authorized to delete",
      });
    }

    res.json({
      message: "Artwork deleted successfully",
      deletedId: artworkId,
    });
  });
});

 
app.put("/dispatch-order/:orderId", (req, res) => {
  const { orderId } = req.params;

  const sql = `
    UPDATE orders 
    SET status = 'Dispatched' 
    WHERE id = ?
  `;

  db.query(sql, [orderId], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error dispatching order" });
    }

    res.json({ message: "Order dispatched successfully" });
  });
});





app.put("/approve-delivery/:artworkId", verifyToken, (req, res) => {
  const artworkId = req.params.artworkId;
  const artistId = req.artistId;

  // ✅ Validation
  if (!artworkId || isNaN(artworkId)) {
    return res.status(400).json({ message: "Invalid artwork ID" });
  }

  const query = `
    UPDATE auction au
    INNER JOIN artworks a ON a.id = au.artworkId
    SET au.isApproved = 1
    WHERE au.artworkId = ? AND a.artistId = ?
  `;

  db.query(query, [artworkId, artistId], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }

    res.json({ message: "Delivery approved successfully" });
  });
});


app.get("/userwinnings", userverifyToken, (req, res) => {
  const userId = req.userId;

  const query = `
    SELECT 
      a.id AS artworkId,
      a.title,
      a.imagePath,
      art.artistName,
      au.winningBid,
      au.isApproved
    FROM auction au
    INNER JOIN artworks a ON au.artworkId = a.id
    LEFT JOIN artists art ON a.artistId = art.id
    WHERE au.winnerUserId = ?
  `;

  db.query(query, [userId], (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }

    res.json(rows);
  });
});

// Save order API
app.post("/placeorder", userverifyToken, (req, res) => {
  const {
    artworkId,
    artworkTitle,
    recipientName,
    houseNumber,
    landmark,
    city,
    state,
    pinCode,
    contactNumber,
    paymentMethod,
    totalAmount,
    charges,
  } = req.body;

  const userId = req.userId;

  // Step 1: Check if the user already ordered this artwork
  const checkQuery = `SELECT * FROM orders WHERE userId = ? AND artworkId = ?`;
  db.query(checkQuery, [userId, artworkId], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }

    if (result.length > 0) {
      // User already ordered this artwork
      return res
        .status(400)
        .json({ message: "You have already placed an order for this artwork." });
    }

    // Step 2: Insert order since it's not ordered yet
    const insertQuery = `
      INSERT INTO orders 
      (userId, artworkId, artworkTitle, recipientName, houseNumber, landmark, city, state, pinCode, contactNumber, paymentMethod, totalAmount, deliveryCharge, handlingFee, insuranceFee, tax, status, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Waiting for dispatch', NOW())
    `;

    db.query(
      insertQuery,
      [
        userId,
        artworkId,
        artworkTitle,
        recipientName,
        houseNumber,
        landmark,
        city,
        state,
        pinCode,
        contactNumber,
        paymentMethod,
        totalAmount,
        charges.deliveryCharge,
        charges.handlingFee,
        charges.insuranceFee,
        charges.tax,
      ],
      (err2, result2) => {
        if (err2) {
          console.error(err2);
          return res.status(500).json({ message: "Server error" });
        }

        res.json({ message: "Order placed successfully", orderId: result2.insertId });
      }
    );
  });
});

app.get("/myorders", userverifyToken, (req, res) => {
  const userId = req.userId;

  const query = `
    SELECT * FROM orders 
    WHERE userId = ? 
    ORDER BY createdAt DESC
  `;

  db.query(query, [userId], (err, result) => {
    if (err) return res.status(500).json({ message: "Server error" });

    res.json(result);
  });
});

app.put("/delivered/:id", userverifyToken, (req, res) => {
  const orderId = req.params.id;

  const query = `
    UPDATE orders 
    SET status = 'Delivered' 
    WHERE id = ?
  `;

  db.query(query, [orderId], (err) => {
    
    if (err) return res.status(500).json({ message: "Server error" });
    console.log(err)
    res.json({ message: "Order marked as delivered" });
  });
});

 








app.get("/adminwinners", verifyAdmin, (req, res) => {
  const query = `
    SELECT 
      a.id,
      a.title,
      a.imagePath,
      art.artistName,
      au.winningBid,
      u.full_name AS winnerName,
      a.isPublished

    FROM auction au

    INNER JOIN artworks a 
      ON au.artworkId = a.id

    LEFT JOIN artists art 
      ON a.artistId = art.id

    LEFT JOIN users u 
      ON au.winnerUserId = u.id

    WHERE au.isEnded = 1
  `;

  db.query(query, (err, rows) => {
    if (err) return res.status(500).json({ message: "Server error" });
    res.json(rows);
  });
});


app.put("/adminpublishart/:id", verifyAdmin, (req, res) => {
  const artworkId = req.params.id;

  const query = `
    UPDATE artworks 
    SET isPublished = 1 
    WHERE id = ?
  `;

  db.query(query, [artworkId], (err) => {
    if (err) return res.status(500).json({ message: "Server error" });

    res.json({ message: "Artwork published to gallery 🎉" });
  });
});

app.put("/like/:id", (req, res) => {
  const artworkId = req.params.id;

  const userIP =
    req.headers["x-forwarded-for"] || req.socket.remoteAddress;

  // Create table if not exist:
  // artwork_likes_ip (ip, artwork_id)

  const checkQuery = `
    SELECT * FROM artwork_likes_ip 
    WHERE ip = ? AND artwork_id = ?
  `;

  db.query(checkQuery, [userIP, artworkId], (err, result) => {
    if (err) return res.status(500).json({ message: "Server error" });

    if (result.length > 0) {
      return res.json({ message: "Already liked ❌" });
    }

    const insertQuery = `
      INSERT INTO artwork_likes_ip (ip, artwork_id)
      VALUES (?, ?)
    `;

    db.query(insertQuery, [userIP, artworkId], (err) => {
      if (err) return res.status(500).json({ message: "Server error" });

      const updateQuery = `
        UPDATE artworks 
        SET likes = likes + 1 
        WHERE id = ?
      `;

      db.query(updateQuery, [artworkId], (err) => {
        if (err) return res.status(500).json({ message: "Server error" });

        const selectQuery = `SELECT likes FROM artworks WHERE id = ?`;

        db.query(selectQuery, [artworkId], (err, result) => {
          if (err) return res.status(500).json({ message: "Server error" });

          res.json({
            message: "Liked ❤️",
            likes: result[0].likes,
          });
        });
      });
    });
  });
});




app.get("/gallery", (req, res) => {
  const query = `
    SELECT 
      a.id,
      a.title,
      a.imagePath,
      art.artistName,
      a.likes,
      au.winningBid,
      u.full_name AS winnerName

    FROM artworks a

    INNER JOIN auction au 
      ON a.id = au.artworkId

    LEFT JOIN artists art 
      ON a.artistId = art.id

    LEFT JOIN users u 
      ON au.winnerUserId = u.id

    WHERE a.isPublished = 1
  `;

  db.query(query, (err, rows) => {
    if (err) return res.status(500).json({ message: "Server error" });
    res.json(rows);
  });
});

app.get("/api/artists", (req, res) => {
  db.query("SELECT id, artistName FROM artists", (err, results) => {
    if (err) {
      console.error("DB ERROR:", err);
      return res.status(500).json({ message: "Error fetching artists" });
    }
    res.json(results);
  });
});

app.post("/api/user-to-artist-feedback", userverifyToken, (req, res) => {
  const userId = req.userId; // ✅ use this, matches middleware
  const artistId = parseInt(req.body.artistId);
  const rating = parseInt(req.body.rating);
  const comment = req.body.comment;

  if (!artistId || !rating || !comment) {
    return res.status(400).json({ message: "All fields required" });
  }

  const checkQuery =
    "SELECT * FROM user_to_artist_feedback WHERE userId = ? AND artistId = ?";
  db.query(checkQuery, [userId, artistId], (err, existing) => {
    if (err) {
      console.error("DB ERROR:", err);
      return res.status(500).json({ message: "Server error" });
    }

    if (existing.length > 0) {
      return res
        .status(400)
        .json({ message: "You already gave feedback for this artist" });
    }

    const insertQuery =
      "INSERT INTO user_to_artist_feedback (userId, artistId, rating, comment) VALUES (?, ?, ?, ?)";
    db.query(insertQuery, [userId, artistId, rating, comment], (err, result) => {
      if (err) {
        console.error("DB ERROR:", err);
        return res.status(500).json({ message: "Error saving feedback" });
      }
      res.status(201).json({ message: "Feedback saved successfully" });
    });
  });
});



// artist feedback route
app.get("/api/artist-feedback", verifyToken, (req, res) => {
  const artistId = req.artistId; // set in artistVerifyToken middleware

  const query = `
    SELECT f.id, f.userId, f.comment, f.rating, f.reply, u.full_name AS userName, f.createdAt
    FROM user_to_artist_feedback f
    JOIN users u ON f.userId = u.id
    WHERE f.artistId = ?
    ORDER BY f.createdAt DESC
  `;

  db.query(query, [artistId], (err, feedbacks) => {
    if (err) {
      console.error("DB ERROR:", err);
      return res.status(500).json({ message: "Error fetching feedbacks" });
    }
    res.json(feedbacks);
  });
});

// reply to feedback
app.post("/api/reply-feedback", verifyToken, (req, res) => {
  const artistId = req.artistId;
  console.log(artistId)
  const { feedbackId, reply } = req.body;

  if (!feedbackId || !reply) {
    return res.status(400).json({ message: "Feedback ID and reply required" });
  }

  // Update only if feedback belongs to this artist
  const query =
    "UPDATE user_to_artist_feedback SET reply = ? WHERE id = ? AND artistId = ?";
  db.query(query, [reply, feedbackId, artistId], (err, result) => {
    if (err) {
      console.error("DB ERROR:", err);
      return res.status(500).json({ message: "Error replying to feedback" });
    }
    if (result.affectedRows === 0) {
      return res.status(403).json({ message: "Cannot reply to this feedback" });
    }
    res.json({ message: "Reply sent successfully" });
  });
});

app.get("/api/user-feedback-replies", userverifyToken, (req, res) => {
  const userId = parseInt(req.userId); // from JWT

  const query = `
    SELECT f.id, f.artistId, f.comment, f.rating, f.reply, a.artistName, f.createdAt
    FROM user_to_artist_feedback f
    JOIN artists a ON f.artistId = a.id
    WHERE f.userId = ?
    ORDER BY f.createdAt DESC
  `;

  db.query(query, [userId], (err, feedbacks) => {
    if (err) {
      console.error("DB ERROR:", err);
      return res.status(500).json({ message: "Error fetching feedbacks" });
    }
    res.json(feedbacks);
  });
});

app.post("/feedback", (req, res) => {
  console.log(req.body)
  const {name, email,subject,message}=req.body
  sql = "insert into contact_us(name, email, subject, message) values(?,?,?,?)"
  db.query(sql, [name, email,subject,message], (err) => {
    if (err) {
      console.log(err)
      return res.status(400).json({ msg: "database issue " });
    } 
    else {
      return res.status(200).json({ msg: "Thank you for giving your valueble time" });
    }
  })
})

app.get('/feedbacks', verifyAdmin, (req, res) => {
  const sql = 'SELECT * FROM contact_us ORDER BY created_at DESC';

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Database error' });
    }

    res.json(results); // Send feedbacks as JSON
  });
});

app.listen(5000, (error) => {
    if (error) console.log(error);
    else console.log("Using port 5000 ");
  });
  