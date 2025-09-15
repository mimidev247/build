import React from 'react'

export const Label = ({title, htmlFor}) => {
  return (
    <label htmlFor={htmlFor} className='block text-sm font-medium leading-6 text-white'>{title}</label>
  )
}
