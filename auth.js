const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const db = require("./db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");





app.get("/api/users", (request, response) => {
  db.query("SELECT * FROM users", (error, results) => {
    if (error) {
      console.error("Database error:", error);
      return response.status(500).json({ message: "Server internal error" });
    }
    response.status(200).json(results); // return database
  });
});