const StylesButtonPrimary = {
  backgroundColor: "#f069f3",
  border: "none",
  borderRadius: "5px",
  widthMinimum: "10px",
  height: "30px",
  margin: "10px",
  color: "white",
}

const StylesButtonSecondary = {
  backgroundColor: "#e9e7e9",
  border: "none",
  borderRadius: "5px",
  widthMinimum: "10px",
  height: "30px",
  margin: "10px",
  color: "rgb(69, 69, 69)",
}

const StylesButtonDanger = {
  backgroundColor: "#d32f2f",
  border: "none",
  borderRadius: "5px",
  widthMinimum: "10px",
  height: "30px",
  margin: "10px",
  color: "white",
}

const StylesButtonSuccess = {
  backgroundColor: "#388e3c",
  border: "none",
  borderRadius: "5px",
  widthMinimum: "10px",
  height: "30px",
  margin: "10px",
  color: "white",
}


function Button({
  type = "secondary",
  text = "NO TEXT DEFINED",
  action = () => alert("NO ACTION DEFINED"),
  disabled = false}
) {

  const getStyle = () => {
    switch(type) {
      case "primary": return StylesButtonPrimary
      case "danger": return StylesButtonDanger
      case "success": return StylesButtonSuccess
      default: return {...StylesButtonSecondary,
        backgroundColor: "#d8d6d8",
        cursor: "pointer",
      }
    }
  }

  return (
    <button
      style={{
        ...getStyle(),
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
        padding: "0 12px",
      }}
      onClick={action}
      disabled={disabled}
    >
      {text}
    </button>
  );
}


export default Button;
