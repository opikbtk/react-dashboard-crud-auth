export default function Navbar() {
    return (
        <header className="bg-white shadow">
            <div className="flex justify-between items-center px-6 py-4">
                <h2 className="text-xl font-semibold text-gray-800">Overview</h2>
                <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                        A
                    </div>
                    <span className="text-gray-700">Admin User</span>
                </div>
            </div>
        </header>
    )
}
