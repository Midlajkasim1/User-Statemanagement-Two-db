import { Request, Response } from "express";
import * as adminService from "../services/admin.service";

export const getUsers = async (req: Request, res: Response): Promise<void> => {
  try {
        const search = req.query.search?.toString() || "";
    const users = await adminService.listUsers();
    res.json({ users });
  } catch (error) {
    res.status(500).json({ msg: "Error fetching users" });
  }
};


export const updateUser = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ msg: "Name and email required" });

    const updatedUser = await adminService.updateUser(id, { name, email });
    res.json({ msg: "User updated", user: updatedUser });
  } catch (err: any) {
    console.error("Update user error:", err.message || err);
    res.status(500).json({ msg: err.message || "Failed to update user" });
  }
};


export const deleteUser = async (req:Request, res:Response) => {
  try {
    const id = Number(req.params.id);
    await adminService.deleteUser(id);
    res.json({ msg: "User deleted" });
  } catch (err) {
    res.status(500).json({ msg:"Failed to delete user" });
  }
};