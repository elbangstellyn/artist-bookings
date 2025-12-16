import './regular.css'
import './vip.css';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState, useRef } from 'react';
import axios from 'axios';

const Regular = () => {

    
            // Form validation schema
            const schema = yup.object().shape({
              Name: yup.string().required('Name is required'),
              Email: yup.string().email('Invalid email').required('Email is required')
            });
          
            const { register, handleSubmit, formState: { errors } } = useForm({
              resolver: yupResolver(schema)
            });
          
            const [name, setName] = useState('');
            const [email, setEmail] = useState('');
            const [loading, setLoading] = useState(false);
            const [paymentSuccess, setPaymentSuccess] = useState(false);
            const [paymentReference, setPaymentReference] = useState(''); // ✅ String only
            const receiptRef = useRef();
          
            // Paystack configuration
            const PAYSTACK_PUBLIC_KEY = process.env.REACT_APP_PAYSTACK_PUBLIC_KEY || 'pk_test_2cf1114fa1776f0eaeaa25efbff7812c1115b4aa';
            const PAYSTACK_AMOUNT = 100000; // Amount in kobo (N2000 = 2000 * 100)
            
            // Handle Paystack payment
            const handlePaystackClose = () => {
              setLoading(false);
              alert('Payment cancelled');
            };
          
            const handlePaystackSuccess = (response) => { // ✅ response is an object
              setLoading(false);
              setPaymentReference(response.reference); // ✅ Extract only the reference
              setPaymentSuccess(true);
              
              // Optional: Verify payment on your backend
              verifyPayment(response.reference);
              
              console.log('Payment completed:', { name, email, reference: response.reference });
            };
          
            const initializePayment = () => {
              if (!window.PaystackPop) {
                alert('Paystack script not loaded. Please refresh the page.');
                setLoading(false);
                return;
              }
          
              const handler = window.PaystackPop.setup({
                key: PAYSTACK_PUBLIC_KEY,
                email: email,
                amount: PAYSTACK_AMOUNT,
                currency: 'NGN',
                channels: ['card', 'bank', 'ussd', 'qr', 'mobile_money'],
                metadata: {
                  custom_fields: [
                    {
                      display_name: "REGULAR Ticket",
                      variable_name: "REGULAR_ticket",
                      value: "N1000"
                    }
                  ]
                },
                callback: handlePaystackSuccess,
                onClose: handlePaystackClose
              });
              handler.openIframe();
            };
          
            // Optional: Verify payment on backend
            const verifyPayment = async (reference) => {
              try {
                // Replace with your actual backend endpoint
                const response = await axios.get(`/api/verify-payment?reference=${reference}`);
                console.log('Verification response:', response.data);
              } catch (error) {
                console.error('Verification failed:', error);
              }
            };
          
            const onSubmit = (data) => {
              if (!PAYSTACK_PUBLIC_KEY || PAYSTACK_PUBLIC_KEY === 'YOUR_PUBLIC_KEY_HERE') {
                alert('Please configure your Paystack public key!');
                return;
              }
              
              setLoading(true);
              initializePayment();
            };
          
            // Print receipt function
            const handlePrint = () => {
              const printContent = receiptRef.current.innerHTML;
              const originalContent = document.body.innerHTML;
              
              document.body.innerHTML = printContent;
              window.print();
              document.body.innerHTML = originalContent;
              window.location.reload(); // Refresh to restore original page
            };
          
            // Reset to form
            const handleNewBooking = () => {
              setPaymentSuccess(false);
              setName('');
              setEmail('');
            };
    return (
        <div className="regulars">
          
           
                {!paymentSuccess ? (
                  // Payment Form
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <h1>REGULAR TICKET</h1>
                    
                    <label htmlFor="name">Name</label>
                    <input 
                      id="name"
                      type="text" 
                      placeholder='Name' 
                      {...register('Name')}
                      onChange={(e) => setName(e.target.value)}
                      value={name}
                    />
                    <p style={{color: 'red'}}>{errors.Name?.message}</p>
                    
                    <label htmlFor="email">Email</label>
                    <input 
                      id="email"
                      type="email" 
                      placeholder='Email' 
                      {...register('Email')}
                      onChange={(e) => setEmail(e.target.value)}
                      value={email}
                    />
                    <p style={{color: 'red'}}>{errors.Email?.message}</p>
                    
                    <div className="price" style={{fontWeight: 'bold'}}>₦1000</div>
                    
                    <button type="submit" disabled={loading}>
                      {loading ? 'Processing...' : 'Book Now'}
                    </button>
                  </form>
                ) : (
                  // Receipt View
                  <div ref={receiptRef} className="receipt-container">
                    <div className="receipt">
                      <div className="receipt-header">
                        <h2>REGULAR TICKET RECEIPT</h2>
                        <p>Payment Successful!</p>
                      </div>
                      
                      <div className="receipt-details">
                        <div className="detail-item">
                          <span className="label">Name:</span>
                          <span className="value">{name}</span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Email:</span>
                          <span className="value">{email}</span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Amount:</span>
                          <span className="value">₦1,000.00</span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Reference:</span>
                          <span className="value">{paymentReference}</span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Date:</span>
                          <span className="value">{new Date().toLocaleString()}</span>
                        </div>
                      </div>
                      
                      <div className="receipt-footer">
                        <p>Thank you for your purchase!</p>
                        <p>Present this receipt at the event entrance</p>
                      </div>
                    </div>
                    
                    <div className="receipt-actions">
                      <button onClick={handlePrint} className="print-btn">
                        Print Receipt
                      </button>
                      <button onClick={handleNewBooking} className="new-booking-btn">
                        New Booking
                      </button>
                    </div>
                  </div>
                )}
              
        
        </div>
    )
}

export default Regular