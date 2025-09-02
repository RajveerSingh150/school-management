CREATE DATABASE schoolDB;
USE schoolDB;

CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  contact VARCHAR(15),
  image TEXT,
  email_id TEXT
);
