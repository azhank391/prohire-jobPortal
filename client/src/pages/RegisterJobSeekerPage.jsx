import Reac,{useState} from "react";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
const SignupForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPasswword: '',
    role: 'User'
  });
  const handleSubmit = async (e) => {  // Add async here
  e.preventDefault();
  
  if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match!");
    return;
  }
  
  try {
    const response = await fetch('http://localhost:3000/auth/register', {  // Add await here
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });
    
    const data = await response.json();
    
    if(response.ok) {
      alert("Registration successful!");
      window.location.href = "/";
    } else {
      alert("Registration failed: " + data.message);
    }
  } catch (error) {
    console.error("Registration error:", error);
    alert("Something went wrong. Please try again.");
  }
};
const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

  return (
    <>
    <Header />
    <div className="bg-gradient-to-br from-white to-purple-100 min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">

        {/* Step Indicator */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center">1</div>
            <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center">2</div>
          </div>
        </div>

        {/* Step 1 */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-center">Create Your Account</h2>
          <p className="text-center text-gray-500 mb-6">Basic information to get started</p>
          <div className="grid grid-cols-2 gap-4">
            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" className="border p-3 rounded-lg w-full" />
            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" className="border p-3 rounded-lg w-full" />
          </div>
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" className="border p-3 rounded-lg w-full" />
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" className="border p-3 rounded-lg w-full" />
          <div className="grid grid-cols-2 gap-4">
            <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Password" className="border p-3 rounded-lg w-full" />
            <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm Password" className="border p-3 rounded-lg w-full" />
          </div>
          <button onClick={handleSubmit} className="bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 w-full rounded-lg mt-4">Create Account</button>
          <div className="flex items-center justify-center gap-4 mt-4">
            <button className="border px-4 py-2 rounded-lg flex items-center gap-2">
              <img src="https://img.icons8.com/ios-filled/24/000000/google-logo.png" alt="Google" /> Google
            </button>
            <button  className="border px-4 py-2 rounded-lg flex items-center gap-2">
              <img src="https://img.icons8.com/ios-filled/24/000000/linkedin.png" alt="LinkedIn" /> LinkedIn
            </button>
          </div>
          <p className="text-center text-sm text-gray-500 mt-4">Don't have an account? <a href="#" className="text-purple-600 font-medium">Sign up</a></p>
        </div>

        {/* Divider */}
        <div className="border-t my-10"></div>

        {/* Step 2 */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-center">Create Your Account</h2>
          <p className="text-center text-gray-500 mb-6">Professional details to enhance your profile</p>
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="Current Job Title" className="border p-3 rounded-lg w-full" />
            <select className="border p-3 rounded-lg w-full text-gray-500">
              <option>Select experience</option>
            </select>
          </div>
          <input type="text" placeholder="Location" className="border p-3 rounded-lg w-full" />
          <input type="text" placeholder="Key Skills" className="border p-3 rounded-lg w-full" />

          <div>
            <label className="block mb-1 text-sm text-gray-500">Resume/CV (Optional)</label>
            <input type="file" className="w-full border p-2 rounded-lg" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input type="url" placeholder="LinkedIn Profile" className="border p-3 rounded-lg w-full" />
            <input type="url" placeholder="GitHub Profile" className="border p-3 rounded-lg w-full" />
          </div>
          <input type="url" placeholder="Portfolio Website" className="border p-3 rounded-lg w-full" />
          <textarea placeholder="Professional Bio" className="border p-3 rounded-lg w-full h-28"></textarea>

          <div className="border p-4 rounded-xl bg-gray-50 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <select className="border p-3 rounded-lg w-full text-gray-500">
                <option>Select job type</option>
              </select>
              <select className="border p-3 rounded-lg w-full text-gray-500">
                <option>Select salary range</option>
              </select>
            </div>
            <label className="inline-flex items-center">
              <input type="checkbox" className="form-checkbox mr-2" />
              Open to remote work opportunities
            </label>
          </div>

          <div className="space-y-2">
            <label className="inline-flex items-center">
              <input type="checkbox" className="form-checkbox mr-2" />
              I agree to the <a href="#" className="text-purple-600">Terms of Service</a> and <a href="#" className="text-purple-600">Privacy Policy</a>
            </label>
            <label className="inline-flex items-center">
              <input type="checkbox" className="form-checkbox mr-2" />
              I want to receive job alerts and career updates via email
            </label>
          </div>

          <div className="flex justify-between">
            <button className="border py-2 px-4 rounded-lg">Previous</button>
            <button className="bg-gradient-to-r from-purple-500 to-purple-600 text-white py-2 px-6 rounded-lg">Create Account</button>
          </div>
        </div>

      </div>
    </div>
    <Footer />
    </>
  );
};

export default SignupForm;
