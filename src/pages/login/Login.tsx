import React, { useState} from 'react'
import { useShoppingCartContext } from '../../context/ShoppingCartContext'

function Login() {

  const { handleLogin } = useShoppingCartContext()

  const [user, setUser] = useState({
    username: "",
    password: ""
  })

  const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=> {
    const{name,value}= e.target;

    setUser({
      ...user,
      [name] : value,
    });
  };

   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleLogin(user.username, user.password);
    };

    return (
        <div dir="rtl" className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4">
            <form
                onSubmit={handleSubmit}
                className="bg-white w-full max-w-md p-6 sm:p-8 rounded-xl shadow-md"
            >
                <h1 className="text-2xl font-bold text-center mb-2">
                    ورود به حساب کاربری
                </h1>

                <p className="text-gray-500 text-center mb-6">
                    به فروشگاه نیا خوش آمدید
                </p>

                <label className="block mb-2" htmlFor="username">
                    نام کاربری
                </label>

                <input
                    id="username"
                    name="username"
                    type="text"
                    value={user.username}
                    onChange={handleChange}
                    placeholder="نام کاربری آزمایشی"
                    required
                    className="w-full border rounded-lg p-3 mb-4 outline-none focus:border-gray-900"
                />

                <label className="block mb-2" htmlFor="password">
                    رمز عبور
                </label>

                <input
                    id="password"
                    name="password"
                    type="password"
                    value={user.password}
                    onChange={handleChange}
                    placeholder="رمز عبور آزمایشی"
                    required
                    className="w-full border rounded-lg p-3 mb-6 outline-none focus:border-gray-900"
                />

                <button
                    type="submit"
                    className="w-full bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors"
                >
                    ورود
                </button>

                <p className="text-xs text-gray-500 text-center mt-4">
                    نسخه نمایشی؛ لطفاً اطلاعات واقعی وارد نکنید.
                </p>
            </form>
        </div>
    );
}

export default Login;
