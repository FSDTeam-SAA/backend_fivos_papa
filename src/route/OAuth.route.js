import express from "express";
import {
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

  googleAuth,
  googleCallback,
  facebookAuth,
  facebookCallback,
} from "../controller/OAuth.controller.js";

const router = express.Router();

// Google
router.get("/google", googleAuth);
router.get("/google/callback", googleCallback);

// Facebook
router.get("/facebook", facebookAuth);
router.get("/facebook/callback", facebookCallback);

export default router;
