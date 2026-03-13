

function Input({
  label = "",
  type = "text",
  name = "",
  value = "",
  onChange = () => {},
  placeholder = "",
  error = "",
  required = false
}) {

  return (
    <div style={{ marginBottom: "10px" }}>
      {label && (
        <label htmlFor={name} style={{fontSize: "14px", fontWeight: "500", display: "block", marginBottom: "4px"}}>
          {label} {required && <span style={{color: "#d32f2f"}}>*</span>}
        </label>
      )}
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          padding: "6px 10px",
          border: error ? "1px solid #d32f2f" : "1px solid #ccc",
          borderRadius: "5px",
          fontSize: "14px",
          width: "100%",
          boxSizing: "border-box",
          outline: "none",
        }}
      />
      {error && <p style={{fontSize: "12px", color: "#d32f2f", margin: "2px 0 0 0"}}>{error}</p>}
    </div>
  );
}


export default Input;
