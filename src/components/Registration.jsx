import React, { useState } from 'react'
import { Login } from './Login'
import { Label } from './Label'

export const Registration = () => {
  const [loading, setLoading] = useState(false)
  const [login, setLogin] = useState(false)
  const [errMsg, setErrMsg] = useState('')
  const handleRegistration = (e) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.target)
    const {firstName, lastName, email, password} = Object.fromEntries(formData)
  }
  return (
    <div>
      {login ? <Login setLogin={setLogin}/> : (
       <div>
         <form action="handleRegistration" className='max-w-5xl mx-auto pt-10 px-10 lg:px-0'>
        <div className='border-b border-white/20 pb-5'>
          <h2 className='text-lg uppercase font-semibold leading-7'>Registration Form</h2>
          <p className='text-sm mt-1 leading-6 text-gray-400'>You need to provide required information to get registered with us.</p>
        </div>

        <div className='border-b border-white/20 pb-5'>
          <div className='mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6'>
            <div>
             <Label htmlFor='firstName' title='First Name'/>
              <input type="text" name='firstName' className='block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 outline-none ring-inset ring-white/10 focus:ring-2 focus:ring-indigo-500 sm:text-sm sm:leading-6 px-4 mt-2' />
            </div>

            <div>
             <Label htmlFor='lastName' title='Last Name'/>
              <input type="text" name='lastName' className='block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 outline-none ring-inset ring-white/10 focus:ring-2 focus:ring-indigo-500 sm:text-sm sm:leading-6 px-4 mt-2' />
            </div>

            <div className='md:col-span-2'>
             <Label htmlFor='email' title='Email'/>
              <input type="email" name='email' className='block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 outline-none ring-inset ring-white/10 focus:ring-2 focus:ring-indigo-500 sm:text-sm sm:leading-6 px-4 mt-2' />
            </div>

            <div className='md:col-span-2'>
             <Label htmlFor='password' title='  Password'/>
              <input type="password" name='password' className='block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 outline-none ring-inset ring-white/10 focus:ring-2 focus:ring-indigo-500 sm:text-sm sm:leading-6 px-4 mt-2' />
            </div>

          </div>
        </div>
        <p className='mt-5 bg-white/90 text-red-600 text-center py-1 rounded-md tracking-wide font-semibold'>Error message will go here</p>
        <button className='mt-5 bg-indigo-700 w-full py-2 uppercase text-base font-bold tracking-wide rounded-md text-gray-300 hover:bg-indigo-600 duration-200'>Send</button>
      </form>
      <p className='text-sm leading-6 text-gray-400 text-center py-6'>Already have an Account? 
        <button onClick={() => setLogin(true)} className='text-gray-200 font-semibold underline underline-offset-2 decoration-[1px] hover:text-white duration-200'>
          Login</button></p>
       </div>
       ) }
    </div>
  )
}
