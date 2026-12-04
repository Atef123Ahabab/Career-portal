import React, { useState } from 'react';

const PaymentModal = ({ plan, onClose, onSuccess }) => {
  const [form, setForm] = useState({ name: '', card: '', expiry: '', cvc: '' });
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const handlePay = (e) => {
    e.preventDefault();
    setError('');
    
    // Basic logical validation
    if (form.card.replace(/\s/g, '').length < 16) {
      return setError('Invalid card number. Must be 16 digits.');
    }
    if (form.cvc.length < 3) {
      return setError('Invalid CVC.');
    }

    setProcessing(true);
    // Simulate network request to Stripe/Processor
    setTimeout(() => {
      setProcessing(false);
      onSuccess(plan.name, plan.price);
    }, 1500);
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
      <div style={{ background: 'white', padding: '30px', borderRadius: '12px', width: '100%', maxWidth: '400px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
        <h2 style={{ marginTop: 0, color: '#0a66c2' }}>Checkout: {plan.name}</h2>
        <p style={{ color: '#666', marginBottom: '20px' }}>Total: <strong>{plan.price}</strong></p>
        
        {error && <div style={{ color: 'red', marginBottom: '15px', fontSize: '14px' }}>{error}</div>}

        <form onSubmit={handlePay} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input 
            className="form-input" 
            placeholder="Name on Card" 
            required 
            value={form.name} 
            onChange={e => setForm({...form, name: e.target.value})} 
          />
          
          <input 
            className="form-input" 
            placeholder="Card Number (0000 0000 0000 0000)" 
            maxLength="19"
            required 
            value={form.card} 
            onChange={e => {
              // Add spaces every 4 digits for realism
              let val = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
              setForm({...form, card: val});
            }} 
          />
          
          <div style={{ display: 'flex', gap: '15px' }}>
            <input 
              className="form-input" 
              placeholder="MM/YY" 
              maxLength="5"
              required 
              value={form.expiry} 
              onChange={e => {
                let val = e.target.value.replace(/\D/g, '');
                if (val.length > 2) val = val.slice(0,2) + '/' + val.slice(2);
                setForm({...form, expiry: val});
              }} 
            />
            <input 
              className="form-input" 
              placeholder="CVC" 
              maxLength="3"
              required 
              value={form.cvc} 
              onChange={e => setForm({...form, cvc: e.target.value.replace(/\D/g, '')})} 
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button type="button" onClick={onClose} className="btn-outline" disabled={processing} style={{ flex: 1 }}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={processing} style={{ flex: 2 }}>
              {processing ? 'Processing...' : 'Pay Now'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentModal;
