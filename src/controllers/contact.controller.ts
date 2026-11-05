import { Request, Response } from "express";
import Contact from "../schema/Contact.model";

export const sendContact = async (req: Request, res: Response) => {
    const { name, email, message } = req.body || {};
    if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string"
        || !name.trim() || name.trim().length > 100
        || email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        || !message.trim() || message.trim().length > 5000) {
        res.status(400).json({ message: "Please enter your name, a valid email and a message." });
        return;
    }
    try {
        await Contact.create({ name: name.trim(), email: email.trim(), message: message.trim() });
        res.status(201).json({ message: "Your message has been sent. Thank you!" });
    } catch {
        res.status(500).json({ message: "Your message could not be sent. Please try again." });
    }
};

export const getContacts = async (req: Request, res: Response) => {
    try {
        const page = Math.max(1, Math.min(100000, Math.floor(Number(req.query.page) || 1)));
        const contacts = await Contact.find().sort({ createdAt: -1, _id: -1 })
            .skip((page - 1) * 50).limit(51).lean().exec();
        res.render("contacts", { contacts: contacts.slice(0, 50), page, hasNext: contacts.length > 50 });
    } catch {
        res.status(500).send("Messages could not be loaded. Please try again.");
    }
};
