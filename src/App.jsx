import { useState } from 'react';
import AddressForm from './components/AddressForm';
import Confirmation from './components/Confirmation';
import './App.css'; // Fixed path - directly in src folder

function App() {
  const [submittedData, setSubmittedData] = useState(null);

  const handleFormSubmit = (formData) => {
    setSubmittedData(formData);
    console.log('Form submitted:', formData);
  };

  const handleReset = () => {
    setSubmittedData(null);
  };

  return (
    <div className="app">
      {!submittedData ? (
        <AddressForm onSubmit={handleFormSubmit} />
      ) : (
        <Confirmation addressData={submittedData} onReset={handleReset} />
      )}
    </div>
  );
}

export default App;