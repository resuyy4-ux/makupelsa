import React, { useState } from 'react';

import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const ExpenseEntryForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    category: '',
    description: '',
    amount: '',
    vendor: '',
    paymentMethod: '',
    transactionDate: new Date()?.toISOString()?.split('T')?.[0],
    receiptUrl: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});

  const categoryOptions = [
    { value: '', label: 'Pilih Kategori Pengeluaran' },
    { value: 'cosmetics', label: 'Pembelian Kosmetik' },
    { value: 'salary', label: 'Gaji Asisten' },
    { value: 'transport', label: 'Biaya Transportasi' },
    { value: 'equipment', label: 'Peralatan Makeup' },
    { value: 'marketing', label: 'Marketing & Promosi' },
    { value: 'other', label: 'Lainnya' }
  ];

  const paymentMethodOptions = [
    { value: '', label: 'Pilih Metode Pembayaran' },
    { value: 'transfer', label: 'Transfer Bank' },
    { value: 'cash', label: 'Tunai' },
    { value: 'ewallet', label: 'E-Wallet' },
    { value: 'debit', label: 'Kartu Debit' }
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData?.category) newErrors.category = 'Kategori pengeluaran wajib dipilih';
    if (!formData?.description?.trim()) newErrors.description = 'Deskripsi wajib diisi';
    if (!formData?.amount || parseFloat(formData?.amount) <= 0) {
      newErrors.amount = 'Jumlah pengeluaran harus lebih dari 0';
    }
    if (!formData?.paymentMethod) newErrors.paymentMethod = 'Metode pembayaran wajib dipilih';
    if (!formData?.transactionDate) newErrors.transactionDate = 'Tanggal transaksi wajib diisi';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSubmit({
        ...formData,
        amount: parseFloat(formData?.amount)
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Select
        label="Kategori Pengeluaran"
        options={categoryOptions}
        value={formData?.category}
        onChange={(value) => handleChange('category', value)}
        error={errors?.category}
        required
      />
      <Input
        label="Deskripsi Pengeluaran"
        type="text"
        placeholder="Contoh: Pembelian lipstik MAC Ruby Woo"
        value={formData?.description}
        onChange={(e) => handleChange('description', e?.target?.value)}
        error={errors?.description}
        required
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Jumlah Pengeluaran (IDR)"
          type="number"
          placeholder="0"
          value={formData?.amount}
          onChange={(e) => handleChange('amount', e?.target?.value)}
          error={errors?.amount}
          required
        />

        <Input
          label="Vendor/Toko (Opsional)"
          type="text"
          placeholder="Nama toko atau vendor"
          value={formData?.vendor}
          onChange={(e) => handleChange('vendor', e?.target?.value)}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Metode Pembayaran"
          options={paymentMethodOptions}
          value={formData?.paymentMethod}
          onChange={(value) => handleChange('paymentMethod', value)}
          error={errors?.paymentMethod}
          required
        />

        <Input
          label="Tanggal Transaksi"
          type="date"
          value={formData?.transactionDate}
          onChange={(e) => handleChange('transactionDate', e?.target?.value)}
          error={errors?.transactionDate}
          required
        />
      </div>
      <Input
        label="URL Bukti Pembayaran (Opsional)"
        type="url"
        placeholder="https://example.com/receipt.jpg"
        value={formData?.receiptUrl}
        onChange={(e) => handleChange('receiptUrl', e?.target?.value)}
        description="Link ke foto atau scan bukti pembayaran"
      />
      <Input
        label="Catatan Tambahan (Opsional)"
        type="text"
        placeholder="Catatan tambahan untuk pengeluaran ini"
        value={formData?.notes}
        onChange={(e) => handleChange('notes', e?.target?.value)}
      />
      <div className="flex items-center gap-3 pt-4">
        <Button
          type="submit"
          variant="default"
          iconName="Save"
          iconPosition="left"
          fullWidth
        >
          Simpan Pengeluaran
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          fullWidth
        >
          Batal
        </Button>
      </div>
    </form>
  );
};

export default ExpenseEntryForm;