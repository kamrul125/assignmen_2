import { Request, Response } from "express";
import { pool } from "../db";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, age, phone, address } = req.body;

    const result = await pool.query(
      `INSERT INTO users (name, email, age, phone, address)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [name, email, age, phone, address]
    );

    return res.status(201).json({
      message: "User created successfully",
      data: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({ error: "Error creating user" });
  }
};

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM users ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Error fetching users" });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM users WHERE id=$1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Error fetching user" });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, email, age, phone, address } = req.body;

    const result = await pool.query(
      `UPDATE users SET name=$1, email=$2, age=$3, phone=$4, address=$5
       WHERE id=$6 RETURNING *`,
      [name, email, age, phone, address, id]
    );

    res.json({
      message: "User updated successfully",
      data: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({ error: "Error updating user" });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM users WHERE id=$1", [id]);

    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Error deleting user" });
  }
};
