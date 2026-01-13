import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Package, LogOut } from 'lucide-react'
import clsx from 'clsx'

export default function Sidebar() {
    const location = useLocation()

    const links = [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'Products', path: '/products', icon: Package },
    ]

    return (
        <div className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
            <div className="p-6">
                <h1 className="text-2xl font-bold">AdminPanel</h1>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-2">
                {links.map((link) => {
                    const Icon = link.icon
                    const isActive = location.pathname === link.path
                    return (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={clsx(
                                'flex items-center px-4 py-3 rounded-lg transition-colors',
                                isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                            )}
                        >
                            <Icon className="w-5 h-5 mr-3" />
                            {link.name}
                        </Link>
                    )
                })}
            </nav>

            <div className="p-4 border-t border-gray-800">
                <button className="flex items-center w-full px-4 py-2 text-gray-400 hover:text-white transition-colors">
                    <LogOut className="w-5 h-5 mr-3" />
                    Logout
                </button>
            </div>
        </div>
    )
}
