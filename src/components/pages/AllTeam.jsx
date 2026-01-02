import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { Funnel, X } from 'lucide-react';
import Pagination from '../../components/Pagination';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const AllTeam = () => {
    const { currentUser } = useAuth();
    const [listData, setListData] = useState([]);
    const [showFilter, setShowFilter] = useState(false);
    const [filters, setFilters] = useState({
        fromDate: '',
        toDate: '',
        searchField: '',
        searchValue: '',
        status: '',
        level: ''
    });

    const [currentPage, setCurrentPage] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);
    const [pageSize, setPageSize] = useState(10);

    const handleToggle = () => setShowFilter(!showFilter);

    const fetchBonusStatement = async (TMDID, filterParams = {}, page = 1, maxRows = 10) => {
        try {
            const payload = {
                TMDID,
                ...filterParams,
                startRowIndex: page,
                maxRows
            };

            const result = await authService.AllTeam(payload);

            if (result.status && result.DataList?.length > 0) {
                setListData(result.DataList);
                setTotalRecords(result.TotalCount || 0);
            } else {
                setListData([]);
                setTotalRecords(0);
            }
        } catch (error) {
            console.error('Bonus Statement error:', error);
            setListData([]);
            setTotalRecords(0);
        }
    };

    useEffect(() => {
        if (currentUser?.TMDID) {
            fetchBonusStatement(currentUser.TMDID, {}, currentPage, pageSize);
        }
    }, [currentUser, currentPage, pageSize]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters({ ...filters, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setCurrentPage(1);
        setShowFilter(false);
        if (currentUser?.TMDID) {
            fetchBonusStatement(currentUser.TMDID, filters, 1, pageSize);
        }
    };

    const handleReset = () => {
        const reset = {
            fromDate: '',
            toDate: '',
            searchField: '',
            searchValue: '',
            status: '',
            level: ''
        };
        setShowFilter(false);
        setFilters(reset);
        setCurrentPage(1);
        if (currentUser?.TMDID) {
            fetchBonusStatement(currentUser.TMDID, reset, 1, pageSize);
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
                        <input type="number" name="level" placeholder='Enter Level' value={filters.level} onChange={handleChange} className="form-control" />
                    </div>
                    <div>
                        <select name="status" value={filters.status} onChange={handleChange} className="form-control">
                            <option value="">Select Status</option>
                            <option value="0">Inactive</option>
                            <option value="1">Active</option>
                        </select>
                    </div>
                    <div>
                        <select name="searchField" value={filters.searchField} onChange={handleChange} className="form-control">
                            <option value="">Select Search Field</option>
                            <option value="Name">Name</option>
                            <option value="Username">Username</option>
                            <option value="Email">Email</option>
                            <option value="MobileNo">Mobile No</option>
                        </select>
                    </div>
                    <div>
                        <input name="searchValue" placeholder='Enter Value' value={filters.searchValue} onChange={handleChange} className="form-control" />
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
                        <h2 className="page-title">All Team</h2>
                        <button type="button" className="btn btn_theme" id="filterBtn" onClick={handleToggle}>
                            Filter <Funnel size={15} />
                        </button>
                    </div>
                </div>
            </div>
            <div className="dash_card">
                <div className="dash_card_info">
                    {listData.length === 0 ? (
                         <div className="table-responsive">
                                <table className="table table-striped table-bordered align-middle">
                                    <thead className="table-dark">
                                        <tr>
                                            <th>#</th>
                                            <th>Username</th>
                                            <th>Sponsor</th>
                                            <th>Name</th>
                                            <th>Mobile</th>
                                            <th>Email</th>
                                            <th>Date</th>
                                            <th>Level</th>
                                            <th>Status</th>
                                            <th>Invested</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td colSpan="10" className='text-center'>No records found...</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                    ) : (
                        <>
                            <div className="table-responsive">
                                <table className="table table-striped table-bordered align-middle">
                                    <thead className="table-dark">
                                        <tr>
                                            <th>#</th>
                                            <th>Username</th>
                                            <th>Sponsor</th>
                                            <th>Name</th>
                                            <th>Mobile</th>
                                            <th>Email</th>
                                            <th>Date</th>
                                            <th>Level</th>
                                            <th>Status</th>
                                            <th>Invested</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {listData.map((item, index) => (
                                            <tr key={index}>
                                                <td>{item.RowNumber}</td>
                                                <td>{item.Username}</td>
                                                <td>{item.SPONSOR_USERNAME}</td>
                                                <td>{item.Name}</td>
                                                <td>{item.PersonalMoile}</td>
                                                <td>{item.PersonaEmailId}</td>
                                                <td>
                                                    {new Date(item.Date).toLocaleDateString('en-GB', {
                                                        day: '2-digit',
                                                        month: 'short',
                                                        year: 'numeric'
                                                    })}
                                                </td>
                                                <td>{item.EmpLevel}</td>
                                                <td>{item.PackageStatus === 1 ? 'Active' : 'Inactive'}</td>
                                                <td>${item.Business}</td>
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

export default AllTeam;