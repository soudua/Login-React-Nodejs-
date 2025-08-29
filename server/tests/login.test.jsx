import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Login from "../../client/src/Login";
import { BrowserRouter } from "react-router-dom";


// Mock useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

//Mock fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ success: true }),
  })
);

//Mock localstorage
beforeEach(() => {
  localStorage.clear();
  jest.clearAllMocks();
});

// Helper function to render the Login component
function renderLogin() {
  return render(
    <BrowserRouter>
      <Login />
    </BrowserRouter>
  );
}

describe("Login Component", () => {
    test("show error if username/password are missing", () => {
        renderLogin();

        fireEvent.click(screen.getByText("Register"));

        expect(screen.getByText("Username and password are required for Registration.")).toBeInTheDocument();
    });

    test("Successful registration", async () => {
        renderLogin();

        fireEvent.change(screen.getByLabelText("Username:"), { target: { value: "newuser" } });
        fireEvent.change(screen.getByLabelText("Password:"), { target: { value: "newpassword"}});
        fireEvent.click(screen.getByLabelText("Register"));

        await waitFor(() => {
            expect(screen.getByText("User added successfully!")).toBeInTheDocument();
        });
    });

    test("show error if username/password are missing for delete", async () => {
        fetch.mockResolvedValueOnce({
            json: async () => ({ success: true }),
        });
        renderLogin();

    fireEvent.change(screen.getByLabelText("Username:"), { target: { value: "" } });
    fireEvent.change(screen.getByLabelText("Password:"), { target: { value: "" } });
    fireEvent.click(screen.getByLabelText("Delete"));

    await waitFor(() => {
        expect(screen.getByText("Username and Password are required for Delete.")).toBeInTheDocument();
    });
    });

    test("Successful deletion", async () => {
        fetch.mockResolvedValueOnce({
            json: async () => ({ success: true }),
        });
        renderLogin();

        fireEvent.change(screen.getByLabelText("Username:"), { target: { value: "newuser" } });
        fireEvent.change(screen.getByLabelText("Password:"), { target: { value: "newpassword"}});
        fireEvent.click(screen.getByLabelText("Delete"));

        await waitFor(() => {
            expect(screen.getByText("User Delete was successful.")).toBeInTheDocument();
        });
    });

    test("Test Login without any credentials", async () => {
        renderLogin();

        fireEvent.change(screen.getByLabelText("Username:"), { target: { value: "" } });
        fireEvent.change(screen.getByLabelText("Password:"), { target: { value: ""}});
        fireEvent.click(screen.getByLabelText("Login"));

        await waitFor(() => {
            expect(screen.getByText("Username and password are required for Login.")).toBeInTheDocument();
        });
    });

    test("Create User to test Login", async () => {
        fetch.mockResolvedValueOnce({
            json: async () => ({ success: true }),
        });
        renderLogin();

        fireEvent.change(screen.getByLabelText("Username:"), { target: { value: "testuser" } });
        fireEvent.change(screen.getByLabelText("Password:"), { target: { value: "testpassword"}});
        fireEvent.click(screen.getByLabelText("Register"));

        await waitFor(() => {
            expect(screen.getByText("User added successfully!")).toBeInTheDocument();
        });
    });

    test("Login with existing user", async () => {
        fetch.mockResolvedValueOnce({
            json: async () => ({ success: true }),
        });
        renderLogin();

        fireEvent.change(screen.getByLabelText("Username:"), { target: { value: "testuser" } });
        fireEvent.change(screen.getByLabelText("Password:"), { target: { value: "testpassword"}});
        fireEvent.click(screen.getByLabelText("Login"));

        await waitFor(() => {
            expect(screen.getByText("Login successful!")).toBeInTheDocument();
        });
    });

});
