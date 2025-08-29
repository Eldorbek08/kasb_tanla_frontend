import "./FormInput.css"

const FormInput = ({ label, error, type = "text", className = "", ...props }) => {
  return (
    <div className={`form-group ${className}`}>
      {label && <label className="form-label">{label}</label>}
      <input type={type} className={`form-input ${error ? "error" : ""}`} {...props} />
      {error && <div className="error-message">{error}</div>}
    </div>
  )
}

export default FormInput
