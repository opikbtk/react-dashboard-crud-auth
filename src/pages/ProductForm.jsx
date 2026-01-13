import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { productService } from '../services/productService'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { toast } from 'react-toastify'

export default function ProductForm() {
    const { id } = useParams()
    const navigate = useNavigate()
    const isEditMode = !!id

    const [formData, setFormData] = useState({
        title: '',
        price: '',
        category: ''
    })
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (isEditMode) {
            fetchProduct()
        }
    }, [id])

    const fetchProduct = async () => {
        try {
            setLoading(true)
            const data = await productService.getById(id)
            setFormData({
                title: data.title,
                price: data.price,
                category: data.category
            })
        } catch (err) {
            toast.error('Failed to fetch product details')
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            if (isEditMode) {
                await productService.update(id, formData)
                toast.success('Product updated successfully')
            } else {
                await productService.create(formData)
                toast.success('Product created successfully')
            }
            navigate('/products')
        } catch (err) {
            toast.error('Failed to save product')
            setLoading(false)
        }
    }

    if (loading && isEditMode && !formData.title) return <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div>

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6 flex items-center">
                <Link to="/products" className="text-gray-500 hover:text-gray-700 mr-4">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <h1 className="text-3xl font-bold">{isEditMode ? 'Edit Product' : 'Add New Product'}</h1>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 font-medium mb-2">Product Name</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 font-medium mb-2">Price ($)</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            required
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-gray-700 font-medium mb-2">Category</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            required
                        >
                            <option value="">Select Category</option>
                            <option value="electronics">Electronics</option>
                            <option value="jewelery">Jewelery</option>
                            <option value="men's clothing">Men's Clothing</option>
                            <option value="women's clothing">Women's Clothing</option>
                            <option value="beauty">Beauty</option>
                        </select>
                    </div>

                    <div className="flex justify-end">
                        <Link to="/products" className="bg-gray-200 text-gray-700 px-4 py-2 rounded mr-2 hover:bg-gray-300">
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50 flex items-center"
                        >
                            {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                            {isEditMode ? 'Update Product' : 'Create Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
