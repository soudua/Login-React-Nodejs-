import { render, screen } from "@testing-library/react";
import Pagemain from "../../client/src/pagemain";
import { BrowserRouter } from "react-router-dom";

// Mock localStorage before each test
beforeEach(() => {
  localStorage.setItem("token", "test-token");
});

// Optionally mock fetch if pagemain fetches data
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ /* mock data */ }),
  })
);

function renderPagemain() {
  return render(
    <BrowserRouter>
      <Pagemain />
    </BrowserRouter>
  );
}

describe("Pagemain Component", () => {
  test("renders correctly", () => {
    renderPagemain();
    expect(screen.getByText("Pagemain")).toBeInTheDocument();
  });

   test("show error if parameters are missing to add Product", () => {
          renderPagemain();

          fireEvent.click(screen.getByText("Add Product"));

          expect(screen.getByText("All product fields are required.")).toBeInTheDocument();
      });
    test("Add a product", () => {
          renderPagemain();
          fireEvent.change(screen.getByLabelText("Product Name"), { target: { value: "Vintage Denim Jacket" } });
          fireEvent.change(screen.getByLabelText("Product Price"), { target: { value: "90"}});
          fireEvent.change(screen.getByLabelText("Product Description"), { target: { value: "Classic denim jacket with vintage wash"}});
          fireEvent.change(screen.getByLabelText("Product Image URL"), { target: { value: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"}});
          fireEvent.click(screen.getByLabelText("Add Product"));
          expect(screen.getByText("Product added successfully!")).toBeInTheDocument();
      });
    test("Show the products", () => {
          renderPagemain();
          fireEvent.click(screen.getByLabelText("Show All Products"));
          expect(screen.getByText("Products fetched successfully!")).toBeInTheDocument();
      });

    test("Delete a product", () => {
          renderPagemain();
          fireEvent.click(screen.getByLabelText("Delete Product"));
          expect(screen.getByText("Product deleted successfully!")).toBeInTheDocument();
      });
});
