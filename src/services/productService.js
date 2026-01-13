import api from './api'

export const productService = {
    getAll: async (limit = 10, skip = 0) => {
        const response = await api.get(`/products?limit=${limit}&skip=${skip}`)
        return response.data
    },

    getById: async (id) => {
        const response = await api.get(`/products/${id}`)
        return response.data
    },

    create: async (data) => {
        const response = await api.post('/products/add', data)
        return response.data
    },

    update: async (id, data) => {
        // DummyJSON uses PUT for updates
        const response = await api.put(`/products/${id}`, data)
        return response.data
    },

    delete: async (id) => {
        const response = await api.delete(`/products/${id}`)
        return response.data
    }
}
