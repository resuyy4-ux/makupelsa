import React from 'react';
import Icon from '../../../components/AppIcon';

const MyCards = () => {
    const cards = [
        {
            id: 'cash',
            label: 'Tunai',
            balance: 2500000,
            icon: 'Banknote',
            color: 'bg-emerald-500',
            textColor: 'text-white',
            number: '**** **** **** CASH'
        },
        {
            id: 'bank',
            label: 'Bank',
            balance: 15750000,
            icon: 'CreditCard',
            color: 'bg-blue-600',
            textColor: 'text-white',
            number: '**** **** **** 4582'
        }
    ];

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    };

    return (
        <div className="mb-8">
            <h2 className="text-lg font-heading font-semibold mb-4">Kartu Saya</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cards.map((card) => (
                    <div
                        key={card.id}
                        className={`
              ${card.color} ${card.textColor}
              rounded-xl p-6 shadow-lg relative overflow-hidden
              transition-transform hover:scale-[1.02] duration-300
            `}
                    >
                        {/* Background Pattern */}
                        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 rounded-full bg-white/10 blur-xl" />
                        <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-20 h-20 rounded-full bg-white/10 blur-xl" />

                        <div className="relative z-10 flex justify-between items-start mb-8">
                            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                                <Icon name={card.icon} size={24} className="text-white" />
                            </div>
                            <span className="font-medium tracking-wider opacity-90">{card.label}</span>
                        </div>

                        <div className="relative z-10">
                            <p className="text-sm opacity-80 mb-1">Saldo Tersedia</p>
                            <h3 className="text-2xl font-bold mb-4">{formatCurrency(card.balance)}</h3>
                            <p className="font-mono text-sm opacity-75 tracking-widest">{card.number}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyCards;
