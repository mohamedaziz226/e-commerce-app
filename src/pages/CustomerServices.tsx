import { Header, SideBar, Shopping, LeftBtn, Footer } from '../components/components';
import { useState } from 'react';

const CustomerServices = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        setSubmitted(true);
        
        // Reset form after 3 seconds
        setTimeout(() => {
            setSubmitted(false);
            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            });
        }, 3000);
    };

    return (
        <div className='w-full h-auto bg-gray-50'>
            <Header />
            <SideBar />
            <Shopping />
            <LeftBtn />
            
            <div className='container mx-auto px-4 py-8 pt-28 pb-16'>
                {/* Hero Section */}
                <div className='text-center mb-12'>
                    <h1 className='text-5xl font-bold mb-4 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent'>
                        📞 Customer Services
                    </h1>
                    <p className='text-xl text-gray-600 max-w-2xl mx-auto'>
                        Notre équipe est là pour vous aider ! Contactez-nous pour toute question ou assistance.
                    </p>
                </div>

                {/* Contact Info Cards - ✅ Seulement 2 cartes maintenant */}
                <div className='grid md:grid-cols-2 gap-6 mb-12 max-w-4xl mx-auto'>
                    {/* Phone Card */}
                    <div className='bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow text-center'>
                        <div className='w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4'>
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                        </div>
                        <h3 className='text-2xl font-bold mb-2 text-gray-800'>Téléphone</h3>
                        <p className='text-gray-600 mb-2'>Appelez-nous directement</p>
                        <a href="tel:+1234567890" className='text-orange-500 font-semibold text-lg hover:text-orange-600'>
                            +1 234 567 890
                        </a>
                        <p className='text-sm text-gray-500 mt-2'>Lun - Ven: 9h - 18h</p>
                    </div>

                    {/* Email Card */}
                    <div className='bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow text-center'>
                        <div className='w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4'>
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h3 className='text-2xl font-bold mb-2 text-gray-800'>Email</h3>
                        <p className='text-gray-600 mb-2'>Écrivez-nous un message</p>
                        <a href="mailto:support@ridex.com" className='text-blue-500 font-semibold text-lg hover:text-blue-600'>
                            support@ridex.com
                        </a>
                        <p className='text-sm text-gray-500 mt-2'>Réponse sous 24h</p>
                    </div>
                </div>

                {/* Two Column Layout: Contact Form + Info */}
                <div className='grid lg:grid-cols-2 gap-8'>
                    {/* Contact Form */}
                    <div className='bg-white p-8 rounded-xl shadow-lg'>
                        <h2 className='text-3xl font-bold mb-6 text-gray-800'>Envoyez-nous un message</h2>
                        
                        {submitted ? (
                            <div className='bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg text-center'>
                                <svg className="w-12 h-12 mx-auto mb-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <p className='font-semibold text-lg'>Message envoyé avec succès !</p>
                                <p className='text-sm mt-2'>Nous vous répondrons dans les plus brefs délais.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className='space-y-5'>
                                {/* Name Input */}
                                <div>
                                    <label className='block text-gray-700 font-semibold mb-2'>
                                        Nom complet *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all'
                                        placeholder='Votre nom'
                                    />
                                </div>

                                {/* Email Input */}
                                <div>
                                    <label className='block text-gray-700 font-semibold mb-2'>
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all'
                                        placeholder='votre.email@exemple.com'
                                    />
                                </div>

                                {/* Subject Select */}
                                <div>
                                    <label className='block text-gray-700 font-semibold mb-2'>
                                        Sujet *
                                    </label>
                                    <select
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleInputChange}
                                        required
                                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all'
                                    >
                                        <option value="">Choisir un sujet</option>
                                        <option value="order">Question sur une commande</option>
                                        <option value="product">Information produit</option>
                                        <option value="technical">Support technique</option>
                                        <option value="return">Retour / Échange</option>
                                        <option value="other">Autre</option>
                                    </select>
                                </div>

                                {/* Message Textarea */}
                                <div>
                                    <label className='block text-gray-700 font-semibold mb-2'>
                                        Message *
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        required
                                        rows={6}
                                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-none'
                                        placeholder='Décrivez votre demande en détail...'
                                    ></textarea>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className='w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-lg font-bold text-lg hover:from-orange-600 hover:to-orange-700 transition-all transform hover:scale-105 shadow-lg'
                                >
                                    Envoyer le message
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Additional Info Section */}
                    <div className='space-y-6'>
                        {/* Hours Card */}
                        <div className='bg-white p-8 rounded-xl shadow-lg'>
                            <h3 className='text-2xl font-bold mb-4 text-gray-800 flex items-center gap-2'>
                                <span>🕒</span> Horaires d'ouverture
                            </h3>
                            <div className='space-y-3'>
                                <div className='flex justify-between border-b pb-2'>
                                    <span className='font-semibold text-gray-700'>Lundi - Vendredi</span>
                                    <span className='text-gray-600'>9h00 - 18h00</span>
                                </div>
                                <div className='flex justify-between border-b pb-2'>
                                    <span className='font-semibold text-gray-700'>Samedi</span>
                                    <span className='text-gray-600'>10h00 - 16h00</span>
                                </div>
                                <div className='flex justify-between'>
                                    <span className='font-semibold text-gray-700'>Dimanche</span>
                                    <span className='text-red-500 font-semibold'>Fermé</span>
                                </div>
                            </div>
                        </div>

                        {/* FAQ Card */}
                        <div className='bg-white p-8 rounded-xl shadow-lg'>
                            <h3 className='text-2xl font-bold mb-4 text-gray-800 flex items-center gap-2'>
                                <span>❓</span> Questions fréquentes
                            </h3>
                            <div className='space-y-4'>
                                <div>
                                    <h4 className='font-semibold text-gray-800 mb-1'>Comment suivre ma commande ?</h4>
                                    <p className='text-gray-600 text-sm'>Connectez-vous à votre compte et accédez à "Mes commandes".</p>
                                </div>
                                <div>
                                    <h4 className='font-semibold text-gray-800 mb-1'>Quels sont les délais de livraison ?</h4>
                                    <p className='text-gray-600 text-sm'>Livraison standard : 3-5 jours ouvrables.</p>
                                </div>
                                <div>
                                    <h4 className='font-semibold text-gray-800 mb-1'>Comment retourner un produit ?</h4>
                                    <p className='text-gray-600 text-sm'>Retours gratuits sous 30 jours. Contactez-nous pour plus d'infos.</p>
                                </div>
                            </div>
                            <button className='mt-4 text-orange-500 font-semibold hover:text-orange-600 flex items-center gap-2'>
                                Voir toutes les FAQ
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>

                        {/* Location Card */}
                        <div className='bg-white p-8 rounded-xl shadow-lg'>
                            <h3 className='text-2xl font-bold mb-4 text-gray-800 flex items-center gap-2'>
                                <span>📍</span> Notre adresse
                            </h3>
                            <p className='text-gray-600 mb-2'>
                                <strong>Ridex Store</strong>
                            </p>
                            <p className='text-gray-600 mb-2'>
                                123 Avenue des Champs-Élysées
                            </p>
                            <p className='text-gray-600 mb-4'>
                                75008 Paris, France
                            </p>
                            <button className='text-orange-500 font-semibold hover:text-orange-600 flex items-center gap-2'>
                                Voir sur Google Maps
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Support Features */}
                <div className='mt-12 grid md:grid-cols-4 gap-6'>
                    <div className='bg-white p-6 rounded-lg shadow text-center'>
                        <div className='text-4xl mb-3'>✅</div>
                        <h4 className='font-bold text-gray-800 mb-2'>Réponse rapide</h4>
                        <p className='text-sm text-gray-600'>Sous 24h maximum</p>
                    </div>
                    <div className='bg-white p-6 rounded-lg shadow text-center'>
                        <div className='text-4xl mb-3'>🔒</div>
                        <h4 className='font-bold text-gray-800 mb-2'>Sécurisé</h4>
                        <p className='text-sm text-gray-600'>Vos données protégées</p>
                    </div>
                    <div className='bg-white p-6 rounded-lg shadow text-center'>
                        <div className='text-4xl mb-3'>🎯</div>
                        <h4 className='font-bold text-gray-800 mb-2'>Experts</h4>
                        <p className='text-sm text-gray-600'>Équipe qualifiée</p>
                    </div>
                    <div className='bg-white p-6 rounded-lg shadow text-center'>
                        <div className='text-4xl mb-3'>💬</div>
                        <h4 className='font-bold text-gray-800 mb-2'>Multicanal</h4>
                        <p className='text-sm text-gray-600'>Email et téléphone</p>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default CustomerServices;