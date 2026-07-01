import React from 'react'

const HeaderComponent = () => {
  return (
    <div>
        <header className='bg-dark text-white text-center py-3 mb-4'>
            <nav className='navbar navbar-expand-lg navbar-dark'>
                <div className='container'>
                    <a className='navbar-brand' href='/'>
                        Band Management Application
                    </a>
                </div>
            </nav>
        </header>
    </div>
  )
}

export default HeaderComponent