import React, { useState, useContext, useEffect } from 'react';
import { UserContext } from '../Context/UserContext';
import { FaEdit } from "react-icons/fa";
import { MdRemoveRedEye, MdDelete } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import StarRating from '../components/StarRating';
import { toast, ToastContainer } from 'react-toastify';

const Products = () => {
    const navigate = useNavigate();
    const { products, deleteProduct, fetchProducts, fetchProductsByCategory, fetchCategories } = useContext(UserContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('All');
    const [productLimit, setProductLimit] = useState(5);
    const [categories, setCategories] = useState([]);
    const [sortOrder, setSortOrder] = useState('asc');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleView = (product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setSelectedProduct(null);
        setIsModalOpen(false);
    };



    const handleDelete = (p) => {
        deleteProduct(p.id);
        toast.success(`Product with ID: ${p.id} deleted successfully!`);
        console.log(`Product deleted with ID: ${JSON.stringify(p)}`);
    };

    const filteredProducts = products.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.rating.count.toString().includes(searchTerm) ||
            p.price.toString().includes(searchTerm);
        const matchesCategory = filterCategory === 'All' || p.category === filterCategory;
        return matchesSearch && matchesCategory;
    });

    const uniqueCategories = ['All', ...new Set(products.map(p => p.category))];

    useEffect(() => {
        const init = async () => {
            const cats = await fetchCategories();
            setCategories(['All', ...cats]);
        };
        init();
    }, []);

    useEffect(() => {
        if (filterCategory === 'All') {
            fetchProducts({ sort: sortOrder, limit: productLimit });
        } else {
            fetchProductsByCategory(filterCategory);
        }
    }, [sortOrder, productLimit, filterCategory]);


    return (
        <div className="p-4 sm:p-6">
            <h2 className="text-2xl font-bold mb-4">Product Table</h2>

            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
                <input
                    type="text"
                    placeholder="Search by product..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="border border-gray-300 px-3 py-2 rounded w-full sm:w-1/2"
                />
                <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="border capitalize border-gray-300 px-3 py-2 rounded w-full sm:w-1/4"
                >
                    {uniqueCategories.map((cat, idx) => (
                        <option className='capitalize' key={idx} value={cat}>{cat}</option>
                    ))}
                </select>
                <select
                    value={productLimit}
                    onChange={(e) => setProductLimit(Number(e.target.value))}
                    className="border border-gray-300 px-2 py-2 rounded w-auto sm:w-auto"
                >
                    {[5, 10, 15, 20].map(limit => (
                        <option key={limit} value={limit}>
                            Show {limit}
                        </option>
                    ))}
                </select>
                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="border border-gray-300 px-3 py-2 rounded w-full sm:w-auto"
                >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                </select>
                <button
                    onClick={() => navigate('/products/add')}
                    className="bg-blue-500 text-white px-2 py-2 rounded w-full sm:w-auto"
                >
                    Add Product
                </button>
            </div>


            {/* Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border">
                    <thead>
                        <tr>
                            <th className="border px-4 py-2">Image</th>
                            <th className="border px-4 py-2">Title</th>
                            <th className="border px-4 py-2">Price</th>
                            <th className="border px-4 py-2">Description</th>
                            <th className="border px-4 py-2">Category</th>
                            <th className="border px-4 py-2">Rating</th>
                            <th className="border px-4 py-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map((p, index) => (
                            <tr key={index} className="text-sm">
                                <td className="border px-4 py-2">
                                    <img src={p.image} alt={p.title} className="w-12 h-12 object-contain" />
                                </td>
                                <td className="border px-4 py-2">{p.title}</td>
                                <td className="border px-4 py-2">₹{p.price}</td>
                                <td className="border px-4 py-2 truncate max-w-xs">{p.description}</td>
                                <td className="border px-4 py-2">{p.category}</td>
                                <td className="border px-4 py-2">{p.rating?.count}</td>
                                <td className="border px-4 py-2">
                                    <div className="flex gap-2">
                                        <button onClick={() => handleView(p)} className="bg-green-500 text-white p-2 rounded"><MdRemoveRedEye /></button>
                                        <button onClick={() => navigate(`/products/update/${p.id}`)} className="bg-blue-500 text-white p-2 rounded"><FaEdit /></button>
                                        <button onClick={() => handleDelete(p)} className="bg-red-500 text-white p-2 rounded"><MdDelete /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {isModalOpen && selectedProduct && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-lg shadow-lg relative">
                        <button
                            onClick={closeModal}
                            className="absolute top-2 right-2 text-gray-500 hover:text-black text-xl"
                        >
                            &times;
                        </button>
                        <h2 className="text-xl font-semibold mb-4">{selectedProduct.title}</h2>
                        <img
                            src={selectedProduct.image}
                            alt={selectedProduct.title}
                            className="w-32 h-32 object-contain mx-auto mb-4"
                        />
                        <p><strong>Price:</strong> ₹{selectedProduct.price}</p>
                        <p><strong>Category:</strong> {selectedProduct.category}</p>
                        <StarRating rating={selectedProduct.rating.rate} />
                        <p><strong>Rating:</strong> {selectedProduct.rating?.count}</p>
                        <p><strong>Description:</strong></p>
                        <p className="text-sm text-gray-700">{selectedProduct.description}</p>
                    </div>
                </div>
            )}
            <ToastContainer />
        </div>
    );
};

export default Products;
