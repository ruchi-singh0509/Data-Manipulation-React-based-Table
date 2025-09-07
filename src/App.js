import React from 'react';
import DataTable from './components/DataTable';
import tableData from './data.json';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="container py-4">
        <header className="mb-4 text-center">
          <h1>Data Table</h1>
          
        </header>
        
        <main>
          <DataTable data={tableData} />
        </main>
        
        <footer className="mt-4 pt-3 text-center text-muted border-top">
          <p>Ruchi Singh Assignment &copy; {new Date().getFullYear()}</p>
        </footer>
      </div>
    </div>
  );
}

export default App;