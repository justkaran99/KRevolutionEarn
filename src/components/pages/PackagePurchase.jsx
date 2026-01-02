import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';

const PackagePurchase = () => {
    const { currentUser } = useAuth();
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedPackage, setSelectedPackage] = useState(null);
    const [balance, setBalance] = useState(0);
    const [transactions, setTransactions] = useState([]);
    const [tranCount, setTranCount] = useState(0);
    const [processing, setProcessing] = useState(false);

    const fetchPackages = async (TMDID) => {
        setLoading(true);
        try {
            const result = await authService.GetPackages();
            if (result.status && result.DataList?.length > 0) {
                setPackages(result.DataList);
            }
            const balance = await authService.Dashboard({ TMDID });
            if (balance.status && balance.DashboardCards?.length > 0) {
                setBalance(balance.WalletBalance[0].Ewallet || 0);
            }
            const history = await authService.PurchaseHsitory({ TMDID });
            if (history.status && history.DataList?.length > 0) {
                setTransactions(history.DataList || []);
                setTranCount(history.DataList?.length)
            }
        } catch (error) {
            console.error('Error fetching packages:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (currentUser?.TMDID) {
            fetchPackages(currentUser.TMDID);
        }
    }, [currentUser]);

    const handlePurchase = async (pkg) => {
        setProcessing(true)
        try {
            const response = await authService.PurchasePackages({
                TMDID: currentUser.TMDID,
                AMOUNT: pkg.AMOUNT,
                PID: pkg.PID
            });
            const newTransaction = {
                PACKAGENAME: pkg.PACKAGENAME,
                ROWNUMBER: Date.now(),
                AMOUNT: pkg.AMOUNT,
                DATE: new Date().toISOString().split('T')[0],
                STATUS: 'Completed'
            };
            if (response.message == 'success') {
                toast.success(`Package ${pkg.PACKAGENAME} purchased successfully`);
                setBalance(balance - pkg.AMOUNT)
                setTransactions([newTransaction, ...transactions]);
            } else {
                toast.error(`${response.message}`);
            }
        } catch (error) {
            console.error('Purchase error:', error);
            toast.error(`Something went wrong.`);
        } finally {
            setSelectedPackage(null);
            setProcessing(false)
        }
    };

    return (
        <>
            {(processing) && (
                <div className="loader-overlay">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            )}
            <div className="page-header">
                <div className="row align-items-center">
                    <div className="col d-flex justify-content-between">
                        <h2 className="page-title">Package Purchase</h2>
                    </div>
                </div>
            </div>
            <div className="dash_card">
                <div className="dash_card_info ">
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

                    {loading ? (
                        <div className="stats-grid-layout">
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="stat-card-wrapper skeleton-loading">
                                    <div className="stat-card-header">
                                        <div className="stat-icon-circle shimmer" />
                                        <div className="stat-badge-indicator shimmer" />
                                    </div>
                                    <div className="stat-value-display shimmer" style={{ width: '120px', height: '56px', borderRadius: '8px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)' }} />
                                    <div className="stat-label-text shimmer" style={{ width: '160px', height: '20px', borderRadius: '4px', marginTop: '8px', background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)' }} />
                                    <div className="stat-mini-bar shimmer" style={{ marginTop: '24px' }} />
                                </div>
                            ))}
                        </div>
                    ) : packages.length === 0 ? (
                        <p className="text-muted">No packages available.</p>
                    ) : (
                        <div className="row">
                            {packages.map((pkg) => (
                                <div key={pkg.PID} className="col-md-4 mb-4">
                                    <div className="card shadow-sm h-100">
                                        <div className="card-body d-flex flex-column justify-content-between">
                                            <div>
                                                <h4 className="card-title text-primary">{pkg.PACKAGENAME}</h4>
                                                <h5 className="text-success mb-3">${pkg.AMOUNT}</h5>
                                            </div>
                                            <button
                                                className="btn btn_theme"
                                                disabled={selectedPackage?.PID === pkg.PID}
                                                onClick={() => handlePurchase(pkg)}
                                            >
                                                {selectedPackage?.PID === pkg.PID ? 'Processing...' : 'Purchase'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="dash_card_info mt-3">
                        <h2 className="deposit-title mb-3">Transaction History ({tranCount})</h2>
                        <div className="transaction-list">
                            {transactions.length === 0 ? (
                                <p className="no-transactions">No transactions yet</p>
                            ) : (
                                transactions.map((txn) => (
                                    <div key={txn.ROWNUMBER} className="transaction-item">
                                        <div className="transaction-info">
                                            <p className="transaction-method">{txn.PACKAGENAME}</p>
                                            <p className="transaction-date">{txn.DATE}</p>
                                            {/* <p className="transaction-id">{txn.TRANSACTIONID}</p> */}
                                        </div>
                                        <div className="transaction-amount-section">
                                            <p className="transaction-amount text-danger">-${txn.AMOUNT}</p>
                                            <span className="transaction-status">{txn.STATUS}</span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PackagePurchase;
