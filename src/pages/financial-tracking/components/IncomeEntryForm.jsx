import React, { useState } from 'react';

import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const IncomeEntryForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    clientName: '',
    serviceType: '',
    paymentType: '',
    amount: '',
    paymentMethod: '',
    transactionDate: new Date()?.toISOString()?.split('T')?.[0],
    notes: ''
  });

  const [errors, setErrors] = useState({});

  const serviceTypeOptions = [
    { value: '', label: 'Pilih Jenis Layanan' },
    { value: 'akad', label: 'Akad' },
    { value: 'resepsi', label: 'Resepsi' },
    { value: 'wisuda', label: 'Wisuda' }
  ];

  const paymentTypeOptions = [
    { value: '', label: 'Pilih Tipe Pembayaran' },
    { value: 'dp', label: 'DP (Down Payment)' },
    { value: 'full', label: 'Pelunasan' },
    { value: 'cash', label: 'Tunai Penuh' }
  ];

  const paymentMethodOptions = [
    { value: '', label: 'Pilih Metode Pembayaran' },
    { value: 'transfer', label: 'Transfer Bank' },
    { value: 'cash', label: 'Tunai' },
    { value: 'ewallet', label: 'E-Wallet' }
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
    if (!formData?.clientName?.trim()) newErrors.clientName = 'Nama klien wajib diisi';
    if (!formData?.serviceType) newErrors.serviceType = 'Jenis layanan wajib dipilih';
    if (!formData?.paymentType) newErrors.paymentType = 'Tipe pembayaran wajib dipilih';
    if (!formData?.amount || parseFloat(formData?.amount) <= 0) {
      newErrors.amount = 'Jumlah pembayaran harus lebih dari 0';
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
      <Input
        label="Nama Klien"
        type="text"
        placeholder="Masukkan nama klien"
        value={formData?.clientName}
        onChange={(e) => handleChange('clientName', e?.target?.value)}
        error={errors?.clientName}
        required
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Jenis Layanan"
          options={serviceTypeOptions}
          value={formData?.serviceType}
          onChange={(value) => handleChange('serviceType', value)}
          error={errors?.serviceType}
          required
        />

        <Select
          label="Tipe Pembayaran"
          options={paymentTypeOptions}
          value={formData?.paymentType}
          onChange={(value) => handleChange('paymentType', value)}
          error={errors?.paymentType}
          required
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Jumlah Pembayaran (IDR)"
          type="number"
          placeholder="0"
          value={formData?.amount}
          onChange={(e) => handleChange('amount', e?.target?.value)}
          error={errors?.amount}
          required
        />

        <Select
          label="Metode Pembayaran"
          options={paymentMethodOptions}
          value={formData?.paymentMethod}
          onChange={(value) => handleChange('paymentMethod', value)}
          error={errors?.paymentMethod}
          required
        />
      </div>
      <Input
        label="Tanggal Transaksi"
        type="date"
        value={formData?.transactionDate}
        onChange={(e) => handleChange('transactionDate', e?.target?.value)}
        error={errors?.transactionDate}
        required
      />
      <Input
        label="Catatan (Opsional)"
        type="text"
        placeholder="Tambahkan catatan transaksi"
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
          Simpan Pemasukan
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

export default IncomeEntryForm;