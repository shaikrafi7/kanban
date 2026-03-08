import { render, screen, fireEvent } from "@testing-library/react";
import { Board } from "@/components/Board";

describe("Board", () => {
  it("renders board title", () => {
    render(<Board />);
    expect(screen.getByText("Kanban Board")).toBeInTheDocument();
  });

  it("renders 5 columns with dummy data", () => {
    render(<Board />);
    expect(screen.getByText("Backlog")).toBeInTheDocument();
    expect(screen.getByText("To Do")).toBeInTheDocument();
    expect(screen.getByText("In Progress")).toBeInTheDocument();
    expect(screen.getByText("Review")).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();
  });

  it("renders cards with titles", () => {
    render(<Board />);
    expect(screen.getByText("Research competitors")).toBeInTheDocument();
    expect(screen.getByText("Project kickoff")).toBeInTheDocument();
  });

  it("adds a card when form is submitted", async () => {
    render(<Board />);
    const addButtons = screen.getAllByText("Add card");
    fireEvent.click(addButtons[0]);

    const titleInput = screen.getByPlaceholderText("Card title");
    fireEvent.change(titleInput, { target: { value: "New task" } });

    const addSubmit = screen.getByRole("button", { name: "Add" });
    fireEvent.click(addSubmit);

    expect(screen.getByText("New task")).toBeInTheDocument();
  });

  it("deletes a card when delete button is clicked", () => {
    render(<Board />);
    const cardTitle = "Research competitors";
    expect(screen.getByText(cardTitle)).toBeInTheDocument();

    const deleteButtons = screen.getAllByLabelText("Delete card");
    fireEvent.click(deleteButtons[0]);

    expect(screen.queryByText(cardTitle)).not.toBeInTheDocument();
  });

  it("renames column when title is edited", () => {
    render(<Board />);
    const backlogHeader = screen.getByText("Backlog");
    fireEvent.click(backlogHeader);

    const input = screen.getByDisplayValue("Backlog");
    fireEvent.change(input, { target: { value: "New Backlog" } });
    fireEvent.blur(input);

    expect(screen.getByText("New Backlog")).toBeInTheDocument();
  });
});
