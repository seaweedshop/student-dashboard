const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.registerUser = async (req, res) => {
  const { student_id, name, email, password } = req.body;

  if(!student_id || !name || !email || !password) {
    return res.status(400).json({
      message: "All fields are required student_id, name, email and password",
    });
  }

  try {

    const checkSql =
      "SELECT * FROM users WHERE email = ? OR student_id = ?";

    db.query(checkSql, [email, student_id], async (err, result) => {

      if (err) {
        return res.status(500).json({
          message: "Database error",
        });
      }

      if (result.length > 0) {

  if (result[0].email === email) {
    return res.status(400).json({
      message: "Email already exists"
    });
  }

  if (result[0].student_id === student_id) {
    return res.status(400).json({
      message: "Student ID already exists"
    });
  }
}

      const hashedPassword =
        await bcrypt.hash(password, 10);

      const insertSql =
        "INSERT INTO users (student_id, name, email, password) VALUES (?, ?, ?, ?)";
      //user forms
      db.query(
        insertSql,
        [student_id, name, email, hashedPassword],
        (err, result) => {

          if (err) {
            return res.status(500).json({
              message: "Registration failed",
            });
          }

          res.status(201).json({
            message: "User Registered Successfully 🌸",
          });

        }
      );

    });

  } catch (error) {

    return res.status(500).json({
      message: "Server error",
    });

  }

};


exports.loginUser = (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], async (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const user = result[0];

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        student_id: user.student_id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "24h",
      }
    );

    res.json({
      message: "Login Successful",
      token,
      user: {
      id: user.id,
      student_id: user.student_id,
      name: user.name,
      email: user.email,
    },
    });
  });
};

exports.getCurrentUser = (req, res) => {

  const sql =
    "SELECT id, name, email FROM users WHERE id = ?";

  db.query(
    sql,
    [req.user.id],
    (err, result) => {

      if (err) {
        return res.status(500).json({
          message: err.message,
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      res.json(result[0]);

    }
  );
};

exports.getProfile = (req, res) => {

  const sql = `
    SELECT
      u.name,
      u.email,
      u.student_id,
      s.course,
      s.year,
      s.section
    FROM users u
    JOIN students s
      ON u.student_id = s.student_id
    WHERE u.student_id = ?
  `;

  db.query(
    sql,
    [req.user.student_id],
    (err, result) => {

      if (err)
        return res.status(500).json(err);

      res.json(result[0]);
    }
  );
};

exports.getAssignments=(req,res)=>{
  const sql="SELECT * FROM assignments WHERE student_id=? ORDER BY due_date";
  db.query(sql,[req.user.student_id],(err,result)=>{
    if(err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.getTodayTimetable = (req, res) => {
  const day = new Date().toLocaleDateString("en-US", {
    weekday: "long",
  });

  const sql = `
    SELECT subject, time_slot, room
    FROM timetable
    WHERE student_id = ? AND day = ?
    ORDER BY start_time
  `;

  db.query(sql, [req.user.student_id, day], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};