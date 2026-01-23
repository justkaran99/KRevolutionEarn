import React, { useCallback, useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { Funnel, X } from 'lucide-react';
import { format } from 'date-fns';
import Pagination from '../../components/Pagination';


const EwalletStatement = () => {
    const { currentUser } = useAuth();
    const [ewalletData, setEwalletData] = useState([]);
    const [filters, setFilters] = useState({
        fromDate: '',
        toDate: '',
        type: '',
        transactionId: '',
        searchField: '',
        searchValue: ''
    });
    const [showFilter, setShowFilter] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [appliedFilters, setAppliedFilters] = useState({});


    const handleToggle = () => {
        setShowFilter(!showFilter);
    };

    const fetchEwallet = useCallback(async (page = 1, maxRows = 10) => {
        try {
            const filterParams = {
                ...appliedFilters,
                startRowIndex: page,
                maxRows: maxRows
            };

            const result = await authService.EwalletStatement(filterParams);

            if (result.status && result.DataList?.length > 0) {
                setEwalletData(result.DataList);
                setTotalRecords(result.TotalCount || 0);
            } else {
                setEwalletData([]);
                setTotalRecords(0);
            }
            setShowFilter(false)
        } catch (error) {
            console.error('Ewallet Statement error:', error);
            setEwalletData([]);
            setTotalRecords(0);
        }
    }, [appliedFilters, currentUser]);

    useEffect(() => {
        if (currentUser?.token) {
            fetchEwallet(currentPage, pageSize);
        }
    }, [currentUser, currentPage, pageSize, fetchEwallet]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters({ ...filters, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formattedFilters = {
            ...filters,
            fromDate: filters.fromDate ? format(filters.fromDate, 'MM-dd-yyyy') : '',
            toDate: filters.toDate ? format(filters.toDate, 'MM-dd-yyyy') : ''
        };
        if (currentUser?.token) {
            setCurrentPage(1);
            setAppliedFilters(formattedFilters);
            fetchEwallet(formattedFilters, pageSize);
        }
    };
    const handleReset = () => {
        const reset = {
            fromDate: '',
            toDate: '',
            type: '',
            transactionId: '',
            searchField: '',
            searchValue: ''
        };
        setFilters(reset);
        setAppliedFilters({});
        setCurrentPage(1);
        setShowFilter(false)
        if (currentUser?.token) {
            fetchEwallet(reset, 1, pageSize);
        }
    };


    return (
        <>
            <form onSubmit={handleSubmit}>
                <div className={`comSearchItem ${showFilter ? 'show' : ''}`}>
                    <a href="javascript:void(0)" onClick={handleToggle} className="close-filter">
                        <X />
                    </a>
                    <div>
                        <DatePicker
                            selected={filters.fromDate}
                            onChange={(date) => setFilters({ ...filters, fromDate: date })}
                            dateFormat="dd-MM-yyyy"
                            showYearDropdown
                            scrollableYearDropdown
                            placeholderText="From Date"
                            className="form-control"
                        />
                    </div>
                    <div>
                        <DatePicker
                            selected={filters.toDate}
                            onChange={(date) => setFilters({ ...filters, toDate: date })}
                            dateFormat="dd-MM-yyyy"
                            showYearDropdown
                            scrollableYearDropdown
                            placeholderText="To Date"
                            className="form-control"
                        />
                    </div>
                    <div>
                        <input
                            type="text"
                            name="transactionId"
                            value={filters.transactionId}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Transaction ID..."
                        />
                    </div>
                    <div>
                        <select name="type" value={filters.type} onChange={handleChange} className="form-control">
                            <option value="">Type</option>
                            <option value="Cr">Credit</option>
                            <option value="Dr">Debit</option>
                        </select>
                    </div>
                    <div className="col-md-1 d-flex gap-2">
                        <button type="submit" className="btn btn-success w-100">Search</button>
                        <button type="button" onClick={handleReset} className="btn btn-outline-warning w-100">Reset</button>
                    </div>
                </div>
            </form>

            <div className="page-header">
                <div className="row align-items-center">
                    <div className="col d-flex justify-content-between">
                        <h2 className="page-title">
                            E-Wallet Statement
                        </h2>
                        <button type="button" className="btn btn_theme" id="filterBtn" onClick={handleToggle}>
                            Filter <Funnel size={15} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="dash_card">
                <div className='dash_card_info'>
                    {ewalletData.length === 0 ? (
                        <p className="text-center text-muted">No records found.</p>
                    ) : (
                        <>
                            <div className="table-responsive">
                                <table className="table table-striped table-bordered align-middle">
                                    <thead className="table-dark">
                                        <tr>
                                            <th>#</th>
                                            <th>Process Date</th>
                                            <th>Type</th>
                                            <th>Credit</th>
                                            <th>Debit</th>
                                            <th>Old Balance</th>
                                            <th>Balance</th>
                                            <th>Remarks</th>
                                            <th>Transaction ID</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {ewalletData.map((item, index) => (
                                            <tr key={index}>
                                                <td>{item.RowNumber}</td>
                                                <td>{item.ProcessDate}</td>
                                                <td>{item.CrDrType}</td>
                                                <td>${item.Cr_Amount}</td>
                                                <td>${item.Dr_Amount}</td>
                                                <td>${item.Old_Balance}</td>
                                                <td>${item.Balance}</td>
                                                <td>{item.Remarks}</td>
                                                <td>{item.TransactionId}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <Pagination
                                currentPage={currentPage}
                                totalRecords={totalRecords}
                                pageSize={pageSize}
                                onPageChange={setCurrentPage}
                                onPageSizeChange={setPageSize}
                            />
                        </>
                    )}
                </div>
            </div>
        </>
    );
};

export default EwalletStatement;