import React, { useState, useEffect } from 'react';
import { Table, Form, Pagination, Button, Dropdown, Badge } from 'react-bootstrap';
import '../styles/DataTable.css';

const DataTable = ({ data }) => {
  const [tableData, setTableData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [filterText, setFilterText] = useState('');
  const [filterColumn, setFilterColumn] = useState('all');
  const [visibleColumns, setVisibleColumns] = useState({});
  const [multiSort, setMultiSort] = useState([]);

  // Initialize data and columns
  useEffect(() => {
    if (data && data.length > 0) {
      setTableData(data);
      setFilteredData(data);

      // Extract column names from the first data item
      const columnNames = Object.keys(data[0]);
      setColumns(columnNames);

      // Initialize visible columns
      const initialVisibleColumns = {};
      columnNames.forEach(col => {
        initialVisibleColumns[col] = true;
      });
      setVisibleColumns(initialVisibleColumns);
    }
  }, [data]);

  // Handle sorting
  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });

   
    setMultiSort([]);
  };

  // Handle multi-column sorting
  const addMultiSort = (key) => {
    // Check if the column is already in the multiSort array
    const existingIndex = multiSort.findIndex(item => item.key === key);

    if (existingIndex >= 0) {
      // Toggle direction if already exists
      const newMultiSort = [...multiSort];
      newMultiSort[existingIndex].direction =
        newMultiSort[existingIndex].direction === 'asc' ? 'desc' : 'asc';
      setMultiSort(newMultiSort);
    } else {
      // Add new sort column
      setMultiSort([...multiSort, { key, direction: 'asc' }]);
    }
  };

  // Apply sorting (both single column and multi-column)
  useEffect(() => {
    let dataToSort = [...tableData];

    // Apply filtering first
    if (filterText) {
      const lowercasedFilter = filterText.toLowerCase().trim();

      dataToSort = dataToSort.filter(item => {
        if (filterColumn === 'all') {
          return Object.keys(item).some(key => {
            // Use the helper function to get filterable value
            const itemValue = getFilterableValue(key, item[key]);
            return itemValue.includes(lowercasedFilter);
          });
        } else {
          // Convert column name to match the actual data property case
          
          const actualColumn = Object.keys(item).find(key =>
            key.toLowerCase() === filterColumn.toLowerCase()
          );

          if (!actualColumn) return false;

          // Use the helper function to get filterable value
          const itemValue = getFilterableValue(actualColumn, item[actualColumn]);

          if (actualColumn.toLowerCase() === 'status') {
            return itemValue === lowercasedFilter;
          }

          return itemValue.includes(lowercasedFilter);
        }
      });
    }

    // apply sorting
    if (multiSort.length > 0) {
      // Apply multi-column sorting
      dataToSort.sort((a, b) => {
        
        for (const { key, direction } of multiSort) {
          if (a[key] < b[key]) {
            return direction === 'asc' ? -1 : 1;
          }
          if (a[key] > b[key]) {
            return direction === 'asc' ? 1 : -1;
          }
        }
        return 0;
      });
    } else if (sortConfig.key) {
      // Apply single column sorting
      dataToSort.sort((a, b) => {
        // Handle different data types appropriately
        if (sortConfig.key === 'id') {
          // Sort numerically for IDs
          return sortConfig.direction === 'asc'
            ? parseInt(a[sortConfig.key]) - parseInt(b[sortConfig.key])
            : parseInt(b[sortConfig.key]) - parseInt(a[sortConfig.key]);
        } else if (sortConfig.key === 'amount') {
          // Sort numerically for amounts (remove currency symbols first)
          const aValue = parseFloat(String(a[sortConfig.key]).replace(/[^0-9.-]+/g, ''));
          const bValue = parseFloat(String(b[sortConfig.key]).replace(/[^0-9.-]+/g, ''));
          return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
        } else if (sortConfig.key === 'date') {
          // Sort chronologically for dates
          const aDate = new Date(a[sortConfig.key]);
          const bDate = new Date(b[sortConfig.key]);
          return sortConfig.direction === 'asc' ? aDate - bDate : bDate - aDate;
        } else {
          // Default string comparison for other fields
          if (a[sortConfig.key] < b[sortConfig.key]) {
            return sortConfig.direction === 'asc' ? -1 : 1;
          }
          if (a[sortConfig.key] > b[sortConfig.key]) {
            return sortConfig.direction === 'asc' ? 1 : -1;
          }
          return 0;
        }
      });
    }

    setFilteredData(dataToSort);
  }, [tableData, sortConfig, multiSort, filterText, filterColumn]);

  // Reset to first page when filtering
  useEffect(() => {
    setCurrentPage(1);
  }, [filterText, filterColumn]);

  // Handle column visibility toggle
  const toggleColumnVisibility = (column) => {
    setVisibleColumns({
      ...visibleColumns,
      [column]: !visibleColumns[column]
    });
  };

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  // Generate pagination items
  const paginationItems = [];
  for (let number = 1; number <= totalPages; number++) {
    paginationItems.push(
      <Pagination.Item
        key={number}
        active={number === currentPage}
        onClick={() => setCurrentPage(number)}
      >
        {number}
      </Pagination.Item>
    );
  }

  // Render status badge with appropriate color
  const renderStatusBadge = (status) => {
    if (!status) return <Badge bg="secondary">Unknown</Badge>;
    let variant;
    switch (status.toLowerCase()) {
      case 'active':
        variant = 'success';
        break;
      case 'inactive':
        variant = 'danger';
        break;
      case 'pending':
        variant = 'warning';
        break;
      default:
        variant = 'secondary';
    }
    return <Badge bg={variant}>{status}</Badge>;
  };

  // Format date for display
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Format currency for display
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  // Render cell content based on column type
  const renderCellContent = (column, value) => {
    if (column === 'status') {
      return renderStatusBadge(value);
    } else if (column === 'date') {
      return formatDate(value);
    } else if (column === 'amount') {
      return formatCurrency(value);
    }
    return value;
  };

  // Helper function to get raw status value for filtering
  const getFilterableValue = (column, value) => {
    
    return String(value || '').toLowerCase();
  };

  return (
    <div className="data-table-container">
      <div className="table-controls mb-3">
        <div className="row align-items-center">
          <div className="col-md-6 mb-2 mb-md-0">
            <div className="d-flex">
              <Form.Select
                className="me-2"
                style={{ width: '150px' }}
                value={filterColumn}
                onChange={(e) => setFilterColumn(e.target.value)}
              >
                <option value="all">All Columns</option>
                {columns.map(column => (
                  <option key={column} value={column.toLowerCase()}>
                    {column.charAt(0).toUpperCase() + column.slice(1)}
                  </option>
                ))}
              </Form.Select>
              <Form.Control
                type="text"
                placeholder="Filter..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-6 text-md-end">
            <Dropdown className="d-inline-block me-2">
              <Dropdown.Toggle variant="outline-secondary" id="column-visibility">
                Manage Columns
              </Dropdown.Toggle>
              <Dropdown.Menu>
                {columns.map(column => (
                  <Dropdown.Item
                    key={column}
                    onClick={() => toggleColumnVisibility(column)}
                    active={visibleColumns[column]}
                  >
                    {visibleColumns[column] ? '✓ ' : ''}{column}
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>
            <Button 
              onClick={() => {
                setMultiSort([]);
                setSortConfig({ key: null, direction: 'asc' });
                setFilterText('');
                setFilterColumn('all');
              }}
              disabled={multiSort.length === 0 && sortConfig.key === null && filterText === '' && filterColumn === 'all'}
              variant={multiSort.length > 0 || sortConfig.key !== null || filterText !== '' || filterColumn !== 'all' ? "success" : "outline-secondary"}
            >
              Clear Filters & Sorting
            </Button>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <Table striped bordered hover>
          <thead>
            <tr>
              {columns.map(column => (
                visibleColumns[column] && (
                  <th
                    key={column}
                    onClick={() => requestSort(column)}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      addMultiSort(column);
                    }}
                    className={sortConfig.key === column ? `sorted-${sortConfig.direction}` : ''}
                    title="Click to sort, right-click for multi-sort"
                  >
                    {column.charAt(0).toUpperCase() + column.slice(1)}
                    {multiSort.find(item => item.key === column) && (
                      <span className="ms-1 multi-sort-indicator">
                        {multiSort.findIndex(item => item.key === column) + 1}
                        {multiSort.find(item => item.key === column).direction === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                    {sortConfig.key === column && (
                      <span className="ms-1">
                        {sortConfig.direction === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </th>
                )
              ))}
            </tr>
          </thead>
          <tbody>
            {currentItems.length > 0 ? (
              currentItems.map((item, index) => (
                <tr key={item.id || index}>
                  {columns.map(column => (
                    visibleColumns[column] && (
                      <td key={`${item.id}-${column}`}>
                        {renderCellContent(column, item[column])}
                      </td>
                    )
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.filter(col => visibleColumns[col]).length} className="text-center">
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>

      <div className="d-flex justify-content-between align-items-center">
        <div>
          Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredData.length)} of {filteredData.length} entries
        </div>
        <Pagination>
          <Pagination.First onClick={() => setCurrentPage(1)} disabled={currentPage === 1} />
          <Pagination.Prev onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1} />
          {paginationItems}
          <Pagination.Next onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === totalPages} />
          <Pagination.Last onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} />
        </Pagination>
      </div>
    </div>
  );
};

export default DataTable;