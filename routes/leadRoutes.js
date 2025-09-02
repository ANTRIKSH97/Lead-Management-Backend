import express from "express";
import { createLead, getLeads, getLeadById, deleteLead, updateLead } from "../controllers/leadController.js";

const router = express.Router();

router.post("/", createLead);     
router.get("/", getLeads);         
router.get("/:id", getLeadById);    
router.delete("/:id", deleteLead);
router.put("/:id", updateLead); 

export default router;
