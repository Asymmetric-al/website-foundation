"use client";

import { HelpCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const categories = [
  {
    name: "Trekking",
    detail:
      "Teahouse and camping trails from 3,210 m foothill viewpoints to 5,000 m+ passes. No technical climbing gear needed on standard treks, though long days at altitude still call for steady fitness and acclimatisation.",
  },
  {
    name: "Peak climbing",
    detail:
      "Nepal Mountaineering Association (NMA) trekking peaks around 5,500–6,500 m such as Mera Peak, Island Peak and Lobuche East. They combine a multi-day trek with roped glacier travel, crampons, ice axe and fixed lines.",
  },
  {
    name: "Expedition",
    detail:
      "Technical 6,800 m peaks and 7,000–8,849 m mountaineering objectives. We quote either Base Camp logistics or full guided climbs with high-altitude Sherpa support, permits and camp gear.",
  },
  {
    name: "Helicopter tour",
    detail:
      "Scenic high-altitude flights quoted by charter or seat sharing, subject to weather windows and Civil Aviation weight rules.",
  },
];

export const GradeGuide = () => (
  <Dialog>
    <DialogTrigger
      render={<Button variant="outline" className="grade-guide-trigger" />}
    >
      <HelpCircle size={17} aria-hidden="true" />
      How to read activities &amp; grades
    </DialogTrigger>
    <DialogContent className="grade-guide-dialog">
      <DialogHeader>
        <DialogTitle>How to read activities &amp; grades</DialogTitle>
        <DialogDescription>
          Broad difficulty labels like “Moderate” or “Difficult” only make sense
          inside their activity category. Always check daily hours, sleeping
          elevation and whether roped snow travel is involved.
        </DialogDescription>
      </DialogHeader>
      <dl className="grade-guide-list">
        {categories.map((item) => (
          <div key={item.name}>
            <dt>{item.name}</dt>
            <dd>{item.detail}</dd>
          </div>
        ))}
      </dl>
      <p className="grade-guide-note">
        <strong>Reading Moderate vs. Difficult:</strong> A “Moderate” trek means
        steady teahouse walking days; a “Moderate” peak climb still requires
        crampons, harness and cold-weather camping at high camp. Ask our
        Kathmandu team for the longest day and highest sleeping altitude on any
        route you are weighing up.
      </p>
      <DialogFooter showCloseButton />
    </DialogContent>
  </Dialog>
);
