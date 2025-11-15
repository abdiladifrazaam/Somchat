const router = express.Router();import express from "express";

import {sendMessage,getMessageByUserId,getChatPartners,getAllContacts} from "../controller/message.controller.js";
import {protectRoute} from "../middleware/auth.middleware.js";
import {arcjetProtection} from "../middleware/arcjet.middleware.js";

router.use(arcjetProtection, protectRoute);

router.get("/contacts", getAllContacts);
router.get("/chats",  getChatPartners);
router.get("/:id",  getMessageByUserId);
router.post("/send/:id", sendMessage )

export default router;

