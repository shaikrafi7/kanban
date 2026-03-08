import type { Board } from "@/types";

export const dummyBoard: Board = {
  columns: [
    {
      id: "col-1",
      title: "Backlog",
      cards: [
        { id: "card-1", title: "Research competitors", details: "Analyze top 5 competitors in the market" },
        { id: "card-2", title: "Draft requirements", details: "Document initial product requirements" },
      ],
    },
    {
      id: "col-2",
      title: "To Do",
      cards: [
        { id: "card-3", title: "Design mockups", details: "Create wireframes for main screens" },
        { id: "card-4", title: "Set up dev environment", details: "Configure local development setup" },
        { id: "card-5", title: "Create API spec", details: "Define REST API endpoints" },
      ],
    },
    {
      id: "col-3",
      title: "In Progress",
      cards: [
        { id: "card-6", title: "Implement auth", details: "Add login and registration flow" },
        { id: "card-7", title: "Build dashboard", details: "Create main dashboard layout" },
      ],
    },
    {
      id: "col-4",
      title: "Review",
      cards: [
        { id: "card-8", title: "Code review: API", details: "Review backend API implementation" },
      ],
    },
    {
      id: "col-5",
      title: "Done",
      cards: [
        { id: "card-9", title: "Project kickoff", details: "Initial team meeting completed" },
        { id: "card-10", title: "Repository setup", details: "Git repo and CI pipeline ready" },
      ],
    },
  ],
};
