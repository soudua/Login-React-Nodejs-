import { useState } from 'react';
import { setTokens } from './auth';
import { useNavigate } from 'react-router-dom';


function Login() {
  const [result, setResult] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  async function AddUser() {
    if (!username.trim() || !password.trim()) {
      setResult("Username and password are required for Registration.");
      return;
    }
    try {
      const response = await fetch('http://localhost:4000/add-user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password, isAdmin }),
      });

      const data = await response.json();

      if (data.success) {
        setResult("User added successfully!");
      } else {
        setResult("Error: " + data.error);
      }
    } catch (err) {
      setResult("Network error: " + err.message);
    }
  }

  async function DeleteUser() {
    if (!username.trim() || !password.trim()) {
      setResult("Username and Password are required for Delete.");
      return;
    }
    try {
      const response = await fetch('http://localhost:4000/delete-user', {
        method: 'POST',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify({ username, password }),

      });

      const data = await response.json();

      if (data.success) {
        setResult("User Delete was successful.");
      }

    } catch (err) {
      setResult("Network error: " + err.message);
    }
  }

  async function LoginUser() {
    try {
      const response = await fetch('http://localhost:4000/login-user', {
        method: 'POST',
        headers: {
          'Content-Type' : 'application/json',
        },
        body: JSON.stringify({ username, password, isAdmin }),
      });

      const data = await response.json();
      if (data.success) {
        setTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken, isAdmin: data.isAdmin });
        setResult("Login Successful!");
        setTimeout(() => navigate('/pagemain'), 1000);
      } else {
        setResult("Login Failed! Error: " + data.error);
      }

    } catch (err) {
      setResult("Network error: " + err.message);
    }
  }

  return (
    <div className='flex items-center justify-center min-h-screen w-screen'>
      <div className='flex justify-center items-center flex-col gap-10 w-[500px] border-2 border-amber-400 shadow-2xl h-[390px] rounded-3xl bg-amber-200'>
        <div className='flex flex-col gap-3 h-[160px]'>
          <div className='flex flex-col gap-2'>
            <p>Username</p>
            <input 
              type="text" 
              placeholder="Username" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              className='w-[300px] h-[50px] rounded-2xl border-2 border-black bg-white'
            />
          </div>

          <div className='flex flex-col gap-2'>
            <p>Password</p>
            <input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className='w-[300px] h-[50px] rounded-2xl border-2 border-black bg-white'
            />
          </div>
        </div>
        <div className='flex flex-row gap-5'> 
          <div>
            <button 
              className='w-[100px] h-[50px] rounded-2xl border-4 border-white bg-amber-400 text-white text-xl font-bold hover:bg-amber-500 hover:border-amber-500' 
              onClick={AddUser}
            >
              Register
            </button>
          </div>
          <div>
            <button className='w-[100px] h-[50px] rounded-2xl border-4 border-white bg-red-400 text-white text-2xl font-bold hover:bg-red-500 hover:border-red-500' onClick={DeleteUser}>Delete</button>
          </div>
          <div>
            <button className='w-[100px] h-[50px] rounded-2xl border-4 border-white bg-green-400 text-white text-2xl font-bold hover:bg-green-500 hover:border-green-500' onClick={LoginUser}>Login</button>
          </div>
        </div>
         <div className='flex flex-col items-center'>
            <p className='text-gray-700 font-bold'>Authentication</p>
            <input  type="checkbox"
  checked={isAdmin}
  onChange={(e) => setIsAdmin(e.target.checked)} className='w-[20px] h-[20px]' />
            </div>
        {result && <p className="text-lg font-semibold">{result}</p>}
      </div>
    </div>
  );
}

export default Login;

