import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUp, X } from "lucide-react";
import { askAria } from "@/lib/server-fns";
import { ARIA_CHIPS } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const CHIP_ROUTES = {
  "compare rooms": "/rooms",
  "book a stay": "/rooms",
  "open book page": "/reserve",
  "see facilities": "/facilities",
  "open contact page": "/contact",
  contact: "/contact",
};

const GREETING = {
  id: "greeting",
  role: "aria",
  text: "Hello, I'm Aria. Ask me about the places to stay, the attractions, the food, the learning programmes or how SEED saves energy and water.",
  chips: ARIA_CHIPS,
};

export default function AriaWidget() {
  const [open, setOpen] = useState(false);
}