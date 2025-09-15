import React from 'react'
import { Label } from './Label'
import axios from 'axios';

export const Login = ({ setLogin }) => {
  const [email, setEmail] = React.useState('');
  const [pwd, setpwd] = React.useState('');

  const payload = {
    email: email,
    password: pwd
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('https://lightcyan-rabbit-195320.hostingersite.com/login', payload);
      console.log(response);
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div>
      <form action="handleRegistration" onSubmit={handleLogin} className='max-w-5xl mx-auto pt-10 px-10 lg:px-0'>
        <div className='border-b border-white/20 pb-5'>
          <h2 className='text-lg uppercase font-semibold leading-7'>Sign In</h2>
          <p className='text-sm mt-1 leading-6 text-gray-400'>Please sign in to continue</p>
        </div>

        <div className='border-b border-white/20 pb-5'>
          <div className='mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6'>

            <div className='md:col-span-2'>
              <Label htmlFor='email' title='Email' />
              <input type="email" name='email' value={email} onChange={(e)=> setEmail(e.target.value)} className='block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 outline-none ring-inset ring-white/10 focus:ring-2 focus:ring-indigo-500 sm:text-sm sm:leading-6 px-4 mt-2' />
            </div>

            <div className='md:col-span-2'>
              <Label htmlFor='password' title='  Password' />
              <input type="password" name='password' value={pwd} onChange={(e)=> setpwd(e.target.value)} className='block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 outline-none ring-inset ring-white/10 focus:ring-2 focus:ring-indigo-500 sm:text-sm sm:leading-6 px-4 mt-2' />
            </div>

          </div>
        </div>
        <p className='mt-5 bg-white/90 text-red-600 text-center py-1 rounded-md tracking-wide font-semibold'>Error message will go here</p>
        <button className='mt-5 bg-indigo-700 w-full py-2 uppercase text-base font-bold tracking-wide rounded-md text-gray-300 hover:bg-indigo-600 duration-200'>Login</button>
      </form>
      <p className='text-sm leading-6 text-gray-400 text-center py-6'>Don't have an Account?
        <button onClick={() => setLogin(false)} className='text-gray-200 font-semibold underline underline-offset-2 decoration-[1px] hover:text-white duration-200'>
          Register</button></p>
    </div>
  )
}


