import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { CreditCard, Smartphone, Building2, CheckCircle, X, DollarSign } from 'lucide-react';
import { toast } from 'react-toastify';

const Deposit = () => {
    const { currentUser } = useAuth();
    const [balance, setBalance] = useState(0);
    const [showModal, setShowModal] = useState(false);
    const [amount, setAmount] = useState('');
    const [selectedMethod, setSelectedMethod] = useState('card');
    const [processing, setProcessing] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [transactions, setTransactions] = useState([]);
    const [tranCount, setTranCount] = useState(0);

    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (currentUser?.TMDID) {
            fetchData(currentUser.TMDID);
        }
    }, [currentUser]);

    const fetchData = async (TMDID) => {
        setIsLoading(true)
        try {
            const result = await authService.Dashboard({ TMDID });
            if (result.status && result.DashboardCards?.length > 0) {
                setBalance(result.WalletBalance[0].Ewallet || 0);
            }
            const history = await authService.DepositHsitory({ TMDID });
            if (history.status && history.DataList?.length > 0) {
                setTransactions(history.DataList || []);
                setTranCount(history.DataList.length)
            }
        } catch (error) {
            console.error('Dashboard error:', error);
        }
        finally {
            setIsLoading(false);
        }
    };

    const quickAmounts = [50, 100, 250, 500, 1000];

    const paymentMethods = [
        { id: 'card', name: 'Card', icon: CreditCard, desc: 'Credit/Debit Cards' },
        { id: 'upi', name: 'UPI', icon: Smartphone, desc: 'Google Pay, PhonePe, Paytm' },
        { id: 'netbanking', name: 'Net Banking', icon: Building2, desc: 'All Major Banks' },
    ];

    const handleDeposit = async () => {
        if (!amount || amount < 10) {
            toast.error('Minimum deposit amount is $10');
            return;
        }
        setProcessing(true);
        try {
            const result = await authService.Deposit({
                TMDID: currentUser.TMDID,
                Amount: parseFloat(amount),
                PaymentMethod: selectedMethod
            });
            setTimeout(() => {
                const newBalance = balance + parseFloat(amount);
                setBalance(newBalance);

                const newTransaction = {
                    ROWNUMBER: Date.now(),
                    type: 'deposit',
                    AMOUNT: parseFloat(amount),
                    METHOD: selectedMethod.toUpperCase(),
                    DATE: new Date().toISOString().split('T')[0],
                    TRANSACTIONID: `TXN${Date.now()}`,
                    STATUS: 'Completed'
                };
                setTransactions([newTransaction, ...transactions]);
                setProcessing(false);
                setShowSuccess(true);

                setTimeout(() => {
                    setShowSuccess(false);
                    setShowModal(false);
                    setAmount('');
                    toast.success('Deposit Successfully.');
                }, 2000);
            }, 2000);


        } catch (error) {
            console.error('Deposit error:', error);
            setProcessing(false);

            toast.error('Deposit failed. Please try again.');
        }
    };

    return (
        <>
            <div className="page-header">
                <div className="row align-items-center">
                    <div className="col d-flex justify-content-between">
                        <h2 className="page-title">
                            Deposit
                        </h2>
                    </div>
                </div>
            </div>
            <div className="dash_card">
                <div className="dash_card_info">
                    <div className="deposit-header">
                        <div>
                            <h2 className="deposit-title">Your Wallet</h2>
                            <p className="deposit-subtitle">Manage your funds securely</p>
                        </div>
                        <div className="balance-section">
                            <p className="balance-label">Available Balance</p>
                            <p className="balance-amount">${balance.toFixed(2)}</p>
                        </div>
                    </div>

                    <div className="deposit-button-container">
                        <button
                            className="btn btn-success deposit-btn"
                            onClick={() => setShowModal(true)}
                        >
                            <DollarSign className='input-icon' />
                            Deposit Funds
                        </button>
                    </div>
                </div>
                <div className="dash_card_info mt-3">
                    <h2 className="deposit-title mb-3">Transaction History ({tranCount})</h2>
                    <div className="transaction-list">
                        {transactions.length === 0 ? (
                            <p className="no-transactions">No transactions yet</p>
                        ) : (
                            transactions.map((txn) => (
                                <div key={txn.ROWNUMBER} className="transaction-item">
                                    <div className="transaction-info">
                                        <p className="transaction-method">{txn.METHOD} Deposit</p>
                                        <p className="transaction-date">{txn.DATE}</p>
                                        <p className="transaction-id">{txn.TRANSACTIONID}</p>
                                    </div>
                                    <div className="transaction-amount-section">
                                        <p className="transaction-amount">+${txn.AMOUNT}</p>
                                        <span className="transaction-status">{txn.STATUS}</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="payment-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header d-block">
                            <div>
                                <h3 className="modal-title text-white">Deposit Funds</h3>
                                <p className="modal-subtitle">Add money to your account</p>
                            </div>
                            <button
                                className="modal-close-btn"
                                onClick={() => setShowModal(false)}
                            >
                                <X />
                            </button>
                            <div className="current-balance-box">
                                <p className="current-balance-label">Current Balance</p>
                                <p className="current-balance-value">${balance.toFixed(2)}</p>
                            </div>
                        </div>

                        {showSuccess ? (
                            <div className="success-container">
                                <CheckCircle className="success-icon" />
                                <h3 className="success-title">Deposit Successful!</h3>
                                <p className="success-message">${amount} added to your account</p>
                            </div>
                        ) : (
                            <div className="modal-body">
                                {/* Amount Input */}
                                <div className="form-group">
                                    <label>Enter Amount <span className="required">*</span></label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <DollarSign className='input-icon' />
                                        </span>
                                        <input
                                            type="number"
                                            className="form-control amount-input"
                                            placeholder="0.00"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            min="10"
                                            step="0.01"
                                        />
                                    </div>
                                    <small className="form-text">Minimum deposit: $10.00</small>
                                </div>

                                {/* Quick Amount Buttons */}
                                <div className="quick-amounts">
                                    {quickAmounts.map((amt) => (
                                        <button
                                            key={amt}
                                            className="quick-amount-btn"
                                            onClick={() => setAmount(amt.toString())}
                                        >
                                            ${amt}
                                        </button>
                                    ))}
                                </div>

                                {/* Payment Methods */}
                                <div className="form-group">
                                    <label>Select Payment Method <span className="required">*</span></label>
                                    <div className="payment-methods">
                                        {paymentMethods.map((method) => (
                                            <button
                                                key={method.id}
                                                className={`payment-method-btn ${selectedMethod === method.id ? 'active' : ''}`}
                                                onClick={() => setSelectedMethod(method.id)}
                                            >
                                                <div className="payment-method-icon">
                                                    <method.icon />
                                                </div>
                                                <div className="payment-method-info">
                                                    <p className="payment-method-name">{method.name}</p>
                                                    <p className="payment-method-desc">{method.desc}</p>
                                                </div>
                                                {selectedMethod === method.id && (
                                                    <CheckCircle className="payment-method-check" />
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Proceed Button */}
                                <div className="form-actions">
                                    <button
                                        className="btn btn-success w-100"
                                        onClick={handleDeposit}
                                        disabled={!amount || amount < 10 || processing}
                                    >
                                        {processing ? (
                                            <>
                                                <span className="spinner"></span>
                                                Processing...
                                            </>
                                        ) : (
                                            `Confirm Deposit $${amount || '0.00'}`
                                        )}
                                    </button>
                                </div>

                                <div className="security-badge">
                                    <CheckCircle className="security-icon" />
                                    Secured by 256-bit SSL encryption
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};

export default Deposit;