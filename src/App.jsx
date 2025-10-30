import { useState } from 'react';
import AddressForm from './components/AddressForm';
import Confirmation from './components/Confirmation';
import './styles/App.css';

function App() {
  const [submittedData, setSubmittedData] = useState(null);

  const handleFormSubmit = (formData) => {
    setSubmittedData(formData);
    // In a real application, you would send this data to a server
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