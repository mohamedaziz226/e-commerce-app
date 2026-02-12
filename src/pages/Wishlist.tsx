import { Header, SideBar, Shopping, LeftBtn, Footer } from '../components/components';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Type pour un produit dans la wishlist
interface WishlistItem {
    id: number;
    name: string;
    price: number;
    oldPrice?: number;
    image: string;
    category: string;
    inStock: boolean;
    rating: number;
}

const Wishlist = () => {
    const navigate = useNavigate();
    
    // État initial avec quelques produits d'exemple (remplacez par vos données réelles)
    const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([
        {
            id: 1,
            name: "MacBook Pro M3 14\"",
            price: 1999.99,
            oldPrice: 2299.99,
            image: "🖥️",
            category: "Technology",
            inStock: true,
            rating: 4.8
        },
        {
            id: 2,
            name: "Sony PlayStation 5",
            price: 499.99,
            image: "🎮",
            category: "Video Games",
            inStock: true,
            rating: 4.9
        },
        {
            id: 3,
            name: "Nike Air Max 2024",
            price: 159.99,
            oldPrice: 189.99,
            image: "👟",
            category: "Sports",
            inStock: false,
            rating: 4.5
        },
        {
            id: 4,
            name: "Dell XPS 15 Laptop",
            price: 1599.99,
            image: "💻",
            category: "Informatic",
            inStock: true,
            rating: 4.7
        }
    ]);

    // Fonction pour retirer un produit de la wishlist
    const removeFromWishlist = (id: number) => {
        setWishlistItems(wishlistItems.filter(item => item.id !== id));
    };

    // Fonction pour ajouter au panier
    const addToCart = (item: WishlistItem) => {
        console.log('Added to cart:', item);
        // Implémenter votre logique d'ajout au panier ici
        alert(`${item.name} ajouté au panier !`);
    };

    // Fonction pour tout supprimer
    const clearWishlist = () => {
        if (window.confirm('Êtes-vous sûr de vouloir vider votre wishlist ?')) {
            setWishlistItems([]);
        }
    };

    return (
        <div className='w-full h-auto bg-gray-50'>
            <Header />
            <SideBar />
            <Shopping />
            <LeftBtn />
            
            <div className='container mx-auto px-4 py-8 pt-28 pb-16 min-h-screen'>
                {/* Hero Section */}
                <div className='mb-8'>
                    <h1 className='text-5xl font-bold mb-4 bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent'>
                        ❤️ My Wishlist
                    </h1>
                    <p className='text-xl text-gray-600'>
                        {wishlistItems.length > 0 
                            ? `Vous avez ${wishlistItems.length} produit${wishlistItems.length > 1 ? 's' : ''} dans votre liste de souhaits`
                            : 'Votre liste de souhaits est vide'
                        }
                    </p>
                </div>

                {wishlistItems.length > 0 ? (
                    <>
                        {/* Actions Bar */}
                        <div className='flex justify-between items-center mb-6 bg-white p-4 rounded-lg shadow'>
                            <div className='flex gap-4'>
                                <button 
                                    onClick={() => navigate('/products/all')}
                                    className='flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors'
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                    Continuer mes achats
                                </button>
                            </div>
                            <button 
                                onClick={clearWishlist}
                                className='flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors'
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                Tout supprimer
                            </button>
                        </div>

                        {/* Wishlist Items Grid */}
                        <div className='grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                            {wishlistItems.map((item) => (
                                <div key={item.id} className='bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 relative'>
                                    {/* Badge de réduction */}
                                    {item.oldPrice && (
                                        <div className='absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10'>
                                            -{Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100)}%
                                        </div>
                                    )}

                                    {/* Badge rupture de stock */}
                                    {!item.inStock && (
                                        <div className='absolute top-3 right-3 bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-semibold z-10'>
                                            Rupture
                                        </div>
                                    )}

                                    {/* Bouton Remove */}
                                    <button
                                        onClick={() => removeFromWishlist(item.id)}
                                        className='absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-50 transition-colors z-10'
                                        title="Retirer de la wishlist"
                                    >
                                        <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
                                        </svg>
                                    </button>

                                    {/* Image du produit */}
                                    <div className='h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center'>
                                        <span className='text-7xl'>{item.image}</span>
                                    </div>

                                    {/* Contenu */}
                                    <div className='p-5'>
                                        {/* Catégorie */}
                                        <span className='inline-block px-3 py-1 bg-orange-100 text-orange-600 text-xs font-semibold rounded-full mb-2'>
                                            {item.category}
                                        </span>

                                        {/* Nom du produit */}
                                        <h3 className='text-lg font-bold text-gray-800 mb-2 line-clamp-2 hover:text-orange-500 cursor-pointer'>
                                            {item.name}
                                        </h3>

                                        {/* Rating */}
                                        <div className='flex items-center gap-2 mb-3'>
                                            <div className='flex'>
                                                {[...Array(5)].map((_, i) => (
                                                    <svg
                                                        key={i}
                                                        className={`w-4 h-4 ${i < Math.floor(item.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                                                        fill="currentColor"
                                                        viewBox="0 0 20 20"
                                                    >
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                ))}
                                            </div>
                                            <span className='text-sm text-gray-600 font-semibold'>{item.rating}</span>
                                        </div>

                                        {/* Prix */}
                                        <div className='mb-4'>
                                            <div className='flex items-center gap-2'>
                                                <span className='text-2xl font-bold text-orange-500'>
                                                    ${item.price.toFixed(2)}
                                                </span>
                                                {item.oldPrice && (
                                                    <span className='text-sm text-gray-400 line-through'>
                                                        ${item.oldPrice.toFixed(2)}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Bouton Ajouter au panier */}
                                        <button
                                            onClick={() => addToCart(item)}
                                            disabled={!item.inStock}
                                            className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                                                item.inStock
                                                    ? 'bg-orange-500 text-white hover:bg-orange-600 hover:shadow-lg transform hover:scale-105'
                                                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                            }`}
                                        >
                                            {item.inStock ? (
                                                <>
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                                    </svg>
                                                    Ajouter au panier
                                                </>
                                            ) : (
                                                'Rupture de stock'
                                            )}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Summary Section */}
                        <div className='mt-12 bg-white p-8 rounded-xl shadow-lg max-w-2xl mx-auto'>
                            <h3 className='text-2xl font-bold mb-6 text-gray-800'>Résumé</h3>
                            <div className='space-y-4'>
                                <div className='flex justify-between text-lg'>
                                    <span className='text-gray-600'>Produits en stock:</span>
                                    <span className='font-semibold'>{wishlistItems.filter(item => item.inStock).length}</span>
                                </div>
                                <div className='flex justify-between text-lg'>
                                    <span className='text-gray-600'>Valeur totale:</span>
                                    <span className='font-bold text-2xl text-orange-500'>
                                        ${wishlistItems.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
                                    </span>
                                </div>
                                {wishlistItems.some(item => item.oldPrice) && (
                                    <div className='flex justify-between text-lg'>
                                        <span className='text-gray-600'>Économies potentielles:</span>
                                        <span className='font-bold text-green-500'>
                                            ${wishlistItems.reduce((sum, item) => sum + ((item.oldPrice || item.price) - item.price), 0).toFixed(2)}
                                        </span>
                                    </div>
                                )}
                            </div>
                            <button 
                                onClick={() => {
                                    wishlistItems.filter(item => item.inStock).forEach(item => addToCart(item));
                                }}
                                className='w-full mt-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-lg font-bold text-lg hover:from-orange-600 hover:to-orange-700 transition-all transform hover:scale-105 shadow-lg'
                            >
                                Tout ajouter au panier
                            </button>
                        </div>
                    </>
                ) : (
                    /* Empty State */
                    <div className='bg-white rounded-xl shadow-lg p-12 text-center max-w-2xl mx-auto mt-12'>
                        <div className='text-8xl mb-6'>💔</div>
                        <h2 className='text-3xl font-bold text-gray-800 mb-4'>
                            Votre wishlist est vide
                        </h2>
                        <p className='text-gray-600 mb-8 text-lg'>
                            Explorez nos produits et ajoutez vos articles préférés à votre liste de souhaits !
                        </p>
                        
                        {/* Quick Links */}
                        <div className='grid md:grid-cols-2 gap-4 mb-8'>
                            <button 
                                onClick={() => navigate('/products/technology')}
                                className='p-6 border-2 border-gray-200 rounded-lg hover:border-orange-500 hover:shadow-lg transition-all group'
                            >
                                <div className='text-4xl mb-2'>🖥️</div>
                                <h3 className='font-bold text-gray-800 group-hover:text-orange-500'>Technology</h3>
                            </button>
                            <button 
                                onClick={() => navigate('/products/sports')}
                                className='p-6 border-2 border-gray-200 rounded-lg hover:border-orange-500 hover:shadow-lg transition-all group'
                            >
                                <div className='text-4xl mb-2'>⚽</div>
                                <h3 className='font-bold text-gray-800 group-hover:text-orange-500'>Sports</h3>
                            </button>
                        </div>

                        <button 
                            onClick={() => navigate('/home')}
                            className='bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-orange-600 hover:to-orange-700 transition-all transform hover:scale-105 shadow-lg inline-flex items-center gap-2'
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            Retour à l'accueil
                        </button>
                    </div>
                )}

                {/* Info Cards */}
                <div className='mt-16 grid md:grid-cols-3 gap-6'>
                    <div className='bg-white p-6 rounded-lg shadow text-center'>
                        <div className='text-4xl mb-3'>💝</div>
                        <h4 className='font-bold text-gray-800 mb-2'>Sauvegardez vos favoris</h4>
                        <p className='text-sm text-gray-600'>Gardez une trace de tous vos produits préférés</p>
                    </div>
                    <div className='bg-white p-6 rounded-lg shadow text-center'>
                        <div className='text-4xl mb-3'>🔔</div>
                        <h4 className='font-bold text-gray-800 mb-2'>Notifications prix</h4>
                        <p className='text-sm text-gray-600'>Soyez alerté des baisses de prix</p>
                    </div>
                    <div className='bg-white p-6 rounded-lg shadow text-center'>
                        <div className='text-4xl mb-3'>🚀</div>
                        <h4 className='font-bold text-gray-800 mb-2'>Achat rapide</h4>
                        <p className='text-sm text-gray-600'>Achetez vos produits en un clic</p>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Wishlist;