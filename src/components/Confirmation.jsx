const Confirmation = ({ addressData, onReset }) => {
  return (
    <div className="confirmation-container">
      <div className="confirmation-card">
        <div className="success-icon">✓</div>
        <h2>Address Saved Successfully!</h2>
        <div className="address-details">
          <p><strong>Full Name:</strong> {addressData.fullName}</p>
          <p><strong>Phone Number:</strong> {addressData.phoneNumber}</p>
          <p><strong>Street Address:</strong> {addressData.streetAddress}</p>
          <p><strong>City:</strong> {addressData.city}</p>
          <p><strong>State:</strong> {addressData.state}</p>
          <p><strong>Pincode:</strong> {addressData.pincode}</p>
        </div>
        <button onClick={onReset} className="reset-btn">
          Add Another Address
        </button>
      </div>
    </div>
  );
};

export default Confirmation;