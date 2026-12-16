import { Outlet } from 'react-router'

import Header from './Header'
import Footer from './Footer'

function MainLayout() {
    return (
        <div className="min-h-screen flex flex-col">

            <Header />

            <div className="flex-1">
                <Outlet />
            </div>

            <Footer />

        </div>
    )
}

export default MainLayout