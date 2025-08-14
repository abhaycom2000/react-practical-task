import React, { useState, useContext, useEffect } from 'react';
import { UserContext } from '../Context/UserContext';
import { useNavigate, useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

const AddProductForm = () => {
    const inpuItem = [
        { label: 'Title', name: 'title', type: 'text', required: true },
        { label: 'Price', name: 'price', type: 'number', required: true },
        { label: 'Description', name: 'description', type: 'text', required: true },
        { label: 'Category', name: 'category', type: 'text', required: true },
    ]
    const { id } = useParams();
    const { createProduct, getProductById, updateProduct } = useContext(UserContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        price: '',
        description: '',
        image: '',
        category: '',
    });
    const [imageFile, setImageFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (id) {
            setLoading(true);
            getProductById(id)
                .then(product => {
                    setFormData({
                        title: product.title || '',
                        price: product.price?.toString() || '',
                        description: product.description || '',
                        image: product.image || '',
                        category: product.category || '',
                    });
                    setPreviewUrl(product.image || '');
                })
                .catch(() => toast.error('Failed to load product.'))
                .finally(() => setLoading(false));
        }
    }, [id, getProductById]);

    useEffect(() => {
        if (!imageFile) {
            return;
        }
        const objectUrl = URL.createObjectURL(imageFile);
        setPreviewUrl(objectUrl);
        return () => URL.revokeObjectURL(objectUrl);
    }, [imageFile]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            setImageFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { title, price, description, category } = formData;
        if (!title || !price || !description || !category) {
            toast.error('Please fill all required fields.');
            return;
        }

        const priceNumber = parseFloat(formData.price);
        if (isNaN(priceNumber) || priceNumber <= 0) {
            toast.error('Please enter a valid price.');
            return;
        }

        setLoading(true);
        const finalData = {
            ...formData,
            price: priceNumber,
            image: previewUrl || formData.image,
        };

        try {
            if (id) {
                await updateProduct(id, finalData);
                console.log(JSON.stringify(finalData));
                toast.success('Product updated successfully! Please check console log for details.');
                setTimeout(() => {
                    navigate('/products');
                }, 2000);
            } else {
                const created = await createProduct(finalData);
                console.log(JSON.stringify(created, null, 2));
                toast.success(`Product created successfully! Please check console log for details.`);
                setFormData({ title: '', price: '', description: '', image: '', category: '' });
                setImageFile(null)
                setPreviewUrl(null)
                setTimeout(() => {
                    navigate('/products');
                }, 2000);
            }
        } catch {
            toast.error(`Failed to ${id ? 'update' : 'create'} product.`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-6 max-w-lg mx-auto bg-white shadow-lg rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">{id ? 'Edit Product' : 'Add New Product'}</h2>
            {inpuItem.map(({ label, name, type, required }) => (
                <div key={name} className="mb-4">
                    <label htmlFor={name} className="block text-gray-700 font-medium mb-1">
                        {label}{required && ' *'}
                    </label>
                    <input
                        type={type}
                        id={name}
                        name={name}
                        value={formData[name]}
                        onChange={handleChange}
                        disabled={loading}
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-indigo-200"
                    />
                </div>
            ))}

            <label className="block text-gray-700 font-medium mb-1">Image {!id && '*'}</label>
            <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={loading}
                className="mb-4"
            />
            {previewUrl && (
                <img src={previewUrl} alt="Preview" className="mb-4 w-32 h-auto object-cover rounded" />
            )}
            <button
                type="submit"
                disabled={loading}
                className={`w-full py-2 text-white rounded ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
                    } transition`}
            >
                {loading ? (id ? 'Updating...' : 'Creating...') : (id ? 'Update Product' : 'Create Product')}
            </button>
            <ToastContainer />
        </form>
    );
};

export default AddProductForm;
