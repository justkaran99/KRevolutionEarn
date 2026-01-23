import React, { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { Funnel, X, Download } from 'lucide-react';
import Pagination from '../../components/Pagination';
import DatePicker from 'react-datepicker';
import { format } from 'date-fns';
import 'react-datepicker/dist/react-datepicker.css';
import * as XLSX from 'xlsx';

const DirectTeam = () => {
    const { currentUser } = useAuth();
    const [listData, setListData] = useState([]);
    const [showFilter, setShowFilter] = useState(false);
    const [filters, setFilters] = useState({
        fromDate: '',
        toDate: '',
        searchField: '',
        searchValue: '',
        status: ''
    });
    const [appliedFilters, setAppliedFilters] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);
    const [pageSize, setPageSize] = useState(10);

    const handleToggle = () => setShowFilter(!showFilter);

    const fetchBonusStatement = useCallback(async (page = currentPage, maxRows = pageSize) => {
        try {
            if (!currentUser?.token) return;

            const formattedFilters = {
                ...appliedFilters,
                fromDate: appliedFilters.fromDate ? format(appliedFilters.fromDate, 'MM-dd-yyyy') : '',
                toDate: appliedFilters.toDate ? format(appliedFilters.toDate, 'MM-dd-yyyy') : ''
            };

            const payload = {
                TMDID: currentUser.TMDID,
                ...formattedFilters,
                startRowIndex: page,
                maxRows
            };

            const result = await authService.DirectTeam(payload);

            if (result.status && result.DataList?.length > 0) {
                setListData(result.DataList);
                setTotalRecords(result.TotalCount || 0);
            } else {
                setListData([]);
                setTotalRecords(0);
            }
            setShowFilter(false);
        } catch (error) {
            console.error('Direct Team error:', error);
            setListData([]);
            setTotalRecords(0);
        }
    }, [appliedFilters, currentUser, currentPage, pageSize]);

    useEffect(() => {
        fetchBonusStatement(currentPage, pageSize);
    }, [currentPage, pageSize, fetchBonusStatement]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters({ ...filters, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setCurrentPage(1);
        setAppliedFilters(filters); 
    };

    const handleReset = () => {
        const reset = {
            fromDate: '',
            toDate: '',
            searchField: '',
            searchValue: '',
            status: ''
        };
        setShowFilter(false);
        setFilters(reset);
        setAppliedFilters({}); 
        setCurrentPage(1);
    };

    const handleExportToExcel = async () => {
        try {
            const formattedFilters = {
                ...appliedFilters,
                fromDate: appliedFilters.fromDate ? format(appliedFilters.fromDate, 'MM-dd-yyyy') : '',
                toDate: appliedFilters.toDate ? format(appliedFilters.toDate, 'MM-dd-yyyy') : ''
            };

            const payload = {
                TMDID: currentUser.TMDID,
                ...formattedFilters,
                startRowIndex: 1,
                maxRows: 99999
            };

            const result = await authService.DirectTeam(payload);

            if (!result.status || !result.DataList?.length) {
                alert('No data to export');
                return;
            }

            const exportData = result.DataList.map((item) => ({
                '#': item.RowNumber,
                'Date': new Date(item.Date).toLocaleDateString('en-GB', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                }),
                'Username': item.Username,
                'Name': item.Name,
                'Mobile': item.PersonalMoile,
                'Email': item.PersonaEmailId,
                'Status': item.PackageStatus === 1 ? 'Active' : 'Inactive',
                'Invested': `$${item.Business}`
            }));

            // Create worksheet
            const worksheet = XLSX.utils.json_to_sheet(exportData);

            // Auto-fit column widths
            const objectMaxLength = [];
            const keys = Object.keys(exportData[0]);

            exportData.forEach(obj => {
                keys.forEach((key, i) => {
                    const cellValue = obj[key] ? obj[key].toString() : '';
                    objectMaxLength[i] = Math.max(objectMaxLength[i] || 10, cellValue.length + 2);
                });
            });

            worksheet['!cols'] = objectMaxLength.map(wch => ({ wch }));

            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, 'Direct Team');

            const fileName = `Direct_Team_${format(new Date(), 'dd-MM-yyyy_HH-mm-ss')}.xlsx`;
            XLSX.writeFile(workbook, fileName);
        } catch (error) {
            console.error('Export error:', error);
            alert('Failed to export data');
        }
    };

    // Date change handlers
    const handleFromDateChange = (date) => {
        setFilters({ ...filters, fromDate: date });
    };

    const handleToDateChange = (date) => {
        setFilters({ ...filters, toDate: date });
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
                        <h2 className="page-title">Direct Team</h2>
                        <div>
                            <button
                                type="button"
                                className="btn btn-success me-2"
                                onClick={handleExportToExcel}
                                disabled={listData.length === 0}
                            >
                                <Download size={15} className="me-1" />
                                Export Excel
                            </button>
                            <button type="button" className="btn btn_theme" id="filterBtn" onClick={handleToggle}>
                                <Funnel size={15} className="me-1" />Filter
                            </button>
                        </div>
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
                                        <th>Date</th>
                                        <th>Username</th>
                                        <th>Name</th>
                                        <th>Mobile</th>
                                        <th>Email</th>
                                        <th>Status</th>
                                        <th>Invested</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td colspan="8" className='text-center'>No records found...</td>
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
                                            <th>Date</th>
                                            <th>Username</th>
                                            <th>Name</th>
                                            <th>Mobile</th>
                                            <th>Email</th>
                                            <th>Status</th>
                                            <th>Invested</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {listData.map((item, index) => (
                                            <tr key={index}>
                                                <td>{item.RowNumber}</td>
                                                <td>
                                                    {new Date(item.Date).toLocaleDateString('en-GB', {
                                                        day: '2-digit',
                                                        month: 'short',
                                                        year: 'numeric'
                                                    })}
                                                </td>
                                                <td>{item.Username}</td>
                                                <td>{item.Name}</td>
                                                <td>{item.PersonalMoile}</td>
                                                <td>{item.PersonaEmailId}</td>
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

export default DirectTeam;