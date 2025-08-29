import { useState } from 'react';
import { authFetch, clearTokens } from './auth';
import './App.css';
import { useNavigate } from 'react-router-dom';



function App() {
  const [result, setResult] = useState(null);
  const [products, setProducts] = useState([]);
  const [showProducts, setShowProducts] = useState(false);
  const isAdmin = localStorage.getItem("isAdmin") === 'true'; //admin control
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productUrl, setProductUrl] = useState("");

  const navigate = useNavigate();

   
  async function DeleteProduct() {
    if (!productName.trim() || !productPrice.trim() || !productDescription.trim()) {
        setResult("All Product Fields are required.");
        return;
    }
    try {
    const response = await authFetch('http://localhost:4000/delete-product', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify({ name: productName, price: productPrice, description: productDescription }),
        });
        const data = await response.json();
        
        if (data.success) {
            setResult("Product Delete was successful.");
        } else {
            setResult("Error: " + data.error);
        }

    } catch (err) {
        setResult("Network error: " + err.message);
    }
}




  async function AddProduct() {
    if (!productName.trim() || !productPrice.trim() || !productDescription.trim() || !productUrl.trim()) {
      setResult("All product fields are required.");
      return;
    }
    try {
    const response = await authFetch('http://localhost:4000/add-product', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
  body: JSON.stringify({ name: productName, price: productPrice, description: productDescription, productUrl: productUrl }),
      });

      const data = await response.json();

      if (data.success) {
        setResult("Product added successfully!");
      } else {
        setResult("Error: " + data.error);
      }
    } catch (err) {
      setResult("Network error: " + err.message);
    }
  }

   

  async function toggleShowProducts() {
    if (!showProducts) {
      try {
    const response = await authFetch('http://localhost:4000/show-products');
        const data = await response.json();
        if (data.success) {
          setProducts(data.products);
          setResult("Products fetched successfully!");
        } else {
          setResult("Error: " + data.error);
        }
      } catch (err) {
        setResult("Network error: " + err.message);
      }
      setShowProducts(true);
    } else {
      setShowProducts(false);
    }
  }


  async function Logout() {
  clearTokens();
    setResult("Logout Successful!");
    setTimeout(() => navigate('/'), 1000);
  }


  // Add this handler in your component
const handleFileChange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const formData = new FormData();
  formData.append('file', file);

  const response = await authFetch('http://localhost:4000/upload', {
    method: 'POST',
    body: formData,
  });
  const data = await response.json();
  if (data.success) {
    setProductUrl(data.productUrl); // Use the returned URL for your product
  } else {
    setResult(data.error);
  }
};

  return (
    
  <div className='flex justify-center items-center h-full flex-col gap-10'>
    <button className='w-[300px] h-[70px] rounded-2xl border-2 bg-orange-400 font-bold text-white hover:bg-orange-500' onClick={Logout}>Logout</button>
      {result && <p className="text-lg font-semibold">{result}</p>}
      <div>
        <button
          className='w-[200px] h-[80px] rounded-2xl bg-green-400 text-white text-2xl font-bold hover:bg-green-500'
          onClick={toggleShowProducts}
        >
          {showProducts ? 'Hide Products' : 'Show All Products'}
        </button>
      </div>
      <div>
  <p className='text-lg font-semibold text-white'>Upload Image File</p>
  <input
    type="file"
    accept="image/*"
    onChange={handleFileChange}
    className='w-[210px] h-[50px] rounded-full border-2 border-blue-300 bg-blue-200 hover:bg-blue-400'
  />
</div>
      {/* Show products list */}
      {showProducts && products.length > 0 && (
        <div className="w-[500px] bg-white rounded-3xl mt-4 p-4">
          <h2 className="text-xl font-bold mb-2">All Products</h2>
          {products.map((product, idx) => (
            <div key={idx} className="border-b border-gray-200 py-2">
              <div><strong>Name:</strong> {product.name}</div>
              <div><strong>Price:</strong> {product.price}</div>
              <div><strong>Description:</strong> {product.description}</div>
              {product.productUrl && (
                <div>
                  <img src={product.productUrl} alt={product.name} className="w-[100px] h-[100px] object-cover mt-2" />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      <div>
    {isAdmin ? (
      <div className='w-[450px] h-[500px] bg-amber-300 border-4 border-white hover:border-amber-500 rounded-3xl flex flex-col justify-center items-center gap-5'>
        <div>
          <p>Product Name</p>
          <input
            type="text"
            placeholder="Product Name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className='w-[300px] h-[50px] rounded-2xl border-2 border-black'
          />
        </div>
        <div>
          <p>Product Price</p>
          <input
            type="number"
            placeholder="Product Price"
            value={productPrice}
            onChange={(e) => setProductPrice(e.target.value)}
            className='w-[300px] h-[50px] rounded-2xl border-2 border-black'
          />
        </div>
        <div>
          <p>Product Description</p>
          <input
            type="text"
            placeholder="Product Description"
            value={productDescription}
            onChange={(e) => setProductDescription(e.target.value)}
            className='w-[300px] h-[50px] rounded-2xl border-2 border-black'
          />
        </div>
        <div>
          <p>Product Image URL</p>
          <input
            type="text"
            placeholder="Image URL"
            value={productUrl}
            onChange={(e) => setProductUrl(e.target.value)}
            className='w-[300px] h-[50px] rounded-2xl border-2 border-black'
          />
          {productUrl && (
            <img src={productUrl} alt={productName} className='w-[100px] h-[100px] object-cover mt-2' />
          )}
        </div>
        <div className='flex flex-row gap-4'>
        <div>
          <button
            className='w-[200px] h-[50px] rounded-2xl bg-blue-400 text-white text-2xl font-bold hover:bg-blue-500'
            onClick={AddProduct}
          >
            Add Product
          </button> 
        </div>

      <button className='w-[200px] h-[50px] rounded-2xl bg-red-400 text-white text-2xl font-bold hover:bg-red-500' onClick={DeleteProduct}>Delete Product</button>
       </div>
      </div>
      
    ) : (
      <div>Normal user view</div>
    )}
  </div>
    </div>
  );
}

export default App;